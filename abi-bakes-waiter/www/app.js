const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s);
const vr=(a,l)=>a.flatMap(([n,...p])=>p.map((x,i)=>[n+' · '+l[i],x]));
const C=[
{k:'st',n:'Starters',i:'🍟',m:[['French Fries · Salt',100],['French Fries · Peri Peri',115],['Chicken Nuggets (5 pcs)',105],['Veg Nuggets (8 pcs)',105],['Smiley Potato (5 pcs)',105],['Tender Chicken Popcorn',155],['Fried Chicken Wings (5 pcs)',155],['BBQ Chicken Wings (5 pcs)',185]]},
{k:'bu',n:'Burger',i:'🍔',m:[['Veg Burger',105],['Fried Chicken Burger',155],['BBQ Chicken Burger',165],['Zingar Chicken Burger',135]]},
{k:'mo',n:'Momos',i:'🥟',m:vr([['Veg Momos',95,115],['Paneer Momos',105,125],['Chicken Momos',115,135]],['Fried','Steamed'])},
{k:'sh',n:'Shawarma',i:'🌯',m:vr([['Regular Shawarma',95,145],['Periperi Chicken Shawarma',125,165],['Tandoori Chicken Shawarma',135,185]],['Roll','Plate'])},
{k:'pa',n:'Pasta',i:'🍝',m:vr([['White Sauce Pasta',130,160],['Red Sauce Pasta',140,170]],['Veg','Non-Veg'])},
{k:'pv',n:'Pizza – Veg',i:'🍕',m:[['Spicy Corn Pizza',125],['Classic Veg Pizza',145],['Cheese Margherita Pizza',105],['Mexican Paneer Pizza',155]]},
{k:'pn',n:'Pizza – Non Veg',i:'🍕',m:[['Exotic Chicken Pizza',205],['Tandoori Chicken Pizza',175],['Periperi Chicken Pizza',185],['BBQ Chicken Pizza',195]]},
{k:'sv',n:'Sandwich – Veg',i:'🥪',m:[['Veg Sandwich',95],['Mushroom Sandwich',105],['Chilli Cheese Sandwich',95],['Cheese Corn Sandwich',105],['Cheese Sandwich',95]]},
{k:'sn',n:'Sandwich – Non Veg',i:'🥪',m:[['Chicken Sandwich',125],['Tandoori Chicken Sandwich',135],['Cream Chicken Sandwich',125]]},
{k:'ri',n:'Rice',i:'🍚',m:[['Veg Rice',110],['Schezwan Veg Rice',120],['Schezwan Egg Rice',130],['Schezwan Chicken Rice',150],['BBQ Chicken Rice',160]]},
{k:'no',n:'Noodles',i:'🍜',m:[['Veg Noodles',110],['Egg Noodles',130],['Fried Chicken Noodles',150]]},
{k:'ch',n:'Chaat',i:'🥘',m:[['Chana Masala',55],['Samosa Channa',65],['Masala Puri',50],['Bhel Puri',50],['Pani Puri',50],['Dhai Puri',75],['Sev Puri',55],['Mushroom Fry',55],['Dhai Papdi Chaat',75],['Dhai Bhel Puri',75],['Papdi Chaat',55]]},
/* PLACEHOLDER PRICES - edit to your real prices */
{k:'hd',n:'Hot Drinks',i:'☕',m:[['Tea',20],['Naatu Sakkarai Tea',25],['Black Tea',20],['Nattu Sakkarai Black Tea',25],['Sangu Poo Tea',30],['Lemon Tea',25],['White Lemon Tea',25],['Green Tea',30],['Coffee',25],['Black Coffee',25],['Naatu Sakkari Coffee',30],['Nattu Sakkarai Black Coffee',30],['Boost',30],['Horlick',30],['Sukku Milk',35],['Naatu Sakkarai Milk',30],['Badam Milk',40]]},
{k:'mk',n:'Mocktails',i:'🍹',m:[['Blue Lagoon',95],['Bubble Gum',95],['Black Currant',90],['Litchi Blue',105],['Green Apple',95],['Kiwi',90]]},
{k:'sp',n:'Special Menu – Desserts',i:'🍫',m:[['Triple Chocolate Brownie',130],['Sizzling Brownie',150],['Brownie with Icecream',130],['Death by Chocolate',130]]}];
const M={};C.forEach(c=>c.m=c.m.map(([n,p],i)=>{const id=c.k+i;M[id]={id,c:c.n,k:c.k,n,p};return M[id]}));
const ROWS=[['A',3],['B',3],['C',2],['D',2]],RC={A:'var(--ra)',B:'var(--rb)',C:'var(--rc)',D:'var(--rd)'};
const ACT=['NEW','PREPARING','READY','SERVED'];
let S={o:[],n:1,who:'Waiter 1'};
const K='abi_bakes_v1';
function load(){try{const x=JSON.parse(localStorage.getItem(K));if(x&&x.o)S=x}catch(e){}}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
const tm=t=>new Date(t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const dt=t=>new Date(t).toLocaleString([],{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const ago=t=>{const m=Math.floor((Date.now()-t)/60000);return m<1?'just now':m+' min ago'};
const pad=n=>String(n).padStart(4,'0'),rs=n=>'₹'+n;
const busy=t=>S.o.some(o=>o.table===t&&o.status==='PREPARING');
const col=t=>RC[t[0]];
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',2600)}
C.push({k:'cu',n:'Not on Menu',i:'✍️',m:[]});
function grp(items){return C.map(c=>{const l=items.filter(i=>i.k===c.k);return l.length?`<div class="gh">${c.i} ${c.n}</div>`+l.map(i=>`<div class="ir"><b>${i.q}×</b><span>${E(i.n)}</span></div>`).join(''):''}).join('')}
function setV(){}
/* ---- Waiter app ---- */
let W={t:null,cart:{},custom:[],note:'',sub:'new',who:'Waiter 1'};
const PREP={st:8,bu:8,mo:10,sh:8,pa:12,pv:15,pn:15,sv:7,sn:7,ri:10,no:10,ch:4,hd:3,mk:3,sp:6,cu:8};
const est=it=>{const q=it.reduce((a,i)=>a+i.q,0),mx=Math.max(...it.map(i=>PREP[i.k]||8));return Math.min(45,Math.round(mx+1.5*(q-1)))};
const LN=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;
const MENUC=()=>C.filter(c=>c.m.length);
function cartItems(){return Object.entries(W.cart).map(([i,q])=>({id:i,k:M[i].k,n:M[i].n,p:M[i].p,q})).concat(W.custom.map((c,j)=>({id:'cu'+j,k:'cu',n:c.n,p:0,q:c.q})))}
const cnt=()=>cartItems().reduce((a,i)=>a+i.q,0),sum=()=>cartItems().reduce((a,i)=>a+i.p*i.q,0);
function render(){
 const act=S.o.filter(o=>o.status==='PREPARING').length;
 $('#nav').innerHTML=[['new','New order',0],['track','Orders',act]].map(([k,n,c])=>`<button class="${W.sub===k?'on':''}" onclick="W.sub='${k}';render();scrollTo(0,0)">${n}${c?`<em>${c}</em>`:''}</button>`).join('');
 $('#app').innerHTML='<div id="al"></div><div id="pg"></div>';
 W.sub==='new'?rNew():rTrack();tick();
}
function rNew(){
 let h=`<div class="card"><div class="sub" style="margin:0 0 10px"><b>Waiter</b><select aria-label="Waiter" style="margin-left:0" onchange="W.who=this.value;S.who=this.value;save()">${[1,2,3].map(n=>`<option${W.who==='Waiter '+n?' selected':''}>Waiter ${n}</option>`).join('')}</select><button onclick="askPerm()">🔔 Enable alerts</button></div><h3>Choose table</h3><div id="tp"></div></div><div class="chips">${MENUC().map(c=>`<button class="chip" onclick="document.getElementById('sec-${c.k}').scrollIntoView({behavior:'smooth'})">${c.i} ${c.n}</button>`).join('')}</div>`;
 h+=MENUC().map(c=>`<section class="sec" id="sec-${c.k}"><div class="sh"><span>${c.i}</span>${c.n}</div><div class="sl">${c.m.map(i=>`<div class="it" id="it-${i.id}"><span class="n">${E(i.n)}</span><span class="p">${rs(i.p)}</span><span class="stp">${stp(i.id)}</span></div>`).join('')}</div></section>`).join('');
 h+='<div class="bar" id="bar"></div>';
 $('#pg').innerHTML=h;tp();bar();
}
function tp(){$('#tp').innerHTML=ROWS.map(([r,n])=>`<div class="trow"><span>Row ${r}</span>${[1,2,3].map(i=>{const t=r+i;return i>n?'<button class="tb gap" tabindex="-1" aria-hidden="true">–</button>':`<button class="tb${W.t===t?' on':''}${busy(t)?' busy':''}" style="--c:${RC[r]}" onclick="W.t='${t}';tp();bar()">${t}</button>`}).join('')}</div>`).join('')+'<small style="color:var(--mut)">Yellow dot = table has an order in progress</small>'}
function stp(id){const q=W.cart[id]||0;return q?`<button class="m" aria-label="Remove one" onclick="chg('${id}',-1)">−</button><b>${q}</b><button aria-label="Add one" onclick="chg('${id}',1)">+</button>`:`<button class="add" onclick="chg('${id}',1)">Add</button>`}
function chg(id,d){const q=Math.max(0,(W.cart[id]||0)+d);if(q)W.cart[id]=q;else delete W.cart[id];const e=$('#it-'+id+' .stp');if(e)e.innerHTML=stp(id);bar();if($('#ov').innerHTML)cart()}
function bar(){const b=$('#bar');if(!b)return;const n=cnt();b.innerHTML=`<div>${W.t?'Table '+W.t:'Pick a table'}<small>🛒 ${n} item${n===1?'':'s'} · ${rs(sum())}</small></div><button class="cta" ${n?'':'disabled'} onclick="cart()">View cart</button>`}
function cart(){
 if(!cnt()){closeOv();return}
 const it=cartItems(),m=est(it);
 $('#ov').innerHTML=`<div class="ov" onclick="if(event.target===this)closeOv()"><div class="sheet"><div class="oh" style="--c:${W.t?col(W.t):'var(--head)'};border-radius:12px"><div class="tc">${W.t||'?'}</div><div class="m"><b>Your cart</b>Estimated ready in ~${m} min</div></div>
 <div class="sl" style="margin:10px 0;border-top:1px solid var(--line);border-radius:12px">${it.filter(i=>i.k!=='cu').map(i=>`<div class="it"><span class="n">${E(i.n)}</span><span class="p">${rs(i.p*i.q)}</span><span class="stp"><button class="m" onclick="chg('${i.id}',-1)">−</button><b>${i.q}</b><button onclick="chg('${i.id}',1)">+</button></span></div>`).join('')}${W.custom.map((c,j)=>`<div class="it"><span class="n">✍️ ${E(c.n)}</span><span class="stp"><button class="m" onclick="cq(${j},-1)">−</button><b>${c.q}</b><button onclick="cq(${j},1)">+</button></span></div>`).join('')}</div>
 <label for="cn"><b>Item not on the menu</b></label><div class="crt"><input id="cn" class="fld" placeholder="e.g. Plain dosa, no sugar tea"><input id="cx" class="fld" type="number" min="1" value="1" style="width:70px"><button class="cta" onclick="addC()">Add</button></div>
 <label for="nt"><b>Notes for kitchen</b></label><textarea id="nt" rows="2" placeholder="e.g. less spicy, no onion" oninput="W.note=this.value">${E(W.note)}</textarea>
 <div class="tot"><span>Total</span><span>${rs(sum())}</span></div>
 <div class="act"><button class="ghost" onclick="closeOv()">Back</button><button class="cta" onclick="send()">Place order &amp; start timer</button></div></div></div>`}
function cq(j,d){W.custom[j].q+=d;if(W.custom[j].q<1)W.custom.splice(j,1);bar();cart()}
function addC(){const n=$('#cn').value.trim();if(!n){toast('Type the item name');return}W.custom.push({n,q:Math.max(1,+$('#cx').value||1)});bar();cart()}
function closeOv(){$('#ov').innerHTML=''}
function send(){
 if(!W.t){closeOv();toast('Choose a table first');return}
 const items=cartItems(),min=est(items),num=S.n++,id='ABI-'+pad(num),now=Date.now();
 const o={id,num,table:W.t,waiter:W.who,items,notes:W.note.trim(),total:sum(),status:'PREPARING',min,t:{PREPARING:now},due:now+min*60000};
 S.o.push(o);W.cart={};W.custom=[];W.note='';W.t=null;W.sub='track';save();sched(o);closeOv();render();scrollTo(0,0);toast(id+' placed · reminder in '+min+' min')}
/* orders */
function rTrack(){
 const l=S.o.slice().sort((a,b)=>(a.status==='PREPARING'?0:1)-(b.status==='PREPARING'?0:1)||(a.status==='PREPARING'?a.due-b.due:b.t.NEW-a.t.NEW)).slice(0,40);
 $('#pg').innerHTML=l.length?l.map(o=>`<div class="oc" style="--c:${col(o.table)}"><div class="oh"><div class="tc">${o.table}</div><div class="m"><b>${o.id}</b>${o.waiter} · ${tm(o.t.PREPARING)} · ${rs(o.total)}</div><div style="text-align:right"><span class="pill" style="background:var(--s-${o.status})">${o.status==='PREPARING'?'IN PROGRESS':o.status}</span>${o.status==='PREPARING'?`<div class="cd" data-id="${o.id}"></div>`:''}</div></div><div class="ob">${grp(o.items)}<div id="nn-${o.id}">${o.notes?`<div class="note">${E(o.notes)}</div>`:''}</div>${o.status==='PREPARING'?`<div class="crt" style="margin-top:8px"><input id="n-${o.id}" class="fld" placeholder="Add note / item not on menu"><button class="ghost" onclick="addNote('${o.id}')">Add</button></div><div class="act"><button class="cta" onclick="served('${o.id}')">Mark served</button><button class="ghost" onclick="cancelO('${o.id}')">Cancel</button></div>`:''}</div></div>`).join(''):'<div class="empty">No orders yet. Start with New order.</div>';
}
function addNote(id){const i=$('#n-'+id),v=i.value.trim();if(!v)return;const o=S.o.find(x=>x.id===id);o.notes=(o.notes?o.notes+' | ':'')+v;save();i.value='';$('#nn-'+id).innerHTML=`<div class="note">${E(o.notes)}</div>`;toast('Note added to '+id)}
function done(id,s){const o=S.o.find(x=>x.id===id);o.status=s;o.t[s]=Date.now();save();unsched(o);render();toast(id+' → '+s)}
function served(id){done(id,'SERVED')}
function cancelO(id){if(confirm('Cancel '+id+'?'))done(id,'CANCELLED')}
/* reminders */
function askPerm(){try{if(LN()){LN().requestPermissions();LN().createChannel({id:'orders',name:'Order reminders',importance:5,vibration:true,visibility:1})}else if('Notification' in window)Notification.requestPermission().then(p=>toast(p==='granted'?'Alerts enabled':'Alerts blocked'))}catch(e){}}
const nid=(o,k)=>o.num*10+k;
function sched(o){const l=LN();if(!l)return;try{l.schedule({notifications:[0,3,6].map(k=>({id:nid(o,k),channelId:'orders',title:'ABI BAKES · Table '+o.table,body:(k?'Still waiting: ':'')+'Order '+o.id+' should be ready. Collect and serve!',schedule:{at:new Date(o.due+k*60000),allowWhileIdle:true}}))})}catch(e){}}
function unsched(o){const l=LN();if(!l)return;try{l.cancel({notifications:[0,3,6].map(k=>({id:nid(o,k)}))})}catch(e){}}
function beep(){try{const a=new(window.AudioContext||window.webkitAudioContext)();[0,.35].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.3,a.currentTime+t);o.start(a.currentTime+t);o.stop(a.currentTime+t+.25)})}catch(e){}}
function fire(o){try{navigator.vibrate&&navigator.vibrate([400,150,400,150,400])}catch(e){}beep();toast('⏰ Table '+o.table+' · '+o.id+' should be ready');
 try{if(!LN()&&'Notification' in window&&Notification.permission==='granted'){const t='ABI BAKES · Table '+o.table,b={body:'Order '+o.id+' should be ready. Collect and serve!',tag:o.id,requireInteraction:true};navigator.serviceWorker&&navigator.serviceWorker.ready?navigator.serviceWorker.ready.then(r=>r.showNotification(t,b)):new Notification(t,b)}}catch(e){}}
function tick(){
 const now=Date.now(),late=[];
 S.o.forEach(o=>{if(o.status!=='PREPARING')return;const r=o.due-now,c=document.querySelector('.cd[data-id="'+o.id+'"]');
  if(c){c.className='cd'+(r<=0?' late':'');c.textContent=r>0?'⏱ '+Math.floor(r/60000)+':'+String(Math.floor(r%60000/1000)).padStart(2,'0')+' left':'⏰ Serve now · '+Math.floor(-r/60000)+' min late'}
  if(r<=0){late.push(o);if(!o.al||now-o.al>=120000){o.al=now;save();fire(o)}}});
 const a=$('#al');if(a)a.innerHTML=late.map(o=>`<div class="alert"><span>⏰ <b>Table ${o.table}</b> · ${o.id} is ready – collect &amp; serve</span><button onclick="served('${o.id}')">Served</button></div>`).join('')}
load();W.who=S.who||'Waiter 1';render();setInterval(tick,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
try{if(!window.Capacitor&&'serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js')}catch(e){}
try{if(LN()){LN().requestPermissions();LN().createChannel({id:'orders',name:'Order reminders',importance:5,vibration:true,visibility:1})}}catch(e){}
