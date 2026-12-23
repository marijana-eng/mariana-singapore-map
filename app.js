(async()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const SITE=location.origin+'/',IN_CLAUDE=!!window.claude,BIG=IN_CLAUDE?'thumb':'covers',root=document.documentElement,wide=matchMedia('(min-width:900px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const IC={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500Z"/>',loc:'<path d="m21 3-7.500 18-2.700-7.800L3 10.500Z"/>',map:'<path d="M9 4 3 6.500v13.500l6-2.500 6 2.500 6-2.500V4l-6 2.500ZM9 4v13.500M15 6.500V20"/>',route:'<circle cx="6" cy="19" r="2.500"/><circle cx="18" cy="5" r="2.500"/><path d="M8.500 19H15a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h6.500"/>',spark:'<path d="M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900ZM19 16v4M17 18h4"/>',heart:'<path d="M12 20s-7.500-4.600-9-9.200C1.900 7.300 4.300 4.500 7.300 4.500c2 0 3.700 1.100 4.700 2.800 1-1.700 2.700-2.800 4.700-2.800 3 0 5.400 2.800 4.300 6.300-1.500 4.600-9 9.200-9 9.200Z"/>',send:'<path d="M12 20V5M5.500 11 12 4.500 18.500 11"/>',back:'<path d="m14.500 5-7 7 7 7"/>',go:'<path d="m9.500 5 7 7-7 7"/>',check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',plus:'<path d="M12 5v14M5 12h14"/>',share:'<path d="M12 15V4M8 7.500 12 3.500l4 4M5 12v7.500h14V12"/>',walk:'<circle cx="13" cy="4.500" r="1.500"/><path d="m8 21 3-6 3 2v4M10 9l3-1 2.500 3H18M12.500 8.500 11 15M10 9l-2 3"/>',train:'<rect x="6" y="4" width="12" height="13" rx="3"/><path d="M6 11h12M9 14.500h.01M15 14.500h.01M8.500 17 6.500 20.500M15.500 17l2 3.500"/>',cal:'<rect x="4" y="5.500" width="16" height="15" rx="3"/><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4"/>',clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',play:'<path d="M8 5.500v13l10.500-6.500Z"/>',star:'<path d="m12 4 2.500 5.200 5.700.800-4.100 4 1 5.600L12 16.900l-5.100 2.700 1-5.600-4.100-4 5.700-.800Z"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2.500"/><path d="M15 9V6.500A2.500 2.500 0 0 0 12.500 4h-6A2.500 2.500 0 0 0 4 6.500v6A2.500 2.500 0 0 0 6.500 15H9"/>',ticket:'<path d="M4 7h16v3.500a1.500 1.500 0 0 0 0 3V17H4v-3.500a1.500 1.500 0 0 0 0-3ZM14 7v10"/>',
R:'<path d="M7 3.500v6M4.500 3.500V8a2.500 2.500 0 0 0 5 0V3.500M7 10.500v10M17 3.500c-2 1-3 3.500-3 6.500 0 1.700.800 2.500 2 2.500h1ZM17 3.500v17"/>',B:'<path d="M5 5h14l-7 8ZM12 13v7M8.500 20h7M7 8h10"/>',C:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',S:'<path d="M12 3.500c3 3.500 5.500 6.500 5.500 10a5.500 5.500 0 0 1-11 0c0-3.500 2.500-6.500 5.500-10Z"/>',V:'<path d="M4 20h16M6 20v-9M10 20v-9M14 20v-9M18 20v-9M4 10.500 12 4.500l8 6Z"/>',H:'<path d="M12 3.500c.8 4.700 2.800 6.700 7.500 7.500-4.700.8-6.700 2.800-7.500 7.500-.8-4.700-2.800-6.700-7.500-7.500 4.700-.8 6.700-2.800 7.500-7.500ZM18.500 16.500v4M16.500 18.500h4"/>',P:'<path d="M5 8.500h14l-1 12H6ZM8.500 8.500V7a3.500 3.500 0 0 1 7 0v1.500"/>',D:'<path d="M4 15.500h16l-2 4H6ZM12 15.500V4l6 8.500h-6M9.500 7 6.500 12.500h3"/>'};
$('#icons').innerHTML=Object.entries(IC).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('');
const ic=k=>`<svg class="i" aria-hidden="true"><use href="#i-${k}"/></svg>`;
const CAT={'Restaurants & food':['R','#E2711D','Food'],'Bars & cocktails':['B','#7C5CE0','Bars'],'Clubs':['C','#E0457B','Clubs'],'Spa, pools & hotels':['S','#159A8C','Spa & pools'],'Hair, skin & beauty':['H','#D9629B','Beauty'],'Shopping':['P','#B8860B','Shopping'],'Sights':['V','#2F73E0','Sights'],'Day trips':['D','#4B9A3A','Day trips']};
const D=await(await fetch('places.json')).json(),base=await(await fetch('basemap.json')).json();
const P=D.places,by=Object.fromEntries(P.map(p=>[p.id,p])),H=Object.fromEntries(D.hoods.map(h=>[h.id,h.name])),DAY=Object.fromEntries(D.days.map(d=>[d.id,d]));
const seen={};for(const p of P){p.k=CAT[p.category];p.sug=p.source!=='TikTok';p.f=p.image?p.image.split('/').pop():'';p.nm=Guide.norm(p.name);p.own=Guide.norm([p.name,p.category,p.area,H[p.hood],p.description,p.tags.join(' '),(p.branches||[]).map(b=>b.label+' '+b.address).join(' ')].join(' '));p.hay=p.own+' '+Guide.norm([p.tiktok.map(t=>t.caption+' '+t.handle).join(' ')].join(' '));
  const c=p.lat.toFixed(4)+p.lng.toFixed(4),n=seen[c]=(seen[c]||0)+1;p.mx=p.lng+(n>1?.00016*Math.cos(n*2.1):0);p.my=p.lat+(n>1?.00016*Math.sin(n*2.1):0)}
const saved=new Set(ls.get('bkk-sacuvano',[])),been=new Set(ls.get('bkk-bila',[]));
let my=ls.get('bkk-plan',[]),me=null,cats=new Set(),nowOnly=false,tips=ls.get('bkk-tips',true),mode='area',q='',sel=null,focus=null,shared=null;
const saveMy=()=>ls.set('bkk-plan',my);
const SL={b:'Breakfast',m:'Morning',l:'Lunch',a:'Afternoon',s:'Sunset',d:'Dinner',n:'Drinks',x:'Late night'};
const vis=()=>{const t=Guide.norm(q).split(/\s+/).filter(Boolean),s=Guide.slot(Guide.now());return P.filter(p=>(tips||!p.sug)&&(!cats.size||cats.has(p.category))&&(!nowOnly||p.when.includes(s))&&t.every(w=>p.hay.includes(w))).map(p=>[p,t.length?t.every(w=>p.nm.includes(w))?0:t.every(w=>p.own.includes(w))?1:2:0]).sort((a,b)=>a[1]-b[1]).map(x=>x[0])};
const dist=(a,b)=>{const d=Guide.km(a,b);return d<1?Math.round(d*100)*10+' m':d<10?d.toFixed(1)+' km':Math.round(d)+' km'};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};

/* ---------- pieces ---------- */
const ph=(p,c='')=>`<div class="ph ${p.f?'':'noimg'} ${c}">${ic(p.k[0])}${p.f?`<img src="thumb/${p.f}" alt="" loading="lazy" decoding="async">`:''}`;
const bdg=p=>p.closed?/ended/.test(p.note)?'Ended':'Closed':been.has(p.id)?'Been here':p.sug?'Extra tip':'';
const fav=p=>`<button class="fav" type="button" data-a="fav" data-id="${p.id}" aria-pressed="${saved.has(p.id)}" aria-label="Save ${esc(p.name)}">${ic('heart')}</button>`;
const card=(p,why)=>`<div class="card ${p.closed?'off':''}" style="--c:${p.k[1]}" data-card="${p.id}"><a href="#${p.id}" style="text-decoration:none;display:block">${ph(p)}${bdg(p)?`<span class="bdg">${bdg(p)}</span>`:''}</div><b>${esc(p.name)}</b><small>${why?esc(why):`<i class="dot"></i>${p.k[2]}${me?' · '+dist(me,p):''}`}</small></a>${fav(p)}</div>`;
const row=(p,s)=>`<a class="row ${p.closed?'off':''}" href="#${p.id}" style="--c:${p.k[1]}" data-card="${p.id}">${ph(p)}</div><div><b>${esc(p.name)}</b><small>${s||`<i class="dot"></i>${p.k[2]} · ${esc(H[p.hood])}`}</small></div></a>`;
const empty=(t,s,b='')=>`<div class="empty"><b>${t}</b>${s}${b?'<br>'+b:''}</div>`;
const rail=(l,why)=>`<div class="rail">${l.map(p=>card(p,why&&why[p.id])).join('')}</div>`;
const gdir=p=>`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.name+(p.branches?' '+p.branches[0].address:'')+(/2$|west|south/.test(p.hood)?' Thailand':' Bangkok'))}`;
const ext='target="_blank" rel="noopener"';
const stripOf=ids=>`<div class="strip">${ids.map(i=>by[i]).filter(p=>p&&p.f).slice(0,4).map(p=>`<span style="background-image:url(thumb/${p.f})"></span>`).join('')||'<span></span>'}</div>`;
const leg=(a,b)=>{const d=Guide.km(a,b)*1.3;return d<.05?'':`<div class="leg">${d<1.7?ic('walk')+`about ${Math.max(1,Math.round(d*13))} min walk`:ic('train')+`${d.toFixed(1)} km, train or taxi`}</div>`};
const stops=(l,o={})=>`<ol class="stops in">${l.map((s,i)=>{const p=by[s.id];return(i?leg(by[l[i-1].id],p):'')&&`<li>${leg(by[l[i-1].id],p)}</li>`||''}).map((g,i)=>{const s=l[i],p=by[s.id];return g+`<li class="stop ${o.edit?'ed':''}" style="--c:${p.k[1]}">${o.edit?`<input class="tm" type="time" value="${esc(s.time)}" data-time="${i}" aria-label="Time for ${esc(p.name)}">`:`<span class="tm">${esc(s.time)}</span>`}<a href="#${p.id}" data-card="${p.id}">${ph(p)}</div><div><b>${esc(p.name)}</b><small>${esc(s.why||p.k[2]+' · '+H[p.hood])}</small></div></a>${o.edit?`<button class="xb" type="button" data-a="rmstop" data-i="${i}" aria-label="Remove ${esc(p.name)}">${ic('x')}</button>`:'<span></span>'}</li>`}).join('')}</ol>`;
const gday=l=>{const n=s=>encodeURIComponent(by[s.id].name+' Bangkok');return`https://www.google.com/maps/dir/?api=1&origin=${n(l[0])}&destination=${n(l[l.length-1])}${l.length>2?'&waypoints='+l.slice(1,-1).slice(0,9).map(n).join('%7C'):''}`};
const planLink=l=>SITE+'#plan='+l.map(s=>s.time+'-'+s.id).join(',');

/* ---------- views ---------- */
const V={
explore(){const l=vis(),L=[];
  const n=l.filter(p=>!p.sug).length,x=l.length-n;
  L.push(`<div class="hd"><h1>${q?`${l.length} result${l.length===1?'':'s'}`:cats.size||nowOnly?`${l.length} places`:'Bangkok, saved by me'}</h1><p>${q||cats.size||nowOnly?nowOnly?'Good for right now: '+SL[Guide.slot(Guide.now())].toLowerCase():'Tap a card to see it on the map':`${n} from TikTok${x?`, plus ${x} extra tips`:''}`}</p></div>`);
  if(!l.length)return L.join('')+empty('Nothing here','Try another word or clear the filters.','<button class="btn s" type="button" data-a="clear">Clear filters</button>');
  if(q)return L.join('')+l.map(p=>row(p)).join('');
  L.push(`<div class="seg" role="group" aria-label="Group by">${[['area','By area'],['time','By time of day'],['near','Nearest']].map(([k,t])=>`<button type="button" data-a="mode" data-v="${k}" aria-pressed="${mode===k}">${t}</button>`).join('')}</div>`);
  if(mode==='area')for(const h of D.hoods){const a=l.filter(p=>p.hood===h.id);if(a.length)L.push(`<section class="sec"><a class="sech" href="#area-${h.id}"><h2>${esc(h.name)}</h2><span>${a.length}</span>${ic('go')}</a>${rail(a.sort(ord))}</section>`)}
  if(mode==='time'){const ks='bmlasdnx',c=ks.indexOf(Guide.slot(Guide.now()));for(let i=0;i<8;i++){const k=ks[(c+i)%8],a=l.filter(p=>p.when.includes(k));if(a.length)L.push(`<section class="sec"><div class="sech"><h2>${SL[k]}</h2><span>${i?a.length:a.length+', good now'}</span></div>${rail(a.sort(ord))}</section>`)}}
  if(mode==='near')L.push(me?l.filter(p=>!p.closed).sort((a,b)=>Guide.km(me,a)-Guide.km(me,b)).map(p=>row(p,`<i class="dot"></i>${dist(me,p)} · ${p.k[2]}`)).join(''):empty(IN_CLAUDE?'Location works on the website':'Where are you?',IN_CLAUDE?'Claude does not allow location here.':'Turn on location and the closest places come first.',IN_CLAUDE?`<a class="btn p" href="${SITE}" ${ext}>Open the website</a>`:'<button class="btn p" type="button" data-a="gps">Use my location</button>'));
  return L.join('')},
area(id){const l=vis().filter(p=>p.hood===id).sort(ord),d=D.days.find(d=>d.hoods.includes(id));
  return`<div class="bar"><button class="rnd" type="button" data-a="back" aria-label="Back">${ic('back')}</button><h1>${esc(H[id])}</h1></div>${d&&d.stops.length>1?`<a class="li" href="#day-${d.id}">${ic('route')}<span><b>${esc(d.title)}</b><small>Ready-made day with this area</small></span>${ic('go')}</a>`:''}<div class="grid in" style="padding-top:14px">${l.map(p=>card(p)).join('')}</div>`},
place(id){const p=by[id],s=saved.has(id),b=been.has(id),near=P.filter(x=>x!==p&&!x.closed&&(tips||!x.sug)).map(x=>[x,Guide.km(p,x)]).filter(x=>x[1]<3).sort((a,b)=>a[1]-b[1]).slice(0,8);
  return`<article style="--c:${p.k[1]}"><div class="hero ${p.f?'':'noimg'}" ${p.f?'':'style="aspect-ratio:2.4"'}>${p.f?`<img id="hero" src="thumb/${p.f}" data-full="${BIG}/${p.f}" alt="${esc(p.name)}"><button class="zoom" type="button" data-a="photo" data-id="${id}" aria-label="Open photo"></button>`:ic(p.k[0])}<button class="rnd back" type="button" data-a="back" aria-label="Back">${ic('back')}</button><div class="rt"><button class="rnd" type="button" data-a="been" data-id="${id}" aria-pressed="${b}" aria-label="Been here">${ic('check')}</button><button class="rnd" type="button" data-a="fav" data-id="${id}" aria-pressed="${s}" aria-label="Save">${ic('heart')}</button></div></div>
  <div class="pd in"><span class="cat"><i class="dot"></i>${esc(p.category)}</span><h1>${esc(p.name)}</h1><p style="color:var(--mut)">${esc(p.area)}${me?' · '+dist(me,p)+' from you':''}</p>
  ${p.note?`<div class="note">${esc(p.note)}</div>`:''}<p class="txt">${esc(p.description)}</p>
  <div class="facts">${p.sug?'<span>Extra tip, not from TikTok</span>':''}${[...p.when].map(k=>`<span>${SL[k]}</span>`).join('')}</div></div>
  <div class="btns"><a class="btn ${p.book?'':'p'}" href="${gdir(p)}" ${ext}>${ic('loc')}Directions</a>${p.book?`<button class="btn p" type="button" data-a="book" data-id="${id}">${ic(p.book==='tickets'?'ticket':'cal')}${p.book==='tickets'?'Tickets':'Reserve'}</button>`:''}${p.closed?'':`<button class="btn" type="button" data-a="add" data-id="${id}" ${p.book?'style="grid-column:1/-1"':''}>${ic('plus')}Add to a day</button>`}</div>
  ${p.branches?`<h2 class="sub">${p.branches.length>1?'Branches':'Where'}</h2>${p.branches.map(x=>`<a class="li" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+' '+x.address+' Bangkok')}" ${ext}><span><b>${esc(x.label)}</b><small>${esc(x.address)}</small></span>${ic('go')}</a>`).join('')}`:''}
  <a class="li" href="${esc(p.google_maps_url)}" ${ext}>${ic('map')}<span><b>Google Maps</b><small>Opening hours, phone, reviews</small></span>${ic('go')}</a>
  ${p.tiktok.map(t=>`<a class="li" href="${esc(t.url)}" ${ext}>${ic('play')}<span><b>Watch on TikTok</b><small>${esc(t.handle)}</small></span>${ic('go')}</a>`).join('')}
  ${near.length?`<h2 class="sub" style="padding-top:22px">Close by</h2>${rail(near.map(x=>x[0]),Object.fromEntries(near.map(x=>[x[0].id,dist(p,x[0])+' away'])))}`:''}</article>`},
days(){return`<div class="hd"><h1>Your days</h1><p>Build your own or start from a ready-made one.</p></div>${my.map((d,i)=>`<a class="day" href="#my-${i}">${stripOf(d.stops.map(s=>s.id))}<div><h2>${esc(d.name)}</h2><p>${d.date?esc(nice(d.date))+' · ':''}${d.stops.length} stop${d.stops.length===1?'':'s'}</p></div></a>`).join('')}<div style="padding:0 16px 26px"><button class="btn w" type="button" data-a="newday">${ic('plus')}New day</button></div><h2 class="sub">Ready-made, grouped by distance</h2>${D.days.map(d=>`<a class="day" href="#day-${d.id}">${stripOf(d.stops.map(s=>s[1]))}<div><h2>${esc(d.title)}</h2><p>${esc(d.blurb)} ${d.stops.length} stop${d.stops.length>1?'s':''}.</p></div></a>`).join('')}`},
day(id){const d=DAY[id],l=d.stops.map(([time,id])=>({time,id})),rest=P.filter(p=>d.hoods.includes(p.hood)&&!p.closed&&!l.some(s=>s.id===p.id)&&(tips||!p.sug));
  return`<div class="bar"><button class="rnd" type="button" data-a="back" aria-label="Back">${ic('back')}</button><h1>${esc(d.title)}</h1></div><div class="hd"><p>${esc(d.blurb)} Times are a suggestion, so check opening hours.</p></div>${stops(l)}<div class="btns"><button class="btn p" type="button" data-a="copyday" data-id="${id}">Save to my days</button><a class="btn" href="${l.length>1?gday(l):gdir(by[l[0].id])}" ${ext}>${ic('loc')}Google Maps</a></div>${rest.length?`<h2 class="sub" style="padding-top:10px">Swap in, same area</h2>${rail(rest)}`:''}`},
my(i){const d=my[i];return`<div class="bar"><button class="rnd" type="button" data-a="back" aria-label="Back">${ic('back')}</button><h1>${esc(d.name)}</h1></div><div class="f" style="grid-template-columns:3fr 2fr;margin:0 16px 12px"><label>Name<input id="dname" value="${esc(d.name)}" maxlength="60"></label><label>Date<input id="ddate" type="date" value="${esc(d.date||'')}"></label></div>${d.stops.length?stops(d.stops,{edit:1}):empty('No stops yet','Open a place and tap Add to a day, or ask the guide for ideas.')}<div class="btns">${d.stops.length?`<a class="btn p" href="${d.stops.length>1?gday(d.stops):gdir(by[d.stops[0].id])}" ${ext}>${ic('loc')}Google Maps</a><button class="btn" type="button" data-a="share">${ic('share')}Share</button>`:''}<button class="btn" type="button" data-a="delday" style="grid-column:1/-1">Delete this day</button></div>`},
plan(){const l=shared;return`<div class="bar"><button class="rnd" type="button" data-a="back" aria-label="Back">${ic('back')}</button><h1>A day for you</h1></div>${stops(l)}<div class="btns"><button class="btn p" type="button" data-a="saveshared">Save to my days</button><a class="btn" href="${l.length>1?gday(l):gdir(by[l[0].id])}" ${ext}>${ic('loc')}Google Maps</a></div>`},
saved(){const a=P.filter(p=>saved.has(p.id)),b=P.filter(p=>been.has(p.id));return`<div class="hd"><h1>Saved</h1><p>Kept on this device.</p></div>${a.length?`<div class="grid in">${a.map(p=>card(p)).join('')}</div>`:empty('Nothing saved yet','Tap the heart on any place.','<a class="btn s" href="#explore">Explore places</a>')}${b.length?`<h2 class="sub" style="padding-top:28px">Been here</h2><div class="grid">${b.map(p=>card(p)).join('')}</div>`:''}`},
ask(){return`<div class="hd"><h1>What are you in the mood for?</h1><p>Answers use only the places on this map.</p></div><button class="eng" type="button" data-a="engine">${ic('spark')}<span>Answered by <b>${ENG[engine].n}</b> · Change</span></button>${chat.length?`<div class="msgs">${chat.map(bub).join('')}</div>`:`<div class="sug">${['Romantic drinks tonight','I’m tired and want something quiet','Tomorrow I have a full day, give me 3 cool activities','I’m hungry, something local and cheap','Hidden cocktail bar in Chinatown tonight','Massage and a rooftop after, where?'].map(s=>`<button type="button" data-a="say">${esc(s)}</button>`).join('')}</div>`}<div id="busy"></div>`}};
const ord=(a,b)=>(a.closed-b.closed)||(a.sug-b.sug)||(saved.has(b.id)-saved.has(a.id));
const nice=d=>{const [y,m,x]=d.split('-').map(Number);return new Date(y,m-1,x).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})};

