'use strict';
const $=id=>document.getElementById(id);
const page=$('main'),dialog=$('modal');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(key,s=19)=>`<svg width="${s}" height="${s}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">${icons[key]||''}</svg>`;
const price=n=>'₹'+Number(n).toLocaleString('en-IN');
const timeText=n=>new Date(n).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'})+' IST';
const findBrand=slug=>brands.find(b=>b.slug===slug), dish=id=>menuItems.find(i=>i.id===id);
const logo='<img class="wordmark" src="assets/images/brand/teastytummy.png" alt="teastytummy">';
const {quote,coupons,validate,methods,stages,nextStep}=Food;
const serverMode=document.documentElement.dataset.service==='on';
const locations=[['Bharuch','392001'],['Vadodara','390001'],['Surat','395001'],['Ahmedabad','380001'],['Ankleshwar','393001'],['Gandhinagar','382010']];
const localDefault={cart:{},saved:[],orders:[],city:'Bharuch',code:'',pickup:false,ratings:{}};
let config={mode:'demo',online:false,cash:true,brands:brands.map(b=>b.slug),locations,contact:''};
let state={...localDefault},storageOk=true,staffKey='',staffOrders=[],draft={},active='home',selectedId='',requestKey='',busy=false;
let available=brands, foods=menuItems;
function load(){
  try{
    state={...localDefault,...JSON.parse(localStorage.getItem('tt-'+config.mode+'-5')||'{}')};
    state.cart=Object.fromEntries(Object.entries(state.cart).filter(([k,v])=>foods.some(i=>i.id===k)&&Number.isInteger(v)&&v>0&&v<=20));
    if(!Object.keys(state.cart).length)state.cart={};
    else try{quote(state.cart,foods)}catch{state.cart={};state.code=''}
    if(!config.locations.some(([city])=>city===state.city))state.city=config.locations[0][0];
    if(serverMode||!Array.isArray(state.orders))state.orders=[];
    state.saved=state.saved.filter(k=>available.some(b=>b.slug===k));
  }catch{storageOk=false;state={...localDefault}}
}
function persist(){
  try{localStorage.setItem('tt-'+config.mode+'-5',JSON.stringify({...state,orders:serverMode?[]:state.orders.slice(0,80)}))}
  catch{storageOk=false;toast('Browser storage unavailable. Keep this tab open.')}
}
const isDemo=()=>config.mode==='demo';
const isTest=()=>config.mode!=='live';
const count=()=>Object.values(state.cart).reduce((n,v)=>n+v,0);
const current=()=>location.hash.replace(/^#\//,'').split('?')[0].split('/');
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
const photo=(num,extra='')=>`<span class="photo ${extra}" aria-hidden="true" style="--sheet:url('../assets/food/sheet${num>15?2:1}.webp');--px:${num%4*100/3}%;--py:${Math.floor((num%16)/4)*100/3}%"></span>`;
const veg=`<i class="veg" aria-label="Vegetarian"></i>`;
const imgFor=(it)=>it.image?`<img class="photo" src="assets/images/food/${it.brand}/${esc(it.image)}" alt="">`:photo(it.tile);
const toggleMark=brand=>`<button class="circle save ${state.saved.includes(brand.slug)?'liked':''}" aria-label="Save ${esc(brand.name)}" title="Favourite" aria-pressed="${state.saved.includes(brand.slug)}" data-do="save" data-id="${brand.slug}">${icon('Heart',19)}</button>`;
function toast(text){
  const el=$('toast');el.textContent=text;el.classList.add('show');
  clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove('show'),3500);
}
function popup(title,content){
  dialog.innerHTML=`<div class="modal-head"><h2 id="modal-title">${esc(title)}</h2><button class="circle" data-do="close" aria-label="Close">${icon('X')}</button></div>${content}`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
function closePop(){if(dialog.open)dialog.close()}
function navigate(link){
  closePop();
  if(location.hash==='#/'+link){render();window.scrollTo(0,0)}
  else location.hash='#/'+link;
}
function empty(title,subtitle,link='menu',label='Explore menu'){
  return `<div class="empty">${icon('ShoppingBasket',48)}<h2>${esc(title)}</h2><p>${esc(subtitle)}</p><a class="btn" href="#/${link}">${label}</a></div>`;
}
function heading(title,sub='',label=''){
  return `<div class="heading">${label?`<div class="eyebrow">${esc(label)}</div>`:''}<h1>${esc(title)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>`;
}
const sectionHead=(title,extra='')=>`<div class="section-head"><h2>${esc(title)}</h2>${extra}</div>`;
const rows=[['home','Home','House'],['menu','Menu','Utensils'],['offers','Offers','BadgePercent'],['orders','My orders','ReceiptText']];
function nav(){
  const isOn=key=>active===key||key==='menu'&&active==='restaurants'||key==='orders'&&['order','bill'].includes(active);
  const navlink=([key,title,ic],mobile=false)=>`<a class="${isOn(key)?'active':''}" href="#/${key}">${mobile||['orders','offers','saved'].includes(key)?icon(ic,mobile?21:18):''}${title}</a>`;
  $('top').innerHTML=`<div class="wrap bar"><a href="#/home" class="logo">${logo}</a><button class="city" data-do="location">${icon('MapPin',19)}<span>${esc(state.city)}</span>${icon('ChevronDown',15)}</button>
  <nav>${rows.map(r=>navlink(r)).join('')}</nav>
  <div class="endnav"><a class="topheart ${active==='saved'?'liked':''}" href="#/saved" aria-label="Favourites">${icon('Heart',22)}</a>
  <a class="btn cart-btn" title="Open cart" href="#/cart">${icon('ShoppingBag',19)}<span>Cart</span><b id="cc">${count()}</b></a></div></div>`;
  $('mobile').innerHTML=`<nav>${[rows[0],rows[1],rows[2],['saved','Saved','Heart'],rows[3]].map(r=>navlink(r,true)).join('')}</nav>`;
}
function footer(){
  $('footer').innerHTML=`<div class="wrap"><div class="footgrid">
    <div><a class="logo" href="#/home">${logo}</a><p>From morning chai to a late-night scoop. Find vegetarian food you love in one place.</p></div>
    <div><strong>Explore</strong><a href="#/menu">Full menu</a><a href="#/restaurants">Restaurants</a><a href="#/offers">Offers</a><a href="#/saved">Favourites</a></div>
    <div><strong>Help & info</strong><a href="#/about">About us</a><a href="#/help">Help & FAQs</a><a href="#/orders">Orders & bills</a><a href="#/privacy">Privacy & terms</a></div>
    <div><strong>${isDemo()?'Demo dashboards':'Team access'}</strong><a href="#/restaurant">Restaurant</a><a href="#/delivery">Delivery partner</a><a href="#/admin">Admin</a></div>
    <div class="credit"><strong>Designed & developed by</strong><a href="https://github.com/shahrishabh1513-jsk" target="_blank" rel="noopener noreferrer" aria-label="Rishabh Shah on GitHub"><img src="assets/images/brand/rishabh-shah.webp" alt="Rishabh Shah"></a></div></div>
    <div class="legal"><span>© ${new Date().getFullYear()} teastytummy · Rishabh Shah. All rights reserved.</span>
    <span>${isTest()?'Portfolio demo · No real orders or charges. Brand names belong to their owners.':'Illustrative photos. Check ingredients with the restaurant.'}</span></div></div>`;
}
function locationDialog(){
 popup('Choose your city',`<p>${isTest()?'Preview a delivery address. All menus here are illustrative.':'Choose a delivery area for checkout.'}</p><div class="cities">${config.locations.map(([name,pin])=>`<button class="option ${state.city===name?'selected':''}" data-do="city" data-id="${esc(name)}">${icon('MapPin')}${esc(name)} <small>${esc(pin)}</small></button>`).join('')}</div>`);
}
async function api(route,body,staff=false){
  const response=await fetch('/api/'+route,{method:body?'POST':'GET',cache:'no-store',headers:{...(body?{'Content-Type':'application/json'}:{}),...(staff?{Authorization:'Bearer '+staffKey}:{})},body:body?JSON.stringify(body):undefined});
  let data;
  try{data=await response.json()}catch{throw Error('Unable to reach the order service. Please retry.')}
  if(!response.ok)throw Error(data.error||'Please try again later.');
  return data;
}
function qty(i){
  const n=state.cart[i.id]||0;
  return `<div class="counter" data-count="${i.id}">${n?`<div class="stepper"><button aria-label="Remove one ${esc(i.name)}" data-do="minus" data-id="${i.id}">${icon('Minus',15)}</button><b>${n}</b><button aria-label="Add one ${esc(i.name)}" data-do="add" data-id="${i.id}">${icon('Plus',15)}</button></div>`:`<button class="add" data-do="add" data-id="${i.id}" aria-label="Add ${esc(i.name)}">Add ${icon('Plus',16)}</button>`}</div>`;
}
function bill(){
  if(!count())return null;
  try{return quote(state.cart,foods,state.code,state.pickup)}catch{
    return quote(state.cart,foods,'',state.pickup)
  }
}
function changeCart(id,delta,replace=false){
  const item=dish(id); if(!item)return;
  if(replace){state.cart={};state.code='';closePop()}
  const prev=dish(Object.keys(state.cart)[0]);
  if(prev&&prev.brand!==item.brand){
    popup('Switch restaurants?',`<p>Your cart has items from ${esc(findBrand(prev.brand).name)}. Start a fresh order from ${esc(findBrand(item.brand).name)}?</p><div class="actions"><button class="btn muted" data-do="close">Keep cart</button><button class="btn" data-do="replace" data-id="${id}">Replace cart</button></div>`);return;
  }
  const next={...state.cart},n=(next[id]||0)+delta;
  if(n>0)next[id]=n;else delete next[id];
  try{if(Object.keys(next).length)quote(next,foods)}catch(e){toast(e.message);return}
  state.cart=next;requestKey='';if(!count())state.code='';persist();
  if(['cart','checkout'].includes(active))render();
  else{
    document.querySelectorAll('[data-count]').forEach(el=>el.outerHTML=qty(dish(el.dataset.count)));
    $('cc').textContent=count();
    if(delta>0)toast(item.name+' added to cart');
  }
}
