function totals(o){
 return `<div class="totals"><div class="between"><span>Items subtotal</span><b>${price(o.subtotal)}</b></div>
 <div class="between"><span>${o.pickup?'Pickup':'Delivery fee'}</span><b>${o.delivery?price(o.delivery):'Free'}</b></div>
 ${o.discount?`<div class="between saving"><span>Discount · ${esc(o.code)}</span><b>−${price(o.discount)}</b></div>`:''}
 <div class="between grand"><span>Total</span><b>${price(o.total)}</b></div></div>`;
}
function applyCoupon(code){
 code=code.trim().toUpperCase();
 if(!coupons.find(c=>c.code===code)){toast('Enter a valid coupon code.');return}
 if(state.code===code)state.code='';
 else{
   if(count())try{quote(state.cart,foods,code,state.pickup)}catch(e){toast(e.message);return}
   state.code=code;
 }
 persist();requestKey='';render();
 toast(state.code?count()?'Discount applied.':'Offer saved for an eligible cart.':'Offer removed.');
}
function cartPage(){
 const o=bill();
 if(!o){page.innerHTML=empty('Your cart is empty','Browse the menu to find your next meal.');return}
 page.innerHTML=`<div class="wrap inner">${heading('Your cart',findBrand(o.brand).name+' · '+count()+' item'+(count()===1?'':'s'))}
 <div class="layout"><section class="panel"><div class="between"><h2>Order items</h2><button class="textbtn" data-do="clear-cart">Clear cart</button></div>
 ${o.lines.map(l=>`<div class="cart-item">${imgFor(dish(l.id))}<div class="grow"><strong>${esc(l.name)}</strong><small>${price(l.price)} each</small></div>${qty(l)}<b>${price(l.qty*l.price)}</b></div>`).join('')}
 <a class="textbtn" href="#/menu/${o.brand}">${icon('Plus',16)} Add more items</a></section>
 <aside class="panel"><h2>Bill details</h2>
 <div class="switch"><button data-do="type" data-id="delivery" aria-pressed="${!state.pickup}">${icon('Bike')}Delivery</button>
 <button data-do="type" data-id="pickup" aria-pressed="${state.pickup}">${icon('Store')}Pickup</button></div>
 <form id="promo" class="row"><input placeholder="Coupon code" aria-label="Coupon code" maxlength="15" value="${esc(o.code)}" ${o.code?'readonly':''}><button class="textbtn">${o.code?'Remove':'Apply'}</button></form>
 ${state.code&&!o.code?`<p class="tip">${esc(state.code)} is saved but this order does not qualify. <button type="button" class="link" data-do="coupon" data-id="${esc(state.code)}">Remove</button></p>`:''}
 <a class="link" href="#/offers">See available offers</a>${totals(o)}
 <a class="btn wide" href="#/checkout">Continue to checkout</a>
 <small>One restaurant per order. Prices in Indian rupees.</small></aside></div></div>`;
 $('promo').onsubmit=e=>{e.preventDefault();applyCoupon(e.target.querySelector('input').value)};
}
const payIcons={upi:'QrCode',card:'CreditCard',netbanking:'Landmark',wallet:'Wallet',emi:'CalendarDays',paylater:'Clock',cash:'Banknote',online:'ShieldCheck'};
const methodLabel=(key,pickup)=>key==='cash'?(pickup?'Cash at pickup':'Cash on delivery'):methods[key]||'Online';
function checkoutPage(){
  const o=bill();
  if(!o){cartPage();return}
  const methodsHere=isDemo()?Object.keys(methods).filter(m=>m!=='online'):[...(config.online?['online']:[]),...(config.cash?['cash']:[])];
  const sample=isTest()?{name:'Demo customer',phone:'9000000000',address:'12 Sample Street, Near City Park'}:{};
  const data={...sample,...draft};
  const field=(k,title,attrs='')=>`<label>${title}<input name="${k}" value="${esc(data[k])}" required ${attrs}></label>`;
  page.innerHTML=`<div class="wrap inner">${heading('Checkout',findBrand(o.brand).name+' · '+(o.pickup?'Pickup':'Delivery'))}
  ${isTest()?`<p class="alert">${icon('Info')} ${isDemo()?'Demo checkout. Use the sample details below. No real charges or deliveries.':'Test mode. Only use test payment details and the sample delivery address.'}</p>`:''}
  <form class="layout" id="checkout"><div>
    <section class="panel"><div class="between"><h2>${o.pickup?'Pickup details':'Delivery details'}</h2><button class="textbtn" type="button" data-do="location">${icon('MapPin',15)}${esc(state.city)}</button></div>
    <div class="fields">${field('name','Name','maxlength="70" minlength="2" autocomplete="name"') }
    ${field('phone','Mobile number','inputmode="tel" pattern="[6-9][0-9]{9}" maxlength="10" placeholder="10 digits" autocomplete="tel-national"')}</div>
    ${o.pickup?`<p>Collect from ${findBrand(o.brand).name}, ${esc(config.pickupAddress||state.city)} when marked ready.</p>`:`<label>House, street and landmark<input name="address" required minlength="8" maxlength="250" autocomplete="street-address" value="${esc(data.address)}"></label>
    <div class="fields"><label>City<input value="${esc(state.city)}" readonly></label><label>PIN code<input required inputmode="numeric" name="pin" pattern="[1-9][0-9]{5}" maxlength="6" value="${esc(data.pin??config.locations.find(([city])=>city===state.city)?.[1])}"></label></div>`}
    <label>Instructions (optional)<input name="notes" maxlength="200" placeholder="For example, less spicy" value="${esc(data.notes)}"></label></section>
    <section class="panel"><h2>Payment method</h2>
     <div class="pay-options">${methodsHere.map((m,n)=>`<label><input type="radio" name="method" value="${m}" ${data.method===m||!data.method&&!n?'checked':''} required>${icon(payIcons[m])} ${methodLabel(m,o.pickup)}</label>`).join('')}</div>
    <p class="tip">${isDemo()?'Choose a method to preview it. No banking details are needed.':config.online?'Razorpay displays the UPI, card, net banking, wallet, EMI and pay-later options enabled for your order.':'Pay the agreed total in cash at handover.'}</p></section>
    </div>
    <aside class="panel"><div class="between"><h2>Your order</h2><a href="#/cart" class="textbtn">Edit</a></div>
    ${o.lines.map(l=>`<div class="between mini-line"><span>${l.qty} × ${esc(l.name)}</span><strong>${price(l.price*l.qty)}</strong></div>`).join('')}
    ${totals(o)}<p class="error" id="pay-error" role="alert"></p>
    <button type="submit" id="place" class="btn wide">${icon('ShoppingBag')} ${isDemo()?'Place demo order':isTest()?'Test checkout':'Confirm order'} · ${price(o.total)}</button>
    <small>${isTest()?'No money will be collected.':'Confirm your phone and address before placing the order.'}</small></aside>
  </form></div>`;
  $('checkout').oninput=e=>{draft=Object.fromEntries(new FormData(e.currentTarget));requestKey=''};
  $('checkout').onsubmit=checkout;
}
function remember(o){
  state.orders=[o,...state.orders.filter(x=>x.id!==o.id)];persist();
}
function complete(o){
  state.cart={};state.code='';draft={};requestKey='';remember(o);navigate('order/'+o.id);
}
function demoOrder(o,info,method){
 const id='TT-'+uid().slice(0,10).toUpperCase();
 return {...o,info,method,id,created:Date.now(),updated:Date.now(),step:0,mode:'demo',status:method==='cash'?'cash':'simulated',ref:method==='cash'?'':'DEMO-'+id.slice(3)};
}
async function checkout(e){
 e.preventDefault();if(busy)return;
 busy=true;
 const btn=$('place'),msg=$('pay-error');btn.disabled=true;msg.textContent='';
 try{
  const form=Object.fromEntries(new FormData(e.target)),info=validate({...form,city:state.city},state.pickup);
  const o=bill();
  if(isDemo()){complete(demoOrder(o,info,form.method));return}
  requestKey ||= uid();
  const data=await api('orders',{cart:state.cart,pickup:state.pickup,code:o.code,info,method:form.method,key:requestKey,total:o.total});
  if(data.status==='pending'){
    remember(data);await startPayment(data,true);
  }else complete(data);
 }catch(err){msg.textContent=err.message;toast(err.message);if(!msg.isConnected)refreshOrders()}
 finally{busy=false;btn.disabled=false}
}
async function startPayment(o,fromCart=false){
 if(isDemo()||!config.online||o.status!=='pending')return;
 if(!window.Razorpay)await new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='https://checkout.razorpay.com/v1/checkout.js';
   script.onload=resolve;
   script.onerror=()=>reject(Error('Checkout could not load. Retry from My orders.'));
   document.head.append(script);
 });
 await new Promise((resolve,reject)=>{
  const checkout=new window.Razorpay({
    key:config.keyId,amount:o.total*100,currency:'INR',name:'teastytummy',description:findBrand(o.brand).name+' · '+o.id,
    order_id:o.gateway,prefill:config.mode==='live'?{name:o.info.name,contact:'+91'+o.info.phone}:{},theme:{color:'#103e30'},
    modal:{ondismiss(){toast('Checkout closed. Resume payment in My orders.');navigate('orders');resolve()}},
    handler:async result=>{
     try{
      const updated=await api('verify',{id:o.id,...result});
      remember(updated);
      if(updated.status==='paid'&&orderMatchesCart(o))complete(updated);
      else navigate('order/'+o.id);
      resolve();
     }catch(error){navigate('orders');reject(Error('Waiting for confirmation. Check My orders before paying again.'))}
    }
  });
  checkout.open();
 });
}
function orderMatchesCart(o){const current=bill();return current&&current.total===o.total&&current.pickup===o.pickup&&JSON.stringify(current.lines)===JSON.stringify(o.lines)}
function stateName(o){
 if(o.status==='pending')return 'Payment pending';
 if(o.step===-1)return 'Cancelled';
 return o.pickup&&o.step===4?'Collected':stages[o.step];
}
function paymentState(o){
 if(o.step===-1)return 'Cancelled';
 if(o.status==='pending')return 'Awaiting payment';
 if(o.status==='simulated')return 'Simulated payment';
 if(o.status==='paid')return o.mode==='live'?'Paid':'Test payment';
 return o.step===4?(o.mode==='live'?'Cash received':'Simulated cash'):'Cash due';
}
function progress(o){
 if(o.step<0||o.status==='pending')return '';
 return `<ol class="progress">${stages.map((stage,n)=>o.pickup&&n===3?'':`<li class="${n<=o.step?'done':''}"><span>${icon(n<=o.step?'Check':['ReceiptText','ChefHat','ShoppingBag','Bike','House'][n],17)}</span>${o.pickup&&n===4?'Collected':stage}</li>`).join('')}</ol>`;
}
function printBill(o){
  if(!o){page.innerHTML=empty('Bill not found','Open a previous order on this device.','orders','My orders');return}
  page.innerHTML=`<div class="wrap inner narrow receipt-view">
  <div class="between print-actions"><a class="textbtn" href="#/orders">My orders</a><button class="btn" data-do="print">${icon('Printer')} Print / Save PDF</button></div>
  <article id="receipt" class="panel"><div class="between receipt-logo">${logo}<strong>${o.mode==='live'?'Order bill':'SAMPLE BILL'}</strong></div>
  <h2>${esc(findBrand(o.brand)?.name)}</h2><p>${esc(o.id)} · ${timeText(o.created)}</p>
  <div class="receipt-info"><div><b>${o.pickup?'Pickup':'Delivery'}</b><p>${esc(o.info.name)} · ${esc(o.info.phone)}</p><p>${esc(o.pickup?o.pickupAddress||'Pickup point':o.info.address)}, ${esc(o.info.city)} ${esc(o.info.pin)}</p></div>
  <div><b>${methodLabel(o.method,o.pickup)}</b><p>${paymentState(o)} · ${stateName(o)}</p>${o.ref?`<small>Ref. ${esc(o.ref)}</small>`:''}</div></div>
  <table><thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr></thead><tbody>
   ${o.lines.map(l=>`<tr><td>${esc(l.name)}</td><td>${l.qty}</td><td>${price(l.price)}</td><td>${price(l.price*l.qty)}</td></tr>`).join('')}</tbody></table>
  ${totals(o)}
  <p class="note">${o.mode==='live'?'Order summary only. Contact the restaurant for a tax invoice.':'Demo order. No real payment or delivery. This is not a tax invoice.'}</p>
  ${o.contact?`<p>Order support · ${esc(o.contact)}</p>`:''}</article></div>`;
  document.title='teastytummy-bill-'+o.id;
}
function orderView(o,role='customer'){
 const customer=role==='customer',pending=o.status==='pending',cancellable=!pending&&o.step===0&&(o.status==='cash'||isDemo());
 const stepLabels=['Start preparing','Mark ready',o.pickup?'Confirm collection':'Confirm pickup','Confirm delivery'];
 const mayAdvance=!pending&&o.step>=0&&o.step<4&&(role==='restaurant'?(o.step<2||o.step===2&&o.pickup):role==='delivery'?!o.pickup&&o.step>=2:false);
 const brand=findBrand(o.brand);
 return `<article class="panel order-card">
   <div class="between"><div><h2>${esc(brand?.name)}</h2><small>${esc(o.id)} · ${timeText(o.created)}</small></div><span class="tag">${stateName(o)}</span></div>
   <p class="order-lines">${o.lines.map(l=>`${l.qty} × ${esc(l.name)}`).join(' · ')}</p>
   <div class="between"><span>${methodLabel(o.method,o.pickup)} · ${paymentState(o)}</span><b>${price(o.total)}</b></div>
   ${progress(o)}
   <p class="tip">${o.pickup?'Pickup at '+esc(o.pickupAddress||brand?.name):esc(o.info.address)+','} ${esc(o.info.city)} ${esc(o.info.pin)}</p>
   ${!customer?`<p>${esc(o.info.name)} · ${esc(o.info.phone)}</p>`:''}
   ${o.info.notes?`<p>Instructions · ${esc(o.info.notes)}</p>`:''}
   <div class="actions">
    ${customer?`<a class="btn muted" href="#/bill/${o.id}">${icon('Printer',17)} View bill</a>
      ${pending?`<button class="btn" data-do="pay" data-id="${o.id}">Resume payment</button>`:`<button class="textbtn" data-do="reorder" data-id="${o.id}">Reorder</button>`}
      ${cancellable?`<button class="dangerlink" data-do="cancel" data-id="${o.id}">Cancel order</button>`:''}
      ${isDemo()&&o.step>=0&&o.step<4?`<button class="textbtn" data-do="simulate" data-id="${o.id}">Simulate next step</button>`:''}
      ${o.step===4?`<button class="textbtn" data-do="rate" data-id="${o.id}">${state.ratings[o.id]?'Your rating · '+Number(state.ratings[o.id])+'/5':'Rate order'}</button>`:''}`:''}
   ${mayAdvance?`<button class="btn" data-do="advance" data-id="${o.id}">${stepLabels[o.step]}${(o.step===3||o.pickup&&o.step===2)&&o.status==='cash'?' & cash received':''}</button>`:''}
   </div></article>`;
}
function ordersPage(id){
 const orders=id?state.orders.filter(o=>o.id===id):state.orders;
 page.innerHTML=`<div class="wrap narrow inner"><div class="between">${heading(id?'Track order':'My orders',isDemo()?'Simulated progress · Saved in this browser':'Guest orders on this device')}
 ${id?'<a class="textbtn" href="#/orders">View all</a>':serverMode?'<button class="textbtn" data-do="refresh">Refresh</button>':''}</div>
 ${orders.map(o=>orderView(o)).join('')||empty('No orders here yet','Choose a dish and place your first order.')}
 ${isDemo()&&orders.length?'<button class="link" data-do="reset-demo">Clear demo order history</button>':''}
 ${config.contact?`<p>Order support · ${esc(config.contact)}</p>`:''}</div>`;
}
function staffPage(role){
 const title={admin:'Order overview',restaurant:'Kitchen queue',delivery:'Delivery queue'}[role];
 if(serverMode&&!staffKey){
   page.innerHTML=`<div class="wrap narrow inner">${heading(title,'Staff access only')}<form class="panel" id="staff"><label>Staff access key<input type="password" name="token" autocomplete="off" required></label><button class="btn">Sign in</button><p class="error" id="autherr"></p></form></div>`;
   $('staff').onsubmit=async e=>{
    e.preventDefault();staffKey=new FormData(e.target).get('token').trim();
    try{staffOrders=await api('staff',null,true);render()}catch(err){staffKey='';$('autherr').textContent=err.message}
   };return;
 }
 const all=isDemo()?state.orders:staffOrders;
 const orders=all.filter(o=>role==='admin'||(o.status!=='pending'&&o.step>=0&&o.step<4&&(role==='restaurant'?o.step<2||(o.pickup&&o.step===2):!o.pickup&&o.step>=2)));
 const delivered=all.filter(o=>o.step===4);
 page.innerHTML=`<div class="wrap narrow inner">${heading(title,isDemo()?'Demo workspace · This browser':'Staff workspace')}
 <div class="actions stafflinks"><a href="#/restaurant">Restaurant</a><a href="#/delivery">Delivery</a><a href="#/admin">Admin</a>${serverMode?'<button data-do="refresh">Refresh</button><button data-do="logout">Sign out</button>':''}</div>
 ${role==='admin'?`<div class="three stats">${[['Orders',all.length],['Completed',delivered.length],['Completed value',price(delivered.reduce((s,o)=>s+o.total,0))]].map(([t,v])=>`<div class="panel"><small>${t}</small><b>${v}</b></div>`).join('')}</div>`:''}
 ${orders.map(o=>orderView(o,role)).join('')||empty('All caught up','New orders will appear here.')}</div>`;
}
async function refreshOrders(){
 if(!serverMode)return;
 if(['restaurant','delivery','admin'].includes(active)){
  if(staffKey)staffOrders=await api('staff',null,true);
 }else state.orders=await api('orders');
}
async function updateOrder(id,cancel=false){
 const o=(isDemo()||cancel?state.orders:staffOrders).find(x=>x.id===id);
 if(!o)return;
 if(cancel&&!confirm('Cancel this order?'))return;
 if(isDemo()){
   if(cancel&&o.step!==0||!cancel&&(o.step<0||o.step>=4))return;
   o.step=cancel?-1:nextStep(o);o.updated=Date.now();persist();
 }else{
   await api(cancel?'cancel':'advance',{id,step:o.step,role:active},!cancel);
   await refreshOrders();
 }
 render();
}
