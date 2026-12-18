'use strict';
(() => {
 const $ = q => document.querySelector(q);
 const map = $('#map'), pick = $('#pick'), detail = $('#detail');
 const scenario=fromAddress();
 const splits=splitPlaces(scenario);
 let altered=scenario.active;
 const placeName=id=>altered&&scenario.labels[id]||countries[id].name;
 if(scenario.active)pathBanner(scenario,'states');
 const notes = {...polityNotes,...asiaNotes};
 const keys = Object.keys(countries).sort((a,b) => countries[a].name.localeCompare(countries[b].name,'en'));
 const powers = ['nw_india','chola','china'];
 const palette = ['#c6b493','#94b5b3','#b9bc91','#dba980','#d2b8ae','#a6bba0','#b2bcce','#c5ae89','#afbec1','#c7bea4','#92b3a0','#e0c299'];
 const dyes = {chola:'#ed945f',nw_india:'#b18bb9',china:'#76a6ce',russia:'#d6cfb3',louisiana:'#81b1a4',usa:'#83a3ba',lawrence:'#bb9b87',plains:'#e0be87',lakes:'#c8ae94',california:'#b598b4',australia_north:'#8fb1b9',australia_south:'#d4b382',mexico:'#aeaf82',brazil:'#a9bc87',japan:'#d3b391',egypt:'#daab7b'};

 // Frames use the same coordinates as countries.js. The Pacific crosses the date line.
 const views = {
  world:{
   name:'World', frame:[0,0,1080,429],
   title:'The three Asian powers',
   places:[
    ['nw_india','The northern Indian empire became a federation stretching from Kabul across the plains of northern India.'],
    ['chola','The old Chola sea routes still hold Bengal, southern India, Sri Lanka, and Malaya together. Sumatra left in 1952.'],
    ['china','The Song court survived. Its successor gained territory in Siberia. Korea and Mongolia joined as self-governing republics.']
   ],
   read:'modern'
  },
  asia:{
   name:'Asia', frame:[644,58,990,293],
   title:'A train stops at Bhamo',
   story:'In 2000, a train from China is carrying flood pumps to Bengal. The three great powers all have a stake in the line. Smaller states decide who can use it.',
   places:[
    ['china','China kept Kunming but lost control of the railway through western Yunnan.'],
    ['dali','The new republic earns money certifying cargo that passes through its territory.'],
    ['irrawaddy','At Bhamo, an official must decide whether a treaty covering river barges applies to a sealed train.']
   ],
   read:'bhamo', question:'credit'
  },
  americas:{
   name:'North America', frame:[105,42,391,239],
   title:'Why is the United States so small?',
   story:'In 1784, Indigenous councils won a say over which land sales counted. Settlers still seized farms, but banks refused to lend against disputed deeds.',
   places:[
    ['lakes','Trading towns could cut off supplies to garrisons that ignored the agreement.'],
    ['usa','Without western land to offer creditors, the coastal union lost the bidding for the lower Mississippi.'],
    ['louisiana','New Orleans won control of the river mouth in 1832 by agreeing to pay French debts.']
   ],
   read:'atlantic-3', question:'lakes'
  },
  south:{
   name:'South America', frame:[274,204,463,429],
   title:'Why did Brazil hold together?',
   story:'In 1918 rival creditors offered separate loans to Brazil’s provinces. Rio had to give the northern ports a reason to stay.',
   places:[
    ['brazil','The northern provinces get a share of customs revenue before the federal government pays its debts.'],
    ['buenosaires','Farther south, railway guarantees already took up the money a larger union would have needed.'],
    ['montevideo','Across the River Plate, a separate customs house lets the port take cargo that Buenos Aires turns away.']
   ],
   read:'atlantic-4', question:'brazil'
  },
  europe:{
   name:'Europe', frame:[469,34,696,155],
   title:'Who can pay for a fleet?',
   story:'British factories sold engines to Bengal. When Bengali yards began competing for the same orders, the Europeans faced a rival they had helped equip.',
   places:[
    ['britain','Export orders helped London pay for a navy even though British firms never took over Bengal’s land taxes.'],
    ['rhine','The river towns agreed on common freight rules. Inland governments refused to pay for a shared navy.'],
    ['france','Losing the lower Mississippi in 1832 made it harder for Paris to borrow for another colonial venture.']
   ],
   read:'atlantic-4', question:'britain'
  },
  africa:{
   name:'Africa', frame:[458,126,726,369],
   title:'Who controls the route to Suez?',
   story:'In 1700, three ports on the Swahili coast agreed to pay for a patrol together. Their ships could offer regular sailings if Egypt kept canal tolls predictable.',
   places:[
    ['zanzibar','Pooling money with Kilwa and Mombasa kept each port’s customs house out of Omani hands.'],
    ['egypt','In 1872, rival bids from Bengal and Europe let Cairo refinance the canal and keep its own police on the banks.'],
    ['niger','Canal revenue later helped finance a railway inland from West Africa. River towns kept their own taxes.']
   ],
   read:'atlantic-4', question:'ports'
  },
  pacific:{
   name:'Pacific', frame:[847,163,1189,411],
   title:'Why are there two Australias?',
   story:'In 1901, southern colonies wanted to tax imported machinery and restrict immigration. The northern ports relied on engines from Bengal and crews from across the Arafura Sea.',
   places:[
    ['australia_north','British patrols made it affordable for Darwin and the other northern ports to stay out.'],
    ['australia_south','Melbourne sets tariffs for the southern federation. Indigenous communities contest land titles on both sides.'],
    ['aotearoa','Across the Tasman Sea, Māori districts that joined a common parliament kept authority over land.']
   ],
   read:'pacific-2', question:'patrol'
  }
 };
 const chapters = {
  modern:'How three empires became nations', 'modern-1':'How the empires expanded inland',
  'modern-3':'How the plateau rulers kept a coast', 'modern-6':'The Great Eastern War',
  'modern-8':'China’s northern and southern borders', 'modern-9':'Why Malaya stayed and Sumatra left',
  'modern-10':'How the north lost Herat and gained Samarkand', bhamo:'The train at Bhamo',
  'atlantic-1':'The trade in silver and sugar', 'atlantic-2':'Slavery and resistance across the Atlantic',
  'atlantic-3':'The Great Lakes land agreement', 'atlantic-4':'Who pays for an industrial fleet?',
  'pacific-1':'How Manila stayed open', 'pacific-2':'Who could refuse a naval base?',
  'pacific-3':'Russia’s railway and Japan’s shipyards'
 };
 const reading = {
  'modern-3':'deccan','modern-6':'tibet','modern-8':'china dali viet','modern-9':'chola sumatra',
  'modern-10':'nw_india persia khwarazm ferghana','modern-1':'siam nepal bhutan steppe tarim dzungaria',
  'atlantic-1':'andes portugal spain','atlantic-2':'caribbean benin kongo guineacoast guianas',
  'atlantic-3':'france','atlantic-4':'isthmus oman arabia levant mesopotamia',
  'pacific-1':'philippines java borneo sulawesi','pacific-2':'mexico california northwest',
  'pacific-3':'russia japan fiji pacific'
 };
 // The destination is the event affected by changing one dated premise.
 const questions = {
  manila:['manila','111111111110','What if Spain took Manila in 1571?'],
  tarain:['north','111111111011','What if the Ghurids took Delhi in 1192?'],
  fleet:['bay','111111110111','What if the Chola fleet sailed home in 1025?'],
  yuan:['song','111111111101','What if the Song fell in 1279?'],
  lakes:['lakes','11101111','What if the Great Lakes agreement broke down?'],
  brazil:['brazil','11011111','What if Bengal had left its money in shipping?'],
  ports:['egypt','10111111','What if the Swahili ports had refused to share patrols?'],
  britain:['britain','11011111','What if Bengal had bought more of its engines abroad?'],
  patrol:['australia','11111011','What if Britain had stopped paying for patrols?'],
  credit:['irrawaddy','11111101','What if Lahore had refused to guarantee the railway loan?'],
  rail:['amur','11110111','What if Russia had built no northern railway?'],
  yards:['yards','11110111','Could Japan have bought Sakhalin without Russia’s northern railway?'],
  delta:['delta','11111101','What if the railway loan had come from Europe?']
 };
 const questionFor = {
  manila:'philippines',tarain:'nw_india',fleet:'chola',yuan:'china',
  lakes:'usa lakes louisiana lawrence ohio haudenosaunee plains', brazil:'brazil montevideo buenosaires',
  ports:'egypt mombasa kilwa zanzibar senegal niger oman', britain:'britain chola lowcountries rhine',
  patrol:'australia_north australia_south',credit:'irrawaddy nw_india dali',rail:'russia china',yards:'japan',delta:'sumatra'
 };
 const lookup = (groups,id) => Object.keys(groups).find(k => groups[k].split(' ').includes(id));
 const regions = {
  americas:'arctic california northwest mexico haudenosaunee lawrence usa ohio lakes louisiana southeast rockies plains centralamerica isthmus caribbean',
  south:'guianas granada orinoco brazil paraguay montevideo andes chile buenosaires patagonia',
  europe:'britain ireland iceland france portugal spain lowcountries rhine alps italy danube balkans poland baltic scandinavia caucasus ottoman',
  pacific:'australia_north australia_south aotearoa fiji melanesia pacific hawaii papua',
  asia:Object.keys(asiaNotes).filter(id=>id!=='papua').join(' ')+' levant mesopotamia'
 };
 const regionOf = id => lookup(regions,id) || 'africa';
 const short = {
  arctic:'Inuit & northern governments',northwest:'North Pacific nations',rockies:'Interior nations',plains:'Plains nations',southeast:'Gulf nations',lakes:'Great Lakes nations',caribbean:'Caribbean states',haudenosaunee:'Haudenosaunee',ohio:'Shawnee & Miami',centralamerica:'Central America',granada:'Northern Andes',orinoco:'Orinoco',paraguay:'Paraguay & upper river',chile:'Chilean ports',patagonia:'Patagonia',maghreb:'Maghreb',nile:'Upper Nile',horn:'Horn states',senegal:'Dakar',niger:'Niger bend',benin:'Bight of Benin',guineacoast:'Guinea coast',sahara:'Saharan states',sahel:'Sahel',copperbelt:'Copperbelt',swafrica:'Southwest Africa',centralafrica:'Central Africa',mozambique:'Mozambique Channel',greatlakesafrica:'African lake states',madagascar:'Madagascar',balkans:'Balkan states',poland:'Polish & eastern states',baltic:'Eastern Baltic',scandinavia:'Nordic states',caucasus:'Caucasus',levant:'Levant',mesopotamia:'Mesopotamia',melanesia:'Melanesia',papua:'New Guinea',arabia:'Arabian states',pacific:'Pacific islands',atlantic:'Atlantic islands',southern:'Southern Ocean',indianocean:'Indian Ocean islands'
 };
 const svg = (tag,parent,attrs) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
  parent.append(el);
  return el;
 };
 const add = (parent,tag,line,cls) => {
  const el=document.createElement(tag);
  if(cls) el.className=cls;
  el.textContent=line;
  parent.append(el);
  return el;
 };
 const clamp = (n,l,h) => Math.min(h,Math.max(l,n));
 const elements={},copies={},boxes={},buttons={},districts={};
 const hover = $('#hover'), hint = hover.textContent;
 let selected='', view='world', x, y, z, w, h, scale, drag, moved=false, manual=false;
 function bind(el,id,label){
  el.dataset.place=id;
  el.onpointerenter=()=>{hover.textContent=label||placeName(id)};
  el.onpointerleave=()=>{hover.textContent=hint};
  return el;
 }
 for(const [i,id] of keys.entries()){
  const c=countries[id];
  const path=elements[id]=svg('path',$('#shapes'),{id:'territory-'+id,d:c.path,fill:dyes[id]||palette[(i*7)%palette.length]});
  bind(path,id);
  boxes[id]=path.getBBox();
  if(boxes[id].x<510){
   copies[id]=svg('path',$('#wrap'),{d:c.path,fill:path.getAttribute('fill'),class:'copy'});
   bind(copies[id],id);
  }
  if(c.region){
   const hatch=svg('path',$('#shading'),{d:c.path,'data-owner':id});
   if(boxes[id].x<510) $('#wrap').append(hatch.cloneNode());
  }
 }
 for (const [name,v] of Object.entries(views)){
  const button=buttons[name]=add($('#views'),'button',v.name);
  button.onclick=()=>navigate('',name);
  if(name==='world') continue;
  v.keys=keys.filter(k=>regionOf(k)===name);
  const group=add(pick,'optgroup','');
  group.label=v.name;
  for(const id of v.keys) group.append(new Option(placeName(id),id));
 }
 // Each altered district remains part of its original place entry. This lets
 // both versions share the same focus, menu, and deep link during comparison.
 const captions={
  zerav:'Zeravshan',kabul:'Kabul',korea:'Korea',mongolia:'Mongolia',baikal:'Russian Transbaikal',
  upperMekong:'Lao state',lowerMekong:'Khmer state',sakhalinNorth:'North · Russia',
  sakhalinSouth:'South · China',eastSumatra:'East · Bay Federation',barus:'Barus League',
  malaya:'Malaya',bengal:'Bengal',lanka:'Sri Lanka',southernIslands:'Southern ports',
  northernPorts:'Northern customs district'
 };
 for(const [parent,parts] of Object.entries(splits)){
  for(const part of parts){
   const el=svg('path',$('#partitions'),{id:'district-'+part.id,d:part.path,fill:part.colour,class:part.kind});
   bind(el,parent,part.label);
   svg('title',el,{}).textContent=part.label;
   districts[part.id]={...part,parent};
  }
 }
 const changes=Object.keys(scenario.changes);
 const byKind=kind=>Object.keys(scenario.zones).filter(k=>scenario.zones[k].kind===kind);
 const rights=byKind('Rights');
 const affected=kind=>[...new Set(byKind(kind).map(id=>districts[id]?.parent||id))];
 const changedPlaces=[...new Set([...affected('Border'),...affected('Customs'),...rights,...changes])];
 const inside=(id,region)=>region==='world'||regionOf(id)===region;
 const initial=Object.fromEntries(inputs.map(([key])=>[key,!scenario.flags[key]]));
 const starts=[
  ['hold','chola','bay'],['tarain','nw_india','north'],['river','china','song'],['pilots','philippines','manila'],
  ['access','portugal','access'],['ports','zanzibar','swahili'],['mills','chola','bengal'],['lakes','lakes','lakes'],
  ['rail','russia','russia'],['patrol','australia_north','australia'],['credit','irrawaddy','irrawaddy'],['canal','isthmus','isthmus']
 ].filter(([key])=>initial[key]);
 const leadPlaces=[...new Set([...starts.map(([,id])=>id),...changedPlaces])];
 const eventFor=id=>starts.find(([,place])=>place===id)?.[2]||scenario.zones[id]?.reason||splits[id]?.[0].reason||scenario.changes[id]?.[0].id;
 const introductions={
  hold:'In 1025 the Chola fleet takes tribute and sails home. With no fleet to call on across the strait, Melaka falls to Portugal. Dutch traders later take the toll stations.',
  tarain:'Turkic armies already hold Lahore. In 1192 the Ghurids win at Tarain, so Delhi’s taxes now pay the conquering army. Centuries later, Babur can use Kabul to launch his own invasion.',
  river:'The Song fleet falls in 1279. When a Chinese court succeeds the Yuan, Korea and Mongolia have armies and tax systems of their own.',
  pilots:'In 1571 Spanish troops take Manila’s customs house. Its receipts keep the garrison in Cebu on the payroll after Mexican independence, and Acapulco merchants gain control over the silver trade.',
  access:'After 1530, seizures of cargo make the Cape voyage too risky to insure. Portuguese merchants borrow against sugar estates and finance more slave voyages across the Atlantic.',
  ports:'In 1700 the Swahili ports fail to agree on a common patrol. Muscat offers loans to each port in exchange for the right to collect dues.',
  mills:'In 1765 Bengal’s shipping interests keep the customs surplus. Without loans for machine shops, the region depends on imported engines.',
  lakes:'The 1784 land settlement breaks down. Lenders will now accept western deeds as collateral, giving the Atlantic states the means to buy the lower Mississippi.',
  rail:'In 1896 Russia refuses to pay for a second railway to the Pacific. Its eastern trade depends on a line through China.',
  patrol:'Britain withdraws naval support in 1901. Darwin can pay for a wharf from shipping dues, but its merchants cannot afford a fleet.',
  credit:'In 1907 Lahore limits the risks its pension fund can take. The Irrawaddy railway turns to North Sea lenders, who demand a say in setting tolls.',
  canal:'The 1988 canal agreement leaves open the possibility of an exclusive lease. Whether one navy can claim it depends on who controls the Mississippi.'
 };
 const noCanal='The United States still faces the Atlantic. Louisiana, Mexico, and Pacific carriers can keep the canal neutral even without a treaty binding a continental power.';
 function account(id){
  const lost=scenario.lost;
  switch(id){
   case 'philippines':
    if(lost('luzon'))return 'By 1946, Luzon and the Visayas inherit the Spanish tax districts. The southern ports form their own league and conduct their own foreign policy.';
    if(lost('silver'))return 'Manila keeps its independence. Fewer licences in Fujian let Acapulco merchants set the terms of the silver trade.';
    break;
   case 'nw_india':
    if(lost('indus'))return 'Delhi governs the plains. Kabul taxes caravans through the passes, and the river towns of Zeravshan remain independent of Delhi.';
    break;
   case 'chola':
    if(lost('coast'))return 'The Coromandel state cannot reunite the old sea route. Malaya, Bengal, and Sri Lanka govern themselves.';
    if(lost('delta'))return 'The Bay Federation keeps the eastern estates of Sumatra. The Barus League governs the west.';
    break;
   case 'china':
    if(lost('korean'))return 'The Chinese Republic signs treaties with independent Korea and Mongolia. Russia retains Transbaikal. China holds southern Sakhalin.';
    if(lost('yards'))return 'The island of Sakhalin stays divided. China keeps the south and Russia the north.';
    break;
   case 'japan':
    if(lost('yards'))return 'Japan leases repair docks. Russia governs northern Sakhalin and China governs the south.';
    break;
   case 'russia':
    if(lost('yards'))return 'Russia retains northern Sakhalin.'+(lost('korean')?' It also retains Transbaikal.':'')+(lost('russia')?' Eastbound freight depends on transit through China.':'');
    break;
   case 'isthmus':
    if(!lost('isthmus')&&initial.canal)return noCanal;
    break;
   case 'lakes':
    if(lost('usa'))return 'The treaty nations keep their own governments farther north. Their registry can no longer prevent banks from financing settlement in the Ohio valley.';
    break;
   case 'louisiana':
    if(lost('usa'))return 'The United States buys the lower Mississippi in 1832. A single treasury can borrow against customs receipts from the Atlantic and the Gulf.';
    break;
   case 'usa':case 'ohio':
    if(lost('usa'))return 'The United States incorporates the Ohio valley. Tax on inland traffic can now pay for an army beyond the coast.';
    break;
   case 'australia_north':case 'australia_south':
    if(lost('australia'))return 'Darwin and the northern ports enter the southern customs union. One federal government now pays for coastal defence.';
    break;
  }
  return scenario.story.get(eventFor(id))?.body;
 }
 const mainIntro=$('.introduction p').textContent;
 function switchMap(next){
  altered=next;
  document.body.classList.toggle('changed-map',altered);
  $('#comparison').hidden=!scenario.active;
  $('#baseline').setAttribute('aria-pressed',!altered);
  $('#alternative').setAttribute('aria-pressed',altered);
  $('#turns').hidden=altered;
  $('.introduction .cap').textContent=altered?'Alternative · Political map':'Main story · Political map';
  $('.introduction p').textContent=altered?introductions[starts[0][0]]:mainIntro;
  $('.work').setAttribute('aria-label',altered?'Political map for your choices':'Political map of the main story');
  $('footer a:last-child').href=scenario.active?storyURL(scenario):'world.html';
  for(const [i,id] of keys.entries()){
   const zone=altered&&scenario.zones[id];
   const colour=(altered?scenario.dye[id]:terrainPalette[id])||dyes[id]||palette[(i*7)%palette.length];
   for(const el of [elements[id],copies[id]])if(el){
    el.setAttribute('fill',colour);
    el.classList.toggle('transfer',zone?.kind==='Border');
   }
  }
  for(const hatch of document.querySelectorAll('[data-owner]')){
   const covered=altered&&scenario.zones[hatch.dataset.owner]?.kind==='Border';
   hatch.setAttribute('visibility',covered?'hidden':'visible');
  }
  for(const option of pick.options)if(option.value)option.textContent=placeName(option.value);
  $('#partitions').setAttribute('visibility',altered?'visible':'hidden');
  document.querySelectorAll('.branch-key').forEach((el,i)=>{
   el.hidden=!altered||!byKind(['Border','Customs','Rights'][i]).length;
  });
  describe();paint();
 }
 $('#baseline').onclick=()=>switchMap(false);
 $('#alternative').onclick=()=>switchMap(true);
 function branchOverview(put,related,placeLink){
  const region=views[view];
  const ids=leadPlaces.filter(k=>inside(k,view));
  put('div',region.name+' · Your choices','cap');
  put('h2',ids.length?'What changes here?':'The same borders');
  if(!ids.length)put('p','The selected events produce no separate change here in 2000. Choose another region to follow their effects.');
  const descriptions=new Set();
  for(const id of ids){
   const description=account(id);
   if(descriptions.has(description))continue;
   descriptions.add(description);
   const item=put('div','','example');
   placeLink(item,id);
   add(item,'p',description);
   if(descriptions.size===3)break;
  }
  const shown=new Set();
  for(const [title,list] of [
    ['Changed borders',affected('Border')],['Customs and special rights',[...affected('Customs'),...rights]],
    ['Trade and other effects',changes],['Other places',view==='world'?[]:region.keys]
  ]){
   const matches=list.filter(k=>!shown.has(k)&&inside(k,view));
   if(!matches.length)continue;
   add(related,'h3',title);
   for(const id of matches){placeLink(related,id);shown.add(id)}
  }
 }
 function branchDetail(put,id){
  const changesHere=scenario.changes[id]||[];
  const parts=splits[id]||[];
  const zone=scenario.zones[id];
  const summary=account(id);
  const title=parts.some(p=>p.kind==='Customs')?'Separate customs district':parts.length?'Divided area':zone?.kind==='Rights'?'Special rights':zone?.kind==='Border'?'Changed control':changesHere.length?'Changed history':'Same borders';
  put('div',title+' · Your choices','cap');
  put('h2',placeName(id));
  if(summary)put('p',summary);
  if(parts.length||zone){
   const legend=put('ul','','settlements');
   for(const part of parts.length?parts:[zone]){
    const li=add(legend,'li','');
    if(part.colour){
     const swatch=svg('svg',li,{width:15,height:15,'aria-hidden':'true'});
     svg('rect',swatch,{x:1,y:1,width:13,height:13,stroke:'#6e6146',fill:part.colour});
    }else add(li,'i','','concession');
    add(li,'span',part.label);
   }
  }
  // A regional account may depend on an event elsewhere. Only the main
  // version carries the original gazetteer prose, clearly identified here.
  if(!summary)put('p','No separate change is mapped here. The borders follow the main story.');
  const events=changesHere.filter(e=>e.body!==summary);
  if(events.length){
   const pivot=events.find(e=>e.id===eventFor(id))||events[0];
   put('h3',pivot.year+' · '+pivot.title);
   put('p',pivot.body);
   const trade=events.find(e=>e.id==='silver'&&e!==pivot);
   if(trade){put('h3','The silver trade');put('p',trade.body)}
   const rest=events.filter(e=>e!==pivot&&e!==trade);
   if(rest.length){
    const log=put('details','','sequence');
    add(log,'summary','Other events affecting this area');
    for(const event of rest){
     add(log,'h3',event.year+' · '+event.title);
     add(log,'p',event.body);
    }
   }
  }
  const original=put('details','','sequence');
  add(original,'summary','Main story · '+countries[id].name);
  for(const p of notes[id])add(original,'p',p);
 }
 const priority=[...keys].sort((a,b)=>boxes[b].width*boxes[b].height-boxes[a].width*boxes[a].height);
 function centre(id){
  const core=altered&&splits[id]&&{chola:'coromandel',nw_india:'indian',japan:'homeJapan',china:'chinese',philippines:'luzon',brazil:'rio'}[id];
  const [cx,cy]=core?divisions[core][2]:countries[id]?.point||districts[id].point;
  return [(view==='pacific' && cx<240)?cx+1080:cx,cy];
 }
 function paint(){
  const W=map.clientWidth,H=map.clientHeight;
  if(!W||!H)return;
  const full=Math.min(W/1080,H/429);
  if(!manual){
   const [l,t,r,b]=views[view].frame;
   x=(l+r)/2;y=(t+b)/2;
   z=Math.min(W/(r-l),H/(b-t))/full;
   if(selected){
    const box=boxes[selected];
    [x,y]=centre(selected);
    if(splits[selected])[x,y]=[box.x+box.width/2,box.y+box.height/2];
    const width=box.width>550?110:box.width;
    z=clamp(Math.min(.68*W/Math.max(width,5),.65*H/Math.max(box.height,5))/full,2,13);
   }
  }
  scale=full*z;w=W/scale;h=H/scale;
  const wrap=view==='pacific' && z>1;
  $('#wrap').setAttribute('visibility',wrap?'visible':'hidden');
  x=w>=1080?540:clamp(x,w/2,(wrap?1410:1080)-w/2);
  y=h>=429?214.5:clamp(y,h/2,429-h/2);
  const left=x-w/2,top=y-h/2;
  map.setAttribute('viewBox',[left,top,w,h].join(' '));
  $('#grid path').setAttribute('stroke-width',.8/scale);
  $('#diagonal').setAttribute('patternTransform','scale('+1/scale+') rotate(-40)');
  $('#words').replaceChildren();$('#point').replaceChildren();$('#rights').replaceChildren();
  const overview=z<1.35, numbered=overview&&W<700;
  document.body.classList.toggle('numbered',numbered);
  const core=[...powers,'usa','russia','brazil','australia_south','egypt','britain','australia_north','mexico','japan','lakes','andes','ethiopia','cape','steppe','france','louisiana'];
  const featured=altered?leadPlaces.filter(k=>inside(k,view)).slice(0,3):views[view].places.map(([k])=>k);
  const tools=$('#tools');
  const taken=[[W-tools.offsetWidth/2-7,H-tools.offsetHeight/2-7,tools.offsetWidth+10,tools.offsetHeight+10]];
  const reserved=(x,y,width,height)=>taken.some(([tx,ty,tw,th])=>Math.abs(x-tx)<(width+tw)/2+4&&Math.abs(y-ty)<(height+th)/2+4);
  const anchors=view==='pacific'?['hawaii']:view==='asia'?powers:[];
  const focus=altered&&splits[selected]?splits[selected].map(p=>p.id):[];
  if(altered){
   for(const id of rights){
    const [cx,cy]=centre(id);
    const zone=scenario.zones[id];
    const mark=svg('path',$('#rights'),{transform:'translate('+cx+' '+cy+') scale('+1/scale+')',d:'M0 -7L7 0L0 7L-7 0Z',class:'concession'});
    bind(mark,id,zone.label);
    svg('title',mark,{}).textContent=placeName(id)+' · '+zone.label;
    if(id!==selected)taken.push([(cx-left)*scale,(cy-top)*scale,12,12]);
   }
  }
  for(const k of new Set([selected,...focus,...featured,...anchors,...core,...priority])){
   if(!k)continue;
   const part=districts[k];
   if(focus.length&&k===selected&&['mekong','sumatra'].includes(k))continue;
   const isActive=k===selected, power=powers.includes(k);
   if(overview&&!core.includes(k)&&!featured.includes(k)&&!isActive)continue;
   const [cx,cy]=centre(k);
   const sx=(cx-left)*scale,sy=(cy-top)*scale;
   if(sx<0||sy<0||sx>W||sy>H)continue;
   const pin=(radius,fill)=>svg('circle',$('#point'),{cx,cy,r:radius/scale,fill,stroke:'#fffbe7','stroke-width':1.6/scale});
   if(numbered&&power&&!selected&&!altered){
    const number=powers.indexOf(k)+1;
    const tx=sx+[ -9,3,9 ][number-1],ty=sy+[ -5,7,-4 ][number-1];
    const group=svg('g',$('#words'),{transform:'translate('+(left+tx/scale)+' '+(top+ty/scale)+') scale('+1/scale+')'});
    bind(svg('circle',group,{r:10,fill:'#153634',stroke:'#fffbe7','stroke-width':1.3}),k);
    bind(svg('text',group,{y:4,class:'index','font-size':12}),k).textContent=number;
    taken.push([tx,ty,20,20]);continue;
   }
   let name=part?captions[k]||part.label:(isActive||featured.includes(k)||altered&&scenario.labels[k])?placeName(k):short[k]||placeName(k);
   if(numbered&&!selected){
    name=altered&&featured.includes(k)?name:{usa:'US',brazil:'Brazil',russia:'Russia',egypt:'Egypt',britain:'Britain',australia_south:altered&&scenario.labels[k]?'Australia':'S. Australia'}[k];
    if(!name) continue;
   }
   if(!part&&!isActive&&!core.includes(k)&&!featured.includes(k)&&!anchors.includes(k)&&Math.max(boxes[k].width,boxes[k].height)*scale<name.length*4)continue;
   const font=isActive?15:power&&!numbered?14:numbered?11:12.5;
   const lines=[];
   for(const word of name.split(' ')){
    if(!lines.length||(lines.at(-1)+' '+word).length>17)lines.push(word);
    else lines[lines.length-1]+=' '+word;
   }
   const width=Math.max(...lines.map(l=>l.length))*font*.52+5, height=lines.length*(font+1);
   const shift=power&&!isActive&&scale<1.4;
   const dx=shift?({nw_india:-22,chola:5,china:26})[k]:0;
   const dy=shift?({nw_india:-6,chola:3,china:-2})[k]:0;
   let tx=clamp(sx+dx,width/2+5,W-width/2-5);
   const below=isActive&&altered&&splits[k]&&['chola','china','nw_india','brazil'].includes(k);
   let ty=clamp(sy+dy+(isActive?(below?1:-1)*(height/2+11):0),height/2+5,H-height/2-5);
   if(!isActive&&!part&&Math.abs(tx-sx)>32)continue;
   if(!isActive&&reserved(tx,ty,width,height)){
    if(!part&&!featured.includes(k)&&!anchors.includes(k))continue;
    // Keep the places mentioned in the guide visible even on a small screen.
    const candidates=[];
    for(const radius of [28,40,54,70,90]){
     for(const [a,b] of [[0,1],[0,-1],[-1,0],[1,0],[-.75,.75],[.75,.75],[-.75,-.75],[.75,-.75]]){
      candidates.push([sx+radius*a,sy+radius*b]);
     }
    }
    const pos=candidates.find(([u,v])=>u>width/2+4&&u<W-width/2-4&&v>height/2+4&&v<H-height/2-4&&!reserved(u,v,width,height));
    if(!pos)continue;
    [tx,ty]=pos;
    svg('line',$('#point'),{x1:cx,y1:cy,x2:left+tx/scale,y2:top+ty/scale,stroke:'#153634','stroke-width':1/scale});
    pin(3,'#153634');
   }
   if(isActive)pin(4,'#963915');
   taken.push([tx,ty,width,height]);
   const label=svg('text',$('#words'),{x:left+tx/scale,y:top+(ty-height/2+font*.8)/scale,'font-size':font/scale,'stroke-width':3/scale,class:isActive||part?.parent===selected?'active':''});
   for(const [i,line] of lines.entries())svg('tspan',label,{x:left+tx/scale,dy:i?(font+1)/scale:0}).textContent=line;
   bind(label,part?.parent||k,part?.label);
  }
  $('#plus').disabled=z>=24;$('#minus').disabled=z<=1;
 }
 function describe(){
  const v=views[view];
  detail.replaceChildren();
  const related=$('#related');related.replaceChildren();
  const put=(tag,line,cls)=>add(detail,tag,line,cls);
  const placeLink=(parent,id)=>{
   const a=add(parent,'a',placeName(id));
   a.href='#'+id;
   a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();navigate(id);
   };
   return a;
  };
  $('#place-nav').hidden=!selected;
  if(selected){
   $('#back').textContent='← '+v.name;
   if(altered)branchDetail(put,selected);
   else{
    const c=countries[selected], [who,why]=notes[selected];
    put('div',c.region?'Grouped area · several governments':'One political unit','cap');
    put('h2',c.name);
    put('p',who);
    put('h3','How the border took shape');
    put('p',why);
   }
   add(related,'h3',view==='pacific'?'Also in the Pacific':'Also in '+v.name);
   const [cx,cy]=centre(selected);
   const distance=id=>Math.hypot(centre(id)[0]-cx,centre(id)[1]-cy);
   for(const id of v.keys.filter(k=>k!==selected).sort((a,b)=>distance(a)-distance(b)).slice(0,4))placeLink(related,id);
  }else if(altered){
   branchOverview(put,related,placeLink);
  }else{
   put('div',view==='world'?'World overview':v.name,'cap');
   put('h2',v.title);
   if(v.story)put('p',v.story);
   v.places.forEach(([id,summary],i)=>{
    const item=put('div','','example');
    const a=placeLink(item,id);
    if(view==='world')a.dataset.number=i+1;
    add(item,'p',summary);
   });
   add(related,'h3',view==='world'?'Beyond Asia':view==='pacific'?'Explore the Pacific':'Explore '+v.name);
   if(view==='world'){
    for(const [id,line] of [['americas','Why is the US so small?'],['africa','Who controls Suez?'],['pacific','Why are there two Australias?']]){
     const link=add(related,'a',line);
     link.href='#region-'+id;
     link.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();navigate('',id);
     };
    }
   }else{
    for(const id of v.keys)placeLink(related,id);
   }
  }
  const chapter=selected?lookup(reading,selected)||v.read:v.read;
  const more=put('div','','more');
  if(altered){
   const id=selected||leadPlaces.find(k=>inside(k,view));
   const event=eventFor(id);
   add(more,'a',event?'Trace this change in What if? →':'Review your choices →').href=storyURL(scenario,event);
   if(view==='asia'||view==='world')add(more,'a','See this version of Asia in 2000 →').href=mapURL(scenario,'index',2000);
   return;
  }
  if(selected==='nw_india')add(more,'a','What happened to the Turkic invasions? →').href='reader.html#connections-1';
  if(selected==='philippines')add(more,'a','How Manila kept the silver trade →').href='reader.html#connections-4';
  add(more,'a','Chronicle · '+chapters[chapter]+' →').href='reader.html#'+chapter;
  if(view==='asia'||view==='world')add(more,'a','Compare Asia in 1918 and 2000 →').href='index.html#2000/1918';
  const q=selected?lookup(questionFor,selected):v.question;
  if(q){
   const [event,bits,line]=questions[q];
   add(more,'a',line+' →').href='world.html#2000/'+event+'/'+bits;
  }
 }
 function navigate(id,region,save=true){
  elements[selected]?.classList.remove('on');
  copies[selected]?.classList.remove('on');
  selected=id;view=id?regionOf(id):region;
  elements[id]?.classList.add('on');
  copies[id]?.classList.add('on');
  pick.value=id;
  for(const [k,b] of Object.entries(buttons)) b.setAttribute('aria-pressed',k===view);
  const earthLink=document.querySelector('.atlas-menu a[href^="earth.html"]');
  if(earthLink)earthLink.href=mapURL(scenario,'earth','2000/'+(id||'bhamo')+'/world/'+(scenario.active?'change':'power'));
  const hash=id||'region-'+view;
  if($('#main-map'))$('#main-map').href='states.html#'+hash;
  if(save&&location.hash!=='#'+hash)history.pushState(null,'','#'+hash);
  manual=false;hover.textContent=hint;
  describe();paint();
  if(save && (innerWidth<=840||$('#views').getBoundingClientRect().top<0)){
   $('#views').scrollIntoView({block:'start'});
  }
 }
 function restore(){
  const hash=location.hash.slice(1);
  const region=hash.startsWith('region-')?hash.slice(7):'world';
  navigate(keys.includes(hash)?hash:'',Object.hasOwn(views,region)?region:'world',false);
 }
 const step=delta=>{
  const list=views[view].keys;
  navigate(list[(list.indexOf(selected)+delta+list.length)%list.length]);
 };
 pick.onchange=()=>navigate(pick.value,view);
 $('#prev').onclick=()=>step(-1);
 $('#next').onclick=()=>step(1);
 $('#back').onclick=()=>navigate('',view);
 $('#home').onclick=()=>navigate('','world');
 const zoom=factor=>{manual=true;z=clamp(z*factor,1,24);paint()};
 $('#plus').onclick=()=>zoom(1.6);$('#minus').onclick=()=>zoom(1/1.6);
 map.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  moved=false;drag={id:e.pointerId,a:e.clientX,b:e.clientY,x,y};
 };
 let frame;
 map.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.a,dy=e.clientY-drag.b;
  if(!moved&&Math.hypot(dx,dy)<5)return;
  if(!moved)map.setPointerCapture(e.pointerId);
  moved=true;manual=true;x=drag.x-dx/scale;y=drag.y-dy/scale;
  cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);
 };
 map.onpointerup=map.onpointercancel=map.onlostpointercapture=()=>{drag=null};
 map.onpointerleave=()=>{if(!moved)drag=null};
 map.onclick=e=>{
  const id=e.target.closest('[data-place]')?.dataset.place;
  if(!moved&&id&&selected!==id)navigate(id);
 };
 map.onkeydown=e=>{
  const move={'+':()=>zoom(1.6),'=':()=>zoom(1.6),'-':()=>zoom(.625),Home:()=>navigate('','world'),ArrowLeft:()=>x-=w*.12,ArrowRight:()=>x+=w*.12,ArrowUp:()=>y-=h*.12,ArrowDown:()=>y+=h*.12}[e.key];
  if(move){e.preventDefault();manual=true;move();paint()}
 };
 window.addEventListener('hashchange',restore);
 for(const link of document.querySelectorAll('#turns a[href^="#"]')){
  link.onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();navigate(link.hash.slice(1));
  };
 }
 restore();
 if(scenario.active)switchMap(true);
 new ResizeObserver(paint).observe(map);
})();
