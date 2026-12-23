// The guide. suggest() works with no AI at all; prompts() feeds the visitor's own AI.
const Guide=(()=>{
const norm=s=>String(s).toLowerCase().replace(/đ/g,'dj').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const M=[['party',/part(y|i)|klub|club(?! street)|dance|\bples|izla[zs]|wild|\blud|provod/],['chill',/chill|relax|opust|\bmir(n|a)|lagan|calm|quiet|slow|umor|tired|odmor|lenj|lazy|tuzn|\bsad\b|stress/],['romantic',/romant|\bdate\b|dejt|sastan|anniver|godisnjic|ljubav|partner|deck/],['view',/view|pogled|rooftop|\bkrov|skyline|sunset|zalaz/],['cocktails',/cocktail|koktel|drink|\bpic[ea]|\bbar(s|a|ova|ovi)?\b|speakeasy|\bgin\b|martini/],['wine',/\bwine|\bvin(o|a|sk)/],['music',/music|muzik|jazz|dzez|\bdj\b|hip.?hop|techno|tehno|vinyl/],['hidden',/hidden|skriven|secret|tajn|speakeasy|dosad|bored|unusual|neobic/],['culture',/cultur|kultur|temple|hram|muse[u]|muzej|histor|istorij|umetn|\bart\b|mural/],['nature',/nature|prirod|\bpark|garden|bast|green|zelen/],['water',/beach|plaz|\bpool|bazen|swim|kupa|\bmore\b(?! place| option)|\bsea\b/],['spa',/\bspa\b|sauna|massage|masaz|wellness|recover|umor|tired/],['fun',/\bfun|zabav|adventur|avantur|aktivnost|activit|\bcool|\bkul\b|crazy|dosad|bored|srec|happy|energ/],['cheap',/cheap|jeftin|budget|free|besplat|povoljn/],['local',/local|lokaln|hawker|authentic|autentic|street food|tradic/],['sweet',/sweet|slatk|dessert|desert|sladoled|ice cream|cake|kolac|cookie|matcha/],['coffee',/coffee|\bkaf[aeiu]|cafe|brunch|breakfast|dorucak/],['rain',/rain|\bkis[aeiu]|indoor|unutra/],['photo',/photo|slikanj|fotk|instagram|slikam/],['italian',/ital|pasta|pizza|pica\b/],['asian',/asian|azij|chinese|kines|thai|tajland|ramen|noodle|nudl|rice|pirin|curry|kari|dumpling/],['meat',/steak|\bmes[oa]|burger|meat|bbq/],['spicy',/spicy|ljut|mala\b/],['beauty',/beauty|facial|\bskin\b|\bkoz[aeu]\b|\blic[ea]\b|clinic|klinik|\bhair|\bkos[aeu]\b|head spa|make.?up|sminka/],['shopping',/shop|sopping|kupovin|\bmall|butik|boutique|market|pijac|fashion|clothes|odec/],['fancy',/fancy|luks|luxur|elegan|fine dining|chic|sik\b/]];
const FOOD=/food|\bhran|eat|\bjed|jesti|gladn|hungry|dinner|vecer[aue]\b|lunch|ruc(ak|k)|restor|restaurant|breakfast|dorucak|brunch/;
const ACT=/aktivnost|activit|things to do|sta da radim|what to do|sight|znamenit|obid/;
const TAGS={party:['good for a party'],chill:['easy and relaxed'],romantic:['nice for a date'],view:['has a view'],cocktails:['good cocktails'],wine:['wine'],music:['music matters here'],hidden:['a bit hidden'],culture:['culture'],nature:['green and outdoors'],water:['pool or beach'],spa:['spa and recovery'],fun:['something fun to do'],cheap:['easy on the budget'],local:['local classic'],sweet:['something sweet'],coffee:['good for coffee'],rain:['works in the rain'],photo:['great for photos'],italian:['Italian'],asian:['Asian food'],meat:['for meat lovers'],spicy:['spicy'],beauty:['hair and skin'],shopping:['shopping'],fancy:['a dressier place']};
const W={b:['breakfast'],m:['morning'],l:['lunch'],a:['afternoon'],s:['sunset'],d:['dinner'],n:['drinks'],x:['late night']};
const T0={b:'09:30',m:'10:30',l:'13:00',a:'15:30',s:'18:15',d:'19:45',n:'21:30',x:'23:30'};
const slot=h=>h<5?'x':h<10?'b':h<12?'m':h<15?'l':h<17.5?'a':h<19?'s':h<21?'d':h<23?'n':'x';
const now=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'numeric',minute:'numeric',hour12:false}).format(new Date()).split(':');return p[0]%24+p[1]/60};
const km=(a,b)=>{const r=Math.PI/180,x=(b.lng-a.lng)*r*Math.cos((a.lat+b.lat)*r/2),y=(b.lat-a.lat)*r;return 6371*Math.hypot(x,y)};
const isSr=s=>{const t=' '+norm(s)+' ';return /[čćšžđ]/i.test(s)||/ (sam|da|mi|daj|hocu|zelim|sta|gde|sutra|danas|veceras|ima[mš]?|nesto|mesta|mesto|predlozi|predlog|raspolozenj\w*|za|i|u|na|ceo|dan|jos|blizu|gladna|umorna|kul) /.test(t)&&!/ (the|what|where|give|show|want|with|for) /.test(t)};
const HK={old:/old town|tha tien|rattanakosin|khao ?san|grand palace|stari grad/,chinatown:/chinatown|yaowarat|song ?wat|talat noi|kinesk\w* cetvrt/,siam:/\bsiam\b|chit ?lom|ph?loen ?chit|lang ?suan|central ?world/,silom:/silom|sathorn|sathon|saladaeng|lumph?ini|\bbts surasak/,asok:/\basok|\bnana\b|phrom phong|emsphere|emquartier/,thonglor:/thong ?lor?|ekkamai|sukhumvit 71/,north:/\bari\b|chatuchak|lat phrao|victory monument/,river:/riverside|thonburi|canal|kanal|iconsiam|\brek[aeiu]\b/,south:/on nut|samut prakan|bang na|bang krachao|punnawithi/,west:/west side|nakhon pathom|salaya|taling chan/,north2:/ayutthaya|khao yai|saraburi|nakhon nayok/,east2:/pattaya|chonburi|chachoengsao|samet|koh |ostrv|island/,west2:/kanchanaburi|ratchaburi|hua hin|damnoen/};
function parse(text,prev){
  const t=norm(text),q={sr:isSr(text),text};
  q.more=/\b(jos|more|other|others|another|drug[aeo]|else|nesto drugo)\b/.test(t)&&!!prev&&t.length<60;
  q.tags=M.filter(m=>m[1].test(t)).map(m=>m[0]);
  q.food=FOOD.test(t);q.act=ACT.test(t);q.hoods=Object.keys(HK).filter(k=>HK[k].test(t));
  const n=t.match(/\b([1-9])\b(?!\s*(h|am|pm|sat|:))/);q.n=n?+n[1]:/\btri\b|\bthree\b/.test(t)?3:/\bdva\b|\bdve\b|\btwo\b|\bcouple\b/.test(t)?2:/\bcetiri\b|\bfour\b/.test(t)?4:/\bpet\b|\bfive\b/.test(t)?5:/\bjedn[ouae]|\bone place\b/.test(t)?1:0;
  q.day=/ceo dan|celi dan|full day|whole day|all day|plan(iraj)? (my |mi )?(a |the )?da[ny]|day plan|itinerar|plan za/.test(t);
  q.tomorrow=/sutra|tomorrow/.test(t);
  q.slots=/jutr[oau]|morning|pre podne/.test(t)&&!/sutra/.test(t.replace('sutra ujutr',''))?'bm':/breakfast|dorucak|brunch/.test(t)?'bm':/lunch|ruc(ak|k)/.test(t)?'l':/popodne|afternoon/.test(t)?'a':/dinner|vecer[aue]\b/.test(t)&&!/veceras/.test(t)?'d':/veceras|tonight|evening|uvece/.test(t)?'sdn':/nocas|late|kasno/.test(t)?'nx':/sunset|zalaz/.test(t)?'s':'';
  q.near=/near me|nearby|around me|blizu|oko mene|u blizini|close to me|here now/.test(t);
  if(q.more){const o={...prev,sr:q.sr||prev.sr&&t.split(' ').length<4,more:true,text};if(q.tags.length)o.tags=q.tags;return o}
  return q}
