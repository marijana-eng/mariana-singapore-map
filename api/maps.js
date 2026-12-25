// Two small helpers for "Add a place": ?u= opens a shared Google Maps link, ?q= searches OpenStreetMap when the browser cannot.
const OK=h=>/^(maps\.app\.goo\.gl|goo\.gl|(www\.|maps\.)?google\.(com|co\.th|com\.sg|rs))$/.test(h);
const UA='Mozilla/5.0 (compatible; mariana-bangkok-map/1.0; +https://mariana-bangkok-map.vercel.app)';
const BOX=[97.7,11.3,103.5,15.7];
const near=(a,o)=>a>=BOX[1]&&a<=BOX[3]&&o>=BOX[0]&&o<=BOX[2];
const dec=s=>String(s||'').replace(/&#(\d+);/g,(m,n)=>String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi,(m,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const un=s=>{try{return decodeURIComponent(s.replace(/\+/g,' '))}catch(e){return s}};
const pair=s=>{const m=s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||s.match(/[?&](?:q|query|ll|destination|center)=(-?\d+\.\d+)(?:,|%2C)\+?(-?\d+\.\d+)/i)||s.match(/\/(?:search|place)\/(-?\d+\.\d+),(?:\+|%20)?(-?\d+\.\d+)/)||s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);return m&&{lat:+m[1],lng:+m[2]}};
const s2=h=>{const id=BigInt(h);if(!id)return null;let lsb=id&-id,face=Number(id>>61n);const inv=[[0,1,3,2],[0,2,3,1],[3,2,0,1],[3,1,0,2]],ori=[1,0,0,3];const P2IJ=inv;let o=face&1,i=0,j=0,lev=0;
 for(let k=0;k<30;k++){const sh=BigInt(59-2*k);if((lsb>>sh)>=2n)break;const pos=Number((id>>sh)&3n),ij=P2IJ[o][pos];i=i*2+(ij>>1);j=j*2+(ij&1);o^=ori[pos];lev++}
 const n=2**lev,st=x=>{const s=(x+.5)/n;return s>=.5?(4*s*s-1)/3:(1-4*(1-s)*(1-s))/3},u=st(i),v=st(j);
 const [x,y,z]=[[1,u,v],[-u,1,v],[-u,-v,1],[-1,-v,-u],[v,-1,-u],[v,u,-1]][face];return{lat:Math.atan2(z,Math.hypot(x,y))*180/Math.PI,lng:Math.atan2(y,x)*180/Math.PI}};