/* ---------- chat ---------- */
const ENG={guide:{n:'the built-in guide',d:'Free, instant, no account. Matches mood, time, area and distance, but it is not a real AI.'},claude:{n:'your Claude',d:'Real AI inside this page, on the Claude account of whoever is looking.'},key:{n:'Claude with your API key',d:'Real AI in this chat. The key stays in this browser and goes only to Anthropic, who bills it to you.'}};
let engine='guide',chat=[],shown=new Set(),prev=null,sampler=null,busy=false;
const getKey=()=>ls.get('bkk-ai-key','');if(getKey())engine='key';
if(IN_CLAUDE&&claude.use)claude.use('sample').then(s=>{if(s){sampler=s;engine='claude';if(cur()==='ask'&&!chat.length)paint()}}).catch(()=>{});
const ctx=()=>({places:P.filter(p=>tips||!p.sug),hoods:H,been,saved,me,shown,prev,site:SITE});
const bub=(m,i)=>m.u?`<div class="m u">${esc(m.t)}</div>`:`<div class="m a">${esc(m.t)}</div>${m.places.length?`<div class="res">${rail(m.places.map(x=>by[x.id]),Object.fromEntries(m.places.map(x=>[x.id,x.why])))}</div>`:''}${m.plan.length?`<div class="res">${stops(m.plan)}</div>`:''}<div class="acts">${m.places.length||m.plan.length?`<button class="btn s" type="button" data-a="showmsg" data-i="${i}">${ic('map')}Show on map</button>`:''}${m.plan.length||m.places.length>1?`<button class="btn s" type="button" data-a="saveplan" data-i="${i}">${ic('plus')}Save as my day</button>`:''}${m.src==='guide'?`<a class="btn s" href="https://claude.ai/new?q=${encodeURIComponent(m.h)}" ${ext}>Ask my Claude</a><a class="btn s" href="https://chatgpt.com/?q=${encodeURIComponent(m.h)}" ${ext}>Ask my ChatGPT</a>`:''}</div>`;
async function ai(text){const c=ctx(),sys=Guide.system(c),hist=chat.slice(-9,-1).map(m=>({role:m.u?'user':'assistant',content:m.u?m.t:JSON.stringify({reply:m.t,places:m.places,plan:m.plan})}));
  while(hist.length&&hist[0].role!=='user')hist.shift();
  let out;
  if(engine==='claude'){const ms=[...hist,{role:'user',content:text}];ms[0]={role:'user',content:sys+'\n\nUSER\n'+ms[0].content};out=(await sampler(ms,{modelTier:'default',cache:false})).text}
  else{const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':getKey(),'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-sonnet-5-6',max_tokens:2000,system:sys,messages:[...hist,{role:'user',content:text}]})});
    const j=await r.json().catch(()=>({}));if(!r.ok)throw{code:r.status,message:j.error?.message};out=(j.content||[]).filter(b=>b.type==='text').map(b=>b.text).join('')}
  return Guide.read(out,id=>by[id]&&!by[id].closed)}
