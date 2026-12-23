// Shared by the cart, receipt and Node order service. Prices are whole INR.
(function(root){
  const coupons = [
    {code:'BITE20',title:'20% off',note:'Save up to ₹100 on orders of ₹249 or more.',min:249},
    {code:'FREEDEL',title:'Free delivery',note:'Skip the ₹30 delivery fee on orders of ₹149 or more.',min:149},
    {code:'FEAST75',title:'₹75 off',note:'Get ₹75 off a basket of ₹399 or more.',min:399}
  ];
  function quote(cart,menu,code='',pickup=false){
    if(!cart || Array.isArray(cart)||typeof cart!=='object') throw Error('Invalid cart.');
    const entries=Object.entries(cart);
    if(!entries.length||entries.length>35)throw Error('Choose 1 to 35 different dishes.');
    const lines=entries.map(([id,qty])=>{
      const item=menu.find(d=>d.id===id);
      if(!item||!Number.isSafeInteger(qty)||qty<1||qty>20)throw Error('Check the dishes and quantities in your cart.');
      return {id,qty,price:item.price,name:item.name,brand:item.brand};
    });
    const brand=lines[0].brand;
    if(lines.some(l=>l.brand!==brand))throw Error('Choose one restaurant per order.');
    const subtotal=lines.reduce((s,i)=>s+i.qty*i.price,0);
    const delivery=pickup?0:30;
    let discount=0;
    if(code){
      const offer=coupons.find(c=>c.code===code);
      if(!offer)throw Error('Check the coupon code.');
      if(subtotal<offer.min)throw Error('Add ₹'+(offer.min-subtotal)+' more for '+code+'.');
      if(code==='FREEDEL'&&pickup)throw Error('Free delivery only applies to delivery orders.');
      discount=code==='BITE20'?Math.min(100,Math.round(subtotal*.2)):code==='FREEDEL'?delivery:75;
    }
    return {lines,brand,subtotal,delivery,discount,code,pickup,total:subtotal+delivery-discount};
  }
  const methods={upi:'UPI',card:'Credit or debit card',netbanking:'Net banking',wallet:'Wallet',emi:'EMI',paylater:'Pay later',cash:'Cash',online:'Online'};
  const stages=['Placed','Preparing','Ready','Out for delivery','Delivered'];
  function nextStep(order){return order.pickup&&order.step===2?4:order.step+1}
  function validate(info,pickup){
    if(!info||typeof info!=='object') throw Error('Enter contact details.');
    const clean={};
    for(const k of ['name','phone','address','city','pin','notes']){
      clean[k]=String(info[k]||'').trim();
      if(clean[k].length>({name:70,phone:10,address:250,city:60,pin:6,notes:200}[k]))throw Error('Check your '+k+'.');
    }
    if(clean.name.length<2 || !/^[6-9][0-9]{9}$/.test(clean.phone)) throw Error('Enter your name and a 10-digit Indian mobile number.');
    if(!pickup && (clean.address.length<8 || !/^[1-9][0-9]{5}$/.test(clean.pin)))throw Error('Provide a full address with a six-digit PIN code.');
    if(!clean.city) throw Error('Select your city.');
    if(pickup){clean.address='';clean.pin=''}
    return clean;
  }
  const api={quote,coupons,methods,stages,nextStep,validate};
  if(typeof module!=='undefined')module.exports=api; else root.Food=api;
})(globalThis);
