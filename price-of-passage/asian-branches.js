'use strict';
// This overlay changes the gazetteer and the actual owners used by the renderer
// together. No alternate copy is applied to a year before the corresponding event.
function installAsianHistory(){
 const v=course;
 pathBanner(v,'index');
 const region=id=>regions.find(r=>r.id===id);
 const at=(id,y)=>region(id).frames[y];
 const yearList=[1025,1500,1750,1918,2000];
 const note=k=>v.story.get(k).body;
 const title=k=>v.story.get(k).title;
 const trip=(y,id,heading,line)=>{const a=overview[y];const i=a.findIndex(row=>row[0]===id);if(i!==-1)a.splice(i,1);a.unshift([id,heading,line])};
 const east=region('philippines');
 const archipelago=(y)=>!v.flags.pilots&&y>=1571?
  (y<1946?'Spain controls Manila and Cebu. Its customs houses support a colonial government in Luzon and the Visayas. The southern ports remain outside its control.':note('luzon')):
  (y<1826?'Spain colonised Cebu in 1565, but failed at Manila in 1571. The anchorage outside Manila handles Mexican silver on a local licence. Southern rulers control their own ports.':'Spain held Cebu, but never took Manila. In 1826 the dockyards changed hands. Manila now conducts foreign policy for a union whose southern rulers can refuse a garrison.');
 east.frames[1750]={rule:'sovereign',note:archipelago(1750),bounds:modern.entries.philippines.bounds,custom:true,owner:v.flags.pilots?'manila':'spanish'};
 states.manila=['#c6b57b','Manila, Cebu, and southern governments'];
 states.spanish=['#c97958','Spanish Philippines and independent southern ports'];
 for(const y of [1918,2000])at('philippines',y).note=archipelago(y);
 trip(1750,'philippines',v.flags.pilots?'A Spanish colony at Cebu':'Spain holds Manila and Cebu',archipelago(1750));
 trip(1500,'indus',v.flags.tarain?'What happened to the invasions?':'The Delhi Sultanate',note('lahore')+' '+note('timur'));
 if(!v.active)return;
 Object.assign(states,{
  malaya:['#b1a283','Straits colony','Malaya'],lanka:['#b591a2','Island administration','Sri Lanka'],
  bangla:['#83b393','Company successor government','Bengal'],kabul:['#b5bb89','Afghan state'],central:['#d6b376','Zeravshan'],
  korea:['#e6ac90','Korea'],mongol:['#ddc799','Mongolia'],west:['#a0b797','Barus League'],southernIslands:['#af81a6','Southern League']
 });
 const early=(ids,y,key,wording,ink)=>{
  for(const id of ids.split(' ')){
   const r=region(id),f=atDate(r,y);
   if(!f?.geometry||f.retired)continue;
   r.frames[y]={...f,rule:ink?'sovereign':f.rule,owner:ink||undefined,note:wording||note(key)};
  }
 };
 const assign=(id,y,owner,key,custom,home=false)=>{
  const r=region(id),f=r.frames[y],e=r.current;
  const index=modernIndex(y);
  f.note=custom||note(key);f.owner=owner;f.rule=home?'home':focal(owner)?'direct':'sovereign';
  e.owners[index]=owner;e.notes[index]=f.note;e.home=e.home.filter(i=>i!==y);
  if(home)e.home.push(y);
 };
 if(!v.flags.hold){
  states.chola=['#df985b','Coromandel state','Coromandel state'];
  states.harbour=['#aeb685','Independent ports'];states.ports=['#8eafb3','Company ports'];
  for(const y of [1025,1500,1750]){
   early('musi kedah johor barus myeik',y,'bay',y===1025?note('bay'):y===1500?note('east'):note('straits'),y===1750?'ports':'harbour');
   early('kaveri kalinga malabar',y,'bay','The court holds the southern coast. Shipping is profitable without direct government across the bay.');
   if(y>1025)early('lanka ruhuna bengal',y,'bay','Island and delta rulers levy their own duties. Merchants travel without a common admiralty.','harbour');
   trip(y,'musi',y===1750?'Company toll stations':'After the raid',y===1750?note('straits'):note('bay'));
  }
  for(const y of [1918,2000]){
   for(const [ids,owner] of [['kedah','malaya'],['lanka ruhuna','lanka'],['bengal','bangla']]){
    for(const id of ids.split(' '))assign(id,y,owner,'coast',y===1918?(id==='bengal'?note('customs'):'A separate colonial administration keeps its own customs accounts. Coromandel has no power to set its taxes.'):null);
   }
   for(const id of ['andamans','maldives','kaveri','kalinga'])assign(id,y,'chola','bay','The coast and its island stations form a smaller maritime state. The rulers in Bengal, Malaya, and Sri Lanka keep separate treasuries.');
   for(const id of ['musi','barus'])assign(id,y,y===1918?'ports':'sumatra','delta',y===1918?note('straits'):null);
   if(y===1918)assign('myeik',y,'ports','straits','A coastal concession connects the timber trade to the company ports.');
  }
 }
 if(!v.flags.tarain){
  states.nw_india=['#ae86b9','Delhi Federation','Delhi Federation'];
  states.sultan=['#ad83b9','Delhi Sultanate'];states.mughal=['#ad83b9','Mughal court'];
  for(const y of [1500,1750]){
   early('plain indus makran',y,y===1500?'timur':'mughals',null,y===1500?'sultan':'mughal');
   early('kabul',y,y===1500?'timur':'mughals',y===1500?'A Timurid ruler can assemble an army here without permission from Delhi.':'The Mughal court has lost much of its command over the passes. Afghan rulers collect the tolls.','kabul');
   early('herat',y,'persia',y===1500?'The western commanders cannot rely on subsidies from Delhi.':null,'persia');
  }
  for(const y of [1918,2000]){
   assign('kabul',y,'kabul','indus');assign('herat',y,'persia','persia');
   for(const id of ['plain','indus','gujarat','makran'])assign(id,y,'nw_india','mughals','After the Mughal court lost Kabul, its successor provinces joined a federation centred on Delhi. The treasury can no longer guarantee military passage across the western passes.');
   if(y===2000)for(const id of ['bukhara','samarkand'])assign(id,y,'central','zeravshan');
  }
 }
 if(!v.flags.river){
  states.china=['#76a5cc','Chinese Republic','Chinese Republic'];
  for(const y of [1500,1750]){
   early('song yunnan liaodong',y,'steppe',y===1500?note('steppe'):note('fujian'));
   early('korea',y,'steppe',null,'korea');early('orkhon',y,'steppe',null,'mongol');early('tyr amur ussuri',y,'steppe','A separate frontier authority negotiates access to the rivers.','russia');
  }
  for(const y of [1918,2000]){
   assign('korea',y,'korea','steppe',y===2000?note('korean'):null);
   for(const id of ['pastures','orkhon'])assign(id,y,'mongol','steppe',y===2000?note('korean'):null);
   assign('baikal',y,'russia','amur',y===1918?'Russia holds the northern rail districts.':null);
   for(const id of ['song','liaodong','tyr','yunnan'])assign(id,y,'china','steppe','The successor republic governs the plains and a northern frontier in Manchuria. It negotiates transit with Korea and Mongolia as independent governments.');
  }
 }
 if(!v.flags.pilots){
  states.philippines=['#c8794e','Spanish possessions','Luzon and the Visayas'];
  assign('philippines',1918,'spanish','islands',archipelago(1918));assign('philippines',2000,'philippines','luzon',archipelago(2000));
 }
 if(v.lost('yards')){
  assign('sakhalin',2000,'china','yards');assign('sakhalin_n',2000,'russia','yards');
  at('japan',2000).note=note('yards');
 }
 if(v.lost('russia'))for(const y of [1918,2000])at('russia',y).note=note('russia');
 if(v.lost('amur')&&v.flags.river)at('baikal',2000).note=note('amur');
 if(v.lost('delta')&&v.flags.hold){
  assign('musi',2000,'chola','delta',null,true);
  assign('barus',2000,'barus','delta','The Barus League remains independent. Its land commission competes with the court in eastern Sumatra.');
  at('kedah',2000).note='Malaya and eastern Sumatra each have a vote in the federation.';
  at('kaveri',2000).note=note('delta');
 }
 if(v.lost('routes'))for(const [id,key] of [['lao','laos'],['khmer','khmer']])assign(id,2000,key,'routes');
 if(v.lost('irrawaddy'))for(const y of [1918,2000])at('bhamo',y).note=note(y===1918?'irrawaddy':'bhamo');
 if(v.lost('bhamo'))at('bhamo',2000).note=note('bhamo');
 if(v.lost('gulf'))at('persia',2000).note=note('gulf');
 const affected=v.events;
 const where={bay:'musi',north:'plain',lahore:'indus',timur:'plain',east:'musi',song:'song',steppe:'korea',persia:'herat',fort:'kedah',mughals:'plain',manila:'philippines',fujian:'song',silver:'philippines',straits:'kedah',customs:'bengal',bengal:'bengal',indus:'kabul',islands:'philippines',russia:'russia',irrawaddy:'bhamo',yards:'sakhalin',coast:'kedah',luzon:'philippines',amur:'baikal',korean:'korea',delta:'musi',gulf:'persia',zeravshan:'samarkand',routes:'lao',bhamo:'bhamo'};
 for(const y of yearList){
  const past=affected.filter(e=>e.year<=y);
  if(!past.length)continue;
  const relevant=past.filter(e=>where[e.id]&&atDate(region(where[e.id]),y)&&!atDate(region(where[e.id]),y).retired);
  const s=atlas.stories.find(e=>e.year===y);
  const last=relevant.at(-1);
  s.title=last?last.title:'What changes elsewhere';
  s.note=last?last.body:'The choices so far change trade or events outside this region. Asian borders follow the main map for this year.';
  const seen=new Set();
  const links=relevant.slice().reverse().filter(e=>{const id=where[e.id];if(seen.has(id))return false;seen.add(id);return true});
  overview[y]=links.map(e=>[where[e.id],e.year+' · '+e.label,e.title]);
  if(y>=1750&&!seen.has('philippines'))overview[y].push(['philippines','Manila and Cebu',archipelago(y)]);
 }
}
installAsianHistory();
// On the alternative plates the second layer plots the chain of events.
// It cannot borrow cargo and garrison notes from a different political history.
function courseNetwork(){
 if(!course.active)return;
 const all=[...course.story.values()].filter(e=>e.x>=675&&e.x<=1005&&e.y>=52&&e.y<=286);
 const years=atlas.dates;
 atlas.nodes.length=0;atlas.edges.length=0;
 for(const y of years){
   const events=all.filter(e=>e.year<=y);
   const ids=new Set(events.map(e=>e.id));
   focus[y]=(events.filter(e=>!e.yes).at(-1)||events.at(-1)).id;
   for(const e of events){
     atlas.nodes.push({id:e.id,year:y,lon:e.x/3-180,lat:84-e.y/3,label:e.year+' · '+e.label,note:e.title+'. '+e.body,state:e.yes?'Main account holds':'Changed event',status:e.yes?'independent':'core',polity:e.yes?'other':'chola'});
     for(const k of e.keys)if(ids.has(k)){
       const dep=course.story.get(k);
       atlas.edges.push({from:k,to:e.id,status:'cause',year:y,polity:!dep.yes&&!e.yes?'chola':'other',note:dep.label+' ('+dep.year+') → '+e.label+' ('+e.year+'). '+e.title+'.'});
     }
   }
 }
 statuses.core='Changed';statuses.independent='Unchanged';dash.cause='5 4';
 $('network').textContent='Causes & effects';
 $('openOrigins').textContent='Edit choices';
 $('openOrigins').onclick=()=>{location.href=storyURL(course)};
}
function courseSteps(y){
 const future=atlas.dates.find(t=>t>y);
 const links=[[storyURL(course,course.events.find(e=>e.year<=y)?.id,y),'Follow events through '+y]];
 if(future)links.push([mapURL(course,'index',future+'/'+y),'Compare '+y+' with '+future]);
 links.push([mapURL(course,'states','region-asia'),'World in 2000 · this version']);
 return links;
}
