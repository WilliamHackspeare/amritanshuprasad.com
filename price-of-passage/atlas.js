"use strict";
const $ = id => document.getElementById(id);
const map = $("map");
const colour = {chola:"#a53b23", nw_india:"#67446c", china:"#214e83", other:"#466353"};
const names = {chola:"Chola", nw_india:"Northwestern India", china:"China", other:"Other powers"};
const statuses = {core:"Core", province:"Province", district:"District", subordinate:"Home rule", partner:"Partner", independent:"Independent", contested:"Contested"};
const dash = {sea:"7 4", river:"2 3", land:"none", rail:"8 2 1 2"};
const focus = {1025:"kedah",1500:"lahore",1750:"dhaka",1918:"ava",2000:"bhamo"};
const esc = v => String(v).replace(/[<>&"']/g, c => ({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[c]);
const list = (a,f) => a.map(f).join("");
const at = (id,y=year) => atlas.nodes.find(n=>n.year===y && n.id===id);
const label = (id,y=year) => esc(at(id,y)?.label || atlas.nodes.find(n=>n.id===id).label);
let year = 1025, pinned = 1500, selected = focus[year], comparing = false;
let w,h,scale,cx,cy,minimum,drag,nodes,edges,chosenRoute;
const svg = content => '<svg width="18" height="18" viewBox="-9 -9 18 18" aria-hidden="true">'+content+'</svg>';
function symbol(status,ink="#193531") {
  const paper="#fffaf0";
  const marks={
    core:'<circle r="6.3"/><circle r="2.3" fill="'+paper+'" stroke="none"/>',
    province:'<circle r="4.8"/>',
    district:'<rect x="-4.8" y="-4.8" width="9.6" height="9.6"/>',
    subordinate:'<path d="M0-6 5 4H-5Z"/>',
    partner:'<path d="M0-5.7 5.7 0 0 5.7-5.7 0Z" stroke="'+ink+'" fill="'+paper+'" stroke-width="2"/>',
    independent:'<circle r="4" fill="'+paper+'" stroke="'+ink+'" stroke-width="1.8"/>',
    contested:'<path d="M-5-5 5 5M5-5-5 5" stroke="'+ink+'" stroke-width="3"/>'
  };
  return '<g class="pin" fill="'+ink+'" stroke="'+paper+'" stroke-width="1.1">'+marks[status]+'</g>';
}
function legend() {
  if(political) return areaKey();
  if(course?.active){$("key").innerHTML='<div><span><b style="background:#a53b23"></b>Changed event</span><span><b style="background:#466353"></b>Unchanged</span></div><div>Lines connect causes to consequences within Asia. Choose an event to follow its links.</div>';return;}
  $("key").innerHTML = '<div>'+list(Object.keys(names),k=>'<span><b style="background:'+colour[k]+'"></b>'+(isModern(year)&&focal(k)?ownerName(k,year):names[k])+'</span>')+'</div><div>'+
    list(Object.keys(statuses),k=>'<span>'+svg(symbol(k))+statuses[k]+'</span>')+'</div><div>'+
    list(Object.keys(dash),k=>'<span><svg width="34" height="10" aria-hidden="true"><path d="M0 5h34" stroke="#193531" stroke-width="2" stroke-dasharray="'+dash[k]+'"/></svg>'+k[0].toUpperCase()+k.slice(1)+'</span>')+'</div>';
}
// Schematic bends around headlands. No control point implies a port of call.
const sea = {
  melaka_palembang:[[102.9,1.54],[104.7,1.01],[105.8,-1.94],[105.25,-2.35]],
  nagapattinam_kedah:[[88,9],[95,7.8],[98.1,6.5]],
  nagapattinam_barus:[[87,8],[94,4],[96.6,2]],
  nagapattinam_trinc:[[81.4,10],[81.7,9.3]],
  nagapattinam_vishakha:[[81.4,13],[82.7,15.8]],
  vishakha_hugli:[[86,18.4],[88.3,20.6]],
  vishakha_satgaon:[[86,18.4],[88.3,20.6]],
  satgaon_chittagong:[[89,21.4],[90.8,21.3]],
  chittagong_kedah:[[92,17],[94,12],[96,9],[98,7.6]],
  chittagong_mergui:[[92.6,18.9],[94.8,15],[97,13.7]],
  mergui_kedah:[[97.5,10.1],[97.9,8],[99.1,6.1]],
  pasai_melaka:[[99,4.8],[100.5,3],[101.4,2.3]],
  kedah_melaka:[[99.8,4.8],[100.6,3.2],[101.5,2.4]],
  melaka_singapore:[[102.4,1.8],[103.6,1.1]],
  deli_singapore:[[99.7,4],[101.2,2.5],[103.5,1.1]],
  seoul_hakata:[[125.4,36.5],[125.6,34],[128,33.2]],
  quanzhou_manila:[[118.6,21],[118.7,17.2]],
  rangoon_chittagong:[[95.3,15.2],[93.9,15.4],[92.3,19.2]]
};
const px = x => w/2+(x-cx)*scale*.92;
const py = y => h/2-(y-cy)*scale;
const point = n => [px(n.lon),py(n.lat)];
const clamp = (v,a,b) => Math.max(a,Math.min(v,b));
function fit() {
  const extent = atlas.nodes.filter(n=>n.year===year || (comparing && n.year===pinned));
  const xs=extent.map(n=>n.lon), ys=extent.map(n=>n.lat);
  if(political) {
    const early=year===1025&&!comparing;
    const late=isModern(year)||(comparing&&isModern(pinned));
    cx=early?99:late?100:103;
    cy=early?19:late?25:24;
    minimum=scale=Math.min((w-22)/((early?58:late?99:94)*.92),(h-35)/(early?54:late?73:70));
    return paint();
  }
  const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
  cx=(x0+x1)/2; cy=(y0+y1)/2;
  minimum=scale=Math.min(course?.active?18:1000,(w-64)/((x1-x0+4)*.92),(h-100)/(y1-y0+5));
  paint();
}
function zoom(factor) {
  scale=clamp(scale*factor,minimum,minimum*16);
  if (scale===minimum) return fit();
  paint();
}
function route(e,i) {
  const a=at(e.from), b=at(e.to);
  const bends=e.via || sea[e.from+"_"+e.to] || [];
  const d=[point(a),...bends.map(([x,y])=>[px(x),py(y)]),point(b)].join(" L");
  const selectedEdge=e.from===selected || e.to===selected;
  return '<g class="route" data-edge="'+i+'"><title>'+esc(a.label+" to "+b.label+" · "+e.status)+'</title>'+
    '<path class="trail" d="M'+d+'" fill="none" stroke="'+colour[e.polity]+'" stroke-dasharray="'+dash[e.status]+'" stroke-width="'+(selectedEdge?2.6:1.75)+'" opacity="'+(selectedEdge?1:.8)+'" stroke-linejoin="round"/>'+
    '<path d="M'+d+'" fill="none" stroke="transparent" stroke-width="12"/></g>';
}
const ctx=document.createElement("canvas").getContext("2d");
function paint() {
  const halfX=w/scale/1.84, halfY=h/scale/2;
  if(halfX<89) cx=clamp(cx,halfX+.25,178.75-halfX);
  if(halfY<63) cy=clamp(cy,halfY-45.75,81.75-halfY);
  $("earth").setAttribute("transform","translate("+px(0)+" "+py(0)+") scale("+scale*.0092+" "+scale*.01+")");
  $("in").disabled=scale>=minimum*16;
  $("out").disabled=scale<=minimum;
  let grid="", interval=scale<6?20:scale<14?10:scale<40?5:2;
  for(let x=0;x<180;x+=interval) {
    const u=px(x);
    if(u<0||u>w) continue;
    grid+='<path d="M'+u+' 0V'+h+'"/><text x="'+(u+4)+'" y="14">'+x+'°E</text>';
  }
  for(let y=-40;y<82;y+=interval) {
    const v=py(y);
    if(v<20||v>h) continue;
    grid+='<path d="M0 '+v+'H'+w+'"/><text x="6" y="'+(v-4)+'">'+Math.abs(y)+'°'+(y<0?"S":y?"N":"")+'</text>';
  }
  $("grid").innerHTML='<g font-family="Georgia" font-size="11" fill="#637b73" stroke="#7f978b" stroke-width=".45" stroke-opacity=".65">'+grid+'</g>';
  for(const texture of $("textures").children) texture.setAttribute("patternTransform","scale("+100/scale+")");
  $("links").innerHTML=political?"":list(edges,route);
  const capitalIds=new Set(year===1025?["thanjavur","kaifeng","palembang","kedah","polonnaruwa"]:["delhi","lahore","nanjing","beijing","thanjavur","palembang","dhaka","bhamo"]);
  const spots=nodes.filter(n=>px(n.lon)>-10&&px(n.lon)<w+10&&py(n.lat)>-10&&py(n.lat)<h+10&&(!political||scale>=19||(!isModern(year)&&scale>=6.5&&capitalIds.has(n.id))));
  const priority=n=>n.id===selected?10:n.status==="core"?5:n.status==="contested"?4:n.status==="district"?3:n.status==="province"?2:1;
  spots.sort((a,b)=>priority(b)-priority(a));
  const occupied=spots.map(n=>{const [x,y]=point(n);return [x-7,y-7,x+7,y+7]});
  occupied.push([0,h-62,100,h],[w-145,h-62,w,h]);
  function room(l,t,r,b) {
    return l>3 && r<w-3 && t>6 && b<h-3 && !occupied.some(([x,y,z,k])=>l<z && r>x && t<k && b>y);
  }
  function draw(n) {
    const [x,y]=point(n), active=!political&&n.id===selected;
    const font=(active||n.status==="core"?"bold ":"")+(active?17:w>750?15:13)+"px Georgia";
    ctx.font=font;
    const width=ctx.measureText(n.label).width+5, shift=width/2+9;
    let text="";
    for(const [dx,dy] of [[shift,0],[-shift,0],[0,-19],[0,19],[shift,-13],[-shift,-13],[-shift,13],[shift,13]]) {
      const u=x+dx, v=y+dy, rect=[u-width/2,v-9,u+width/2,v+9];
      if(!room(...rect)) continue;
      occupied.push(rect);
      text='<text style="font:'+font+'" x="'+dx+'" y="'+(dy+5)+'" text-anchor="middle">'+esc(n.label)+'</text>';
      break;
    }
    const ink=colour[n.polity];
    const halo=active?'<circle r="11" stroke="'+ink+'" fill="none" stroke-width="1.5"/>':"";
    return '<g data-place="'+esc(n.id)+'" class="place" transform="translate('+x+' '+y+')"><title>'+esc(n.label)+" · "+statuses[n.status]+'</title><circle fill="transparent" r="9"/>'+halo+symbol(n.status,ink)+text+'</g>';
  }
  const titles=political?(isModern(year)?modernLabels(occupied):territorialLabels(occupied)):"";
  const marks=political&&course?.active?"":spots.map(draw).reverse().join("");
  let water="";
  for(const [lon,lat,name] of [[64,12,"Arabian Sea"],[89,11.5,"Bay of Bengal"],[114,15,"South China Sea"],[72,-6,"Indian Ocean"],[144,22,"Pacific Ocean"]]) {
    if(scale<7 || (political&&isModern(year)) || (name==="South China Sea"&&scale<13)) continue;
    const x=px(lon),y=py(lat);
    if(room(x-62,y-10,x+62,y+10)) water+='<text x="'+x+'" y="'+y+'" text-anchor="middle" letter-spacing="1.4" fill="#406769" font-family="Georgia" font-style="italic" font-size="14">'+name+'</text>';
  }
  $("marks").innerHTML=water+titles+marks;
}
const dateNames={1025:"Conquest",1500:"Empires",1750:"Provinces",1918:"War",2000:"Nations"};
const steps={
  1025:[["guide.html#turns","The three turning points"],["index.html#1500/1025","Next · Five centuries of expansion"]],
  1500:[["reader.html#premise","How the three powers emerged"],["index.html#1750/1500","Next · Provincial power grows"]],
  1750:[["reader.html#modern","What changed with the railways?"],["index.html#1918/1750","Next · The settlement of 1918"]],
  1918:[["reader.html#modern-6","The Great Eastern War"],["index.html#2000/1918","Next · Which provinces stayed?"]],
  2000:[["reader.html#bhamo","The train at Bhamo"],["states.html#region-asia","Trace these borders on the world map"]]
};
function story(y) {
  const s=atlas.stories.find(s=>s.year===y);
  return '<div class="cap">'+y+' CE</div><h2>'+esc(s.title)+'</h2><p>'+esc(s.note)+'</p>';
}
function status(n) {
  return n?statuses[n.status]+(n.state?" · "+n.state:n.polity==="other"?"":" · "+names[n.polity]):"No entry";
}
function detail() {
  const n=at(selected);
  $("places").value=selected;
  let html='<h3>'+label(selected)+'</h3>';
  if(n) html+='<div class="tag" style="color:'+colour[n.polity]+'">'+status(n)+'</div><p>'+esc(n.note)+'</p>';
  else html+='<p>No entry for this place in '+year+'.</p>';
  if(comparing) {
    const previous=at(selected,pinned);
    html+='<button class="then" data-swap><strong>'+pinned+' · '+status(previous)+'</strong>'+esc(previous?.note || "This place is outside the selection for this year.")+'</button>';
  }
  const connections=edges.filter(e=>e.from===selected||e.to===selected)
    .sort((a,b)=>Number(b===chosenRoute)-Number(a===chosenRoute));
  if(connections.length) html+='<div class="cap">Connections · '+year+'</div>'+list(connections,e=>{
    const id=e.from===selected?e.to:e.from;
    return '<button class="connection" data-place="'+esc(id)+'"><strong>'+label(id)+' ↗ &nbsp; · &nbsp; '+e.status+'</strong>'+esc(e.note)+'</button>';
  });
  $("detail").innerHTML=html;
}
let openingPlate=false;
function rememberPlate() {
  if(openingPlate||!location.hash)return;
  const earthLink=document.querySelector('.atlas-menu a[href^="earth.html"]');
  if(earthLink&&typeof mapURL==='function')earthLink.href=mapURL(course||fromAddress(),'earth',year+'/'+(territory||'musi')+'/asia/'+(course?.active?'change':'power'));
  const view=political?territory:"routes";
  const hash="#"+year+(comparing||view?"/"+(comparing?pinned:0):"")+(view?"/"+view:"");
  if(course?.active)$("main-map").href="index.html"+hash;
  if(location.hash!==hash)window.history?.replaceState(null,"",hash);
}
function refresh(reset=true) {
  nodes=atlas.nodes.filter(n=>n.year===year);
  edges=atlas.edges.filter(e=>e.year===year);
  if(course?.active)$("main-map").href="index.html#"+year;
  $("yearmark").textContent=year+" CE";
  $("flip").textContent="Show "+pinned+" ⇄";
  $("reading").innerHTML=story(year);
  $("next-stop").innerHTML=list(course?.active?courseSteps(year):steps[year],([href,label])=>'<a href="'+href+'">'+label+' →</a>');
  $("compare").textContent=comparing?"End comparison":"Compare years";

  $("switch").hidden=!comparing;
  $("compare").setAttribute("aria-pressed",String(comparing));
  for(const button of $("years").children) {
    if(+button.dataset.year===year) button.setAttribute("aria-current","date");
    else button.removeAttribute("aria-current");
  }
  $("pinned").innerHTML=list(atlas.dates.filter(y=>y!==year),y=>'<option>'+y+'</option>');
  $("pinned").value=pinned;
  const ids=new Set(atlas.nodes.filter(n=>n.year===year || (comparing && n.year===pinned)).map(n=>n.id));
  if(!ids.has(selected)) selected=focus[year];
  $("places").innerHTML=list([...ids].sort((a,b)=>label(a).localeCompare(label(b))),id=>'<option value="'+esc(id)+'">'+label(id)+(at(id)?"":" ("+pinned+")")+'</option>');
  legend();detail();politics();rememberPlate();
  if(reset) fit(); else paint();
}
function choose(id,centre=false,edge=null) {
  chosenRoute=edge;
  selected=id;
  const n=at(id);
  if(centre && n) {
    cx=n.lon;cy=n.lat;scale=Math.max(scale,minimum*2.2);
  }
  detail();paint();
}
function swap() {
  [year,pinned]=[pinned,year];
  refresh(false);
  document.querySelector("aside").scrollTop=0;
}
$("land").setAttribute("d",coastPath);
$("scope").textContent=atlas.scope;
$("years").innerHTML=list(atlas.dates,y=>'<button data-year="'+y+'">'+y+'<small>'+dateNames[y]+'</small></button>');
$("years").onclick=e=>{
  if(!e.target.dataset.year) return;
  const next=+e.target.dataset.year;
  if(comparing && next===pinned) return swap();
  if(next===year) return;
  if(!comparing) {pinned=year;selected=focus[next];territory=""}
  year=next;
  refresh();
  document.querySelector("aside").scrollTop=0;
};
$("compare").onclick=()=>{
  comparing=!comparing;
  if(comparing) territory="";
  if(year===pinned) pinned=atlas.dates.find(y=>y!==year);
  refresh();
  document.querySelector("aside").scrollTop=0;

};
$("pinned").onchange=e=>{pinned=+e.target.value;refresh()};
$("flip").onclick=swap;
$("places").onchange=e=>{
  choose(e.target.value,true);
  if(innerWidth<=900) map.scrollIntoView({block:"start"});
};
$("detail").onclick=e=>{
  const button=e.target.closest("button");
  if(!button) return;
  if(button.hasAttribute("data-swap")) swap();
  else choose(button.dataset.place,true);
  $("places").focus({preventScroll:true});
};
$("in").onclick=()=>zoom(1.55);
$("out").onclick=()=>zoom(1/1.55);
$("reset").onclick=()=>political?inspect(""):fit();
map.onkeydown=e=>{
  const handlers={"+":()=>zoom(1.55),"=":()=>zoom(1.55),"-":()=>zoom(1/1.55),Home:fit,
    ArrowLeft:()=>{cx-=55/scale;paint()},ArrowRight:()=>{cx+=55/scale;paint()},
    ArrowUp:()=>{cy+=55/scale;paint()},ArrowDown:()=>{cy-=55/scale;paint()}};
  if(!e.ctrlKey && handlers[e.key]) {e.preventDefault();handlers[e.key]()}
};
map.onpointerdown=e=>{
  if(!e.isPrimary || e.button!==0) return;
  drag={x:e.clientX,y:e.clientY,cx,cy,target:e.target};
  map.setPointerCapture(e.pointerId);
};
map.onpointermove=e=>{
  if(!drag||!e.isPrimary) return;
  const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
  if(Math.abs(dx)+Math.abs(dy)<5 && !drag.moved) return;
  drag.moved=true;
  cx=drag.cx-dx/scale/.92;cy=drag.cy+dy/scale;
  if(!drag.queued) {
    drag.queued=true;
    requestAnimationFrame(()=>{paint();if(drag)drag.queued=false});
  }
};
map.onpointercancel=()=>{drag=null};
map.onpointerup=e=>{
  if(!drag||!e.isPrimary) return;
  const target=drag.moved?null:drag.target.closest("[data-place],[data-edge],[data-region]");
  drag=null;
  if(!target) return;
  if(target.dataset.region) inspect(target.dataset.region);
  else {
    const edge=edges[target.dataset.edge];
    if(political) layer(false,true);
    choose(edge?edge.from:target.dataset.place,false,edge);
  }
  const aside=document.querySelector("aside");
  if(aside.scrollHeight>aside.clientHeight) aside.scrollTop=0;
  if(innerWidth<=900) $(political?"districts":"places").scrollIntoView({block:"center"});
};
function size() {
  w=map.clientWidth;h=map.clientHeight;
}
// Local deep links, e.g. index.html#1750/1500/korea, #2000 or #1918/0/routes.
function openPlate() {
  openingPlate=true;
  const [date,comparison,view] = location.hash.slice(1).split("/");
  if(atlas.dates.includes(+date)) year=+date;
  comparing=atlas.dates.includes(+comparison)&&+comparison!==year;
  pinned=comparing?+comparison:(year===2000?1918:year===1918?2000:year===1025?1500:1025);
  selected=focus[year];
  territory="";
  layer(view!=="routes");
  if(regionById(view)) inspect(view,true);
  openingPlate=false;
  rememberPlate();
  document.querySelector("aside").scrollTop=0;
}
size();setupTerritories();if(course)courseNetwork();openPlate();
window.addEventListener("hashchange",()=>{
  openPlate();
  if(innerWidth<=900)document.querySelector('header').scrollIntoView();
});
new ResizeObserver(()=>{
  if(w!==map.clientWidth||h!==map.clientHeight) {
    size();fit();
    if(political&&territory) inspect(territory,true);
  }
}).observe(map);
