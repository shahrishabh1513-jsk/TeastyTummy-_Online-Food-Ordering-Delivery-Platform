const cuisines=['Pizza','Burgers','Biryani','Dosa','Sandwiches','Noodles','Coffee','Ice cream'];
const matchers=[/pizza|margherita|peppy paneer|farmhouse|mexican green wave|veggie paradise/i,/burger|whopper|mcveggie|mcaloo|mcspicy|paneer king/i,/biryani|pulav/i,/dosa|uttapam/i,/sandwich|toast| sub\b/i,/noodle|chowmein/i,/cappuccino|latte|mocha|coffee|americano|frappuccino/i,/ice cream|krunch|sundae/i];
const categoryMatch=(d,n)=>matchers[n].test(d.name+' '+d.section) || [
  [0,7,9],[1],[23],[13],[2,25],[14],[5],[11]
][n]?.includes(d.tile);
const catImg=n=>`<span class="cat-pic" style="--cx:${n%4*100/3}%;--cy:${n>3?100:0}%"></span>`;
const shortName=(s)=>s.replace('Meal for 1 (pizza + Pepsi)','Pizza');
const stars=()=>`<span class="stars" aria-label="5 stars">${icon('Star',16).repeat(5)}</span>`;
const examples=[
 ['Tanisha','The search took me straight to paneer pizza. I could check the full price before I added anything else.','Paneer pizza'],
 ['Visakha','I saved my favourite chai spot and found it again in two taps the next morning.','Masala chai'],
 ['Darshil','The itemised bill made it easy to split our burger and fries order after class.','Burgers & fries']
];
function reviewBlock(){
  if(!isTest())return '';
  return `<section class="wrap section reviews">${sectionHead('Around the table','<small>Sample reviews</small>')}<div class="three">${examples.map(([name,review,food],n)=>`<article>${stars()}<p>“${review}”</p><div class="row"><span class="avatar a${n}">${name[0]}</span><div><strong>${name}</strong><small>${food}</small></div></div></article>`).join('')}</div></section>`;
}
function restaurantCard(brand){
  const n=brands.indexOf(brand),items=foods.filter(d=>d.brand===brand.slug);
  return `<article class="restaurant"><a href="#/menu/${brand.slug}">${brand.image?`<img src="assets/images/restaurants/${brand.image}" class="photo" alt="">`:photo(n)}
    <div class="between"><h3>${brand.name}</h3><small class="numfood">${items.length} dishes</small></div>
    <div class="between lineinfo"><span>${brand.category}</span><span>From ${price(Math.min(...items.map(i=>i.price)))}</span></div>
    </a>${toggleMark(brand)}</article>`
}
function dishCard(item){
  return `<article class="dish"><button type="button" class="openDish" data-do="detail" data-id="${item.id}" aria-label="View ${esc(item.name)}">${imgFor(item)}</button>
  <div class="dtext"><a class="brandline" href="#/menu/${item.brand}">${veg} ${findBrand(item.brand).name}</a>
    <h3><button data-do="detail" data-id="${item.id}">${esc(item.name)}</button></h3>
    <small>${esc(item.size)}</small>
    <div class="between"><b>${price(item.price)}</b>${qty(item)}</div></div></article>`;
}
function details(d){
  popup(d.name,`<div class="details">${imgFor(d)}<div class="brandline">${veg} ${findBrand(d.brand).name} · ${esc(d.size)}</div><p>${esc(d.desc)}</p><small>Photo for illustration. Confirm ingredients and allergens with the restaurant.</small>
   <div class="between"><b>${price(d.price)}</b>${qty(d)}</div><a class="btn wide" href="#/cart">View cart</a></div>`);
}
function offerCards(){
 return `<div class="three promos">${coupons.map(c=>`<article><span class="ticket">${icon('TicketPercent',29)}</span><h3>${c.title}</h3><p>${c.note}</p><div class="between"><b>${c.code}</b><button class="textbtn" data-do="coupon" data-id="${c.code}">${state.code===c.code?'Remove':'Use offer'}</button></div></article>`).join('')}</div>`
}
const searchBox=()=>`<form id="hero-search" class="hero-search" action="#/menu" autocomplete="off">${icon('Search',23)}<input type="search" id="hero-query" aria-label="Search dishes or restaurants" placeholder="Search for a dish or restaurant" maxlength="80"><button class="btn">Search</button><div class="suggestions" id="suggestions" hidden></div></form>`;
const accents=`<svg class="rays" viewBox="0 0 84 84" aria-hidden="true"><g fill="none" stroke="#fff6d8" stroke-width="6" stroke-linecap="round"><path d="M15 20l20 23M51 9l2 26M5 60l20 3"/></g></svg>`;
const sparkle=`<svg viewBox="0 0 50 50" fill="currentColor" aria-hidden="true"><path d="M25 1C28 19 31 22 49 25C31 28 28 31 25 49C22 31 19 28 1 25C19 22 22 19 25 1"/></svg>`;
let featured=0;
function featureItems(){
 const names=['Veg Whopper','Margherita','Veg Biryani'];
 return names.map((name,n)=>({item:foods.find(d=>d.name===name),n})).filter(x=>x.item);
}
function showFeature(){
 const items=featureItems(), f=items[featured%items.length];
 if(!f){
   const pick=foods[0];
   $('special').innerHTML=pick? `<div class="halo"></div><div class="bigburger feature-alt">${imgFor(pick)}</div><div class="feature-card"><b>${esc(pick.name)}</b>${qty(pick)}</div>` : '';
   return;
 }
 const {item:i,n}=f;
 $('special').innerHTML=`<div class="halo"></div>
 ${n===0?'<img class="bigburger" src="assets/food/burger.webp" alt="Crispy vegetarian burger">':`<div class="bigburger altfood">${catImg(n===1?0:2)}</div>`}
 ${accents}
 <div class="scribble">${['Extra crispy!','Cheesy!','Aromatic!'][n]}<svg viewBox="0 0 112 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M95 3Q106 34 76 42C49 50 47 20 66 27Q89 44 22 54M36 41L21 54L39 61"/></svg></div>
 <div class="feature-card"><button class="feature-name" data-do="detail" data-id="${i.id}"><b>${veg} ${esc(i.name)}</b><small>${findBrand(i.brand).name} · <strong>${price(i.price)}</strong></small></button>${qty(i)}</div>
 ${items.length>1?`<div class="dots">${items.map(({item},j)=>`<button aria-label="Feature ${item.name}" data-do="feature" data-id="${j}" aria-pressed="${featured%items.length===j}"></button>`).join('')}</div>`:''}`;
}
function homePage(){
  const top=foods.filter(d=>['Peppy Paneer','Veg Whopper','Paneer Tikka Sub','Crunchy Taco Veg','Veg Biryani','Cappuccino','Cheese Garlic Bread','Choco Brownie Sundae'].includes(d.name)).sort((a,b)=>brands.indexOf(findBrand(a.brand))-brands.indexOf(findBrand(b.brand)));
  page.innerHTML=`<section class="hero"><div class="wrap hero-inner"><div class="intro">
    <div class="vegline">${icon('Leaf',18)} 100% Vegetarian</div>
    <h1>Big cravings.<br><em>Bigger bites.<svg viewBox="0 0 300 19" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M2 17Q135 -10 296 9Q310 13 276 13Q123 6 5 19Z"/></svg></em></h1>
    <p>Find your favourite veg dishes in <button class="place" data-do="location">${esc(state.city)}</button>.</p>
    ${searchBox()}
    <div class="trending"><span>Popular</span>${['Pizza','Burgers','Biryani','Dosa'].map((v,n)=>`<a href="#/menu?cat=${n}">${v}</a>`).join('')}</div>
  </div>
  <div class="art"><i class="spark one">${sparkle}</i><i class="spark two">${sparkle}</i><i class="spark three-star">${sparkle}</i><div id="special"></div></div></div></section>
  <div class="wrap">
   <section class="section cats">${sectionHead('What’s on your mind?',`<div class="controls"><button class="circle" data-do="prev" aria-label="Previous categories">${icon('ChevronLeft')}</button><button class="circle" data-do="next" aria-label="Next categories">${icon('ChevronRight')}</button></div>`)}
   <div class="cat-track" id="categories">${cuisines.map((c,n)=>`<a href="#/menu?cat=${n}">${catImg(n)}<strong>${c}</strong></a>`).join('')}</div></section>
   <section class="section rest-section">${sectionHead('Explore restaurants','<a class="textbtn" href="#/restaurants">View all</a>')}<div class="grid">${available.slice(0,8).map(restaurantCard).join('')}</div></section>
   <section class="section">${sectionHead('Deals for your next order')}${offerCards()}</section>
   ${top.length?`<section class="section">${sectionHead('Popular picks','<a class="textbtn" href="#/menu">Full menu</a>')}<div class="grid">${top.slice(0,4).map(dishCard).join('')}</div></section>`:''}
  </div>${reviewBlock()}`;
  showFeature();
  const input=$('hero-query'),suggest=$('suggestions');
  input.oninput=()=>{
    let q=norm(input.value);
    const br=available.filter(b=>norm(b.name).includes(q)).slice(0,3);
    const choices=foods.filter(d=>norm(d.name).includes(q)).slice(0,4);
    suggest.innerHTML=br.map(b=>`<a href="#/menu/${b.slug}">${icon('Store')} ${b.name}<small>Restaurant</small></a>`).join('')+choices.map(d=>`<button type="button" data-do="detail" data-id="${d.id}">${veg} ${esc(d.name)}<small>${price(d.price)}</small></button>`).join('');
    suggest.hidden=!q||!suggest.innerHTML;
  };
  input.onkeydown=e=>{if(e.key==='Escape')suggest.hidden=true};
  $('hero-search').onsubmit=e=>{e.preventDefault();navigate('menu?q='+encodeURIComponent(input.value.trim()))};
}
const norm=str=>str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’' -]/g,'').trim();
const options=arr=>arr.map(([v,label])=>`<option value="${esc(v)}">${esc(label)}</option>`).join('');
function catalogue(slug='',onlySaved=false){
  const brand=available.find(b=>b.slug===slug),asList=active==='restaurants'||onlySaved;
  const params=new URLSearchParams(location.hash.split('?')[1]);
  const cat=Number(params.get('cat')??-1);
  const selection=asList?available.filter(b=>!onlySaved||state.saved.includes(b.slug)):foods.filter(d=>!brand||d.brand===slug);
  const byBrand=available.map(b=>foods.filter(i=>i.brand===b.slug));
  const items=asList||brand?selection:Array.from({length:Math.max(...byBrand.map(list=>list.length))},(_,index)=>byBrand.map(list=>list[index]).filter(Boolean)).flat();
  const title=onlySaved?'Favourites':asList?'All restaurants':brand?brand.name:'Explore the menu';
  const desc=brand?brand.category+' · '+selection.length+' vegetarian dishes':(asList?'Browse vegetarian menus in ':'Search by dish or restaurant in ')+state.city;
  const cats=asList?[...new Set(available.map(b=>b.category))].map(s=>[s,s]):[...cuisines.map((s,i)=>['c'+i,s]).filter(([v])=>items.some(d=>categoryMatch(d,+v[1]))),...[...new Set(items.map(i=>i.section))].filter(s=>!cuisines.includes(s)).map(s=>[s,shortName(s)])];
  page.innerHTML=`<div class="wrap inner"><div class="between page-title">${heading(title,desc)}${brand?`<div class="row"><a class="textbtn" href="${brand.url}" target="_blank" rel="noopener noreferrer">Official menu ${icon('ExternalLink',16)}</a>${toggleMark(brand)}</div>`:''}</div>
    <div class="tools"><label class="finder">${icon('Search')}<input id="q" type="search" placeholder="Search dishes or restaurants" aria-label="Search menu" maxlength="80"></label>
    ${!asList?`<select id="brand" aria-label="Restaurant">${options([['','All restaurants'],...available.map(b=>[b.slug,b.name])])}</select>`:''}
    <select id="category" aria-label="Category">${options([['','All categories'],...cats])}</select>
    ${!asList?`<select id="budget" aria-label="Budget">${options([[9999,'Any price'],[100,'Up to ₹100'],[200,'Up to ₹200'],[300,'Up to ₹300']])}</select>`:''}
    <select id="sort" aria-label="Sort">${options([['','Featured'],['az','Name A–Z'],...asList?[]:[['low','Price low to high'],['high','Price high to low']]])}</select>
    </div>
    <div class="between results"><small aria-live="polite" id="result-count"></small><button class="textbtn" id="clear">Clear filters</button></div>
    <div id="results" class="grid"></div><button id="more" class="btn muted more">Show more</button></div>`;
  let limit=24;
  if(!asList){
    $('brand').value=brand?.slug||'';
    $('brand').onchange=()=>navigate('menu'+($('brand').value?'/'+$('brand').value:''));
    if(cuisines[cat])$('category').value='c'+cat;
  }
  $('q').value=params.get('q')||'';
  function filter(){
    const q=norm($('q').value),cat=$('category').value,sort=$('sort').value;
    const ok=items.filter(d=>{
      if(asList)return (!cat||cat===d.category)&&(!q||norm(d.name+d.category).includes(q)||foods.some(i=>i.brand===d.slug&&norm(i.name).includes(q)));
      return d.price<=Number($('budget').value)&&(!cat||(/^c\d$/.test(cat)?categoryMatch(d,+cat[1]):d.section===cat))&&norm(d.name+d.section+findBrand(d.brand).name).includes(q);
    });
    if(sort)ok.sort((a,b)=>sort==='az'?a.name.localeCompare(b.name):(a.price-b.price)*(sort==='low'?1:-1));
    $('result-count').textContent=ok.length+(asList?' restaurants':' dishes')+(isTest()?' · Sample catalogue':'');
    $('results').innerHTML=ok.slice(0,limit).map(asList?restaurantCard:dishCard).join('')||(onlySaved&&!selection.length?empty('No favourites yet','Tap the heart on a restaurant to save it.','restaurants','Browse restaurants'):empty('No matches','Try a different search or clear the filters.','menu','View full menu'));
    $('more').hidden=ok.length<=limit;
  }
  ['q','category','sort','budget'].forEach(k=>{if($(k))$(k).oninput=()=>{limit=24;filter()}});
  $('more').onclick=()=>{limit+=24;filter()};
  $('clear').onclick=()=>{if(!asList&&(brand||location.hash.includes('?')))navigate('menu');else catalogue(slug,onlySaved)};
  filter();
}
function offersPage(){page.innerHTML=`<div class="wrap inner">${heading('Offers','Choose one offer per order. Discount applies at checkout once the minimum is met.') }${offerCards()}<div class="actions"><a class="btn" href="#/${count()?'cart':'menu'}">${count()?'View cart':'Explore menu'}</a></div></div>`}
function infoPage(){
  const faq=[['Can I order from different restaurants?','Each cart is for one restaurant. Place your first order before starting another.'],['Where can I find my bill?','In My orders, choose View bill. Print it or select Save as PDF in your browser’s print dialog.'],['Can I cancel my order?','You can cancel an unaccepted cash order here. For paid orders, changes or refunds, contact the operator with your order ID.'],['How do I check ingredients?','These listings are vegetarian selections. Recipes vary, so confirm allergens, egg and preparation details directly with the outlet.']];
  page.innerHTML=`<div class="wrap narrow inner">${heading(active==='help'?'Help & FAQs':active==='privacy'?'Privacy & terms':'About teastytummy')}
   <div class="panel prose">${isTest()?'<p><strong>Portfolio demonstration</strong> · All prices, availability and portions are examples. No real charges or deliveries. The listed brands are independent and have no implied affiliation. Food images are illustrative.</p>':''}
   ${active==='privacy'?`<h3>Data on your device</h3><p>Your favourites and basket use browser storage. ${isDemo()?'Demo orders and feedback stay in this browser. Use the supplied sample details.':'A browser cookie identifies your guest orders. Contact details and delivery information are stored by the operator for fulfilment. Keep your device private.'} Clearing browser data removes local access to this history.</p>
   <h3>Payments & changes</h3><p>Prices and any fees appear before you confirm. ${isDemo()?'Payment choices are simulated.':'Online payment details go through Razorpay. This site does not store card numbers or PINs.'} For changes after preparation starts, contact the operator. External restaurant pages have their own terms.</p>`:active==='help'?faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join(''):`<p>teastytummy brings vegetarian menus together, from a quick chai break to a family dinner. Search ${foods.length} dishes from ${available.length} restaurants, choose a budget and keep your go-to places handy.</p><p>Designed and developed by <a class="textbtn" href="https://github.com/shahrishabh1513-jsk" target="_blank" rel="noopener noreferrer">Rishabh Shah</a>.</p>`}
   ${config.contact?`<p>Order support · ${esc(config.contact)}</p>`:''}</div><a class="btn" href="#/menu">Browse menu</a></div>`;
}
