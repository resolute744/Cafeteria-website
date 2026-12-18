const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const handlers = {};
const root = {innerHTML:''};
const storage = {};
const email = {value:'student@college.edu'};
const document = {
  getElementById(id){return id==='app'?root:id==='email'?email:{textContent:''}},
  addEventListener(name,fn){(handlers[name] ||= []).push(fn)}
};
const context = vm.createContext({document,window:{scrollTo(){}},localStorage:{
  getItem:k=>storage[k] || null,setItem:(k,v)=>storage[k]=v
},Date,console});
vm.runInContext(fs.readFileSync('menu-data.js','utf8'),context);
vm.runInContext(fs.readFileSync('app.js','utf8'),context);
function click(action,id){for(const fn of handlers.click)fn({target:{closest:sel=>{
  if(sel==='[data-action]')return {dataset:{action,id:String(id)}};
  return sel.includes('"'+action+'"')?{}:null;
}}})}
function submit(id){for(const fn of handlers.submit)fn({target:{id},preventDefault(){}})}
assert.match(root.innerHTML,/Choose your block/);
click('block',1);
click('filter','drink');
assert.match(root.innerHTML,/Guava Juice/);
assert.doesNotMatch(root.innerHTML,/Pineapple Juice/);
click('add',125);
assert.match(root.innerHTML,/₹45/);
click('block',2);
assert.match(root.innerHTML,/Switch cafeteria/);
click('close');
assert.match(root.innerHTML,/₹45/);
click('checkout');
assert.match(root.innerHTML,/College email login/);
submit('login-form');
assert.match(root.innerHTML,/Payment gateway/);
submit('payment-form');
assert.match(root.innerHTML,/Your pickup token/);
assert.match(root.innerHTML,/Humanities Block/);
click('orders');
assert.match(root.innerHTML,/PICKUP TOKEN/);
const token=JSON.parse(storage['campusbite-demo']).orders[0].token;
click('cancel-request',token);
assert.match(root.innerHTML,/Cancel this order/);
click('cancel-confirm');
assert.match(root.innerHTML,/Token no longer valid/);
assert.equal(JSON.parse(storage['campusbite-demo']).orders[0].status,'cancelled');
click('home');
click('add',120);
click('block',2);
click('switch-confirm');
assert.match(root.innerHTML,/Horlicks/);
assert.doesNotMatch(root.innerHTML,/Guava Juice/);
assert.equal(Object.keys(JSON.parse(storage['campusbite-demo']).cart).length,0);
const catalog=vm.runInContext('menuItems',context);
assert.equal(new Set(catalog.map(i=>i.name)).size,catalog.length);
assert.equal(new Set(catalog.map(i=>i.id)).size,catalog.length);
assert.ok([0,1,2].every(b=>catalog.some(i=>i.block===b&&i.type==='food')&&catalog.some(i=>i.block===b&&i.type==='drink')));
console.log('Ordering flow passed.');