async function open(url){
  const out={name:'',address:'',type:'',lat:null,lng:null,fid:''};let u=new URL(url),r,html='';
  for(let i=0;i<7;i++){
    if(u.protocol!=='https:')u.protocol='https:';
    if(u.hostname==='consent.google.com'&&u.searchParams.get('continue')){u=new URL(u.searchParams.get('continue'));continue}
    if(!OK(u.hostname))break;
    const s=u.href,p=pair(s),f=decodeURIComponent(s.replace(/%(?![\da-f]{2})/gi,'%25')).match(/(0x[\da-f]+:0x[\da-f]+)/i);if(f)out.fid=f[1];if(p&&out.lat===null)Object.assign(out,p);
    const n=s.match(/\/maps\/place\/([^/@?]+)/),q=u.searchParams.get('q')||u.searchParams.get('query');
    if(n&&!/^-?\d/.test(n[1]))out.name=out.name||un(n[1]);
    if(q&&!/^-?\d+\.\d+,/.test(q)){const a=q.split(',');out.name=out.name||a[0].trim();out.address=out.address||a.slice(1).join(',').trim()}
    r=await fetch(u.href,{redirect:'manual',headers:{'user-agent':UA,'accept-language':'en'},signal:AbortSignal.timeout(6000)});
    const l=r.headers.get('location');if(r.status>=300&&r.status<400&&l){u=new URL(l,u);continue}
    if(r.ok)html=(await r.text()).slice(0,600000);break}
  if(html){const meta=k=>{const m=html.match(new RegExp('<meta[^>]+(?:property|itemprop|name)="'+k+'"[^>]*>','i'))||html.match(new RegExp('<meta[^>]+content="[^"]*"[^>]+(?:property|itemprop|name)="'+k+'"[^>]*>','i'));return m?dec((m[0].match(/content="([^"]*)"/)||[])[1]):''};
    const t=meta('og:title')||meta('name'),d=meta('og:description')||meta('description');
    if(t&&!/^google maps/i.test(t)){const a=t.split(' · ');out.name=out.name||a[0].trim();out.address=out.address||a.slice(1).join(' ').trim()}
    if(/·/.test(d))out.type=d.split('·').pop().trim().slice(0,60);
    if(out.lat===null){const c=dec(html).match(/center=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/i);if(c&&near(+c[1],+c[2]))Object.assign(out,{lat:+c[1],lng:+c[2],rough:true})}}
  // links that carry only a name: the first half of the place number is an S2 cell, which is the exact spot
  if(out.lat===null&&out.fid){const c=s2(out.fid.split(':')[0]);if(c&&near(c.lat,c.lng))Object.assign(out,{lat:+c.lat.toFixed(7),lng:+c.lng.toFixed(7)})}
  out.name=out.name.slice(0,90);out.address=out.address.slice(0,160);return out}
async function search(q){const get=async u=>{try{const r=await fetch(u,{headers:{'user-agent':UA,'accept-language':'en'},signal:AbortSignal.timeout(6000)});return r.ok?await r.json():null}catch(e){return null}},e=encodeURIComponent(q);
  const a=await get(`https://photon.komoot.io/api/?q=${e}&limit=5&lang=en&lat=13.74&lon=100.54&bbox=${BOX.join()}`);
  if(a&&a.features&&a.features.length)return a.features.map(f=>({name:f.properties.name||f.properties.street||'',sub:[f.properties.street,f.properties.district,f.properties.city].filter(Boolean).join(', '),lat:f.geometry.coordinates[1],lng:f.geometry.coordinates[0]}));
  const b=await get(`https://nominatim.openstreetmap.org/search?q=${e}&format=jsonv2&limit=5&accept-language=en&bounded=1&viewbox=${BOX[0]},${BOX[3]},${BOX[2]},${BOX[1]}`);
  return(b||[]).map(x=>({name:x.name||x.display_name.split(',')[0],sub:x.display_name.split(', ').slice(1,4).join(', '),lat:+x.lat,lng:+x.lon}))}
// Photos and a short text about a place: Tavily's free keyless web search, then one Bing thumbnail as a spare
const safe=u=>{try{const x=new URL(u);return x.protocol==='https:'&&!x.port&&/\.[a-z]{2,}$/i.test(x.hostname)&&!/^(lookaside\.|localhost)|\.(local|internal)$|(^|\.)tiktok\.com$/i.test(x.hostname)?x:null}catch(e){return null}};
async function pic(url,by,score){let u=safe(url);if(!u)return null;try{let r;for(let i=0;i<3;i++){r=await fetch(u.href,{redirect:'manual',headers:{accept:'image/webp,image/jpeg,image/png'},signal:AbortSignal.timeout(6000)});const l=r.headers.get('location');if(r.status>=300&&r.status<400&&l){u=safe(new URL(l,u).href);if(!u)return null}else break}
  const t=(r.headers.get('content-type')||'').split(';')[0];if(!r.ok||!/^image\/(jpeg|png|webp)$/.test(t)||+r.headers.get('content-length')>900000)return null;const b=Buffer.from(await r.arrayBuffer());if(b.length<9000||b.length>900000)return null;return{by,score:score-(b.length<40000?1:0),size:b.length,src:`data:${t};base64,${b.toString('base64')}`}}catch(e){return null}}
async function about(name,area){const q=[name,area,/bangkok/i.test(name+area)?'':'Bangkok','Thailand'].filter(Boolean).join(' ');let j={};
  try{const r=await fetch('https://api.tavily.com/search',{method:'POST',headers:{'content-type':'application/json','x-tavily-access-mode':'keyless'},body:JSON.stringify({query:q,max_results:5,include_images:true,include_image_descriptions:true,include_answer:'basic'}),signal:AbortSignal.timeout(15000)});if(r.ok)j=await r.json()}catch(e){}
  const l=(j.images||[]).map((x,i)=>{const d=x.description||'';return pic(x.url||x,safe(x.url||x)?.hostname.replace(/^www\./,''),10-i-(d?0:2)-(/\b(wom[ae]n|m[ae]n|girl|boy|person|smil\w+|selfie|logo|menu|map|poster|screenshot|flyer|collage)\b/i.test(d)?5:0))});
  const e=encodeURIComponent(q);l.push(pic(`https://tse1.mm.bing.net/th?q=${e}&w=800&h=1000&c=7&rs=1&p=0`,'Bing image search',l.length?3:9));
  let sum=0;const photos=(await Promise.all(l)).filter(Boolean).sort((a,b)=>b.score-a.score).filter(p=>(sum+=p.size)<2900000).slice(0,5).map(({by,src})=>({by,src}));
  const all=String(j.answer||'').replace(/\s+/g,' ').split(/(?<=[a-z\d)]{2}[.!])\s+(?=[A-Z])/),bad=/\d{1,2}[:.]\d\d|\b\d{1,2} ?[ap]\.?m\b|baht|฿|THB|rating|review|sources?\b|recommended to call|reservation|opening hours|no (specific )?information|not (provide|find|mention|available|specif)|unable to|could not/i;
  let text='';for(const x of all.slice(0,5)){if(bad.test(x)){if(x===all[0]&&/no (specific )?information|not (provide|find|mention)|unable|could not/i.test(x))break;continue}if((text+' '+x).length>300)break;text=(text+' '+x).trim()}
  return{text,photos}}
module.exports=async(req,res)=>{const p=new URL(req.url,'https://x').searchParams,u=(p.get('u')||'').slice(0,2000),q=(p.get('q')||'').trim().slice(0,160);
  res.setHeader('x-content-type-options','nosniff');res.setHeader('cache-control','public, s-maxage=86400');
  try{if(u){let h;try{h=new URL(u)}catch(e){h=null}if(!h||!OK(h.hostname))return res.status(400).json({error:'Only Google Maps links'});return res.status(200).json(await open(h.href))}
    const n=(p.get('about')||'').trim().slice(0,90);if(n){const a=await about(n,(p.get('area')||'').trim().slice(0,80));if(!a.text&&!a.photos.length)res.setHeader('cache-control','no-store');return res.status(200).json(a)}
    if(q)return res.status(200).json(await search(q));res.status(400).json({error:'u or q'})}
  catch(e){res.setHeader('cache-control','no-store');res.status(502).json({error:'Could not open it'})}};
