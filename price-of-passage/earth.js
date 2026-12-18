'use strict';
(()=>{
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
const {locations:loc,all:lands,normalVersion:main,historyFor,rowsFor,palette,affected}=Earth;
const el=$('earth'), html=(id,v)=>$(id).innerHTML=v, tx=(id,v)=>$(id).textContent=v;
const clean=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const own=(o,k)=>Object.hasOwn(o,k), clip=(v,a,b)=>Math.max(a,Math.min(v,b));
const findText=x=>x.normalize('NFD').replace(/\p{Diacritic}|[’ʻ']/gu,'').toLowerCase();
const lens={world:['World',0,-18,1080,540],asia:['Asia',651,37,370,268],india:['India & the passes',714,115,125,132],pacific:['Island Southeast Asia',799,181,165,110],china:['China & the steppe',802,75,173,130],west:['West Asia',608,98,154,128],europe:['Europe',492,34,182,135],africa:['Africa',474,123,249,255],north:['North America',55,3,355,246],south:['South America',278,202,181,228],ocean:['Oceania',847,220,233,189],antarctic:['Southern Ocean',0,402,1080,130]};

const regionalStarts={asia:'bhamo',india:'plain',pacific:'luzon',china:'song',west:'persia',europe:'france',africa:'niger',north:'mexico',south:'andes',ocean:'australia_south',antarctic:'antarctica'};
const K=(Object.entries(journeys)), sortedInputs=inputs.slice().sort((a,b)=>a[1]-b[1]);
const atlasDates=[...new Map([...milestones,...[...standard.values()].filter(e=>!milestones.some(m=>m[0]===e.year)).map(e=>[e.year,e.label,affected[e.id][0]])].map(r=>[r[0],r])).values()].sort((a,b)=>a[0]-b[0]);
const dates=atlasDates.map(d=>d[0]);
const defaultYear=1025;
let sub="",year=defaultYear,where='musi',frame='world',layer='power',trail='bay',v=main,eventId='',compare=1000,route=0;
let extent=[0,-18,1080,540],timer=0,prior={},present={},delta=[],pan;
const method=$('method'),search=$('search');
const typeLabels={hold:'The Cholas stay',tarain:'Prithviraj wins',river:'The Song survive'};
const regionMap={chola:'kaveri',nw_india:'plain',china:'song',sumatra:'musi',philippines:'luzon',irrawaddy:'bhamo',mekong:'lao',brazil:'rio'};
function init(){
 for(const [id,[path,pt]] of Object.entries(detailedCoast)){
   if(!loc[id])continue;
   loc[id].path=path;loc[id].pt=pt;
 }
 html('frontiers',borders.map(([a,b,path])=>'<path fill="none" d="'+path+'" vector-effect="non-scaling-stroke"/>').join(''));
 for(const [i,p] of [...$('frontiers').children].entries())borders[i].push(p);
 html('lens',Object.entries(lens).map(([k,[n]])=>'<option value="'+k+'">'+n+'</option>').join('')+'<option value="custom" disabled>Close view</option>');
 html('trail',K.map(([k,[t]])=>'<option value="'+k+'">'+t+'</option>').join(''));
 document.querySelector('.ticks').innerHTML=[1000,1192,1279,1500,1700,1800,1918,2000].map(y=>'<button style="left:'+((y-1000)/10)+'%" data-year="'+y+'">'+y+'</button>').join('');
 for(const section of ['anchors','later']){
   html(section,sortedInputs.filter(([k])=>(section==='anchors')===own(typeLabels,k)).map(([k,date,title,yes,no])=>
    '<div class="choice"><span class="kicker">'+date+'</span><strong>'+clean(typeLabels[k]||title)+'</strong><button data-choice="'+k+'" aria-label="Switch outcome for '+date+' '+clean(title)+'"></button></div>').join(''));
 }
 html('terrain',lands.map(l=>'<path id="p-'+l.id+'" data-land="'+l.id+'" d="'+l.path+'" fill-rule="evenodd" vector-effect="non-scaling-stroke"><title></title></path>').join(''));
 for(const l of lands){l.elem=$('p-'+l.id);l.terms=findText(l.alias)}
 for(const [id,t] of Object.entries({australia_south:'Sydney Tasmania Melbourne',australia_north:'Darwin Arnhem',scandinavia:'Sweden Stockholm Norway Denmark Copenhagen Finland Helsinki',baltic:'Estonia Latvia Lithuania Baltic Finland',portugal:'Lisbon Lusitania',france:'Paris Normandy',spain:'Cordoba Barcelona Madrid',italy:'Rome Genoa Venice Sicily',ireland:'Dublin',zanzibar:'Stone Town',aotearoa:'New Zealand Māori',rhine:'Germany Prussia Berlin',danube:'Austria Hungary Vienna Budapest',kongo:'Congo Angola',poland:'Ukraine Kyiv Warsaw Lithuania',scotland:'Edinburgh Glasgow',cape:'South Africa Cape Town',mesopotamia:'Baghdad Iraq',egypt:'Alexandria Cairo Suez',africa:'Africa'}))if(loc[id])loc[id].terms+=' '+findText(t);
}
function address(push=false){
 let bits=v.active?'?path='+v.bits:'';
 let hash=[year,sub?where+"~"+sub:where,frame,layer,trail,eventId,compare,route].join('/');
 if(frame==='custom')hash+='/'+extent.map(n=>n.toFixed(2)).join(',');
 const url=location.protocol==='file:'?location.search+'#'+hash+(frame==='custom'?'/':'//')+v.bits:'earth.html'+bits+'#'+hash;
 if(!location.href.endsWith(url))history[push?'pushState':'replaceState'](null,'',url);
 setMapLinks(v,year);
 const current=document.querySelector('#atlas-banner a[aria-current]');
 if(current)current.href=url;
 const target=eventId||nearestEvent()?.id||[...v.story.values()].findLast(e=>e.year<=year)?.id||'bay';
 $('deeper').href=storyURL(v,target,Math.max(year,1025));
 const menu=document.querySelector('#atlas-banner .atlas-menu');
 if(menu){
   menu.querySelector('[href^="world.html"]').href=$('deeper').getAttribute('href');
   menu.querySelector('[href^="index.html"]').href=mapURL(v,'index',[1025,1500,1750,1918,2000].filter(t=>t<=year).at(-1)||1025);
 }
}
function locate(){
 const saved=location.hash.split('/')[9];v=saved?versionFor(decodeStory(saved)):fromAddress();
 const [a,raw,c,d,e,f,g,h,j]=location.hash.slice(1).split('/');
 const [b,part]=(raw||'').split('~');
 sub=own(Marches.districts,part)&&Marches.districts[part][1]===b?part:'';
 year=clip(Math.round(Number(a)||defaultYear),1000,2000);
 const mapped=b?.startsWith('@')&&v.story.has(b.slice(1))?affected[b.slice(1)][0]:null;
 where=mapped||(own(loc,b)?b:own(loc,regionMap[b])?regionMap[b]:lands.find(l=>l.parent===b)?.id||'musi');
 frame=own(lens,c)?c:'world';layer=['power','routes','change'].includes(d)?d:'power';
 trail=own(journeys,e)?e:K.find(t=>t[1][2].split(' ').includes(f))?.[0]||'bay';eventId=v.story.has(f)&&v.story.get(f).year<=year?f:'';
 compare=clip(Math.round(Number(g)||1000),1000,2000);route=clip(Math.round(Number(h)||0),0,corridors.length-1);
 const box=j?.split(',').map(Number);
 if(!b&&own(regionalStarts,frame))where=regionalStarts[frame];
 if(c==='custom'&&box?.length===4&&box.every(Number.isFinite)&&box[2]>=22&&box[2]<=1090&&box[3]>=12&&box[3]<=550){frame='custom';setExtent(box)}
 else setExtent(lens[frame].slice(1));
 draw();
}
function stop(){clearInterval(timer);timer=0;tx('play','▶ Play');$('play').setAttribute('aria-label','Play world events')}
function setExtent(b){
 extent=[clip(b[0],0,1080-b[2]),clip(b[1],-18,522-b[3]),b[2],b[3]];
 el.setAttribute('viewBox',extent.join(' '));el.classList.toggle('detailed',frame!=='world');$('lens').value=frame;
}
function overview(key='world'){frame=key;setExtent(lens[key].slice(1))}
function frameHere(id=where){
 const [x,y]=id===where&&Marches.active(sub,year,v)?.pt||loc[id].pt;
 const b=loc[id].elem.getBBox();
 let w=clip(Math.max(b.width*1.9,b.height*2.9),72,380);
 if(id==='antarctica')return overview('antarctic');
 if(id===where&&sub)w=72;
 const h=w/Math.max(1.05,el.clientWidth/el.clientHeight);
 frame='custom';setExtent([x-w/2,y-h/2,w,h]);
}
function inFrame([x,y]){return x>=extent[0]&&x<=extent[0]+extent[2]&&y>=extent[1]&&y<=extent[1]+extent[3]}
function zoom(q,around){
 const [x,y,w,h]=extent, c=around||[x+w/2,y+h/2];
 const factor=clip(q,Math.max(22/w,15/h),Math.min(1080/w,540/h));
 if(q>1&&(w*factor>=1079||h*factor>=539))overview();
 else{frame='custom';setExtent([c[0]-(c[0]-x)*factor,c[1]-(c[1]-y)*factor,w*factor,h*factor])}
 labels();legend();address();
}
function nearestEvent(){
 return [...v.story.values()].reverse().find(e=>e.year<=year&&affected[e.id].includes(where));
}
function travel(y,id,ev='',push=true){
 if(id)sub='';
 year=clip(Math.round(y),1000,2000);where=id||where;eventId=ev;
 if(id&&!inFrame(loc[where].pt))frameHere();
 draw(push);
}
function hop(y,push=true){
 const m=atlasDates.find(d=>d[0]===y);
 const ev=[...v.story.values()].find(e=>e.year===y&&affected[e.id].includes(m?.[2]));
 if(frame!=='world'&&m)overview();
 travel(y,m?.[2],ev?.id||'',push);
}
function follow(key,push=true){
 const e=v.story.get(key);
 if(!e)return;
 if(!journeys[trail][2].split(' ').includes(key))trail=K.find(t=>t[1][2].split(' ').includes(key))?.[0]||trail;
 const dest=key==='bay'?'musi':affected[key][0];if(frame!=='world')frameHere(dest);
 travel(e.year,dest,key,push);
}
function eastWest(){
 const yearEvents=[...v.story.values()].filter(e=>e.year===year);
 const turning=atlasDates.findLast(d=>d[0]<=year), [time,mainTitle,id]=turning;
 const title=(!v.flags.hold&&time===1070?'Sri Lanka retakes the granaries':v.active&&time===1500?'The balance among the courts':!v.flags.tarain&&time===1750?'The reach of the courts':mainTitle);
 let chosen=yearEvents.find(e=>e.id===eventId)||yearEvents.find(e=>!e.yes)||yearEvents[0];
 const changed=[...v.story.values()].find(e=>e.year===time&&changedEvent(e));
 if(!chosen&&changed)chosen=changed;
 let button=chosen&&(changedEvent(chosen)||chosen.id===eventId||!milestones.some(m=>m[0]===year))?
 '<button data-ev="'+chosen.id+'">'+(year!==chosen.year?chosen.year+' · ':'')+clean(chosen.title)+' <span>↗</span></button>':
 '<button data-hop="'+time+'">'+(year!==time?time+' · ':'')+clean(title)+' <span>↗</span></button>';
 html('chapter','<div><span class="kicker">'+(time===year?'World event':'Last world event')+'</span>'+button+'</div><div class="pivots">'+sortedInputs.filter(([k])=>own(typeLabels,k)).map(([k,y])=>'<button data-hop="'+y+'" class="'+(year===y?'at ':'')+(v.flags[k]?'':'flipped')+'"><b>'+y+'</b> '+(v.flags[k]?typeLabels[k]:variantLabels[k])+'</button>').join('')+'</div>');
}
function stroke(r){
 if(layer==='change'){
   if(!delta.includes(r.id))return '#dddacf';
   return present[r.id].owner!==prior[r.id].owner?'#d4824a':'#e6c680';
 }
 return palette(present[r.id].owner);
}
function labels(){
 const S=Math.max(extent[2]/el.clientWidth,extent[3]/el.clientHeight);
 if(!Number.isFinite(S))return;
 $('grid').firstElementChild.setAttribute('stroke-width',.64*S);
 $('hatch').setAttribute('patternTransform','rotate(32) scale('+S+')');
 const mobile=el.clientWidth<580, font=(mobile?10.8:12.7)*S;
 let seen=[], used=new Set(),parts=[];
 const add=(x,y,word,isActive=false,isOcean=false)=>{
   if(!word||!inFrame([x,y]))return;
   const size=font*(isOcean?.89:1),wid=(word.length*.55+1.5)*size;
   if(isActive){
     x=clip(x,extent[0]+wid/2+S*6,extent[0]+extent[2]-wid/2-S*6);
     y=clip(y,extent[1]+size*1.7,extent[1]+extent[3]-size);
   }
   if(x-wid/2<extent[0]||x+wid/2>extent[0]+extent[2]||y<extent[1]+font||y>extent[1]+extent[3]-font)return;
   if(seen.some(a=>Math.abs(a.x-x)<(a.wid+wid)/2&&Math.abs(a.y-y)<(isActive?.6:1.6)*font))return;
   seen.push({x,y,wid});
   parts.push('<text class="'+(isActive?'active':isOcean?'ocean':'')+'" x="'+x+'" y="'+y+'" font-size="'+size+'" stroke-width="'+S*3.4+'">'+clean(word)+'</text>');
 };
 const selectedDistrict=Marches.active(sub,year,v);
 const [px,py]=selectedDistrict?.pt||loc[where].pt;
 seen.push({x:px,y:py,wid:18*S});
 const mark='<circle cx="'+px+'" cy="'+py+'" r="'+S*8+'" fill="none" stroke="#732b16" stroke-width="'+S*1.5+'"/><circle cx="'+px+'" cy="'+py+'" r="'+S*4.3+'" fill="#872e18" stroke="#fff7dc" stroke-width="'+S*1.7+'"/>';
 const short={musi:'Lower Musi',kaveri:'Tamil coast',kedah:'Kedah',bhamo:'Bhamo',luzon:'Luzon',plain:'Delhi plain',indus:'Punjab',song:'Lower Yangzi',yellow:'Yellow River',usa:'Atlantic coast',northernPorts:'Lower Amazon',cebu:'Cebu',tyr:'Amur',lanka:'Sri Lanka',siberia:'Siberia',russia:'European Russia',niger:'Niger bend',rio:'Brazilian coast',bosporus:'Bosporus',pacificRussia:'Pacific Siberia',ganges:'Ganges',southernIslands:'Mindanao'};
 if(inFrame([px,py]))add(px,py-12*S,selectedDistrict?.name||short[where]||loc[where].name,true);
 if(extent[2]<245&&layer!=='change')for(const D of Marches.all(year,v))if(D.id!==sub)add(D.pt[0],D.pt[1],D.name);
 const order=['siberia','russia','song','plain','kaveri','steppe','persia','rio','usa','mexico','andes','australia_south','cape','egypt','niger','france','arctic','japan','california','bengal','britain','korea','luzon','java','tibet','bhamo','maghreb','scandinavia','kongo','aotearoa','antarctica'];
 let regionOrder=[...new Set([...order,...lands.map(l=>l.id)])];
 for(const id of regionOrder){
   const l=loc[id],r=present[id];
   if(id===where||!l||!r||!inFrame(l.pt))continue;
   let word=short[id]||l.name;
   if(extent[2]>530&&(!order.includes(id)||mobile&&!order.slice(0,14).includes(id)))continue;
   if(layer==='change'&&!delta.includes(id))continue;
   if(extent[2]>360&&r.owner!==id&&['china','nw_india','chola','mongols','yuan','delhi','coromandel','republic','mughal','sultan','russia'].includes(r.owner)){
     if(used.has(r.owner))continue;
     word=({nw_india:year<1306?'Ajmer':'Northern India',china:year<1400?'Song':'China',chola:year<1946?'Cholas':'Bay Federation',mongols:'Mongol commands',russia:'Russia'})[r.owner]||r.authority;
     used.add(r.owner);
   }
   if(id==='usa'&&year>=1808)word='United States';
   if(id==='rio'&&year>=1822)word='Brazil';
   if(id==='australia_south')word='Australia';
   if(id==='ottoman')word='Anatolia';
   if(id===r.owner&&used.has(id)&&extent[2]>360)continue;
   add(l.pt[0],l.pt[1]+font*.33,word);
 }
 if(extent[2]>480&&!mobile){
   add(430,226,'ATLANTIC',false,true);add(122,290,'PACIFIC',false,true);add(750,330,'INDIAN OCEAN',false,true);
 }
 html('pinLayer',mark);
 html('labels',parts.join('')+(frame==='world'&&!mobile?'<use href="#rose" transform="translate(43 389)"/>':''));
}
function routeText(r){
 const [since,until,name,key,where,yes,no]=r, e=v.story.get(key);
 if(key==='west'&&year<1925)return year<1500?'Caravan guides thread a line of wells towards the markets of the Niger bend. The ruler of a river town can tax salt without commanding the desert.':'An Atlantic outlet offers an alternative to the journey through the desert. Inland traders use both, and bargain for new terms at the river ports.';
 if(key==='egypt'&&year<1872)return 'Cargoes for the Mediterranean leave the ship and cross the last stretch of land on carts and pack animals. One lost caravan can ruin a season.';
 if(key==='honolulu'&&year<1893)return year<1846?'Pacific islanders maintain their own sailing routes. An eastbound vessel follows the winds north before turning towards the American coast.':'An ocean steamer needs coal. The court can offer a berth to several visiting fleets, but each wants priority over the others.';
 if(key==='isthmus'&&year<1988)return 'To reach the Atlantic, the cargo must cross land. The transfer brings labourers into the port and gives the railway a claim on the price of each shipment.';
 if(key==='isthmus'&&!v.flags.canal&&e.yes)return 'Merchants in Louisiana, Mexico, and on the Pacific coast threaten to divert ships. They keep the crossing open even without a treaty.';
 if(key==='silver'&&year<1571)return 'The first eastbound ships sail from Cebu. A permanent harbour in Manila is still an open question.';
 if(key==='silver'&&year<1610)return v.flags.pilots?'Spanish galleons call at Cebu. Manila’s pilots can still refuse a berth.':'With Manila in Spanish hands, the customs house takes a cut of the first cargoes.';
 if(key==='bay'&&year>=1952)return historyFor(loc.musi,year,v).body;
 if(key==='north'&&year>=1761)return v.story.get('indus').body;
 if(key==='song'&&year>=1500)return v.story.get('steppe').body;
 if(key==='zeravshan'&&year<1974)return yes;
 if(key==='access'&&since===1000&&year>=1700)return v.story.get('swahili').body;
 if(key==='irrawaddy'&&year===2000)return v.story.get('bhamo').body;
 if(year<e.year){
   const early={bay:'Pilots in the strait sell passage to merchants from both shores. The Tamil fleet has yet to sail against Srivijaya.',north:'Horse dealers take animals over the passes and buy grain in the Punjab. Whoever holds the forts can tax this exchange.',silver:'Supplies come to the Spanish colony at Cebu from New Spain. The buyers and customs terms at Manila are still in dispute.',song:'The court needs grain from the south. Control of the river decides which armies can be fed.',access:since===1000?yes:'Ships round the Cape. The risk to a lender in Lisbon depends on what happens when the cargo reaches an Asian warehouse.',zeravshan:yes,irrawaddy:v.flags.credit?'Lahore offers a guarantee. How much a lender can borrow on it also depends on Bengal and the western passes.':'Lahore limits its guarantee. Merchants on the river now have to negotiate with foreign lenders.'};
   return early[key]||name+' · '+where.split(' ').map(k=>loc[k].name).join(' / ');
 }
 if(key==='irrawaddy')return e.body;
 return e.yes?yes:no;
}
function drawRoutes(){
 const list=corridors.map((r,i)=>[r,i]).filter(([r])=>year>=r[0]&&year<=r[1]);
 if(!list.some(([,i])=>i===route))route=list[0][1];
 const active=layer==='routes';
 $('flows').hidden=!active;
 if(!active){html('trade','');return}
 html('trade',list.sort((a,b)=>(a[1]===route)-(b[1]===route)).map(([r,i])=>{
   const e=v.story.get(r[3]),other=year>=e.year&&!e.yes;
   const path=(other&&r[8]||r[7]).split('|').map(s=>{
     const n=s.split(' ').map(Number),xy=[];for(let k=0;k<n.length;k+=2)xy.push([(180+n[k])*3,(84-n[k+1])*3]);
     return 'M'+xy.map(z=>z.join(',')).join(' ');
   }).join('');
   return '<g class="route '+(i===route?'hot ':'')+(other?'alt':'')+'" data-route="'+i+'"><title>'+clean(r[2])+'</title><path class="wide" d="'+path+'"/><path d="'+path+'"/></g>';
 }).join(''));
 html('flows','<div class="routepicks">'+list.sort((a,b)=>a[1]-b[1]).map(([r,i])=>'<button data-route="'+i+'" aria-pressed="'+(route===i)+'">'+r[2]+'</button>').join('')+'</div><p>'+clean(routeText(corridors[route]))+'</p><div class="related">'+corridors[route][4].split(' ').map(spot).join('')+'</div>');
}

const driver={hold:'bay',tarain:'north',river:'song',pilots:'manila',access:'access',ports:'swahili',mills:'bengal',lakes:'lakes',rail:'russia',patrol:'australia',credit:'irrawaddy',canal:'isthmus'};
const changedEvent=e=>e.id==='isthmus'&&!v.flags.canal||e.body!==standard.get(e.id).body||!e.yes;
function spot(id){return '<button data-spot="'+id+'">'+clean(loc[id].name)+'</button>'}
function cause(e){
 const parent=e.keys.map(k=>{
    if(k.startsWith('$')){
      const key=k.slice(1),inp=inputs.find(x=>x[0]===key);
      return '<button data-toggle="'+key+'">'+inp[1]+' · '+clean(v.flags[key]?inp[3]:inp[4])+' ⇄</button>';
    }
    const prev=v.story.get(k);
    return '<button data-ev="'+k+'">'+prev.year+' · '+clean(prev.title)+'</button>';
 }).join('');
 return parent?'<div class="related"><b>'+(e.any?'Either can support this outcome':'What led here')+'</b>'+parent+'</div>':'';
}
function districtMap(){
 const sign=year, ref=v.active?year:compare;
 const bits=[];
 for(const key of Object.keys(Marches.districts)){
   const r=Marches.active(key,sign,v),s=Marches.active(key,ref,main);
   if(!r&&(!s||layer!=='change'))continue;
   const d=r||s, now=r||present[d.parent], old=s||prior[d.parent];
   const color=layer==='change'?now.owner!==old.owner?'#d4824a':now.body===old.body?'#dddacf':'#e6c680':Marches.color(now.owner);
   bits.push('<path data-district="'+key+'" d="'+d.path+'" fill="'+color+'" fill-rule="evenodd" vector-effect="non-scaling-stroke" stroke="'+(sub===key?'#832f18':'#535b47')+'" stroke-width="'+(sub===key?2:.78)+'"><title>'+clean(d.name+' · '+now.authority)+'</title></path>');
 }
 html('districts',bits.join(''));
}
function inspectDistrict(id,zoomTo=false){
 const m=Marches.districts[id];if(!m)return;
 const d=Marches.active(id,year,v);
 if(zoomTo&&!d)year=m[4][0];
 sub=id;where=m[1];eventId='';
 if(zoomTo||!inFrame(loc[where].pt))frameHere();
 draw(true);
}
function sidebar(){
 const l=loc[where],now=present[where],before=prior[where];
 const D=Marches.active(sub,year,v);
 const rows=rowsFor(l,v),i=rows.findLastIndex(r=>r.year<=year);
 const ev=v.story.get(eventId||now.reason)||(year===2000&&[...v.story.values()].find(e=>e.year===2000&&affected[e.id].includes(where)));
 let detail='';
 if(layer==='change'&&delta.includes(where)){
    detail='<div class="contrast"><div class="kicker">'+(v.active?'Main story · '+year:'In '+compare)+'</div><b>'+clean(before.authority)+'</b><p>'+clean(before.body)+'</p></div>';
 }
 if(ev&&ev.year<=year){
    const body=ev.id==='isthmus'&&ev.yes&&!v.flags.canal?'Louisiana can withhold Gulf cargoes. Mexico and Pacific shippers can divert traffic. Their merchants keep the canal open by bargaining over freight, even without a common treaty.':ev.body;
    const same=body===now.body;
    detail+='<div class="event">'+(!same?'<p class="kicker">'+(changedEvent(ev)?'Changed outcome':'Connected event')+' · '+ev.year+'</p><h3>'+clean(ev.title)+'</h3><p>'+clean(body)+'</p>':'')+cause(ev)+
    '<div class="related">'+affected[ev.id].filter(s=>s!==where).map(spot).join('')+'</div></div>';
 }
 const sequence=journeys[trail][2].split(' ');
 const progression=sequence.findIndex(k=>k===(eventId||now.reason)||(year===v.story.get(k).year&&affected[k].includes(where)));
 const step=progression>=0&&v.story.get(sequence[progression+1]);
 const onward=step?'<button class="onward" data-ev="'+step.id+'"><small>'+clean(journeys[trail][0])+' · '+(progression+1)+' of '+sequence.length+'</small><b>Next · '+step.year+'　'+clean(step.title)+' →</b></button>':'';
 const near=[...v.story.values()].filter(e=>affected[e.id].includes(where)&&e!==ev&&e.year<=year).reverse().slice(0,4);
 const nearHtml=near.length?'<div class="related"><b>Connected events</b>'+near.map(e=>'<button data-ev="'+e.id+'">'+e.year+' · '+clean(e.title)+'</button>').join('')+'</div>':'';
 const hbtn=(r,left)=>'<button '+(r?'data-local="'+r.year+'"':'disabled')+'>'+(left?'← ':'')+(r?r.year:left?'First':'Last')+(left?'':' →')+'</button>';
 const retained=$('place').dataset.id===where&&$('place').querySelector('details[open]:not(.kin)');
 const area='<div class="placehead"><span class="kicker">'+year+' · '+(v.active?'Alternate path':'Main story')+'</span><button id="closeup">Locate ⌖</button></div><h2>'+clean(l.name)+'</h2>';
 const home='<div class="power"><i style="background:'+palette(now.owner)+'"></i>'+clean(now.authority)+'</div>';
 const title=now.authority===now.title?'':'<h3>'+clean(now.title)+'</h3>';
 const summary='<div class="summary">'+(rows[i]?.year<year?'<span class="since">From '+rows[i].year+'</span>':'')+title+'<p>'+clean(now.body)+'</p></div>';
 const nav='<div class="localnav">'+hbtn(year>rows[i]?.year?rows[i]:rows[i-1],true)+'<span>Local history</span>'+hbtn(rows[i+1],false)+'</div>';
 const history='<details '+(retained?'open':'')+'><summary>All '+rows.length+' entries for this place</summary><div class="entries">'+rows.map((r,j)=>'<button data-local="'+r.year+'" aria-current="'+(i===j)+'"><b>'+r.year+'</b> '+clean(r.title)+'</button>').join('')+'</div></details>';
 const peers=lands.filter(p=>p.id!==where&&present[p.id].owner===now.owner);
 const common=peers.length?'<details class="kin"><summary>Other places under this authority ('+peers.length+')</summary><div class="related">'+peers.map(p=>spot(p.id)).join('')+'</div></details>':'';
 const nearPlaces=now.neighbors?.length?'<div class="related nextplaces"><b>Elsewhere in '+year+'</b>'+now.neighbors.map(spot).join('')+'</div>':'';
 const inset=Marches.all(year,v).filter(r=>r.parent===where&&r.id!==sub);
 const within=inset.length?'<div class="related"><b>Local control in '+year+'</b>'+inset.map(r=>'<button data-district="'+r.id+'">'+clean(r.name+' · '+r.authority)+'</button>').join('')+'</div>':'';
 const district=D?'<div class="breakaway"><div class="kicker">'+D.since+' to '+(D.until-1)+' · Local control</div><h2>'+clean(D.name)+'</h2><div class="power"><i style="background:'+Marches.color(D.owner)+'"></i>'+clean(D.authority)+'</div><p>'+clean(D.body)+'</p><div class="related">'+(D.since>1000?'<button data-local="'+(D.since-1)+'">← Before '+D.since+'</button>':'')+(D.until<=2000?'<button data-local="'+D.until+'">In '+D.until+' →</button>':'')+'</div></div>':'';
 const more=l.parent&&countries[l.parent]?'<a class="read" href="'+mapURL(v,'states',l.parent)+'">Political settlement in 2000 ↗</a>':'';
 $('place').dataset.id=where;
 html('place',district+area+home+summary+nav+onward+within+nearPlaces+detail+history+common+nearHtml+more);
 $('place').scrollTop=0;
}
function legend(){
 let s='', help='';
 if(layer==='change'){
  const power=delta.filter(id=>prior[id].owner!==present[id].owner);
  s='<div class="compare">'+(v.active?'<b>Compared with the main story in '+year+'</b>':'<label>Compare '+year+' with <input id="compare" aria-label="Compare with year" type="number" min="1000" max="2000" value="'+compare+'"></label>')+
    (delta.length?'<select id="delta" aria-label="Choose a changed place"><option value="">'+delta.length+' places changed</option>'+delta.map(id=>'<option value="'+id+'">'+clean(loc[id].name)+'</option>').join('')+'</select>':'<span>No recorded differences</span>')+'</div>';
  s+='<span><i style="background:#d4824a"></i>Different authority · '+power.length+'</span><span><i class="hatched"></i>Other changes · '+(delta.length-power.length)+'</span>';
  const next=sortedInputs.find(([k])=>!v.flags[k]);
  if(!delta.length&&next&&next[1]>year)s+='<button data-hop="'+next[1]+'">First change in '+next[1]+' →</button>';
  help='Grey areas have the same account in both versions.';
 }else{
   const principal=['kaveri','plain','song'].filter(id=>frame==='world'||inFrame(loc[id].pt));
   const visible=lands.filter(l=>inFrame(l.pt)&&!principal.includes(l.id)).sort((a,b)=>b.path.length-a.path.length);
   const sample=[...principal,where,...(frame==='world'?[]:visible.map(l=>l.id))];
   const keys=[...new Set(sample.map(k=>present[k].owner))].slice(0,4);
   for(const key of keys){
      const l=lands.find(l=>l.id===where&&present[l.id].owner===key)||sample.map(id=>loc[id]).find(l=>present[l.id].owner===key);
      const r=present[l.id];
      s+='<button data-spot="'+l.id+'"><i style="background:'+palette(key)+'"></i>'+clean(r.authority)+'</button>';
   }
   help=layer==='power'?'Choose a place. Drag to pan. Colours group areas under common rule.':'Choose a line to trace its path. The selected passage appears in red.';
 }
 html('legend',s);tx('mapHelp',help);
}
function narrative(){
 $('trail').value=trail;
 const [,blurb,ids]=journeys[trail];
 tx('trailblurb',blurb);
 const steps=ids.split(' ').map(k=>v.story.get(k));
 const selected=steps.find(e=>e.id===eventId)||steps.findLast(e=>e.year<=year);
 html('chain',steps.map((e,i)=>'<button data-ev="'+e.id+'" aria-current="'+(selected===e)+'" class="'+(changedEvent(e)?'different':'')+'"><span>'+(i+1)+' / '+steps.length+'　'+e.year+(changedEvent(e)?' · changed':'')+'</span><b>'+clean(e.title)+'</b><em>'+clean(e.label)+' →</em></button>').join(''));
 const node=$('chain').querySelector('[aria-current=true]');
 if(node)$('chain').scrollLeft=Math.max(0,node.offsetLeft-$('chain').clientWidth/3);
}
function decisionUI(){
 tx('what',v.active?'Changed decisions ('+v.names.length+')':'Change history');
 $('what').classList.toggle('on',v.active);
 $('reset').disabled=!v.active;
 for(const [k,date,title,yes,no] of sortedInputs){
   const button=document.querySelector('[data-choice="'+k+'"]');
   button.setAttribute('aria-pressed',!v.flags[k]);
   button.innerHTML='<span>'+clean(v.flags[k]?yes:no)+'</span> <b>⇄</b>';
   button.title='Switch to '+(v.flags[k]?no:yes);
   button.setAttribute('aria-label',date+' · '+title+'. '+button.title);
 }
}
function draw(push=false){
 tx('yearTitle',year);
 $('time').value=year;$('year').value=year;
 $('back').disabled=year<=1000;$('next').disabled=year>=2000;
 $('time').style.setProperty('--elapsed',(year-1000)/10+'%');
 for(const btn of all('[data-layer]'))btn.setAttribute('aria-pressed',btn.dataset.layer===layer);
 delta=[];
 let overlay='';
 for(const l of lands){
   const id=l.id,r=present[id]=historyFor(l,year,v),s=prior[id]=historyFor(l,v.active?year:compare,main);
   // The final political gazetteer restates the settlement in 2000 for every region.
   // Its separate descriptions are not 147 simultaneous changes of government.
   const dated=!v.active&&(year===2000||compare===2000);
   const then=dated&&compare===2000?Earth.normal(l,1999):s;
   const now=dated&&year===2000?Earth.normal(l,1999):r;
   const finale=dated&&year!==compare&&(l.id==='bhamo'||l.id==='indianocean'||l.id==='pacific');
   if(finale||then.owner!==now.owner||then.body!==now.body||then.authority!==now.authority){
     delta.push(id);
     if(layer==='change'&&s.owner===r.owner)overlay+='<path d="'+l.path+'" fill-rule="evenodd" fill="url(#hatch)" opacity=".8"/>';
   }
   l.elem.setAttribute('fill',stroke(l));
   l.elem.firstElementChild.textContent=l.name+' · '+r.authority;
 }
 for(const [a,b,,path] of borders){
   const merged=present[a].owner===present[b].owner&&layer!=='change';
   path.setAttribute('stroke',merged?palette(present[a].owner):'#344838');
   path.setAttribute('stroke-width',merged?'1.3':'.8');
   path.setAttribute('stroke-opacity',merged?'.83':'.68');
 }
 html('changed',overlay+(Marches.active(sub,year,v)?'':
    '<path d="'+loc[where].path+'" fill="none" stroke="#7b301c" stroke-width="2" vector-effect="non-scaling-stroke"/>'));
 districtMap();labels();eastWest();drawRoutes();decisionUI();legend();sidebar();narrative();address(push);
}
function resultList(){
 const term=findText($('query').value.trim());
 const landmarks={manila:'luzon',tondo:'luzon',cebu:'cebu',delhi:'plain',lahore:'indus',tarain:'plain',kong:'song',beijing:'yellow',stockholm:'scandinavia',palembang:'musi',srivijaya:'musi',sumatra:'musi',suez:'egypt',panama:'isthmus',havana:'caribbean',tokyo:'japan',istanbul:'bosporus',malacca:'kedah',melaka:'kedah',chola:'kaveri',bahamas:'caribbean',scotland:'scotland',ganges:'ganges',mongolia:'orkhon',korea:'korea',china:'song',tibet:'tibet'};
 const exact=Object.entries(landmarks).find(([word])=>term&&word.startsWith(term))?.[1];
 const rank=l=>l.id===exact?0:findText(l.name).startsWith(term)?1:2;
 const matches=lands.filter(l=>l.id===exact||l.terms.includes(term)||findText(present[l.id].authority).includes(term)).sort((a,b)=>
   rank(a)-rank(b)||a.name.localeCompare(b.name));
 const subHits=Object.entries(Marches.districts).filter(([k,d])=>term&&(findText(d[0]).includes(term)||k===term)).map(([k,d])=>'<button data-district="'+k+'"><b>'+clean(d[0])+'</b><span>'+clean(Marches.active(k,year,v)?.authority||'View in '+d[4][0])+'</span></button>').join('');
 html('hits',subHits+(matches.length||subHits?matches.map(l=>'<button data-result="'+l.id+'"><b>'+clean(l.name)+'</b><span>'+clean(present[l.id].authority)+'</span></button>').join(''):'<p>No matching place. Try a region, port, or historical name.</p>'));
}
function decide(key){
 const [,when]=inputs.find(x=>x[0]===key);
 v=versionFor({...v.flags,[key]:!v.flags[key]});
 trail=trailOf[key]; layer=v.active?'change':'power';
 const node=v.story.get(driver[key]);
 const destination=key==='credit'?'bhamo':key==='hold'?'musi':affected[node.id][0];
 overview();travel(Math.max(year,when),destination,node.year<=Math.max(year,when)?node.id:'');
}
function decisionPanel(show){
 $('decisions').hidden=!show;$('what').setAttribute('aria-expanded',String(show));
}
function selectPlace(id,zoomTo=false){
 if(!own(loc,id))return;
 if(zoomTo||!inFrame(loc[id].pt))frameHere(id);
 travel(year,id);
}
const nextYear=()=>dates.find(y=>y>year)??2000;
function advance(){
 if(year===2000){stop();return}
 hop(nextYear(),false);if(year===2000)stop();
}
function play(){
 if(timer){stop();return}
 if(year===2000)hop(1000,false);
 tx('play','Ⅱ Pause');$('play').setAttribute('aria-label','Pause world events');
 timer=setInterval(advance,4300);
}
function chooseRoute(i){
 route=i;
 const r=corridors[i];
 overview();travel(year,r[4].split(' ')[0]);
}
document.addEventListener('click',e=>{
 const item=e.target.closest('button,[data-land],[data-route],[data-district]');
 if(!item)return;
 const d=item.dataset,id=item.id;
 if(id==='play')return play();
 if(e.target.closest('#earth')&&performance.now()<suppress)return;
 stop();
 if(d.close!==undefined)return item.closest('dialog').close();
 if(d.district){const zoomTo=search.open;if(zoomTo)search.close();inspectDistrict(d.district,zoomTo);if(innerWidth<881)document.querySelector('.maphead').scrollIntoView({block:'start'});return}
 if(d.choice)return decide(d.choice);
 if(d.toggle)return decide(d.toggle);
 if(d.result){search.close();selectPlace(d.result,true);if(innerWidth<881)document.querySelector('.maphead').scrollIntoView({block:'start'});return}
 if(d.layer){layer=d.layer;draw(true);return}
 if(d.spot||d.land){selectPlace(d.spot||d.land);if(innerWidth<881)document.querySelector('.maphead').scrollIntoView({block:'start'});return}
 if(d.route!==undefined)return chooseRoute(Number(d.route));
 if(d.hop)return hop(+d.hop);
 if(d.year||d.local)return travel(Number(d.year||d.local));
 if(d.ev){follow(d.ev);if(item.closest('.paths')||innerWidth<881)document.querySelector('.maphead').scrollIntoView({block:'start'});return}
 switch(id){
 case 'plus':return zoom(.64,inFrame(loc[where].pt)?loc[where].pt:undefined);
 case 'minus':return zoom(1.55);
 case 'fit':overview();labels();legend();address();return;
 case 'find':$('query').value='';resultList();search.showModal();$('query').focus();return;
 case 'how':method.showModal();return;
 case 'what':decisionPanel($('decisions').hidden);return;
 case 'done':decisionPanel(false);$('what').focus();if(innerWidth<881)document.querySelector('.timeline').scrollIntoView({block:'start'});return;
 case 'reset':v=main;layer='power';draw(true);return;
 case 'back':return hop(dates.findLast(y=>y<year)??1000);
 case 'next':return hop(nextYear());
 case 'closeup':frameHere();labels();legend();address();if(innerWidth<880)el.scrollIntoView({block:'center'});return;
 }
});
$('query').addEventListener('input',resultList);
$('query').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('hits').querySelector('button')?.click()}});
let scrub=0;
$('time').addEventListener('input',e=>{
 stop();cancelAnimationFrame(scrub);const next=+e.target.value;
 if(!e.isTrusted){travel(next,null,'',false);return}
 scrub=requestAnimationFrame(()=>travel(next,null,'',false));
});
$('year').addEventListener('keydown',e=>{if(e.key==='Enter')e.currentTarget.blur()});
document.addEventListener('change',e=>{
 const {id,value}=e.target;
 if(!['lens','trail','year','compare','delta'].includes(id))return;
 stop();
 if(id==='lens'){
  sub='';overview(value);
  if(!inFrame(loc[where].pt)&&regionalStarts[value]){where=regionalStarts[value];eventId=''}
  draw(true);
 }
 if(id==='trail'){trail=value;follow(journeys[trail][2].split(' ')[0]);if(innerWidth<881)document.querySelector('.maphead').scrollIntoView({block:'start'})}
 if(id==='year')travel(+value||year);
 if(id==='compare'){compare=clip(Math.round(+value||1000),1000,2000);draw(true)}
 if(id==='delta'&&value)selectPlace(value,true);
});
const pos=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(el.getScreenCTM().inverse());
let suppress=0;
el.addEventListener('pointerdown',e=>{
 if(e.button!==0||frame==='world')return;
 pan={x:e.clientX,y:e.clientY,start:pos(e),box:extent,id:e.pointerId,moved:false};
});
el.addEventListener('pointermove',e=>{
 const tip=$('tip'),id=e.target.closest('[data-land]')?.dataset.land;
 if(pan&&pan.id===e.pointerId&&e.buttons){
    tip.hidden=true;
    if(!pan.moved&&Math.hypot(e.clientX-pan.x,e.clientY-pan.y)<5)return;
    pan.moved=true;el.setPointerCapture(e.pointerId);
    const m=el.getScreenCTM(),[x,y,w,h]=pan.box;
    frame='custom';setExtent([x-(e.clientX-pan.x)/m.a,y-(e.clientY-pan.y)/m.d,w,h]);labels();return;
 }
 tip.hidden=!id||e.pointerType==='touch';
 if(!tip.hidden){tip.textContent=loc[id].name+' · '+present[id].authority}
});
function release(){
 if(pan?.moved){suppress=performance.now()+150;address()}
 pan=null;
}
el.addEventListener('pointerup',release);
el.addEventListener('pointercancel',release);
el.addEventListener('pointerleave',()=>{$('tip').hidden=true;if(!pan?.moved)release()});
el.addEventListener('wheel',e=>{
 if(!e.ctrlKey&&frame==='world')return;
 e.preventDefault();stop();zoom(e.deltaY<0?.8:1.25,pos(e));
},{passive:false});
el.addEventListener('keydown',e=>{
 if(['+','=','-'].includes(e.key)){e.preventDefault();zoom(e.key==='-'?1.4:.7);return}
 const p={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];
 if(!p)return;
 e.preventDefault();const [x,y,w,h]=extent;
 frame='custom';setExtent([x+p[0]*w/7,y+p[1]*h/7,w,h]);labels();address();
});
window.addEventListener('resize',labels);
window.addEventListener('popstate',()=>{stop();locate()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
init();locate();
})();