function suggest(text,ctx){ // ctx:{places,hoods,been,saved,me,shown,prev}
  const q=parse(text,ctx.prev),hr=now();
  const at=!q.slots&&!q.tomorrow&&!q.day&&!q.act?slot(hr):'';
  const trip=/day ?trip|izlet|outside (the )?(city|bangkok)|van grada|out of town|temple.*near|waterfall|vodopad|beach|plaz|elephant|slon/.test(norm(text));let pool=ctx.places.filter(p=>!p.closed&&!ctx.been.has(p.id)&&!(q.more&&ctx.shown.has(p.id))&&(p.hood.slice(-1)!=='2'||q.hoods.includes(p.hood)||trip)&&(p.category[0]!=='H'||q.tags.includes('beauty')||q.tags.includes('spa')));
  if(q.hoods.length){const h=pool.filter(p=>q.hoods.includes(p.hood));if(h.length)pool=h}
  const drink=/drink|bar|kok?tel|cocktail|\bpic/.test(norm(q.text))&&!q.food;
  const STOP=/^(place|places|mest|give|want|need|some|something|nesto|today|danas|sutra|tomorrow|tonight|veceras|bangkok|bangkoku|thailand|tajland|what|where|with|that|this|have|full|whole|cool|good|best|nice|plan|time|mood|raspolozen|like|feel|please|molim|hocu|zelim|imam|kraju|near|around|activit|aktivnost|drink|cocktail|food|quiet|local|party|romantic|predloz|volim|then|show|find)/;
  const words=norm(text).split(/[^a-z]+/).filter(w=>w.length>3&&!STOP.test(w)).map(w=>w.length>6?w.slice(0,-2):w);
  const hit=p=>{const t=norm(p.name+' '+p.description);return words.filter(w=>t.includes(w)).length};
  const base=p=>{let s=Math.random()*1.1+Math.min(2,hit(p))*3;if(q.food&&!q.tags.includes('sweet')&&!q.slots&&p.tags.includes('sweet'))s-=3;for(const t of q.tags)if(p.tags.includes(t))s+=3;if(q.food)s+=p.category[0]==='R'?3:-4;if(ctx.saved.has(p.id))s+=.8;if(p.image)s+=.5;if(trip&&p.category[0]==='D')s+=5;if(!ctx.me&&/west|south/.test(p.hood)&&!q.hoods.length)s-=1.6;if(ctx.me)s-=Math.min(6,km(ctx.me,p))*(q.near?1.6:.25);return s};
  const why=(p,sl)=>{const a=q.tags.filter(t=>p.tags.includes(t)).slice(0,2);if(!a.length)a.push(...p.tags.slice(0,2));const o=a.map(t=>TAGS[t][0]);if(ctx.me&&km(ctx.me,p)<8)o.push(km(ctx.me,p).toFixed(1)+' km');const s=o.join(', ');return s?s[0].toUpperCase()+s.slice(1):W[sl||p.when[0]][0]};
  if(q.day||q.tomorrow&&(q.n>1||q.act)){
    const n=q.n||(q.act?3:5),act=q.act||q.n&&q.n<4&&!q.food;
    const seq=q.food&&!q.act?{1:'l',2:'ld',3:'bld',4:'blad',5:'bladn'}[Math.min(n,5)]:act?{1:'m',2:'ms',3:'mas',4:'masn',5:'mlasn'}[Math.min(n,5)]:{1:'a',2:'ad',3:'mld',4:'mlad',5:'bmlsd',6:'bmlasd',7:'bmlasdn'}[Math.min(n,7)];
    let best=null;const mood=h=>q.hoods.length?0:(hb[h]??=Math.random()*7),hb={},gen=p=>(!q.tags.includes('shopping')&&p.category[0]==='S'&&p.category[1]==='h'?-5:0)+(!q.tags.includes('water')&&/pool/.test(p.name)?-3:0)+(p.category[1]==='i'?1:0);
    for(let k=0;k<30;k++){const used=[];let sc=0;
      for(const sl of seq){let c=pool.filter(p=>p.when.includes(sl)&&!used.includes(p));
        if(act&&'mas'.includes(sl)){const x=c.filter(p=>!/^[RB]/.test(p.category));if(x.length)c=x}
        else if(q.food||'bld'.includes(sl)){const x=c.filter(p=>p.category[0]==='R');if(x.length)c=x}
        else if('ma'.includes(sl)){const x=c.filter(p=>p.category[0]!=='R');if(x.length)c=x}
        if(!c.length)continue;
        const v=c.map(p=>[p,base(p)+gen(p)+mood(p.hood)-(used.length?km(used[used.length-1],p)*1.1:0)]).sort((a,b)=>b[1]-a[1])[0];used.push(v[0]);v[0]._s=sl;sc+=v[1]}
      if(used.length&&(!best||used.length>best.u.length||used.length===best.u.length&&sc>best.sc))best={u:used,sc,s:used.map(p=>p._s)}}
    if(best){const plan=best.u.map((p,i)=>({time:T0[best.s[i]],id:p.id,why:why(p,best.s[i])}));
      const hs=[...new Set(best.u.map(p=>ctx.hoods[p.hood]))].slice(0,3).join(', ');
      return{q,reply:`Here’s ${q.tomorrow?'tomorrow':'your day'}: ${plan.length} stop${plan.length>1?'s':''} around ${hs}, numbered on the map. Check opening hours before you go.`,places:[],plan}}}
  const want=q.slots||at,n=Math.min(q.n||3,8);
  const fit=pool.filter(p=>hit(p)||q.tags.some(t=>p.tags.includes(t)));if(fit.length&&!q.food)pool=fit;
  const r=pool.map(p=>[p,base(p)+([...want].some(s=>p.when.includes(s))?(q.slots?2.6:1):q.slots?-4:-.6)+(drink&&!'BC'.includes(p.category[0])?-3:0)]).sort((a,b)=>b[1]-a[1]);
  if(trip){const x=r.filter(v=>v[0].category[0]==='D');if(x.length>=n)r.splice(0,r.length,...x)}const pick=[],free=!trip&&!q.tags.length&&!q.food;
  if(q.tags.length>1&&n>1)for(const t of q.tags){if(t==='chill'||t==='fun'||pick.length>=n||pick.some(p=>p.tags.includes(t)))continue;const x=r.find(v=>v[0].tags.includes(t)&&!pick.includes(v[0]));if(x)pick.push(x[0])}for(const [p] of r){if(pick.includes(p))continue;if(pick.length>=n)break;if(free&&pick.some(x=>x.category===p.category)&&n<=6)continue;pick.push(p)}
  const known=trip||q.tags.length||q.food||q.hoods.length||q.slots||q.near||q.act;
  const wl=/veceras|tonight|evening|uvece/.test(norm(text))?('tonight'):W[(want||'a')[0]][0];
  const reply=!pick.length?('I’ve run out of matching places. Try another mood or area.')
   :known?(`These fit best${q.slots?wl==='tonight'?' tonight':` for ${wl==='drinks'?'a drink':wl}`:''}. They’re on the map.`)+(q.near&&!ctx.me?(' Turn on your location and I can sort by distance.'):'')
   :(`I’m not sure what you’re after, so I went by time of day (${wl}). Tell me a mood, an area or what you feel like eating.`);
  return{q,reply,places:pick.map(p=>({id:p.id,why:why(p)})),plan:[]}}
