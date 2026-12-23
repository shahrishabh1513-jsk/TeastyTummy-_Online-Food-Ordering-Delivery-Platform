'use strict';
const crypto = require('node:crypto');
const {methods}=require('../public/data/pricing');
function matches(x,y){
  if(typeof x!=='string'||typeof y!=='string'||!x||!y)return false;
  const a=Buffer.from(x),b=Buffer.from(y);
  return a.length===b.length && crypto.timingSafeEqual(a,b);
}
function signer(secret,message){
  return crypto.createHmac('sha256',secret).update(message).digest('hex');
}
function checkSignature(secret,payload,signature){
  return !!secret && matches(signer(secret,payload),signature);
}
function gateway(env,transport=fetch){
  const credential=Buffer.from(env.RAZORPAY_KEY_ID+':'+env.RAZORPAY_KEY_SECRET).toString('base64');
  async function request(path,body){
    const r=await transport('https://api.razorpay.com/v1/'+path,{
      method:body?'POST':'GET',
      headers:{Authorization:'Basic '+credential,'Content-Type':'application/json'},
      body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(12000)
    });
    if(!r.ok)throw Error('Provider request failed.');
    return r.json();
  }
  return {
    async create(order){
      const data=await request('orders',{receipt:order.id,amount:order.total*100,currency:'INR'});
      if(!/^order_[a-zA-Z0-9]+$/.test(data.id)||data.amount!==order.total*100||data.currency!=='INR')
        throw Error('Invalid provider order.');
      return data.id;
    },
    checkoutSignature(o,body){
      return typeof body.razorpay_payment_id==='string' && /^pay_[A-Za-z0-9]+$/.test(body.razorpay_payment_id) &&
        o.gateway===body.razorpay_order_id && checkSignature(env.RAZORPAY_KEY_SECRET,
         o.gateway+'|'+body.razorpay_payment_id,body.razorpay_signature);
    },
    webhook:(raw,signature)=>checkSignature(env.RAZORPAY_WEBHOOK_SECRET,raw,signature),
    async fetchCapture(o,paymentId){
      if(!/^pay_[a-zA-Z0-9]+$/.test(paymentId))return null;
      const p=await request('payments/'+paymentId);
      if(p.id!==paymentId||p.order_id!==o.gateway||p.currency!=='INR'||p.amount!==o.total*100||
        p.status!=='captured'||p.captured!==true||p.amount_refunded>0)return null;
      return {ref:p.id,method:Object.hasOwn(methods,p.method)&&p.method!=='cash'?p.method:'online'};
    }
  };
}
module.exports={gateway,matches};