async function ask(text){text=text.trim().slice(0,600);if(!text||busy)return;busy=true;chat.push({u:1,t:text});paint();$('#busy').innerHTML='<div class="think" aria-label="Thinking"><i></i><i></i><i></i></div>';end();
  let r,src=engine,pre='';
  if(engine!=='guide')try{r=await ai(text)}catch(e){src='guide';const c=e?.code;if(c==='not_granted'){engine='guide'}pre=(c===401?'Your API key was not accepted.':c===429||c==='rate_limited'?'Your Claude is at its limit for now.':'Your Claude did not answer.')+' Here is the built-in guide instead.\n\n'}
  if(!r){if(src==='guide'&&!pre)await new Promise(f=>setTimeout(f,350));const s=Guide.suggest(text,ctx());prev=s.q;r=s}
  [...r.places,...r.plan].forEach(x=>shown.add(x.id));
  chat.push({t:pre+r.reply,places:r.places,plan:r.plan,src,h:Guide.handoff(text,ctx())});busy=false;if(cur()!=='ask')return;paint();
  if(r.places.length||r.plan.length)showMsg(chat.length-1,1);const a=$$('.m.u').pop();a&&setTimeout(()=>a.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'}),60)}
const end=()=>{const v=$('#view');v.scrollTop=v.scrollHeight};
function showMsg(i,quiet){const m=chat[i],l=m.plan.length?m.plan:m.places;setFocus(l.map(x=>x.id),m.plan.length>1);if(!wide.matches)snap(quiet?1:2)}
$('#composer').onsubmit=e=>{e.preventDefault();const t=$('#msg').value;$('#msg').value='';$('#msg').blur();ask(t)};

/* ---------- dialogs ---------- */
const dlg=$('#dlg');const open=(h,c='')=>{dlg.className=c;dlg.innerHTML=h;dlg.open||dlg.showModal()};
const X=`<button class="rnd x" type="button" data-a="close" aria-label="Close" style="box-shadow:none">${ic('x')}</button>`;
const sgDate=(o=0)=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok'}).format(new Date(Date.now()+o*864e5));
function book(id){const p=by[id],tk=p.book==='tickets',t=p.when[0]&&Guide.T0[[...p.when].find(k=>'dnsl'.includes(k))||p.when[0]];
  open(`<div class="bx">${X}<h2>${tk?'Tickets for':'Reserve'} ${esc(p.name)}</h2><p>The place confirms the booking, not this map.</p><div class="f"><label>Date<input id="bd" type="date" min="${sgDate()}" value="${sgDate(1)}"></label><label>Time<input id="bt" type="time" value="${t}"></label><label>People<input id="bn" type="number" min="1" max="20" value="2" inputmode="numeric"></label></div><label class="lab">Message to send<textarea id="bm"></textarea></label><div class="stk" id="bl"></div></div>`);
  const up=e=>{const d=$('#bd').value||sgDate(1),h=$('#bt').value||'19:00',n=Math.max(1,+$('#bn').value||1),when=`${nice(d)} at ${h}`,ppl=`${n} ${n>1?'people':'person'}`;
    if(e?.target.id!=='bm')$('#bm').value=tk?`Hi, are tickets available for ${ppl} on ${when}?`:`Hi, I’d like to reserve a table for ${ppl} on ${when}. Could you please confirm if that’s possible? Thank you!`;
    const a=d.replace(/-/g,'')+'T'+h.replace(':','')+'00',eh=(+h.slice(0,2)+2),b=eh<24?d.replace(/-/g,'')+'T'+String(eh).padStart(2,'0')+h.slice(3)+'00':d.replace(/-/g,'')+'T235900';
    const pr=`Please help me book ${p.name} in Bangkok, Thailand (${p.area}) for ${ppl} on ${when}. ${tk?'Find the official ticket page':'Find how they take reservations'}, check availability, and if you can use a browser, fill in the booking for me. Show me the final details and price and wait for my yes before you confirm or pay anything. If that time is full, suggest the closest free times.`;
    $('#bl').innerHTML=`<a class="btn p" href="https://claude.ai/new?q=${encodeURIComponent(pr)}" ${ext}>${ic('spark')}Let my Claude book it</a><a class="btn" href="${tk?'https://www.google.com/search?q='+encodeURIComponent(p.name+' Bangkok official tickets'):esc(p.google_maps_url)}" ${ext}>${tk?'Find official tickets':'Reserve or call on Google Maps'}</a><button class="btn" type="button" data-a="copymsg">${ic('copy')}Copy message</button><a class="btn" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(p.name)}&dates=${a}/${b}&ctz=Asia/Bangkok&location=${encodeURIComponent(p.name+', '+p.area+', Thailand')}" ${ext}>${ic('cal')}Add to Google Calendar</a>`};
  dlg.oninput=up;up()}
function addTo(id){open(`<div class="bx">${X}<h2>Add to a day</h2><p>${esc(by[id].name)}</p><div class="stk">${my.map((d,i)=>`<button class="opt" type="button" data-a="addto" data-i="${i}" data-id="${id}">${ic('cal')}<span><b>${esc(d.name)}</b><small>${d.stops.length} stops</small></span></button>`).join('')}<button class="btn p" type="button" data-a="addto" data-i="-1" data-id="${id}">${ic('plus')}New day</button></div></div>`)}
function engines(){open(`<div class="bx">${X}<h2>Who should answer?</h2><div class="stk">${['guide',...(sampler?['claude']:[]),'key'].map(k=>`<button class="opt" type="button" data-a="seteng" data-v="${k}" aria-pressed="${engine===k}"><span><b>${ENG[k].n[0].toUpperCase()+ENG[k].n.slice(1)}</b><small>${ENG[k].d}</small></span></button>`).join('')}</div><form id="kf" ${engine==='key'?'':'hidden'}><label class="lab" style="margin-top:16px">Claude API key<input id="apikey" type="password" autocomplete="off" placeholder="${getKey()?'Saved on this device':'sk-ant-…'}"></label><p style="font-size:13px">Set a spending limit in your Anthropic Console first, and don’t add a key on a shared device.</p><div class="btns" style="padding:0;margin-bottom:0"><button class="btn p">Save key</button><button class="btn" type="button" data-a="delkey">Remove key</button></div></form><p style="font-size:14px;margin-top:16px">No key? Every guide answer has <b>Ask my Claude</b> and <b>Ask my ChatGPT</b>. They open your own account with the question and matching places filled in.</p></div>`);
  $('#kf').onsubmit=e=>{e.preventDefault();const v=$('#apikey').value.trim();if(v)ls.set('bkk-ai-key',v);if(getKey()){engine='key';dlg.close();paint();toast('Claude is connected on this device')}}}

/* ---------- router ---------- */
let depth=0,last='',tab='explore';const pos=new Map();
const cur=()=>{let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}return h||'explore'};
function parse(h){if(by[h])return['place',h];if(h.startsWith('plan=')){shared=h.slice(5).split(',').map(s=>{const m=s.match(/^(?:(\d\d:\d\d)-)?([a-z]\d+)$/);return m&&by[m[2]]&&{time:m[1]||'12:00',id:m[2]}}).filter(Boolean).slice(0,20);return shared.length?['plan','']:['explore','']}
  const m=h.match(/^(area|day|my)-(.+)$/);if(m&&(m[1]==='area'?H[m[2]]:m[1]==='day'?DAY[m[2]]:my[m[2]]))return[m[1],m[2]];return[['days','ask','saved'].includes(h)?h:'explore','']}
function paint(){const [t,id]=parse(cur());$('#view').innerHTML=V[t](id)}
function route(first){const h=cur(),[t,id]=parse(h),from=last;if(last)pos.set(last,$('#view').scrollTop);
  const src=route.rect;route.rect=null;last=h;
  if(['explore','days','ask','saved'].includes(t))tab=t;else if(t==='area')tab='explore';else if(['day','my','plan'].includes(t))tab='days';
  document.body.dataset.tab=t==='place'?'place':t==='area'?'area':tab;document.body.dataset.page=t;$$('#nav a').forEach(a=>a.dataset.t===tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  paint();measure();sel=t==='place'?id:null;
  const v=$('#view');v.scrollTop=['explore','days','ask','saved','area','day','my'].includes(t)&&pos.get(h)||0;
  if(t==='place'){const im=$('#hero');if(im){const f=new Image();f.onload=()=>{im.isConnected&&(im.src=f.src)};f.src=im.dataset.full;
      if(src&&!calm.matches){const r=im.getBoundingClientRect();if(r.width)im.animate([{transform:`translate(${src.left-r.left}px,${src.top-r.top}px) scale(${src.width/r.width},${src.height/r.height})`,opacity:.7},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.32,.72,0,1)'})}}
    if(!focus||!focus.ids.includes(id))setFocus(null);pins();fly(by[id],first);snap(1)}
  else if(t==='area'){setFocus(null);fit(P.filter(p=>p.hood===id));snap(1)}
  else if(t==='day'){setFocus(DAY[id].stops.map(s=>s[1]),true);snap(1)}
  else if(t==='my'){my[id].stops.length?setFocus(my[id].stops.map(s=>s.id),true):setFocus(null);snap(1)}
  else if(t==='plan'){setFocus(shared.map(s=>s.id),true);snap(1)}
  else if(t==='ask'){if(!from.match(/^[ts]\d/)){setFocus(null)}snap(chat.length?1:0)}
  else{setFocus(null);if(!first&&t!=='explore')snap(0);else if(!first&&/^(area|day|plan)/.test(from))home();if(first)snap(1)}
  if(!first)depth++}
addEventListener('hashchange',()=>route());
const go=h=>{if(cur()===h)route();else location.hash=h};
const back=()=>{if(depth>0&&history.length>1){depth-=2;history.back()}else go(tab)};

/* ---------- bottom sheet ---------- */
const sh=$('#sheet');let H0=0,Y=[0,0,0],at=1,y=0;
function measure(){const dr=sh.classList.contains('drag');sh.classList.add('drag');const r=sh.offsetHeight;if(!dr)sh.classList.remove('drag');H0=r;const tb=62+(parseFloat(getComputedStyle($('#nav')).paddingBottom)||0);Y=[0,Math.max(0,r-innerHeight*.52),Math.max(0,r-tb-(document.body.dataset.page==='ask'?150:86))]}
function snap(i){at=i;document.body.dataset.at=i;y=Y[i];if(wide.matches){sh.style.transform='';root.style.removeProperty('--pk');return}sh.style.transform=`translateY(${y}px)`;root.style.setProperty('--pk',Math.min(H0-y,innerHeight*.52)+4+'px');sh.dataset.at=i}
const sheetPx=()=>wide.matches?0:Math.min(H0-Y[at],innerHeight*.55);
{let s=null;const v=$('#view');
sh.addEventListener('touchstart',e=>{if(wide.matches||e.touches.length>1)return;s={x:e.touches[0].clientX,y:e.touches[0].clientY,y0:y,m:0,t:e.timeStamp,ly:e.touches[0].clientY,v:0,g:!!e.target.closest('.grab')}},{passive:true});
sh.addEventListener('touchmove',e=>{if(!s||s.m===2)return;const c=e.touches[0],dx=c.clientX-s.x,dy=c.clientY-s.y;
  if(!s.m){if(Math.hypot(dx,dy)<6)return;if(Math.abs(dx)>Math.abs(dy)&&!s.g){s.m=2;return}if(at===0&&!s.g&&!(dy>0&&v.scrollTop<=0)){s.m=2;return}s.m=1;sh.classList.add('drag');s.y=c.clientY}
  if(e.cancelable)e.preventDefault();const d=c.clientY-s.y;y=Math.max(-14,Math.min(Y[2]+20,s.y0+d));s.v=(c.clientY-s.ly)/Math.max(1,e.timeStamp-s.t);s.ly=c.clientY;s.t=e.timeStamp;sh.style.transform=`translateY(${y}px)`},{passive:false});
const up=e=>{if(!s)return;if(s.m===1){sh.classList.remove('drag');const p=y+s.v*180;let i=Y.map((k,i)=>[Math.abs(k-p),i]).sort((a,b)=>a[0]-b[0])[0][1];snap(i)}s=null};
sh.addEventListener('touchend',up);sh.addEventListener('touchcancel',up);
$('#grab').onclick=()=>snap(at===0?1:at===1?0:1);
v.addEventListener('focusin',e=>{if(!wide.matches&&at===2&&e.target.matches(':focus-visible'))snap(0)})}
addEventListener('resize',()=>{measure();snap(at)});
// Phone keyboard: iOS slides the page up under it, so the chat is laid out inside the part of the screen that is really visible
{const vv=window.visualViewport,msg=$('#msg');let on=false;
const kbd=()=>{if(!vv)return;const now=!wide.matches&&document.activeElement===msg&&innerHeight-vv.height>120;
  if(now){root.style.setProperty('--vt',vv.offsetTop+'px');root.style.setProperty('--vh',vv.height+'px')}
  if(now!==on){on=now;document.body.classList.toggle('kbd',on);if(on){at=0;if(chat.length)end();else $('#view').scrollTop=0}else{measure();snap(at)}}};
if(vv){vv.addEventListener('resize',kbd);vv.addEventListener('scroll',kbd)}
msg.addEventListener('focus',()=>{if(!wide.matches)snap(0);[60,250,450,800].forEach(t=>setTimeout(kbd,t))});msg.addEventListener('blur',()=>setTimeout(kbd,60))}

/* ---------- map ---------- */
const dark=()=>root.dataset.t==='dark'||!root.dataset.t&&root.dataset.theme==='dark';
let online=false,map=null,me3d=false;
const empt={type:'FeatureCollection',features:[]};let routeG=empt,meG=empt;
function style(){const d=dark(),c=d?{sea:'#0E1B26',land:'#1A2026',park:'#1C2F26',sand:'#2A2A22',bld:'#262E36',road:'#303943',major:'#3F4B57',edge:'#151A1F',tx:'#A5B0BC',tx2:'#7F8B98',halo:'#151A1F',rail:'#4A5662',mrt:'#7FB2FF',wt:'#4F7894'}:{sea:'#CFE6F2',land:'#F7F6F3',park:'#D9EED1',sand:'#F6EBCB',bld:'#EAE7E1',road:'#FFFFFF',major:'#FFEBC2',edge:'#E2DED6',tx:'#4A535E',tx2:'#7A838E',halo:'#FFFFFF',rail:'#C3C9D1',mrt:'#2F73E0',wt:'#6D9DB8'};
  const v=!IN_CLAUDE,nm=['coalesce',['get','name:en'],['get','name:latin'],['get','name']],w=(a,b)=>['interpolate',['exponential',1.6],['zoom'],10,a,18,b],S='ofm',f='Noto Sans Regular',fb='Noto Sans Bold';
  const cls=(...x)=>['match',['get','class'],x,true,false];
  const L=[{id:'bg',type:'background',paint:{'background-color':online?c.land:c.sea}},{id:'l-land',type:'fill',source:'base',filter:['==',['get','k'],'land'],layout:{visibility:online?'none':'visible'},paint:{'fill-color':c.land,'fill-outline-color':c.edge}},{id:'l-rail',type:'line',source:'base',filter:['==',['get','k'],'rail'],layout:{visibility:online?'none':'visible'},paint:{'line-color':c.rail,'line-width':1.4}}];
  if(v)L.push({id:'cover',type:'fill',source:S,'source-layer':'landcover',filter:cls('grass','wood'),paint:{'fill-color':c.park,'fill-opacity':.75}},{id:'sand',type:'fill',source:S,'source-layer':'landcover',filter:cls('sand'),paint:{'fill-color':c.sand}},{id:'park',type:'fill',source:S,'source-layer':'park',paint:{'fill-color':c.park,'fill-opacity':.8}},{id:'water',type:'fill',source:S,'source-layer':'water',filter:['!=',['get','brunnel'],'tunnel'],paint:{'fill-color':c.sea}},{id:'river',type:'line',source:S,'source-layer':'waterway',filter:['!=',['get','brunnel'],'tunnel'],paint:{'line-color':c.sea,'line-width':w(.6,6)}},{id:'aero',type:'line',source:S,'source-layer':'aeroway',minzoom:11,paint:{'line-color':c.road,'line-width':w(1,30)}},
   {id:'path',type:'line',source:S,'source-layer':'transportation',minzoom:15,filter:cls('path','track'),paint:{'line-color':c.edge,'line-width':1.2,'line-dasharray':[2,1.5]}},
   {id:'minor-e',type:'line',source:S,'source-layer':'transportation',minzoom:13,filter:cls('minor','service','tertiary'),layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.edge,'line-width':w(1,19)}},{id:'major-e',type:'line',source:S,'source-layer':'transportation',filter:cls('primary','secondary','trunk','motorway'),minzoom:11,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.edge,'line-width':w(1.6,30)}},
   {id:'minor',type:'line',source:S,'source-layer':'transportation',minzoom:12.5,filter:cls('minor','service','tertiary'),layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.road,'line-width':w(.5,16)}},{id:'major',type:'line',source:S,'source-layer':'transportation',filter:cls('primary','secondary'),layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.road,'line-width':w(1,26)}},{id:'high',type:'line',source:S,'source-layer':'transportation',filter:cls('trunk','motorway'),layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.major,'line-width':w(1.3,26)}},
   {id:'rail',type:'line',source:S,'source-layer':'transportation',filter:cls('rail','transit'),minzoom:11,paint:{'line-color':c.rail,'line-width':1.4,'line-dasharray':[3,2]}},
   {id:'bld',type:'fill',source:S,'source-layer':'building',minzoom:13.5,maxzoom:me3d?14.5:24,paint:{'fill-color':c.bld,'fill-opacity':['interpolate',['linear'],['zoom'],13.5,0,14.5,1]}});
  if(v&&me3d)L.push({id:'b3',type:'fill-extrusion',source:S,'source-layer':'building',minzoom:14,filter:['!=',['get','hide_3d'],true],paint:{'fill-extrusion-color':c.bld,'fill-extrusion-height':['coalesce',['get','render_height'],8],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':.85}});
  L.push({id:'acc',type:'fill',source:'me',paint:{'fill-color':'#2F73E0','fill-opacity':.12}},{id:'rt-e',type:'line',source:'route',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.halo,'line-width':7}},{id:'rt',type:'line',source:'route',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#E8453C','line-width':3.5,'line-dasharray':[.2,1.8]}});
  if(v)L.push({id:'t-road',type:'symbol',source:S,'source-layer':'transportation_name',minzoom:14,layout:{'symbol-placement':'line','text-field':nm,'text-font':[f],'text-size':11.5},paint:{'text-color':c.tx2,'text-halo-color':c.halo,'text-halo-width':1.3}},{id:'t-water',type:'symbol',source:S,'source-layer':'water_name',layout:{'text-field':nm,'text-font':['Noto Sans Italic'],'text-size':12},paint:{'text-color':c.wt,'text-halo-color':c.sea,'text-halo-width':1}},{id:'t-park',type:'symbol',source:S,'source-layer':'poi',minzoom:14,filter:['all',cls('park'),['<=',['get','rank'],20]],layout:{'text-field':nm,'text-font':[f],'text-size':11.5,'text-max-width':8},paint:{'text-color':d?'#6FA283':'#4B8A55','text-halo-color':c.halo,'text-halo-width':1.2}},
   {id:'mrt',type:'circle',source:S,'source-layer':'poi',minzoom:12.5,filter:['all',cls('railway'),['==',['get','subclass'],'station']],paint:{'circle-radius':4,'circle-color':c.halo,'circle-stroke-color':c.mrt,'circle-stroke-width':2.2}},{id:'t-mrt',type:'symbol',source:S,'source-layer':'poi',minzoom:13,filter:['all',cls('railway'),['==',['get','subclass'],'station']],layout:{'text-field':nm,'text-font':[fb],'text-size':11,'text-offset':[0,1],'text-anchor':'top','text-max-width':8},paint:{'text-color':c.mrt,'text-halo-color':c.halo,'text-halo-width':1.4}},
   {id:'t-place',type:'symbol',source:S,'source-layer':'place',filter:cls('suburb','quarter','neighbourhood','town','village','island'),minzoom:10,layout:{'text-field':nm,'text-font':[fb],'text-size':['interpolate',['linear'],['zoom'],10,11,15,14],'text-max-width':7,'text-padding':14},paint:{'text-color':c.tx,'text-halo-color':c.halo,'text-halo-width':1.5}});
  const src={base:{type:'geojson',data:base},route:{type:'geojson',data:routeG},me:{type:'geojson',data:meG}};if(v)src.ofm={type:'vector',url:'https://tiles.openfreemap.org/planet',attribution:'<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/">OpenMapTiles</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'};else src.base.attribution='© OpenStreetMap contributors';
  return{version:8,light:{anchor:'viewport',intensity:.18},glyphs:v?'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf':undefined,sources:src,layers:L}}
const core=[[100.484,13.703],[100.595,13.768]];
try{const st=style();if(!st.glyphs)delete st.glyphs;map=new maplibregl.Map({container:'map',style:st,center:[100.54,13.737],zoom:12,minZoom:6.5,maxZoom:19,maxBounds:[[97.6,11.2],[103.6,15.8]],attributionControl:false,dragRotate:true,pitchWithRotate:true,maxPitch:65});
  map.addControl(new maplibregl.AttributionControl({compact:true}),'bottom-left');map.touchZoomRotate.enableRotation();const foldC=()=>{const c=$('.maplibregl-ctrl-attrib.maplibregl-compact');if(!c)return;map.off('styledata',foldC);map.off('sourcedata',foldC);setTimeout(()=>{c.removeAttribute('open');c.classList.remove('maplibregl-compact-show')},wide.matches?5000:0)};map.on('styledata',foldC);map.on('sourcedata',foldC);map.keyboard.enable()}catch(e){$('#map').innerHTML='<p style="padding:140px 24px;text-align:center">The map needs WebGL. The list still works.</p>'}
const ms=new Map();let idx=null,key='';
const mkEl=(h,f,l)=>{const e=document.createElement('div');e.innerHTML=h;const b=e.firstElementChild;b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-label',l);const go=ev=>{ev.stopPropagation();f()};b.addEventListener('click',go);b.addEventListener('keydown',ev=>(ev.key==='Enter'||ev.key===' ')&&go(ev));return b};
function pins(){if(!map)return;const want=new Map(),z=Math.min(17,Math.floor(map.getZoom()+.4));
  if(focus)focus.ids.forEach((id,i)=>want.set('p'+id+'#'+(i+1),{p:by[id],n:i+1}));
  else{const pg=parse(cur()),l=pg[0]==='area'?vis().filter(p=>p.hood===pg[1]):pg[0]==='saved'?P.filter(p=>saved.has(p.id)||been.has(p.id)):vis();const k=l.map(p=>p.id).join();
    if(k!==key){key=k;idx=new Supercluster({radius:52,maxZoom:15,minPoints:3}).load(l.map(p=>({type:'Feature',properties:{id:p.id},geometry:{type:'Point',coordinates:[p.mx,p.my]}})))}
    const b=map.getBounds(),dx=(b.getEast()-b.getWest())*.15,dy=(b.getNorth()-b.getSouth())*.15;
    for(const c of idx.getClusters([b.getWest()-dx,b.getSouth()-dy,b.getEast()+dx,b.getNorth()+dy],z)){if(c.properties.cluster){const lv=idx.getLeaves(c.id,200).map(f=>f.properties.id);want.set('c'+lv.join(),{c,lv})}else want.set('p'+c.properties.id,{p:by[c.properties.id]})}
    if(sel&&!want.has('p'+sel))want.set('p'+sel,{p:by[sel]})}
  for(const [k,m] of ms)if(!want.has(k)){m.remove();ms.delete(k)}
  for(const [k,o] of want){if(ms.has(k))continue;let el,at;
    if(o.p){const p=o.p;at=[p.mx,p.my];el=mkEl(`<div class="pin ${o.n?'num':''} ${been.has(p.id)?'beenp':''}" style="--c:${p.k[1]}" data-pin="${p.id}"><div class="pb ${p.f?'':'noimg'}" ${p.f?`style="background-image:url(${IN_CLAUDE?'thumb':'pin'}/${p.f})"`:''}>${p.f?'':ic(p.k[0])}</div>${o.n?`<span class="no">${o.n}</span>`:''}<span class="nm">${esc(p.name)}</span></div>`,()=>go(p.id),p.name)}
    else{const n=o.lv.length,cnt={};o.lv.forEach(i=>{const c=by[i].k[1];cnt[c]=(cnt[c]||0)+1});let a=0;const g=Object.entries(cnt).map(([c,m])=>`${c} ${a/n*100}% ${(a+=m)/n*100}%`).join(',');at=o.c.geometry.coordinates;const id=o.c.id;
      el=mkEl(`<div class="cl" style="--g:conic-gradient(${g})"><i>${n}</i></div>`,()=>{let z;try{z=idx.getClusterExpansionZoom(id)}catch(e){z=map.getZoom()+2}map.easeTo({center:at,zoom:Math.min(17.2,z+.2),offset:[0,-sheetPx()/2+20],duration:calm.matches?0:550})},n+' places, zoom in')}
    ms.set(k,new maplibregl.Marker({element:el}).setLngLat(at).addTo(map))}
  for(const m of ms.values()){const e=m.getElement();e.dataset.pin&&e.classList.toggle('sel',e.dataset.pin===sel)}labels()}
// names appear only where they do not run into each other
function labels(){clearTimeout(labels.t);labels.t=setTimeout(()=>{const used=[],big=focus||map.getZoom()>=15.2,els=$$('#map .nm');els.sort((a,b)=>b.parentNode.classList.contains('sel')-a.parentNode.classList.contains('sel'));for(const e of els){const r=e.getBoundingClientRect(),ok=big&&!used.some(u=>r.left<u.right+4&&r.right>u.left-4&&r.top<u.bottom+1&&r.bottom>u.top-1);e.classList.toggle('show',ok);if(ok||e.parentNode.classList.contains('sel'))used.push(r)}},120)}
const reset=()=>{for(const m of ms.values())m.remove();ms.clear();key='';pins()};
const curve=(a,b)=>{const o=[],dx=b[0]-a[0],dy=b[1]-a[1];for(let i=0;i<=24;i++){const t=i/24,s=Math.sin(Math.PI*t)*.14;o.push([a[0]+dx*t-dy*s,a[1]+dy*t+dx*s])}return o};
function setFocus(ids,line){ids=ids&&[...new Set(ids)];focus=ids&&ids.length?{ids}:null;
  const l=focus?ids.map(i=>by[i]):[];routeG=line&&l.length>1?{type:'FeatureCollection',features:l.slice(1).map((p,i)=>({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:curve([l[i].mx,l[i].my],[p.mx,p.my])}}))}:empt;
  if(map){map.getSource('route')?.setData(routeG);pins();if(focus)setTimeout(()=>focus&&focus.ids===ids&&!sel&&fit(l),30)}}
const dur=()=>calm.matches?0:900;
function pad(){const b=sheetPx();return{top:wide.matches?80:130,bottom:b+50,left:50,right:wide.matches?90:70}}
function fit(l){if(!map||!l.length)return;measure();if(l.length===1)return fly(l[0]);const b=new maplibregl.LngLatBounds();l.forEach(p=>b.extend([p.mx,p.my]));const h=$('#map').clientHeight,p=pad();if(p.top+p.bottom>h-60){p.top=70;p.bottom=Math.max(40,h-240)}map.fitBounds(b,{padding:p,maxZoom:16,duration:dur()})}
function fly(p,first){map&&map.flyTo({center:[p.mx,p.my],zoom:Math.max(map.getZoom(),15.4),offset:[0,wide.matches?0:-innerHeight*.23],duration:first?0:dur(),essential:false})}
function home(){map&&map.fitBounds(core,{padding:{top:wide.matches?30:100,bottom:wide.matches?30:innerHeight*.5,left:16,right:16},duration:dur()})}
if(map){map.on('moveend',pins);let z0;map.on('zoom',()=>{const z=Math.floor(map.getZoom()+.4);if(z!==z0){z0=z;pins()}});map.on('error',()=>{});
  map.on('click',()=>{if(!wide.matches&&at!==2)snap(2)});map.on('dragstart',e=>{if(e.originalEvent){follow=false;gpsBtn()}if(!wide.matches&&at===0)snap(1)});
  map.on('sourcedata',e=>{if(!online&&e.sourceId==='ofm'&&e.tile&&map.isSourceLoaded('ofm')){online=true;const s=style().layers[0].paint['background-color'];map.setPaintProperty('bg','background-color',s);map.setLayoutProperty('l-land','visibility','none');map.setLayoutProperty('l-rail','visibility','none')}});
  map.on('pitchend',()=>{const on=map.getPitch()>20;$('[data-a=tilt]').setAttribute('aria-pressed',on)})}
const restyle=()=>{if(!map)return;const s=style();if(!s.glyphs)delete s.glyphs;map.setStyle(s,{diff:true})};

/* ---------- live location ---------- */
let watch=null,follow=false,mm=null,hd=null;
const gpsBtn=()=>$('#gps').setAttribute('aria-pressed',follow);
function heading(e){const h=e.webkitCompassHeading??(e.absolute&&e.alpha!=null?360-e.alpha:null);if(h==null||!mm)return;const el=mm.getElement();el.classList.add('hdg');el.style.setProperty('--h',h-map.getBearing()+'deg')}
function gps(){if(IN_CLAUDE){toast('Location works on the website version');return}if(!navigator.geolocation){toast('This browser has no location');return}
  if(me){follow=true;gpsBtn();map?.flyTo({center:[me.lng,me.lat],zoom:Math.max(15.5,map.getZoom()),offset:[0,-sheetPx()/2],duration:dur()});return}
  const DO=window.DeviceOrientationEvent;if(DO&&!hd){hd=1;const on=()=>addEventListener('ondeviceorientationabsolute' in window?'deviceorientationabsolute':'deviceorientation',heading);DO.requestPermission?DO.requestPermission().then(r=>r==='granted'&&on()).catch(()=>{}):on()}
  follow=true;gpsBtn();toast('Finding you…');if(watch!=null)navigator.geolocation.clearWatch(watch);
  watch=navigator.geolocation.watchPosition(g=>{const f=!me;me={lat:g.coords.latitude,lng:g.coords.longitude};const r=Math.min(g.coords.accuracy||0,800)/111320,c=[];for(let i=0;i<=40;i++){const a=i/40*2*Math.PI;c.push([me.lng+r*Math.cos(a),me.lat+r*Math.sin(a)])}meG={type:'FeatureCollection',features:[{type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[c]}}]};
    if(map){map.getSource('me')?.setData(meG);if(!mm){const e=document.createElement('div');e.className='me';mm=new maplibregl.Marker({element:e}).setLngLat([me.lng,me.lat]).addTo(map)}else mm.setLngLat([me.lng,me.lat]);
      const far=Guide.km(me,{lat:13.75,lng:100.53})>300;if(far){follow=false;gpsBtn();f&&toast('You’re not in Bangkok right now')}else if(follow)f?map.flyTo({center:[me.lng,me.lat],zoom:15.5,offset:[0,-sheetPx()/2],duration:dur()}):map.easeTo({center:[me.lng,me.lat],offset:[0,-sheetPx()/2],duration:600})}
    if(f&&['explore','place','area'].includes(document.body.dataset.page)){const s=$('#view').scrollTop;paint();$('#view').scrollTop=s}},
   e=>{if(!me){follow=false;gpsBtn();navigator.geolocation.clearWatch(watch);watch=null;toast(e.code===1?'Allow location for this site in your browser settings':'Couldn’t find your location, try again')}},{enableHighAccuracy:true,maximumAge:4000,timeout:20000})}

/* ---------- actions ---------- */
function chips(){$('#chips').innerHTML=`<button class="chip" type="button" data-a="now" aria-pressed="${nowOnly}">${ic('clock')}Good now</button>`+D.categories.map(c=>{const k=CAT[c]||CAT[c.name];return`<button class="chip" type="button" data-a="cat" data-v="${esc(c.name||c)}" aria-pressed="${cats.has(c.name||c)}" style="--c:${k[1]}">${ic(k[0])}${k[2]}</button>`}).join('')+`<button class="chip" type="button" data-a="tips" aria-pressed="${tips}">${ic('star')}Extra tips</button>`}
const filt=()=>{chips();$('#view').scrollTop=0;paint();pins()};
const sortS=l=>l.sort((a,b)=>(a.time<'05'?'9':'')+a.time<(b.time<'05'?'9':'')+b.time?-1:1);
const newDay=(name,st)=>{my.push({name:name||'Day '+(my.length+1),date:'',stops:st.map(s=>({id:s.id,time:s.time}))});saveMy();return my.length-1};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('Copied')}catch(e){toast('Copying is blocked here, select the text instead')}};
const myI=()=>+cur().slice(3);
const A={
 fav(e){const id=e.dataset.id,o=!saved.has(id);o?saved.add(id):saved.delete(id);ls.set('bkk-sacuvano',[...saved]);$$(`[data-a=fav][data-id="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',o));toast(o?'Saved':'Removed from saved')},
 been(e){const id=e.dataset.id,o=!been.has(id);o?been.add(id):been.delete(id);ls.set('bkk-bila',[...been]);e.setAttribute('aria-pressed',o);reset();toast(o?'Marked as been here':'Unmarked')},
 back,mode(e){mode=e.dataset.v;paint()},cat(e){const c=e.dataset.v;cats.has(c)?cats.delete(c):cats.add(c);filt()},now(){nowOnly=!nowOnly;filt()},tips(){tips=!tips;ls.set('bkk-tips',tips);filt()},clear(){cats.clear();nowOnly=false;q='';$('#q').value='';$('#qx').hidden=true;filt()},
 theme(){const d=!dark();root.dataset.t=d?'dark':'light';ls.set('bkk-tema',root.dataset.t);$('meta[name=theme-color]').content=d?'#14181D':'#ffffff';restyle()},
 tilt(){if(!map)return;const o=map.getPitch()<20;me3d=o;restyle();map.easeTo({...(sel?{center:[by[sel].mx,by[sel].my],offset:[0,wide.matches?0:-innerHeight*.2]}:{}),pitch:o?55:0,bearing:o?-18:0,zoom:o?Math.max(15.2,map.getZoom()):map.getZoom(),duration:dur()})},
 gps,close(){dlg.close()},photo(e){open(`<button type="button" data-a="close" aria-label="Close photo"><img src="${BIG}/${by[e.dataset.id].f}" alt="${esc(by[e.dataset.id].name)}"></button>`,'photo')},
 book(e){book(e.dataset.id)},add(e){addTo(e.dataset.id)},
 addto(e){const p=by[e.dataset.id];let i=+e.dataset.i;if(i<0)i=newDay('',[]);const d=my[i];if(d.stops.some(s=>s.id===p.id)){dlg.close();toast('Already in '+d.name);return}const t=[...p.when].map(k=>Guide.T0[k]);let tm=t.find(x=>!d.stops.some(s=>s.time===x))||t[0]||'12:00';d.stops.push({id:p.id,time:tm});sortS(d.stops);saveMy();dlg.close();toast(`Added to ${d.name} at ${tm}`)},
 newday(){go('my-'+newDay('',[]))},copyday(e){const d=DAY[e.dataset.id];go('my-'+newDay(d.title,d.stops.map(([time,id])=>({time,id}))));toast('Saved, now make it yours')},saveshared(){go('my-'+newDay('A day for me',shared))},
 rmstop(e){const d=my[myI()];d.stops.splice(+e.dataset.i,1);saveMy();paint();d.stops.length?setFocus(d.stops.map(s=>s.id),true):setFocus(null)},
 delday(e){if(e.dataset.sure){my.splice(myI(),1);saveMy();pos.clear();depth=0;location.replace('#days')}else{e.dataset.sure=1;e.textContent='Tap again to delete'}},
 async share(){const d=my[myI()],u=planLink(d.stops);if(navigator.share&&!IN_CLAUDE)try{await navigator.share({title:d.name,url:u});return}catch(e){if(e.name==='AbortError')return}copy(u)},
 say(e){ask(e.textContent)},engine:engines,showmsg(e){showMsg(+e.dataset.i)},
 saveplan(e){const m=chat[+e.dataset.i],l=m.plan.length?m.plan:m.places.map((x,i)=>({id:x.id,time:Guide.T0[by[x.id].when[Math.min(i,by[x.id].when.length-1)]||'a']}));go('my-'+newDay('',sortS([...l])));toast('Saved to your days')},
 seteng(e){const v=e.dataset.v;if(v==='key'&&!getKey()){$('#kf').hidden=false;$$('.opt').forEach(o=>o.setAttribute('aria-pressed',o===e));$('#apikey').focus();return}engine=v;dlg.close();paint()},
 delkey(){ls.set('bkk-ai-key','');engine=sampler?'claude':'guide';dlg.close();paint();toast('Key removed')},copymsg(){copy($('#bm').value)}};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a){A[a.dataset.a](a,e);return}
  const n=e.target.closest('#nav a');if(n&&cur()===n.dataset.t){$('#view').scrollTo({top:0,behavior:'smooth'});if(at)snap(0)}
  const c=e.target.closest('[data-card]');if(c){const i=c.querySelector('img');route.rect=i&&i.getBoundingClientRect()}
  if(e.target===dlg)dlg.close()});
dlg.addEventListener('close',()=>{dlg.oninput=null;dlg.innerHTML=''});
$('#view').addEventListener('change',e=>{const t=e.target,d=my[myI()];if(!d)return;if(t.dataset.time!=null){if(t.value){d.stops[+t.dataset.time].time=t.value;sortS(d.stops)}}else if(t.id==='dname')d.name=t.value.trim()||d.name;else if(t.id==='ddate')d.date=t.value;saveMy();const s=$('#view').scrollTop;paint();$('#view').scrollTop=s;if(t.dataset.time!=null)setFocus(d.stops.map(x=>x.id),true)});
$('#q').oninput=e=>{q=e.target.value;$('#qx').hidden=!q;clearTimeout(route.q);route.q=setTimeout(()=>{if(cur()!=='explore')go('explore');filt();const l=vis();if(q&&l.length&&l.length<30)fit(l)},160)};
$('#q').onfocus=()=>{if(!wide.matches)snap(1)};$('#q').onkeydown=e=>e.key==='Enter'&&e.target.blur();$('#qx').onclick=()=>{q='';$('#q').value='';$('#qx').hidden=true;filt();home()};
new MutationObserver(restyle).observe(root,{attributes:true,attributeFilter:['data-theme']});
if(IN_CLAUDE)addEventListener('claude:export',e=>e.detail.setRows('#view',P.map(p=>({Name:p.name,Category:p.category,Area:H[p.hood],Description:p.description,Note:p.note||'',Map:p.google_maps_url,TikTok:p.tiktok.map(t=>t.url).join(' '),Saved:saved.has(p.id)?'yes':'',Been:been.has(p.id)?'yes':''}))));
chips();measure();route(true);if(parse(cur())[0]==='explore'&&map)map.fitBounds(core,{padding:{top:wide.matches?30:100,bottom:wide.matches?30:innerHeight*.5,left:16,right:16},duration:0});pins();
// Netlify's free plan puts its badge in the bottom right corner: on phones the tab bar moves up so it stays tappable
const badge=()=>{if(IN_CLAUDE)return;const e=!wide.matches&&document.elementFromPoint(innerWidth-70,innerHeight-34),b=e&&e!==root&&e!==document.body&&!e.closest('#map,#top,#ctl,#sheet,#composer,#nav,#dlg,#toast')?'54px':'0px';if(b!==(root.style.getPropertyValue('--bd')||'0px')&&!dlg.open){root.style.setProperty('--bd',b);measure();snap(at)}};
[600,1500,3000,6000,12000].forEach(t=>setTimeout(badge,t));addEventListener('resize',badge);
window.__sg={map,get at(){return at}};
if(!IN_CLAUDE&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
