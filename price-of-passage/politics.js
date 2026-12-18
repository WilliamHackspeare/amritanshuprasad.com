"use strict";
let political=true, territory="";
const paintColour = {chola:"#df7641",nw_india:"#996ba2",china:"#518cba",other:"#b05233"};
const terms = {direct:"Direct rule",home:"Home rule",ally:"Sovereign partner",disputed:"Disputed",outside:"Outside control",sovereign:"Independent state"};
const atDate=(r,y)=>Object.entries(r.frames).filter(([d])=>Number(d)<=y).at(-1)?.[1];
const regionById=id=>regions.find(r=>r.id===id);
const frame=(r,y)=>atDate(r,y)||{rule:"outside",note:"This plate assigns no territory here to the three powers."};
const power=(r,y)=>r.polity==="china" && y===1025?"Song":names[r.polity];
function pathFor(shape) {
  return shape.split("|").map(s=>{
    const points=s.trim().split(/\s+/).map((n,i)=>Math.round(Number(n)*(i%2?-100:100)));
    return "M"+points.join(" ")+"Z";
  }).join("");
}
function setupTerritories(){
  const textures=['<pattern id="transfer" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M-1 6 1 8M0 0 7 7M6-1 8 1" stroke="#ffe280" stroke-width="2.7"/></pattern>'];
  for(const [key,ink] of Object.entries({...colour,irrawaddy:"#346b63"})) {
    const stripe='<path d="M-1 1 1-1M0 7 7 0M6 8 8 6" stroke="'+ink+'" stroke-width="1.4"/>';
    for (const [rule,pattern] of [
      ["home",stripe],
      ["ally",'<circle cx="3.5" cy="3.5" r="1.1" fill="'+ink+'"/>'],
      ["disputed",stripe+'<g transform="translate(7 0) scale(-1 1)">'+stripe+'</g>']
    ]) {
      textures.push('<pattern id="'+rule+key+'" width="7" height="7" patternUnits="userSpaceOnUse">'+pattern+'</pattern>');
    }
  }
  $("textures").innerHTML=textures.join("");
  $("districts").onchange=e=>inspect(e.target.value,true);
  $("ruling").onclick=e=>{
    const target=e.target.closest("button");
    if(!target) return;
    if(target.dataset.region!==undefined) inspect(target.dataset.region,true);
    else if(target.dataset.place) {layer(false);choose(target.dataset.place,true)}
    else if(target.hasAttribute("data-swap")) swap();
  };
  $("political").onclick=()=>layer(true);
  $("network").onclick=()=>layer(false);
  $("openOrigins").onclick=()=>$("origins").showModal();
  $("origins").onclick=e=>{
    if(!e.target.dataset.region) return;
    $("origins").close();
    year=+e.target.dataset.date;
    pinned=year===1025?1500:1025;
    comparing=false;
    layer(true);
    inspect(e.target.dataset.region,true);
  };
}
function layer(next,keepView=false) {
  political=next;
  $("political").setAttribute("aria-pressed",String(next));
  $("network").setAttribute("aria-pressed",String(!next));
  $("gazetteer").hidden=next;
  $("governance").hidden=!next;
  if(keepView) {
    const previous=[cx,cy,scale];
    refresh();
    [cx,cy,scale]=previous;
    paint();
  } else refresh();
}
function areaPaths() {
  if(isModern(year)) return drawModern();
  const markup=[];
  for(const r of regions) {
    const f=atDate(r,year);
    if(f?.custom){
      const coloured=course.flags.pilots?'#d9b275':'#c97958';
      markup.push('<g data-region="philippines"><title>Manila, Cebu, and the southern ports</title><path d="'+islandPaths.north+'" fill="'+coloured+'" stroke="#73513c" stroke-width=".6" vector-effect="non-scaling-stroke"/><path d="'+islandPaths.south+'" fill="#af81a6" stroke="#73415f" stroke-width=".6" vector-effect="non-scaling-stroke"/><circle cx="12389" cy="-1032" r="'+Math.min(86,380/(scale||5))+'" fill="#9a3922" stroke="#fff8dc" stroke-width="1.3" vector-effect="non-scaling-stroke"/></g>');
      continue;
    }
    if(!f||f.rule==="outside"||!f.geometry) continue;
    const id=r.id, ink=colour[r.polity], active=political&&id===territory;
    const d=pathFor(f.geometry);
    const a=f.owner?.9:f.rule==="direct"?.83:f.rule==="ally"?.10:.29;
    const sw=active?2.6:f.rule==="ally"?1:.75;
    const stroke=active?"#152c23":ink;
    const style=' vector-effect="non-scaling-stroke" stroke="'+stroke+'" stroke-width="'+sw+'"'+(f.rule==="ally"?' stroke-dasharray="4 3"':"");
    const shape='<g data-region="'+id+'"><title>'+esc(r.name+" · "+terms[f.rule])+'</title>'+
      '<path d="'+d+'" fill="'+(f.owner?states[f.owner][0]:paintColour[r.polity])+'" fill-opacity="'+a+'"'+style+'/>'+
      (f.rule==="direct"||f.owner?"":'<path d="'+d+'" fill="url(#'+f.rule+r.polity+')" />')+'</g>';
    if(active) markup.push(shape);else markup.unshift(shape);
  }
  $("areas").innerHTML=markup.join("");
  $("areas").style.opacity=political?1:.25;
  $("areas").style.pointerEvents=political?"auto":"none";
}
function areaKey() {
  if(isModern(year)) {
    const compare=comparing&&isModern(pinned);
    const titles=course?.active?["chola","nw_india","china"].map(k=>ownerName(k,year)):year===2000?["Bay Federation","Indus and Ganges","Chinese Union"]:["Chola","Northwestern India","China"];
    $("key").innerHTML='<div class="powers">'+list(["chola","nw_india","china"],(k,i)=>'<span><i style="background:'+states[k][0]+'"></i>'+titles[i]+'</span>')+
      '<span><i class="other-states"></i>Other states</span></div><div><span><i class="border"></i>State border</span><span><i class="inside"></i>Internal division</span><span><i class="home"></i>Home rule</span><span><i class="river"></i>River</span>'+
      (compare?'<span><i class="transfer"></i>Changed status</span>':'')+'</div><div class="caution">'+
      (year===2000&&(!course||course.flags.rail)&&["baikal","russia"].includes(territory)?"The dashed line marks Russia’s northern railway to Okhotsk":compare?'Gold hatching marks a change of state or constitutional status':'Approximate borders · Select a region to read its terms')+'</div>';
    return;
  }
  $("key").innerHTML='<div class="powers">'+
    list(["chola","nw_india","china"].filter(k=>year!==1025||k!=="nw_india"),k=>'<span><i style="background:'+paintColour[k]+'"></i>'+(course?.active&&k==="nw_india"&&!course.flags.tarain?(year===1500?"Delhi Sultanate":"Mughal court"):power({polity:k},year))+'</span>')+
    '<span><i class="neutral"></i>Other lands</span></div><div>'+
    list(["direct","home","ally","disputed"],key=>'<span><i class="'+key+'"></i>'+(key==="home"?"Suzerainty or home rule":terms[key])+'</span>')+
    '</div><div class="caution">'+(year===1750?'Cebu · Spanish port marked in red. ':'')+'Approximate frontiers · Select a region to read its terms</div>';
}
function inspect(id,centre=false) {
  territory=id;
  if(political&&isModern(year)) areaKey();
  const r=regionById(id);
  if(!r) {
    politics();fit();
  } else {
    const current=frame(r,year), then=frame(r,pinned);
    const points=[current,comparing&&then].filter(Boolean).flatMap(f=>f.bounds||f.geometry?.split(/[|\s]+/).map(Number)||[]);
    if(centre && points.length) {
      const xs=points.filter((n,i)=>!(i%2)), ys=points.filter((n,i)=>i%2);
      const left=Math.min(...xs),right=Math.max(...xs),top=Math.max(...ys),bottom=Math.min(...ys);
      cx=(left+right)/2;cy=(top+bottom)/2;
      scale=clamp(Math.min(w/(right-left+4),h/(top-bottom+5))*.72,minimum,minimum*12);
    }
    politics();paint();
  }
  rememberPlate();
  const panel=document.querySelector("aside");
  panel.scrollTop=0;
  if(centre&&innerWidth<=900) map.scrollIntoView({block:"start"});
}
const overview={
  1025:[
    ["musi","Chola","The Tamil and Andhra coasts, northern Sri Lanka, and the first two districts of Srivijaya."],
    ["song","Northern Song","Kaifeng, the Yangzi basin, Sichuan, and the southern coast. The Liao hold the north."]
  ],
  1500:[
    ["musi","Chola Maritime Commonwealth","The coasts of southern India, the Bengal delta, Sri Lanka, western Malaya, and eastern Sumatra."],
    ["plain","Northwestern Indian Empire","Rajputana, the Ganges plain west of Bengal, the Indus valley, and the passes to Kabul and Balkh."],
    ["liaodong","Chinese Northeastern Empire","The Song hold the recovered north, the southern river basins, Yunnan’s principal valleys, and the frontier to Jilin."]
  ],
  1750:[
    ["johor","Chola Maritime Commonwealth","Johor and Singapore secure the southern strait. Myeik is a port district."],
    ["herat","Northwestern Indian Empire","Herat accepts the crown and keeps its courts. The Makran road reaches the sea."],
    ["korea","Chinese Northeastern Empire","The frontier reaches the middle Amur. Korea has moved from sovereign partner to home rule."]
  ],
  1918:[
    ["kaveri","Chola Maritime Commonwealth","Southern Mysore, the lower Krishna, and the Bengal coalfield tie the coasts to an inland economy. Malaya and eastern Sumatra remain under one crown."],
    ["gujarat","Northwestern Indian Federation","Gujarat, Malwa, Kashmir, and the western uplands join the old river provinces. Herat retains home rule."],
    ["liaodong","Chinese Northeastern Empire","The empire holds the Amur and Ussuri country, Korea, and the southern part of Sakhalin. The central Mongol steppe remains independent."]
  ],
  2000:[
    ["musi","Bay Federation","The federation keeps Malaya and a self-governing Sri Lanka. A united Sumatran Republic now holds the opposite shore of the strait."],
    ["bukhara","Indus and Ganges Federation","Herat has joined Persia. North of the Oxus, Bukhara and Samarkand enter the federation together as Zeravshan."],
    ["baikal","Chinese Union","Korea and Mongolia have home rule. The frontier reaches beyond the Amur into Siberia. The union has ceded western Yunnan and southern Guangxi."]
  ]
};
function politics() {
  if(!political) return areaPaths();
  const available=(r,y)=>atDate(r,y)&&!atDate(r,y).retired;
  const choices=regions.filter(r=>available(r,year)||(comparing&&available(r,pinned)));
  if(!choices.some(r=>r.id===territory)) territory="";
  $("districts").innerHTML='<option value="">All territories</option>'+list(choices.sort((a,b)=>displayName(a,year).localeCompare(displayName(b,year))),r=>'<option value="'+r.id+'">'+esc(displayName(r,year))+'</option>');
  $("districts").value=territory;
  const r=regionById(territory);
  let html="";
  if(!r) {
    if(comparing) {
      const modernPair=isModern(pinned)&&isModern(year);
      const changes=choices.filter(r=>modernPair?changed(r.current):frame(r,year).owner!==frame(r,pinned).owner||frame(r,year).rule!==frame(r,pinned).rule||frame(r,year).geometry!==frame(r,pinned).geometry);
      html='<div class="cap">'+pinned+' → '+year+' · '+changes.length+' regions changed</div>';
      if(!changes.length) html+='<p>No mapped territorial change in this selection.</p>';
      else html+=list(changes,r=>{
        const old=frame(r,pinned),current=frame(r,year);
        const descriptor=(f,date)=>f.owner?ownerName(f.owner,date)+(f.rule==="home"?" (home rule)":""):terms[f.rule];
        const change=old.rule===current.rule&&old.owner===current.owner&&!modernPair?"Extent changed":descriptor(old,pinned)+" → "+descriptor(current,year);
        return '<button class="then" data-region="'+r.id+'"><strong>'+esc(displayName(r,year))+' ↗</strong>'+esc(change)+'</button>';
      });
    } else html=list(overview[year],([id,title,note])=>'<button class="brief" data-region="'+id+'" style="--accent:'+colour[regionById(id).polity]+'"><strong>'+esc(title)+' ↗</strong>'+esc(note)+'</button>');
  } else {
    const f=frame(r,year),old=frame(r,pinned);
    const termsOf=(v,date)=>v.owner?ownerName(v.owner,date)+(v.rule==="home"?" · Home rule":""):terms[v.rule]+(v.rule==="outside"||r.polity==="other"?"":" · "+power(r,date));
    html='<h3>'+esc(displayName(r,year))+'</h3><div class="tag" style="color:'+(colour[f.owner]||colour.other)+'">'+year+' · '+esc(termsOf(f,year))+'</div><p>'+esc(f.note)+'</p>';
    if(comparing) html+='<button class="then" data-swap><strong>'+pinned+' · '+esc(termsOf(old,pinned))+' ⇄</strong>'+esc(old.note)+'</button>';
    html+='<button class="return" data-region="">← All territories</button>';
  }
  if(territory==="philippines")html+='<div id="island-note"><a href="reader.html#connections-4">The fight for Manila →</a><br><a href="world.html#2000/manila/111111111110">Try a Spanish conquest →</a></div>';
  $("ruling").innerHTML=html;
  areaPaths();
}
function territorialLabels(occupied) {
  const titles=[
    [111,31,year===1025?"SONG":"CHINA",S,0],
    [74.5,26.3,"NORTHWEST",N,0],
    [84.5,15,"CHOLA",C,-23],
    [90.2,32.5,"TIBET","other",0],
    [103,46.8,"MONGOL KHANS",S,0],
    [96.5,19.5,year>=1918?"IRRAWADDY":"BURMA","other",0],
    [75.9,19.7,"DECCAN","other",0],
    [114,43.6,"LIAO","other",0],
    [101.6,1.7,"SRIVIJAYA",C,32]
  ];
  if(course&&year===1750)titles.push([123.7,16,'MANILA','other',-40]);
  if(course?.active&&year>=1500&&!course.flags.tarain)titles[1][2]=year===1500?'DELHI':'MUGHAL';
  if(course?.active&&year>=1500&&!course.flags.hold)titles[2][2]='COROMANDEL';
  let text="";
  for(const [lon,lat,name,key,angle] of titles) {
    if(year===1025 && (key===N||name==="MONGOL KHANS")) continue;
    if(year!==1025 && (name==="LIAO"||name==="SRIVIJAYA")) continue;
    const size=key==="other"||name==="MONGOL KHANS"?clamp(scale*1.1,10,15):clamp(scale*1.65,11,24);
    if(scale<6.5 && (key==="other"||name==="MONGOL KHANS"||name==="SRIVIJAYA")) continue;
    if(scale>18) continue;
    const width=size*.79*name.length;
    occupied.push([px(lon)-width/2,py(lat)-size,px(lon)+width/2,py(lat)+size*.4]);
    text+='<text x="0" y="0" transform="translate('+px(lon)+' '+py(lat)+') rotate('+angle+')" style="font-size:'+size+'px;fill:'+colour[key]+'">'+name+'</text>';
  }
  if(scale>=14) {
    for(const r of regions) {
      const f=atDate(r,year);
      if(!f?.geometry || f.rule==="outside") continue;
      const pts=f.geometry.split(/[|\s]+/).map(Number);
      const xs=pts.filter((n,i)=>!(i%2)).map(px),ys=pts.filter((n,i)=>i%2).map(py);
      const width=Math.max(...xs)-Math.min(...xs);
      const x=(Math.min(...xs)+Math.max(...xs))/2,y=(Math.min(...ys)+Math.max(...ys))/2;
      const tw=8*r.name.length;
      if(width<tw*.72||x<tw/2||x>w-tw/2||y<14||y>h-16) continue;
      if(occupied.some(([a,b,c,d])=>x+tw/2>a&&x-tw/2<c&&y+8>b&&y-12<d)) continue;
      occupied.push([x-tw/2,y-12,x+tw/2,y+8]);
      text+='<text x="'+x+'" y="'+y+'" style="font-size:14px;fill:'+colour[r.polity]+'">'+esc(r.name)+'</text>';
    }
  }
  return '<g class="atlas-names" pointer-events="none">'+text+'</g>';
}
