'use strict';
// Keep geography fixed while comparing an event with its counterpart.
function plotStory(v,year,selected,changed,update,state){
 const $=id=>document.getElementById(id);
 // Include the selected event even if an earlier choice leaves it unchanged.
 const list=[...v.story.values()].filter(d=>d.year<=year&&(!changed.length||!d.yes||d.id===selected||
    (d.id==='isthmus'&&!v.flags.lakes)));
 const name=e=>e.year+' · '+e.label+(e.yes&&changed.length?' · unchanged':'');
 const current=Math.max(0,list.findIndex(d=>d.id===selected)), d=list[current];
 const eventPick=$('map-event'),before=$('map-original'),after=$('map-version'),wide=$('map-wide');
 eventPick.replaceChildren(...list.map(e=>new Option(name(e),e.id)));
 eventPick.value=d.id;
 $('map-num').textContent=(current+1)+' / '+list.length;
 const show=i=>update({...state,selected:list[i].id});
 eventPick.onchange=()=>show(eventPick.selectedIndex);
 $('map-back').disabled=current===0;$('map-forward').disabled=current===list.length-1;
 $('map-back').onclick=()=>show(current-1);$('map-forward').onclick=()=>show(current+1);
 const plot=$('outcome-map'),copy=$('map-copy');
 const splits=splitPlaces(v);
 const master=versionFor(original);
 const focus=({bay:'sumatra',north:'nw_india',song:'china',manila:'philippines',punjab:'nw_india',cebu:'philippines',maize:'mexico',usa:'usa',lakes:'lakes',australia:'australia_north',silver:'mexico',access:'cape',atlantic:'atlantic',straits:'sumatra',ocean:'copperbelt',balance:'region-pacific'})[d.id]||(eventPlaces[d.id]||'').split(' ')[0];
 // Match the world map's neighbouring colours, even where no border changes.
 const palette=['#c6b493','#94b5b3','#b9bc91','#dba980','#d2b8ae','#a6bba0','#b2bcce','#c5ae89','#afbec1','#c7bea4','#92b3a0','#e0c299'];
 const regional={lawrence:'#bb9b87',plains:'#e0be87',lakes:'#c8ae94',california:'#b598b4',mexico:'#aeaf82'};
 const slots=Object.entries(countries);
 const shortcuts={
  bay:[821,235,160],east:[842,231,88],fort:[844,241,70],delta:[844,247,67],straits:[850,250,80],coast:[816,210,179],
  north:[762,166,135],lahore:[760,164,112],indus:[748,155,96],zeravshan:[741,139,108],persia:[735,167,106],timur:[759,166,102],
  song:[883,149,193],korean:[888,130,202],steppe:[884,130,202],amur:[905,108,188],yards:[959,119,126],russia:[867,102,245],
  cebu:[909,215,76],manila:[909,215,76],luzon:[909,215,76],islands:[909,215,76],fujian:[912,186,89],
  usa:[270,146,133],lakes:[272,144,133],mississippi:[270,155,137],australia:[942,323,188],brazil:[385,287,204],routes:[846,200,98],
  egypt:[639,168,99],isthmus:[300,225,75],swahili:[654,270,98],honolulu:[68,191,60]
 };
 const anchorNames={
  chola:'Bay Federation',nw_india:'Indus & Ganges',china:'Chinese Union',indian:'Delhi',coromandel:'Coromandel',
  eastern:'Eastern ports',eastSumatra:'Bay territory',barus:'Barus',indusWest:'Kabul',kabul:'Kabul',zerav:'Zeravshan',
  korea:'Korea',mongolia:'Mongolia',baikal:'Russia',malaya:'Malaya',lanka:'Sri Lanka',bengal:'Bengal',str:'Strait',
  sakhalinNorth:'Russia',sakhalinSouth:'China',northernPorts:'Northern tariffs',southernIslands:'Southern ports',philippines:'Philippines',lowerMekong:'Khmer',upperMekong:'Laos',
  usa:'United States',ohio:'Shawnee & Miami',louisiana:'Louisiana',lakes:'Great Lakes',australia_north:'Northern ports',australia_south:'South',aotearoa:'Aotearoa',japan:'Japan',egypt:'Egypt',brazil:'Brazil'
 };
 const moved={chola:[794,203],china:[885,155],philippines:[902,206],kabul:[743,151],louisiana:[269,159],usa:[300,144],ohio:[290,133],bengal:[807,181],mongolia:[850,113],korea:[922,138],eastSumatra:[847,250],australia_north:[936,304],australia_south:[943,346]};
 const regions={yards:['japan','sakhalinNorth','sakhalinSouth'],lakes:['usa','louisiana','ohio','lakes'],usa:['usa','louisiana','ohio','lakes'],mississippi:['usa','louisiana','ohio'],australia:['australia_south','australia_north'],manila:['philippines','southernIslands'],luzon:['philippines','southernIslands'],north:['nw_india','kabul','zerav'],delta:['sumatra','malaya','eastSumatra'],korean:['china','korea','mongolia'],song:['china','korea','mongolia'],bay:['chola','bengal','malaya','sumatra'],routes:['mekong','upperMekong','lowerMekong']};
 // Keep the zoom and the comparison side when stepping within a branch.
 const sameVersion=plot.dataset.version===v.bits;
 let originalView=!v.active||(sameVersion&&before.getAttribute('aria-pressed')==='true');
 let global=sameVersion&&wide.getAttribute('aria-pressed')==='true';
 plot.dataset.version=v.bits;
 after.disabled=!v.active;
 const item=(el,tag,txt,cls)=>{const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;el.append(e);return e};
 function draw(){
  const choice=originalView?master:v, event=choice.story.get(d.id);
  before.setAttribute('aria-pressed',String(originalView));after.setAttribute('aria-pressed',String(!originalView));
  wide.setAttribute('aria-pressed',String(global));wide.textContent=global?'Zoom in':'Zoom out';
  const currentMap=year===2000;
  const [px,py,span]=global?[540,215,1080]:shortcuts[d.id]||[d.x,d.y,152];
  const width=Math.max(plot.clientWidth,290),height=Math.max(plot.clientHeight,190);
  const scale=global?Math.min(width/1086,height/435):Math.min(width/span,height/(span*.56));
  // A regional frame may centre on a territory affected by the event.
  // Leave room for the marker even on very wide or narrow screens.
  function origin(center,point,size,extent){
   const range=size/scale;
   const pad=Math.min(range*.2,32/scale);
   const start=Math.max(point-range+pad,Math.min(center-range/2,point-pad));
   return Math.max(0,Math.min(extent-range,start));
  }
  const x0=origin(px,d.x,width,1080),y0=origin(py,d.y,height,429);
  const project=([x,y])=>global?[(x-540)*scale+width/2,(y-215)*scale+height/2]:[(x-x0)*scale,(y-y0)*scale];
  const [tx,ty]=project([0,0]);
  plot.replaceChildren();plot.setAttribute('viewBox','0 0 '+width+' '+height);
  plot.setAttribute('aria-label',(originalView?'Main story':'Alternative')+', '+(currentMap?'borders in 2000':'locator')+'. '+d.year+' event at '+d.label+'. '+event.title);
  const el=(tag,parent,props)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,val] of Object.entries(props))e.setAttribute(k,val);parent.append(e);return e};
  const pattern=el('pattern',plot,{id:'tariff-lines',width:7,height:7,patternUnits:'userSpaceOnUse',patternTransform:'scale('+(1/scale)+')'});
  el('path',pattern,{d:'M0 7 L7 0',stroke:'#704428','stroke-width':1.6});
  const plate=el('g',plot,{transform:'translate('+tx+' '+ty+') scale('+scale+')','fill-rule':'evenodd'});
  function piece(path,ink,stroke,weight,key){
   el('path',plate,{d:path,fill:ink,stroke,'stroke-width':weight,'vector-effect':'non-scaling-stroke','data-shape':key});
  }
  slots.forEach(([key,c],i)=>{
   const support=choice.zones[key];
   const paint=currentMap?choice.dye[key]||regional[key]||palette[i%palette.length]:'#e6e0c9';
   // Rights over tolls, credit, and basing never recolour a whole country.
   piece(c.path,paint,currentMap&&support?.kind!=='Border'?'#6b7664':paint,currentMap?.8:1.2,key);
  });
  if(currentMap&&!originalView){
   for(const parts of Object.values(splits))for(const part of parts)
    piece(part.path,part.kind==='Customs'?'url(#tariff-lines)':part.colour,'#704428',1.15,part.id);
  }
  const pts=[];
  function dot(x,y,hot=false){
   el('circle',plot,{cx:x,cy:y,r:hot?5.7:3.6,fill:hot?'#972f14':'#86511d',stroke:'#fff8dc','stroke-width':1.7});
  }
  function label(point,txt,hot=false){
   if(!txt||!point)return;
   const [x,y]=project(point);if(x<0||x>width||y<0||y>height)return;
   const t=el('text',plot,{'text-anchor':'middle','font-size':hot?15:13,'font-weight':hot?700:500,stroke:'#faf6e8','stroke-width':3,'stroke-linejoin':'round','paint-order':'stroke',fill:hot?'#762910':'#163533'});
   t.textContent=txt;
   const w=Math.min(width-8,t.getComputedTextLength()+8);
   if(t.getComputedTextLength()>width-16)t.setAttribute('textLength',width-16);
   for(const shift of hot?[-16,27]:[3,21,-14,41,-34]){
    const left=Math.max(4,Math.min(width-w-4,x-w/2)),top=y+shift-14;
    if(top<2||top>height-17||pts.some(([a,b,c])=>Math.abs(b-top)<18&&a<left+w+3&&left<a+c+3))continue;
    pts.push([left,top,w]);
    t.setAttribute('x',left+w/2);t.setAttribute('y',top+13);return;
   }
   t.remove();
  }
  const pt=project([d.x,d.y]);
  const sources=d.yes?[]:d.keys.map(k=>v.story.get(k)).filter(a=>a&&!a.yes);
  const linked=[];
  for(const e of sources){
   const [x,y]=project([e.x,e.y]);
   if(x<0||x>width||y<0||y>height||Math.hypot(pt[0]-x,pt[1]-y)<27)continue;
   // On a world plate a Pacific link may cross the date line.
   const wrap=global&&Math.abs(d.x-e.x)>540?Math.sign(x-pt[0])*1080*scale:0;
   const line=(x1,x2)=>el('line',plot,{x1,y1:y,x2,y2:pt[1],stroke:'#8b3118','stroke-dasharray':'4 4','stroke-width':1.7});
   line(x-wrap,pt[0]);
   if(wrap)line(x,pt[0]+wrap);
   dot(x,y);
   linked.push(e);
  }
  if(!originalView&&global)for(const e of changed)dot(...project([e.x,e.y]));
  dot(...pt,true);
  label([d.x,d.y],d.label,true);
  pts.push([pt[0]-7,pt[1]-8,14]);
  for(const e of linked)label([e.x,e.y],e.label);
  if(currentMap&&!global){
   const relevant=regions[d.id]||[focus,...(eventPlaces[d.id]||'').split(' ')];
   for(const id of new Set([...relevant,...Object.keys(choice.zones)])){
    if(!countries[id]&&!choice.zones[id])continue;
    const name=choice.labels[id]||anchorNames[id]||countries[id]?.name||choice.zones[id]?.label;
    if(d.label===name||linked.some(e=>e.label===name))continue;
    label(moved[id]||divisions[id]?.[2]||countries[id]?.point,name);
   }
  }
  $('key-map').textContent=currentMap?'Borders in 2000':'Location only · No borders';
  $('map-scope').textContent='Event in '+d.year;
  const [tariffX,tariffY]=project(divisions.northernPorts[2]);
  const tariffs=currentMap&&choice.zones.northernPorts&&tariffX>=0&&tariffX<=width&&tariffY>=0&&tariffY<=height;
  const legend=[];
  if(linked.length)legend.push('Dashes link earlier decisions');
  if(tariffs)legend.push('Stripes show a separate customs district within Brazil');
  if(global&&!originalView&&changed.length>1)legend.push('Small dots show other changes');
  if(!linked.length&&sources.length&&!global)legend.push('Earlier events · '+sources.map(e=>e.label+' ('+e.year+')').join(' and '));
  $('map-caption').textContent=legend.join(' · ');
  copy.replaceChildren();
  item(copy,'div',event.year+' · '+(originalView?'Main story':d.yes?'Your version · Same outcome':'Your version'),'cap');
  item(copy,'h2',event.title);
  item(copy,'p',eventDescription(event,choice.flags));
  const next=v.shifts.filter(([,id])=>id===d.id);
  if(!originalView&&next.length&&currentMap){
   const kind=next[0][2];
   const effect=kind==='Rights'?'No territory changes hands · ':kind==='Customs'?'Brazil retains the northern provinces under separate tariffs.':'By 2000 · ';
   item(copy,'p',kind==='Customs'?effect:effect+next.map(a=>a[3]).join(' · '),'territory-change');
  }
  const target=countries[focus]||focus.startsWith('region-')?focus:'region-asia';
  const link=item(copy,'a',(originalView?'Main map':'Alternative map')+' · 2000 →');link.href=mapURL(choice,'states',target);
 }
 before.onclick=()=>{originalView=true;draw()};
 after.onclick=()=>{originalView=false;draw()};
 wide.onclick=()=>{global=!global;draw()};
 if(plot._watch)plot._watch.disconnect();
 plot._watch=new ResizeObserver(draw);plot._watch.observe(plot);
 draw();
}
