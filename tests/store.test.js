'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {randomBytes,createHmac}=require('node:crypto');
const {once}=require('node:events');
const {createServer,settings}=require('../server/main');
const {quote,validate,methods}=require('../public/data/pricing');
const brands=require('../public/data/brands'),menu=require('../public/data/menu');
const secret=()=>randomBytes(32).toString('hex');
const staff=secret(),webhook=secret(),key=secret();
const info={name:'Test buyer',city:'Bharuch',address:'Sample building, Sample street',phone:'9000000000',pin:'392001'};
const basket={'burger-king-1':3};
const sample=overrides=>({key:secret().slice(0,32),cart:basket,pickup:false,total:316,method:'cash',code:'BITE20',info,...overrides});
const mac=(key,msg)=>createHmac('sha256',key).update(msg).digest('hex');
async function fixture(t,extra={},transport){
  const server=createServer({DB_PATH:':memory:',STAFF_TOKEN:staff,DELIVERY_PINS:'392001',...extra},transport);
  server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>server.close());
  const url='http://127.0.0.1:'+server.address().port;
  async function client(){
    const init=await fetch(url+'/api/config');
    const cookie=init.headers.get('set-cookie').split(';')[0];
    const config=await init.json();
    return {url,config,async send(path,body,auth=false,opts={}){
      const r=await fetch(url+'/api/'+path,{method:body?'POST':'GET',headers:{cookie,origin:'http://localhost:3000','Content-Type':'application/json',...(auth?{authorization:'Bearer '+staff}:{}),...opts},body:body?JSON.stringify(body):undefined});
      const data=await r.json();
      return {status:r.status,data};
    }};
  }
  return {client,...await client()};
}
test('Original menu, page resources, offer limits, validation and pickup fees',()=>{
  assert.equal(brands.length,12);assert.equal(menu.length,410);
  assert.equal(new Set(menu.map(item=>item.id)).size,menu.length);
  assert.ok(menu.every(i=>Number.isInteger(i.price)&&i.price>0&&i.tile>=0&&i.tile<=31&&brands.some(b=>b.slug===i.brand)));
  assert.equal(quote(basket,menu,'BITE20').total,316);
  assert.equal(quote(basket,menu,'',true).total,357);
  assert.equal(quote(basket,menu,'FREEDEL').total,357);
  assert.equal(quote({'burger-king-1':10},menu,'BITE20').discount,100);
  assert.equal(quote({'burger-king-1':4},menu,'FEAST75').total,431);
  assert.throws(()=>quote(basket,menu,'FREEDEL',true));
  assert.throws(()=>quote(basket,menu,'FEAST75'));
  assert.throws(()=>quote({...basket,'dominos-1':1},menu));
  assert.throws(()=>quote({'burger-king-1':-1},menu));
  assert.throws(()=>validate({...info,phone:'0000000000'},false));
  assert.throws(()=>validate({...info,pin:'000000'},false));
});
test('Merchant cannot start live with incomplete settings or wrong keys',()=>{
  assert.throws(()=>settings({ORDER_MODE:'live'}));
  assert.throws(()=>settings({ORDER_MODE:'test',RAZORPAY_KEY_ID:'rzp_live_example',RAZORPAY_KEY_SECRET:key}));
  const live={ORDER_MODE:'live',CASH_ENABLED:'true',STAFF_TOKEN:staff,CITY:'Bharuch',DELIVERY_PINS:'392001',ACTIVE_BRANDS:'honest',SUPPORT_CONTACT:'Test',PICKUP_ADDRESS:'Test counter',MENU_CONFIRMED:'yes',PUBLIC_ORIGIN:'https://example.org'};
  assert.equal(settings(live).config.online,false);
  assert.throws(()=>settings({...live,ACTIVE_BRANDS:'unknown-slug'}));
});
test('Only public files are served, orders are scoped and creation is idempotent',async t=>{
 const {url,send,client}=await fixture(t);
 const html=await (await fetch(url)).text();assert.match(html,/data-service="on"/);
 for(const [,asset] of html.matchAll(/(?:href|src)="([^"#]+)"/g)){
  assert.equal((await fetch(url+'/'+asset)).status,200,asset);
 }
 for(const name of ['.env','server/main.js','storage/test.sqlite'])assert.equal((await fetch(url+'/'+name)).status,404);
 const order=sample();
 const a=await send('orders',order),b=await send('orders',order);
 assert.equal(a.status,201);assert.equal(b.data.id,a.data.id);
 assert.equal((await send('orders')).data.length,1);
 assert.equal((await send('orders',sample({total:1}))).status,409);
 assert.equal((await send('orders',sample({method:'online'}))).status,400);
 assert.equal((await send('orders',sample({info:{...info,pin:'390012'}}))).status,400);
 assert.equal((await send('orders',sample(),false,{origin:'https://example.org'})).status,403);
 assert.equal((await send('staff')).status,403);
 const other=await client();
 assert.deepEqual((await other.send('orders')).data,[]);
 const target={id:a.data.id,step:0};
 assert.equal((await other.send('cancel',target)).status,404);
 assert.equal((await send('cancel',target)).data.step,-1);
});
test('Kitchen and delivery state transitions, including collection',async t=>{
 const {send}=await fixture(t);
 for(const pickup of [true,false]){
   const {data:o}=await send('orders',sample({pickup,total:pickup?286:316}));
   assert.ok(o.id);
   const command=(step,role)=>({id:o.id,step,role});
   assert.equal((await send('advance',command(0,'delivery'),true)).status,409);
   assert.equal((await send('advance',command(0,'restaurant'))).status,403);
   for(const step of pickup?[0,1,2]:[0,1,2,3]){
     const result=await send('advance',command(step,pickup||step<2?'restaurant':'delivery'),true);
     assert.equal(result.data.step,pickup&&step===2?4:step+1);
   }
   assert.equal((await send('cancel',{id:o.id,step:4})).status,409);
 }
});
function mockGateway(){
 let capture='authorized',amount=31600,num=0;
 const transport=async(url,opts)=>{
    if(url.endsWith('/orders')){
      const order=JSON.parse(opts.body);assert.equal(order.amount,31600);
      return Response.json({...order,id:'order_Mock'+(++num)});
    }
    return Response.json({id:'pay_Mock'+num,order_id:'order_Mock'+num,currency:'INR',amount,status:capture,captured:capture==='captured',method:'upi',amount_refunded:0});
 };
 return {transport,paid(){capture='captured'},setAmount(n){amount=n}};
}
const testKeys={RAZORPAY_KEY_ID:'rzp_test_mock',RAZORPAY_KEY_SECRET:key,RAZORPAY_WEBHOOK_SECRET:webhook};
test('Mock provider, signed callback, captured amount, idempotent verification',async t=>{
 const gateway=mockGateway(),{send}=await fixture(t,testKeys,gateway.transport);
 const {data:o}=await send('orders',sample({method:'online'}));
 assert.equal(o.status,'pending');
 assert.equal((await send('advance',{id:o.id,step:0,role:'restaurant'},true)).status,409);
 const data={id:o.id,razorpay_order_id:o.gateway,razorpay_payment_id:'pay_Mock1'};
 assert.equal((await send('verify',data)).status,403);
 data.razorpay_signature=mac(key,o.gateway+'|pay_Mock1');
 assert.equal((await send('verify',data)).status,409);
 gateway.paid();gateway.setAmount(1);assert.equal((await send('verify',data)).status,409);
 gateway.setAmount(31600);
 for(let i=0;i<2;i++){
   const {data:r}=await send('verify',data);
   assert.equal(r.status,'paid');assert.equal(r.method,'upi');
 }
 assert.equal((await send('cancel',{id:o.id,step:0})).status,409);
});
test('Mock signed webhook recovers a closed checkout without exposing merchant secrets',async t=>{
 const gateway=mockGateway(),{send,config}=await fixture(t,testKeys,gateway.transport);
 assert.ok(!JSON.stringify(config).includes(key));assert.ok(!JSON.stringify(config).includes(staff));
 const {data:o}=await send('orders',sample({method:'online'}));
 const event={event:'payment.captured',payload:{payment:{entity:{order_id:o.gateway,id:'pay_Mock1'}}}};
 assert.equal((await send('webhook',event)).status,403);
 gateway.paid();
 const headers={'x-razorpay-signature':mac(webhook,JSON.stringify(event))};
 for(let i=0;i<2;i++)assert.equal((await send('webhook',event,false,headers)).status,200);
 assert.equal((await send('orders')).data[0].status,'paid');
});
test('Receipt templates for all seven preview choices',()=>{
 const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
 const page={innerHTML:''};
 const c=vm.createContext({document:{getElementById:()=>page,documentElement:{dataset:{}}},crypto:globalThis.crypto,Food:require('../public/data/pricing'),brands,menuItems:menu});
 for(const file of ['icons','core','orders']){
   vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../public/js/'+file+'.js'),'utf8'),c);
 }
 for(const method of Object.keys(methods).filter(k=>k!=='online')){
   c.o=quote(basket,menu,'BITE20');c.info={...info,notes:'a',name:'<test>'};c.method=method;
   vm.runInContext('printBill(demoOrder(o,info,method))',c);
   assert.match(page.innerHTML,/SAMPLE BILL/);assert.match(page.innerHTML,/₹316/);
   assert.match(page.innerHTML,/&lt;test&gt;/);assert.doesNotMatch(page.innerHTML,/<test>/);
 }
});