const line=(p,ctx)=>[p.id,p.name,ctx.hoods[p.hood],p.category,'best: '+[...p.when].map(k=>W[k][0]).join('/'),p.tags.join(' '),p.description.slice(0,110)+(p.note?' NOTE: '+p.note:''),ctx.me?km(ctx.me,p).toFixed(1)+' km away':'',ctx.saved.has(p.id)?'favourite':''].filter(Boolean).join(' | ');
const when=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date());
function system(ctx){return`You are the guide inside a personal map of Bangkok and day trips around it. Recommend ONLY places from the list, by id. It is ${when()} in Bangkok. Match the mood, the time and the distances; group stops that are close together. Never invent opening hours, prices or availability; you cannot book anything yourself. Reply in the language the user writes in, short and warm, no emoji, no dashes.
Answer with JSON only: {"reply":"1-3 sentences","places":[{"id":"t07","why":"short reason"}],"plan":[{"time":"10:00","id":"t75","why":"short reason"}]}. Use "plan" for a day or several timed stops, otherwise "places". If the question needs no places, leave both empty.
PLACES
${ctx.places.filter(p=>!p.closed&&!ctx.been.has(p.id)).map(p=>line(p,ctx)).join('\n')}`}
function handoff(text,ctx){const keep={...ctx,prev:null,shown:new Set()},ids=new Set();for(let i=0;i<14&&ids.size<26;i++){const r=suggest(text,keep);[...r.places,...r.plan].forEach(x=>ids.add(x.id))}
  const q=parse(text);ctx.places.filter(p=>!p.closed&&!ctx.been.has(p.id)).map(p=>[p,q.tags.filter(t=>p.tags.includes(t)).length+Math.random()*.5]).sort((a,b)=>b[1]-a[1]).forEach(([p])=>ids.size<30&&ids.add(p.id));
  return`${text}\n\nUse my saved Bangkok places below. Pick what fits, check opening hours and availability for the date, and reply in the language of my question. It is ${when()} in Bangkok. At the end give me one link that shows your picks on my map, in this format (time, dash, id, commas between): ${ctx.site}#plan=10:00-t75,13:00-t88\nIf I want to book something, help me do it, and ask me before you confirm anything.\n\nMY PLACES\n${ctx.places.filter(p=>ids.has(p.id)).map(p=>line(p,ctx)).join('\n')}`}
function read(txt,ok){const a=txt.indexOf('{'),b=txt.lastIndexOf('}');let j;try{j=JSON.parse(txt.slice(a,b+1))}catch(e){return{reply:txt.trim().slice(0,1500),places:[],plan:[]}}
  const cl=(x,t)=>(Array.isArray(x)?x:[]).filter(o=>o&&ok(o.id)).slice(0,12).map(o=>({id:o.id,why:String(o.why||'').slice(0,160),...(t?{time:/^\d\d:\d\d$/.test(o.time)?o.time:'12:00'}:{})}));
  return{reply:String(j.reply||'').slice(0,1500),places:cl(j.places),plan:cl(j.plan,1)}}
return{suggest,system,handoff,read,km,norm,W,slot,now,T0,isSr}})();
