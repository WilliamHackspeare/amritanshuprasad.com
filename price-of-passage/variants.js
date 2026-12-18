'use strict';
// A choice changes the historical account first. The political layer follows
// that account. Market power and basing rights alone never transfer land.
const variantLabels={
 hold:'The fleet withdraws',tarain:'Ghurid victory',river:'Song defeat',pilots:'Spanish Manila',
 access:'Cape trade interrupted',ports:'Separate patrols',mills:'Ships before mills',lakes:'Separate land sales',
 rail:'No northern railway',patrol:'No British subsidy',credit:'Limited guarantee',canal:'No canal treaty'
};
const terrainPalette={chola:'#ea9253',nw_india:'#b18bb9',china:'#76a6ce',russia:'#d6cfb3',japan:'#d3b391',usa:'#83a3ba',ohio:'#cfbca0',louisiana:'#81b1a4',australia_north:'#8fb1b9',australia_south:'#d4b382',egypt:'#daab7b',brazil:'#a9bc87',sumatra:'#8db49a',philippines:'#d9b275',mekong:'#9fb593',indusWest:'#b5bb89',malaya:'#b1a283',eastIndia:'#83b393',sri:'#b591a2',water:'#d6b376',orr:'#ddc799',korea:'#e6ac90',western:'#9aabcc',barus:'#a0b797',khmer:'#ceb990',laos:'#a5b996',isles:'#af81a6',ca:'#cbac75'};
const eventPlaces={
 bay:'chola sumatra',north:'nw_india',lahore:'nw_india',song:'china',timur:'nw_india',east:'chola',steppe:'china',persia:'persia nw_india',fort:'chola sumatra',mughals:'nw_india',access:'portugal cape',manila:'philippines spain',fujian:'china',atlantic:'portugal atlantic',silver:'philippines mexico',straits:'chola sumatra lowcountries',sugar:'brazil caribbean',andean:'andes',swahili:'mombasa kilwa zanzibar oman',africa:'benin kongo',customs:'chola',indus:'nw_india',bengal:'chola',lakes:'lakes ohio lawrence',britain:'britain lowcountries rhine',islands:'philippines',mississippi:'louisiana usa',caribbean:'caribbean',shipyards:'mexico california',pacific:'aotearoa fiji',egypt:'egypt',honolulu:'hawaii',russia:'russia',australia:'australia_north australia_south',med:'ottoman danube',brazil:'brazil',irrawaddy:'irrawaddy dali',west:'niger senegal',usa:'usa ohio louisiana',yards:'japan china russia',coast:'chola',luzon:'philippines',amur:'russia china',korean:'china',delta:'sumatra chola',gulf:'persia oman',zeravshan:'nw_india',ocean:'cape copperbelt zanzibar',routes:'mekong',isthmus:'isthmus',technology:'japan britain',concert:'indianocean',balance:'pacific',bhamo:'irrawaddy'
};
function versionFor(flags){
 const story=evaluateStory(flags), bits=encodeStory(flags);
 const lost=k=>!story.get(k).yes, events=[...story.values()].filter(e=>!e.yes);
 const names=inputs.filter(([k])=>!flags[k]).sort((a,b)=>a[1]-b[1]).map(([k])=>variantLabels[k]);
 const shifts=[], changes={}, labels={}, zones={}, dye={...terrainPalette};
 const info=(key,...ids)=>ids.forEach(id=>{(changes[id]??=[]).push(story.get(key))});
 for(const event of events)info(event.id,...eventPlaces[event.id].split(' '));
 function paint(id,owner,label,reason,kind='Border'){
  zones[id]={owner,label,reason,kind,colour:terrainPalette[owner]};
  shifts.push([id,reason,kind,label]);
 }
 if(lost('usa')){
  dye.louisiana=dye.ohio=dye.usa;
  labels.usa='United States';labels.ohio='Ohio valley · US';labels.louisiana='Louisiana · US';
  paint('louisiana','usa','Louisiana joins the United States','mississippi');
  paint('ohio','usa','US settlement in the Ohio valley','usa');
 }
 if(lost('australia')){
  dye.australia_north=dye.australia_south;
  labels.australia_south='Australian Federation';labels.australia_north='Northern Australia · federal territory';
  paint('australia_north','australia_south','One Australian federation','australia');
 }
 if(lost('coast')){
  labels.chola='Coromandel state';
  paint('malaya','malaya','Malaya governs itself','coast');
  paint('bengal','eastIndia','Independent Bengal','coast');
  paint('lanka','sri','Independent Sri Lanka','coast');
 }else if(lost('delta')){
  paint('eastSumatra','chola','The Bay keeps eastern Sumatra','delta');
  paint('barus','barus','Barus League','delta');
  labels.sumatra='Barus League';
 }
 if(lost('indus')){
  labels.nw_india='Delhi Federation';
  paint('kabul','indusWest','Kabul heads a separate state','indus');
  paint('zerav','water','Independent Zeravshan','zeravshan');
 }
 if(lost('korean')){
  labels.china='Chinese Republic';
  paint('korea','korea','Sovereign Korea','korean');
  paint('mongolia','orr','Independent Mongolia','korean');
  paint('baikal','russia','Russia retains Transbaikal','amur');
 }
 if(lost('yards')){paint('sakhalinNorth','russia','Northern Sakhalin stays Russian','yards');paint('sakhalinSouth','china','China keeps southern Sakhalin','yards')}
 if(lost('luzon')){
  labels.philippines='Luzon and the Visayas';
  paint('southernIslands','isles','Southern ports remain independent','luzon');
 }
 if(lost('routes')){
  labels.mekong='Lao and Khmer states';
  paint('upperMekong','laos','Lao government','routes');paint('lowerMekong','khmer','Khmer government','routes');
 }
 if(lost('brazil'))paint('northernPorts','western','Separate customs district','brazil','Customs');
 if(lost('honolulu'))labels.hawaii='Hawaiian Republic';
 for(const [id,key,line] of [
   ['egypt','egypt','Creditors collect the canal tolls'],['mombasa','swahili','Muscat controls the customs house'],['kilwa','swahili','Port concession'],['zanzibar','swahili','Separate harbour guarantee'],
   ['isthmus','isthmus','Priority for US warships'],['hawaii','honolulu','Californian naval station'],
   ['aotearoa','pacific','Armed customs post'],['ottoman','med','Foreign commission on the Bosporus'],
   ['senegal','west','Chartered rail concession'],['irrawaddy','irrawaddy','North Sea railway finance'],
   ['russia','russia','Transit through Manchuria'],['persia','gulf','Exclusive oil contract']
 ])if(lost(key))paint(id,null,line,key,'Rights');
 return {flags,story,bits,events,names,changes,shifts,labels,zones,dye,lost,active:names.length>0};
}
function fromAddress(){
 const p=new URLSearchParams(location.search);
 return versionFor(decodeStory(p.get('path')));
}
function mapURL(v,where,place=''){
 return where+'.html'+(v.active?'?path='+v.bits:'')+(place?'#'+place:'');
}
function storyURL(v,event,year=2000){
 return 'world.html#'+year+'/'+(event||v.events[0]?.id||'balance')+'/'+v.bits;
}
function setMapLinks(v,year=2000){
 const bar=document.querySelector('#atlas-banner');
 if(!bar)return;
 for(const link of bar.querySelectorAll('.atlas-menu a')){
  const slug=link.getAttribute('href').split(/[?#]/)[0];
  if(slug==='earth.html')link.href=mapURL(v,'earth',year);
  if(slug==='states.html')link.href=mapURL(v,'states');
  if(slug==='index.html')link.href=mapURL(v,'index',v.active?[1025,1500,1750,1918,2000].filter(y=>y<=year).at(-1)||1025:1025);
  if(slug==='world.html')link.href=storyURL(v);
 }
}
function pathBanner(v,where){
 setMapLinks(v);
 if(!v.active)return;
 document.body.classList.add('branch');
 const bar=document.createElement('div');
 bar.className='branchbar';
 const text=document.createElement('strong');
 const label=v.names.length>2?v.names[0]+' and '+(v.names.length-1)+' other changes':v.names.join(' + ');
 text.textContent='Alternative · '+label;
 text.title=v.names.join(' + ');
 bar.append(text);
 const link=(label,href)=>{const a=document.createElement('a');a.href=href;a.textContent=label;bar.append(a);return a};
 link('Edit choices',storyURL(v));
 const reset=link('Main map',where+'.html'+location.hash);
 reset.id='main-map';
 document.querySelector('#atlas-banner').after(bar);
}
// A partition is drawn only where a political change requires it.
function splitPlaces(v){
 const result={};
 for(const [id,z] of Object.entries(v.zones)){
  const part=divisions[id];
  if(!part||!z.owner)continue;
  const [parent,path,point]=part;
  (result[parent]??=[]).push({id,path,point,...z});
 }
 return result;
}
