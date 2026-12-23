const views={
 home:homePage,restaurants:()=>catalogue(),menu:slug=>catalogue(slug),saved:()=>catalogue('',true),offers:offersPage,
 cart:cartPage,checkout:checkoutPage,orders:()=>ordersPage(),order:id=>ordersPage(id),bill:id=>printBill(state.orders.find(o=>o.id===id)),
 restaurant:()=>staffPage('restaurant'),delivery:()=>staffPage('delivery'),admin:()=>staffPage('admin'),
 about:infoPage,help:infoPage,privacy:infoPage
};
function render(){
  const [route,id]=current();active=Object.hasOwn(views,route)?route:'home';
  selectedId=id;nav();footer();
  document.title=(active==='home'?'Vegetarian food delivery':active[0].toUpperCase()+active.slice(1))+' | teastytummy';
  views[active](id);
}
const tracked=()=>['admin','delivery','restaurant','orders','order','bill'].includes(active);
async function visit(){
  closePop();render();window.scrollTo(0,0);
  if(serverMode&&tracked())try{await refreshOrders();if(tracked())render()}catch(e){toast(e.message)}
}
function reOrder(id){
  const old=state.orders.find(o=>o.id===id);
  if(!old||!old.lines.every(l=>foods.some(i=>i.id===l.id)))return toast('Some items are no longer available.');
  if(count()&&!confirm('Replace your current cart with this order?'))return;
  state.cart=Object.fromEntries(old.lines.map(l=>[l.id,l.qty]));state.pickup=old.pickup;state.code='';requestKey='';persist();navigate('cart');
}
document.addEventListener('click',async e=>{
 const btn=e.target.closest('[data-do]');
 if($('suggestions')&&!e.target.closest('.hero-search'))$('suggestions').hidden=true;
 if(e.target===dialog)closePop();
 if(!btn)return;
 const {do:cmd,id}=btn.dataset;
 try{
  switch(cmd){
    case 'close':closePop();break;
    case 'location':locationDialog();break;
    case 'city':state.city=id;delete draft.pin;requestKey='';persist();closePop();render();break;
    case 'feature':featured=+id;showFeature();break;
    case 'prev':case 'next':{
      const track=$('categories'),dir=cmd==='prev'?-1:1;
      if(track.scrollWidth<=track.clientWidth+2){
        if(dir===1)track.append(track.firstElementChild);else track.prepend(track.lastElementChild);
      }else{
       const last=track.scrollWidth-track.clientWidth;
       const x=dir===1&&track.scrollLeft>=last-3?0:dir===-1&&track.scrollLeft<=2?last:track.scrollLeft+dir*track.clientWidth*.7;
       track.scrollTo({left:x,behavior:'smooth'});
      }break
    }
    case 'detail':if($('suggestions'))$('suggestions').hidden=true;details(dish(id));break;
    case 'save':{
      const on=state.saved.includes(id);state.saved=on?state.saved.filter(k=>k!==id):state.saved.concat(id);persist();
      if(active==='saved')catalogue('',true);else{btn.classList.toggle('liked',!on);btn.setAttribute('aria-pressed',!on)}
      toast(on?'Removed from favourites':'Saved to favourites');break;
    }
    case 'add':case 'minus':case 'replace':changeCart(id,cmd==='minus'?-1:1,cmd==='replace');break;
    case 'coupon':applyCoupon(id);break;
    case 'clear-cart':if(confirm('Remove all items from your cart?')){state.cart={};state.code='';requestKey='';persist();render()}break;
    case 'type':state.pickup=id==='pickup';requestKey='';persist();render();break;
    case 'reorder':reOrder(id);break;
    case 'print':window.print();break;
    case 'cancel':case 'simulate':case 'advance':btn.disabled=true;await updateOrder(id,cmd==='cancel');break;
    case 'rate':popup('Rate your order',`<p>Saved privately on this device.</p><div class="row rates">${[1,2,3,4,5].map(n=>`<button class="circle" data-do="rate-save" data-value="${n}" data-id="${id}" aria-label="${n} stars">${n} ${icon('Star',15)}</button>`).join('')}</div>`);break;
    case 'rate-save':state.ratings[id]=Number(btn.dataset.value);persist();closePop();render();toast('Rating saved.');break;
    case 'logout':staffKey='';staffOrders=[];render();break;
    case 'reset-demo':if(isDemo()&&confirm('Delete demo orders and ratings from this browser?')){state.ratings={};state.orders=[];persist();render()}break;
    case 'refresh':await refreshOrders();render();toast('Orders updated.');break;
    case 'pay':{
      if(busy)return;busy=true;
      try{await refreshOrders();const o=state.orders.find(o=>o.id===id);if(o?.status==='pending')await startPayment(o);else render()}finally{busy=false}
      break
    }
  }
 }catch(err){toast(err.message)}finally{btn.disabled=false}
});
window.addEventListener('hashchange',visit);
document.querySelector('.skip').onclick=e=>{e.preventDefault();page.focus()};
async function boot(){
  if(serverMode){
    try{config=await api('config')}
    catch{page.innerHTML='<div class="empty"><h1>Ordering is temporarily unavailable</h1><p>Refresh to reconnect to the order service.</p></div>';return}
    available=brands.filter(b=>config.brands.includes(b.slug));
    foods=menuItems.filter(i=>config.brands.includes(i.brand));
  }
  load();
  await visit();
  if(serverMode)setInterval(async()=>{
    if(!tracked()||active==='bill'||dialog.open||busy||document.hidden)return;
    const before=JSON.stringify([staffOrders,state.orders]);
    try{await refreshOrders();if(tracked()&&before!==JSON.stringify([staffOrders,state.orders]))render()}catch{}
  },15000);
}
boot();
