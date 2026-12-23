'use strict';
const http=require('node:http');
const {DatabaseSync}=require('node:sqlite');
const {randomBytes,createHash}=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const {gateway,matches}=require('./payments');
const brands=require('../public/data/brands');
const menu=require('../public/data/menu');
const {quote,validate,nextStep}=require('../public/data/pricing');
const root=path.resolve(__dirname,'../public');
const files={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8'};
const id=bytes=>randomBytes(bytes).toString('hex');
const digest=value=>createHash('sha256').update(value).digest('hex');
function fail(status,message){const error=new Error(message);error.status=status;throw error}
function check(condition,message){if(!condition)throw Error(message)}
const csv=s=>(s||'').split(',').map(x=>x.trim()).filter(Boolean);
function settings(env){
  const mode=env.ORDER_MODE||'test',live=mode==='live';
  check(['live','test'].includes(mode),'ORDER_MODE must be test or live.');
  const url=new URL(env.PUBLIC_ORIGIN||'http://localhost:'+(env.PORT||3000));
  check(!live||url.protocol==='https:','Set PUBLIC_ORIGIN to the HTTPS storefront URL.');
  const online=!!(env.RAZORPAY_KEY_ID||env.RAZORPAY_KEY_SECRET);
  const cash=env.CASH_ENABLED!=='false';
  check(cash||online,'Enable at least one payment option.');
  if(online){
    check(env.RAZORPAY_KEY_ID?.startsWith('rzp_'+mode+'_')&&env.RAZORPAY_KEY_SECRET,'Check the Razorpay key pair and mode.');
    check(!live||env.RAZORPAY_WEBHOOK_SECRET,'Live online payments require a webhook secret.');
  }
  const enabled=csv(env.ACTIVE_BRANDS);
  const pins=csv(env.DELIVERY_PINS);
  if(live)check(enabled.length&&pins.length&&env.CITY&&env.PICKUP_ADDRESS&&env.SUPPORT_CONTACT&&env.STAFF_TOKEN?.length>=32&&env.MENU_CONFIRMED==='yes',
    'Complete the merchant settings before taking live orders. See README.');
  check(enabled.every(s=>brands.some(b=>b.slug===s)),'Unknown ACTIVE_BRANDS value.');
  check(pins.every(x=>/^[1-9][0-9]{5}$/.test(x)),'Invalid delivery PIN.');
  if(env.STAFF_TOKEN)check(env.STAFF_TOKEN.length>=32,'Use a long random staff access key.');
  const config={mode,online,cash,brands:enabled.length?enabled:brands.map(b=>b.slug),
    locations:[[env.CITY||'Bharuch',pins[0]||'392001']],contact:env.SUPPORT_CONTACT||'',
    pickupAddress:env.PICKUP_ADDRESS||'Demo counter, Bharuch',keyId:online?env.RAZORPAY_KEY_ID:''};
  return {live,config,origin:url.origin,secure:url.protocol==='https:',pins};
}
async function readRaw(req,size){
  let n=0,parts=[];
  for await(const chunk of req){n+=chunk.length;if(n>size)fail(413,'Request too large.');parts.push(chunk)}
  return Buffer.concat(parts);
}
function parse(raw){
  try{const o=JSON.parse(raw.toString('utf8'));if(o&&typeof o==='object'&&!Array.isArray(o))return o}catch{}
  fail(400,'Expected a JSON object.');
}
async function staticFile(req,res,name){
  if(!['GET','HEAD'].includes(req.method))fail(405,'Read only.');
  const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));
  const type=files[path.extname(file)];
  if(!file.startsWith(root+path.sep)||!type||file.includes('\0'))fail(404,'Not found.');
  let data;
  try{data=await fs.promises.readFile(file)}catch{fail(404,'Not found.')}
  if(file===path.join(root,'index.html'))data=data.toString().replace('<html lang="en-IN">','<html lang="en-IN" data-service="on">');
  res.setHeader('Content-Type',type);
  res.setHeader('Cache-Control',name.startsWith('/assets/')?'public, max-age=86400':'no-cache');
  res.end(req.method==='HEAD'?null:data);
}
function createServer(env=process.env,transport=fetch){
  const {config,origin,secure,pins}=settings(env);
  const active=menu.filter(d=>config.brands.includes(d.brand));
  const provider=gateway(env,transport);
  const file=env.DB_PATH||path.resolve(__dirname,'../storage',config.mode+'.sqlite');
  if(file!==':memory:'){
    const full=path.resolve(file);
    check(!full.startsWith(root+path.sep),'Keep DB_PATH outside public.');
    fs.mkdirSync(path.dirname(full),{recursive:true,mode:0o700});
  }
  const db=new DatabaseSync(file);
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
   CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY, mode TEXT NOT NULL, owner TEXT NOT NULL, request TEXT NOT NULL,
    fingerprint TEXT NOT NULL, gateway TEXT UNIQUE, payment TEXT UNIQUE, record TEXT NOT NULL,
    created INTEGER NOT NULL, UNIQUE(mode,owner,request)
   );
   CREATE INDEX IF NOT EXISTS by_customer ON orders(mode,owner,created DESC);
   CREATE INDEX IF NOT EXISTS by_time ON orders(mode,created DESC);`);
  const one=(id)=>db.prepare('SELECT * FROM orders WHERE id=? AND mode=?').get(id,config.mode);
  const byRequest=(owner,key)=>db.prepare('SELECT * FROM orders WHERE mode=? AND owner=? AND request=?').get(config.mode,owner,key);
  function update(row,o){
    const r=db.prepare('UPDATE orders SET record=?,payment=? WHERE id=? AND record=?').run(JSON.stringify(o),o.ref||null,row.id,row.record);
    if(r.changes!==1)fail(409,'The order has changed. Refresh before retrying.');
    return o;
  }
  async function reconcile(row,paymentId){
    let o=JSON.parse(row.record);
    if(o.status==='paid'){
      if(o.ref!==paymentId)fail(409,'Already paid.');
      return o;
    }
    if(o.status!=='pending'||!o.gateway)fail(409,'Order cannot take payment.');
    let captured;
    try{captured=await provider.fetchCapture(o,paymentId)}catch{fail(502,'Waiting for payment confirmation. Check My orders.')}
    if(!captured)fail(409,'Payment not confirmed yet. Check My orders before paying again.');
    const current=one(o.id), fresh=JSON.parse(current.record);
    if(fresh.status==='paid'&&fresh.ref===paymentId)return fresh;
    if(current.record!==row.record)fail(409,'Order changed.');
    return update(current,{...fresh,...captured,status:'paid',updated:Date.now()});
  }
  const limits=new Map();
  function limit(key,max){
    const minute=Math.floor(Date.now()/60000),old=limits.get(key);
    if(limits.size>5000)for(const [k,v] of limits)if(v.minute!==minute)limits.delete(k);
    const entry=old?.minute===minute?old:{minute,count:0};
    if(++entry.count>max)fail(429,'Too many attempts. Try again shortly.');
    limits.set(key,entry);
  }
  const inFlight=new Set();
  const server=http.createServer(async(req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('X-Frame-Options','DENY');
    res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
    res.setHeader('Cache-Control','no-store');
    const send=(value,code=200)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(value))};
    try{
      let name;
      try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{fail(400,'Bad path.')}
      if(!name.startsWith('/api/')){await staticFile(req,res,name);return}
      const action=req.method+' '+name.slice(5);
      if(action==='POST webhook'){
        const raw=await readRaw(req,131072);
        if(!config.online||!provider.webhook(raw,req.headers['x-razorpay-signature']))fail(403,'Invalid webhook.');
        const event=parse(raw);
        if(['payment.captured','order.paid'].includes(event.event)){
          const p=event.payload?.payment?.entity;
          if(p?.order_id&&p?.id){
            const row=db.prepare('SELECT * FROM orders WHERE gateway=? AND mode=?').get(p.order_id,config.mode);
            if(row)await reconcile(row,p.id);
          }
        }
        return send({received:true});
      }
      const cookieName=secure?'__Host-tt':'tt_local';
      const token=(req.headers.cookie||'').split(/; */).find(c=>c.startsWith(cookieName+'='))?.slice(cookieName.length+1);
      const existing=/^[a-f0-9]{64}$/.test(token||'');
      const session=existing?token:id(32),owner=digest(session);
      if(!existing)res.setHeader('Set-Cookie',cookieName+'='+session+'; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000'+(secure?'; Secure':''));
      if(action==='GET config')return send(config);
      if(req.method==='POST'){
        if(req.headers.origin!==origin||req.headers['content-type']?.split(';')[0]!=='application/json')fail(403,'Open checkout at the configured site address.');
        if(!existing)fail(400,'Cookies are required. Reload this page.');
        limit(owner,45);
      }
      const body=req.method==='POST'?parse(await readRaw(req,16384)):{};
      if(['GET staff','POST advance'].includes(action)){
        if(!env.STAFF_TOKEN||!matches(req.headers.authorization,'Bearer '+env.STAFF_TOKEN)){
          limit('staff:'+req.socket.remoteAddress,10);
          fail(403,'Staff access denied. Check the server configuration.');
        }
      }
      if(action==='GET orders'||action==='GET staff'){
        const rows=action==='GET orders'?
          db.prepare('SELECT record FROM orders WHERE mode=? AND owner=? ORDER BY created DESC LIMIT 250').all(config.mode,owner):
          db.prepare("SELECT record FROM orders WHERE mode=? ORDER BY (json_extract(record,'$.step') BETWEEN 0 AND 3 AND json_extract(record,'$.status')!='pending') DESC,created DESC LIMIT 1000").all(config.mode);
        return send(rows.map(r=>JSON.parse(r.record)));
      }
      if(action==='POST orders'){
        if(typeof body.key!=='string'||!/^[0-9a-f]{32}$/.test(body.key)||typeof body.pickup!=='boolean'||typeof body.code!=='string')fail(400,'Check checkout details.');
        const isCash=body.method==='cash';
        if(!(isCash?config.cash:body.method==='online'&&config.online))fail(400,'Payment method unavailable.');
        let q,info;
        try{q=quote(body.cart,active,body.code,body.pickup);info=validate(body.info,body.pickup)}
        catch(e){fail(400,e.message)}
        if(q.total!==body.total)fail(409,'Total changed. Reload your cart.');
        if(info.city!==config.locations[0][0]||(!q.pickup&&pins.length&&!pins.includes(info.pin)))fail(400,'Address is outside the delivery area.');
        const fingerprint=digest(JSON.stringify([q,info,body.method]));
        const old=byRequest(owner,body.key);
        if(old){if(old.fingerprint!==fingerprint)fail(409,'Review your cart and retry.');return send(JSON.parse(old.record))}
        const lock=owner+body.key;
        if(inFlight.has(lock))fail(409,'Checkout is in progress. Check My orders.');
        limit('create:'+owner,8);limit('phone:'+digest(info.phone),8);
        inFlight.add(lock);
        try{
          const now=Date.now();
          const o={...q,info,id:'TT-'+id(8).toUpperCase(),method:body.method,status:isCash?'cash':'pending',ref:'',
            created:now,updated:now,mode:config.mode,step:0,pickupAddress:config.pickupAddress,contact:config.contact};
          if(!isCash)try{o.gateway=await provider.create(o)}catch{fail(502,'Online checkout is unavailable. Please try later.')}
          db.prepare('INSERT INTO orders (id,mode,owner,request,fingerprint,gateway,record,created) VALUES (?,?,?,?,?,?,?,?)')
            .run(o.id,config.mode,owner,body.key,fingerprint,o.gateway||null,JSON.stringify(o),now);
          return send(o,201);
        }finally{inFlight.delete(lock)}
      }
      if(['POST verify','POST cancel','POST advance'].includes(action)){
        const row=typeof body.id==='string'?one(body.id):null;
        if(!row||action!=='POST advance'&&row.owner!==owner)fail(404,'Order unavailable.');
        const o=JSON.parse(row.record);
        if(action==='POST verify'){
          if(!config.online||!o.gateway||!provider.checkoutSignature(o,body))fail(403,'Payment could not be confirmed.');
          return send(await reconcile(row,body.razorpay_payment_id));
        }
        if(o.step!==body.step||o.status==='pending'||o.step<0||o.step>=4)fail(409,'Check the current order status.');
        if(action==='POST cancel'){
          if(o.status!=='cash'||o.step!==0)fail(409,'Contact the operator for changes.');
          o.step=-1;
        }else{
          const role=o.pickup||o.step<2?'restaurant':'delivery';
          if(body.role!==role)fail(409,'Use the assigned queue.');
          o.step=nextStep(o);
        }
        o.updated=Date.now();return send(update(row,o));
      }
      fail(404,'Unknown request.');
    }catch(error){
      if(!error.status)console.error('Request failed:',error.code||error.name);
      send({error:error.status?error.message:'The service could not complete this request.'},error.status||500);
    }
  });
  server.on('close',()=>db.close());
  return server;
}
if(require.main===module){
 const port=Number(process.env.PORT||3000);
 const app=createServer();
 app.listen(port,process.env.HOST||'127.0.0.1',()=>console.log('teastytummy '+(process.env.ORDER_MODE||'test')+' · '+(process.env.PUBLIC_ORIGIN||'http://localhost:'+port)));
}
module.exports={createServer,settings};

