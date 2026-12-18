const icons = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  cart:'<path d="M3 4h2l2.4 11h11l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  food:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M19 3c-4 3-5 8-5 11h5m0-11v18"/>',
  drink:'<path d="m5 8 2 13h10l2-13H5Zm-1 0h16M13 8l2-5h4"/>',
  bag:'<path d="M5 8h14l2 13H3L5 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
  history:'<path d="M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5M12 7v5l3 2"/>'
};
function icon(name,size=20){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`}
const blocks = [
  {name:'Main-block', label:'Main Block', desc:'Central campus cafeteria', color:'cyan'},
  {name:'Humanities block', label:'Humanities Block', desc:'Humanities campus café', color:'violet'},
  {name:'Admin block', label:'Admin Block', desc:'Administrative campus café', color:'amber'}
];
const items = menuItems;
let saved = {};
try { saved = JSON.parse(localStorage.getItem('campusbite-demo') || '{}'); } catch {}
const state = {block:saved.block ?? 0,cart:saved.cart || {},email:saved.email || '',orders:saved.orders || [],filter:'all',modal:'',page:'menu',budget:'all',duration:'all'};
if(!blocks[state.block])state.block=0;
state.cart=Object.fromEntries(Object.entries(state.cart).filter(([id,qty])=>items.some(i=>i.id===Number(id)&&i.block===state.block)&&Number.isInteger(qty)&&qty>0));
let pendingBlock=null, cancelToken=null, pendingCheckout=false;
function navigate(page){
  state.page=page;
  if(typeof location!=='undefined')location.hash=page;
  window.scrollTo(0,0);
}
function readRoute(){
  if(typeof location==='undefined')return;
  const page=location.hash.slice(1);
  state.page=page==='orders'?'orders':page==='payment'&&state.email&&Object.keys(state.cart).length?'payment':'menu';
}
if(typeof window.addEventListener==='function')window.addEventListener('hashchange',()=>{const previous=state.page;readRoute();if(previous!==state.page){state.modal='';render();}});
readRoute();
function persist(){localStorage.setItem('campusbite-demo',JSON.stringify({block:state.block,cart:state.cart,email:state.email,orders:state.orders}))}
const money = n => '₹'+n;
const selected = () => items.filter(i=>state.cart[i.id]>0);
const total = () => selected().reduce((s,i)=>s+i.price*state.cart[i.id],0);
const count = () => selected().reduce((s,i)=>s+state.cart[i.id],0);
const escapeText = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function building(n){
  const tops = [
    '<path d="M8 34 32 20l24 14M13 33v25h38V33M22 36v22m10-22v22m10-22v22M7 59h50M25 27h14"/>',
    '<path d="M9 26h46v32H9zM15 26v-6h34v6M17 34h6v8h-6zm18 0h6v8h-6zm10 0h5v8h-5zM26 58V46h12v12M6 59h52"/>',
    '<path d="M8 31 32 16l24 15H8zm5 4v22m10-22v22m9-22v22m9-22v22m10-22v22M7 59h50M28 25h8"/>'
  ];
  return `<svg viewBox="0 0 64 68" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${tops[n]}</svg>`;
}
function heroArt(){return `<svg class="hero-art" viewBox="0 0 420 190" fill="none" aria-hidden="true">
  <defs><linearGradient id="artgrad" x1="0" x2="1"><stop stop-color="#1e6275" stop-opacity=".2"/><stop offset="1" stop-color="#55ead8"/></linearGradient></defs>
  <g stroke="url(#artgrad)" stroke-width="1.2">
  <ellipse cx="217" cy="98" rx="157" ry="53" transform="rotate(-13 217 98)"/>
  <ellipse cx="217" cy="98" rx="135" ry="66" transform="rotate(-13 217 98)" stroke-dasharray="3 6"/>
  <ellipse cx="217" cy="98" rx="84" ry="64" transform="rotate(-13 217 98)"/>
  <ellipse cx="217" cy="98" rx="72" ry="54" transform="rotate(-13 217 98)"/>
  <ellipse cx="217" cy="98" rx="61" ry="45" transform="rotate(-13 217 98)"/>
  <path d="m111 51 19 77m-26-73 5 18 9 5 8-3 3-10-5-18m-14 4 5 21m5-25 5 20m151-32 15 82m-15-82c-12 19-9 41 8 49"/>
  <path d="M43 123h28m-14-14v28m291-86h24m-12-12v24M83 36h22m-11-11v22" opacity=".7"/>
  <circle cx="331" cy="141" r="4" fill="#4ee5d1"/><circle cx="77" cy="85" r="3" fill="#4ee5d1"/>
  </g></svg>`}
function header(){return `<header class="topbar"><div class="navwrap">
  <button class="brand" data-action="home"><span class="brandmark">${icon('food',25)}</span><span>Campus<span class="accent">Bite</span></span></button>
  <nav><button class="navlink ${state.page==='menu'?'active':''}" data-action="home">${icon('grid',17)} Menu</button><button class="navlink ${state.page==='orders'?'active':''}" data-action="orders">${icon('history',18)} My orders</button></nav>
  <button class="account" data-action="login"><span class="avatar">${icon('user',18)}</span><span>${state.email?'Student account':'Student login'}</span></button>
  </div></header>`}
function menuCard(i){
  let q=state.cart[i.id]||0;
  return `<article class="food-card"><div class="food-image">${menuArt(i)}
    ${i.tag?`<span class="tag">✦ &nbsp;${i.tag}</span>`:''}</div>
    <div class="food-body"><h3>${i.name}</h3><p>${i.desc}</p>
    <div class="meta"><span>${icon('clock',15)} ${i.time} min</span><strong>${money(i.price)}</strong></div>
    <button class="add ${q?'added':''}" data-action="add" data-id="${i.id}">${q?'Added · '+q+'  +':'+ &nbsp; Add to cart'}</button></div></article>`;
}
function cartPanel(){return `<aside class="cart-panel"><div class="cart-title"><span class="cart-icon">${icon('bag',20)}</span><h2>Your cart</h2><span class="count">${count()}</span></div>
  <div class="cart-location">${icon('pin',16)} ${blocks[state.block].label}</div>
  ${selected().length ? `<div class="cart-items">${selected().map(i=>`<div class="cart-row"><div><b>${i.name}</b><small>${money(i.price*state.cart[i.id])}</small></div><div class="stepper"><button data-action="minus" data-id="${i.id}" aria-label="Remove one">−</button><span>${state.cart[i.id]}</span><button data-action="add" data-id="${i.id}" aria-label="Add one">+</button></div></div>`).join('')}</div>` :
  `<div class="empty-cart"><span class="empty-icon">${icon('cart',27)}</span><b>Your cart is empty</b><p>Add items from the menu to get started.</p></div>`}
  <div class="cart-total"><span>Subtotal</span><strong>${money(total())}</strong></div>
  <button class="checkout" data-action="checkout" ${count()?'':'disabled'}>Checkout ${icon('arrow',18)}</button>
  <p class="cart-note">Collect your order at the selected block.</p></aside>`}
function menuPage(){
  let visible=items.filter(i=>i.block===state.block&&(state.filter==='all'||i.type===state.filter)
    &&(state.budget==='all'||i.price<=Number(state.budget))
    &&(state.duration==='all'||i.time<=Number(state.duration)));
  return `<main class="container">
    <section class="hero"><div class="hero-copy"><div class="eyebrow"><span class="live-dot"></span> CAMPUS DINING PORTAL</div>
    <h1>Campus cafeteria<span class="accent">.</span></h1><p>Pick your block, explore the menu, and collect your order on campus.</p></div>${heroArt()}</section>
    <section class="blocks-section"><div class="section-heading"><div><div class="kicker">01 / LOCATION</div><h2>Choose your block</h2></div><span class="hint">Select a pickup location</span></div>
    <div class="blocks">${blocks.map((b,n)=>`<button class="block ${b.color} ${state.block===n?'selected':''}" data-action="block" data-id="${n}" aria-pressed="${state.block===n}">
      <span class="building">${building(n)}</span><span class="block-copy"><strong>${b.name}</strong><small>${b.desc}</small></span><span class="radio">${state.block===n?icon('check',13):''}</span></button>`).join('')}</div></section>
    <div class="content-grid"><section class="menu-section"><div class="section-heading menu-heading"><div><div class="kicker">02 / MENU</div><h2>Explore the menu</h2></div></div>
    <div class="tabs" role="group" aria-label="Menu categories">${[['all','All items','grid'],['food','Eatables','food'],['drink','Drinkables','drink']].map(([id,label,ic])=>`<button class="tab ${state.filter===id?'chosen':''}" data-action="filter" data-id="${id}">${icon(ic,16)} ${label}</button>`).join('')}
    <div class="limit-filters"><select id="budget" aria-label="Maximum price">${['all',50,100,150].map(v=>`<option value="${v}" ${String(state.budget)===String(v)?'selected':''}>${v==='all'?'Any price':'≤ ₹'+v}</option>`).join('')}</select>
    <select id="duration" aria-label="Maximum preparation time">${['all',5,10,15].map(v=>`<option value="${v}" ${String(state.duration)===String(v)?'selected':''}>${v==='all'?'Any time':'≤ '+v+' min'}</option>`).join('')}</select></div></div>
    <div class="menu-label"><span>${state.filter==='all'?'Eatables & drinkables':state.filter==='food'?'Eatables':'Drinkables'}</span><small>${visible.length} items</small></div>
    ${!visible.length?'<p class="no-results">No items match these filters. Try a higher price or time limit.</p>':state.filter==='all'?['food','drink'].map(type=>{let group=visible.filter(i=>i.type===type);return group.length?`<div class="category-label">${type==='food'?'Eatables':'Drinkables'}</div><div class="food-grid">${group.map(menuCard).join('')}</div>`:''}).join(''):`<div class="food-grid">${visible.map(menuCard).join('')}</div>`}</section>${cartPanel()}</div>
    </main>`;
}
function ordersPage(){return `<main class="container secondary"><div class="kicker">STUDENT PORTAL</div><h1>My orders</h1>
  ${state.orders.length?state.orders.map(o=>`<article class="order-card">
    <div class="order-top"><div class="kicker">${o.status==='cancelled'?'CANCELLED ORDER':'PICKUP TOKEN'}</div><span class="status ${o.status==='cancelled'?'cancelled':''}">${o.status==='cancelled'?'Cancelled':'Confirmed'}</span></div>
    <h2>${escapeText(o.token)}</h2><p>${escapeText(o.block)} · ${escapeText(o.date)}</p><p>${o.lines.map(l=>escapeText(l)).join(' · ')}</p>
    <div class="order-bottom"><strong>${money(o.total)}</strong>${o.status==='cancelled'?'<small>Token no longer valid</small>':`<button class="cancel-button" data-action="cancel-request" data-id="${escapeText(o.token)}">Cancel order</button>`}</div>
    </article>`).join(''):'<p>No orders yet. Your pickup tokens will appear here.</p>'}
  <button class="checkout narrow" data-action="home">Browse menu ${icon('arrow',18)}</button></main>`}
function paymentPage(){return `<main class="container secondary payment-page">
  <button class="text-button" data-action="home">← Back to menu</button>
  <div class="kicker">03 / CHECKOUT</div><h1>Payment gateway</h1>
  <div class="payment-layout"><section class="payment-box"><h2>Payment method</h2>
  <p>Complete your order for ${blocks[state.block].label}.</p>
  <form id="payment-form"><label for="method">Choose a payment method</label><select id="method"><option>UPI (demo)</option><option>Card (demo)</option></select>
  <p class="demo-note">This is a demo payment. No money will be charged.</p><button class="checkout">${icon('card',18)} Pay ${money(total())}</button></form></section>
  <section class="payment-box"><h2>Order summary</h2><div class="cart-location">${icon('pin',16)} ${blocks[state.block].label}</div>
  ${selected().map(i=>`<div class="summary-line"><span>${i.name} × ${state.cart[i.id]}</span><strong>${money(i.price*state.cart[i.id])}</strong></div>`).join('')}
  <div class="cart-total"><span>Total</span><strong>${money(total())}</strong></div></section></div></main>`}
function modal(){
  if(!state.modal)return '';
  let body='';
  if(state.modal==='login')body=`<div class="kicker">STUDENT ACCOUNT</div><h2>College email login</h2><p>Enter your college email to continue. This demo saves your session on this device.</p>
    <form id="login-form"><label for="email">College email</label><input id="email" type="email" required placeholder="you@college.edu" value="${escapeText(state.email)}"><p class="form-error" id="error"></p><button class="checkout">Continue ${icon('arrow',18)}</button></form>
    ${state.email?'<button class="text-button" data-action="logout">Sign out</button>':''}`;
  if(state.modal==='payment')body=`<div class="kicker">CHECKOUT</div><h2>Payment gateway</h2><p>Pay for your order at ${blocks[state.block].label}.</p>
    <div class="payment-summary"><span>${count()} items</span><strong>${money(total())}</strong></div>
    <form id="payment-form"><label for="method">Payment method</label><select id="method"><option>UPI (demo)</option><option>Card (demo)</option></select>
    <p class="demo-note">Demo payment only. No money will be charged.</p><button class="checkout">${icon('card',18)} Pay ${money(total())}</button></form>`;
  if(state.modal==='success'){let o=state.orders[0];body=`<div class="success-icon">${icon('check',27)}</div><div class="kicker">ORDER CONFIRMED</div><h2>Your pickup token</h2><div class="token">${o.token}</div><p>Show this token at ${escapeText(o.block)} cafeteria to collect your parcel.</p><button class="checkout" data-action="orders">View my orders ${icon('arrow',18)}</button>`;}
  if(state.modal==='cancel')body=`<div class="kicker">ORDER MANAGEMENT</div><h2>Cancel this order?</h2>
    <p>Pickup token ${escapeText(cancelToken)} will be marked invalid. This demo does not process refunds.</p>
    <button class="cancel-confirm" data-action="cancel-confirm">Yes, cancel order</button><button class="text-button" data-action="close">Keep order</button>`;
  if(state.modal==='switch')body=`<div class="kicker">CHANGE BLOCK</div><h2>Switch cafeteria?</h2>
    <p>Your cart contains items from ${blocks[state.block].label}. Switching to ${blocks[pendingBlock].label} will clear this cart.</p>
    <button class="checkout" data-action="switch-confirm">Switch and clear cart</button><button class="text-button" data-action="close">Keep current block</button>`;
  return `<div class="overlay"><section class="modal" role="dialog" aria-modal="true" aria-label="Student ordering"><button class="close" data-action="close" aria-label="Close">${icon('close',19)}</button>${body}</section></div>`;
}
function render(){document.getElementById('app').innerHTML=header()+(state.page==='menu'?menuPage():state.page==='payment'?paymentPage():ordersPage())+modal();}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-action]');if(!b)return;
  const a=b.dataset.action,id=Number(b.dataset.id);
  if(a==='home'||a==='orders'){navigate(a==='home'?'menu':'orders');state.modal='';}
  if(a==='login'){pendingCheckout=false;state.modal='login';}
  if(a==='logout'){state.email='';state.modal='';}
  if(a==='close'){state.modal='';pendingBlock=null;cancelToken=null;pendingCheckout=false;}
  if(a==='block'&&blocks[id]&&id!==state.block){if(count()){pendingBlock=id;state.modal='switch';}else state.block=id;}
  if(a==='switch-confirm'&&pendingBlock!==null){state.cart={};state.block=pendingBlock;pendingBlock=null;state.modal='';}
  if(a==='cancel-request'){const order=state.orders.find(o=>o.token===b.dataset.id);if(order&&order.status!=='cancelled'){cancelToken=order.token;state.modal='cancel';}}
  if(a==='cancel-confirm'){const order=state.orders.find(o=>o.token===cancelToken);if(order){order.status='cancelled';order.cancelledAt=new Date().toLocaleString();}cancelToken=null;state.modal='';}
  if(a==='filter')state.filter=b.dataset.id;
  if(a==='add'&&items.some(i=>i.id===id&&i.block===state.block))state.cart[id]=(state.cart[id]||0)+1;
  if(a==='minus'){state.cart[id]=Math.max(0,(state.cart[id]||0)-1);if(!state.cart[id])delete state.cart[id];}
  if(a==='checkout'&&count()){if(state.email)navigate('payment');else{pendingCheckout=true;state.modal='login';}}
  persist();render();
});
document.addEventListener('submit',e=>{
  if(e.target.id==='login-form'){
    e.preventDefault();const email=document.getElementById('email').value.trim();
    if(!/\.(edu|ac\.in)$/i.test(email)){document.getElementById('error').textContent='Please use a .edu or .ac.in college email.';return;}
    state.email=email;if(pendingCheckout&&count())navigate('payment');state.modal='';pendingCheckout=false;persist();render();
  }
  if(e.target.id==='payment-form'){
    e.preventDefault();if(!count())return;
    const token='CB-'+Date.now().toString(36).slice(-6).toUpperCase();
    state.orders.unshift({token,status:'confirmed',block:blocks[state.block].label,total:total(),date:new Date().toLocaleString(),lines:selected().map(i=>i.name+' × '+state.cart[i.id])});
    state.cart={};navigate('orders');state.modal='success';pendingCheckout=false;persist();render();
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.modal){state.modal='';pendingCheckout=false;render();}});
document.addEventListener('change',e=>{if(e.target.id==='budget'||e.target.id==='duration'){state[e.target.id]=e.target.value;render();}});
render();
