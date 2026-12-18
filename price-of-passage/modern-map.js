"use strict";
// State colours are deliberately more saturated for the three focal powers.
const course=typeof fromAddress==='function'?fromAddress():null;
const states={
  chola:["#e9955f","Chola Maritime Commonwealth","Bay Federation"],
  nw_india:["#ae86b9","Northwestern Indian Federation","Indus and Ganges Federation"],
  china:["#76a5cc","Chinese Northeastern Empire","Chinese Union"],
  russia:["#d4d1bc","Russia"],japan:["#c6b093","Japan"],orkhon:["#c9c28b","Orkhon"],
  barus:["#a0b797","Barus League"],sumatra:["#8db49a","Sumatran Republic"],
  khmer:["#ceb990","Khmer"],laos:["#a5b996","Laos"],mekong:["#9fb593","Mekong Confederation"],
  philippines:["#d1bd9a","Philippines"],sulawesi:["#afba9f","Sulawesi and the Moluccas"],
  borneo:["#c8c69d","Borneo Federation"],java:["#d1aea0","Java"],papua:["#c2b29a","New Guinea"],
  viet:["#cbad9e","Viet state","Viet Republic"],siam:["#dbc596","Siam"],
  irrawaddy:["#89b8aa","Irrawaddy Union"],arakan:["#aab78f","Arakan"],dali:["#dbc5a6","Dali-Shan Republic"],
  deccan:["#94b2a0","Deccan Union"],persia:["#d9b89b","Persia"],tibet:["#cac19e","Tibet"],
  oman:["#bdbda0","Oman"],arabia:["#e0cda1","Arabia"],nepal:["#aabc93","Nepal"],bhutan:["#d2ada1","Bhutan"],
  steppe:["#a9bea8","Steppe Union"],khwarazm:["#ccc292","Khwarazm"],tarim:["#d6b39b","Tarim"],
  ferghana:["#9eb1ab","Ferghana"],dzungaria:["#b2b69b","Dzungaria"],zeravshan:["#c9a794","Bukhara"],
  samarkand:["#d8c099","Samarkand"]
};
const ownerName=(key,date)=>states[key]?.[date===2000?2:1]||states[key]?.[1]||key;
const modernYears=[1918,2000];
const isModern=y=>modernYears.includes(y);
const focal=k=>["nw_india","china","chola"].includes(k);
const modernIndex=y=>y===2000?1:0;
const changed=e=>e.owners[0]!==e.owners[1]||e.home.length===1||e.name==="Korean peninsula";
const displayName=(r,y)=>isModern(y)&&r.current?r.current.name:r.name;

// Install the modern frames on their existing gazetteer entries. Retired
// mediaeval districts stop here, so a historical concession cannot leak into
// a later map even when the coastal location is unchanged.
for(const r of regions) for(const y of modernYears)
  r.frames[y]={rule:"outside",retired:true,note:"This district is included in a larger modern region on the map."};
for(const [id,e] of Object.entries(modern.entries)){
  let r=regions.find(x=>x.id===id);
  if(!r) {r={id,name:e.name,polity:"other",frames:{}};regions.push(r)}
  r.current=e;
  modernYears.forEach((y,i)=>{
    const owner=e.owners[i];
    r.frames[y]={owner,rule:e.home.includes(y)?"home":focal(owner)?"direct":"sovereign",
      note:e.notes[i]||e.notes[0],bounds:e.bounds,geometryKey:id};
  });
}
const riverLines=[
  "81.7 30.8 79.4 32 78.1 33.4 76.6 34.4 74.6 35.5 73.6 35.3 72.8 34.3 72.3 33.9 71.6 32.6 71.1 31.4 70.6 30.2 70.7 29 69.9 28.1 68.9 27.7 68.1 26.8 68.3 25.5 67.9 24.8 67.5 23.9",
  "78.8 30.9 78.2 29.8 79.2 28.3 80.4 26.4 81.8 25.45 82.3 25.1 83.3 25.4 84.6 25.72 85.8 25.55 87.7 25.38 88.15 24.5 89.7 23.65 90.6 23.05 90.7 21.9",
  "82.4 30.4 85 29.5 87.3 29.2 89.2 29.31 91.67 29.27 94.95 29.95 95.9 29.5 95 28.8 95.7 27.78 94.5 27.31 92.6 26.51 91.3 26.2 89.85 25.85 89.58 24.75 89.7 23.65",
  "97.55 26.8 97.28 25.3 97.24 24.25 96.2 23.87 95.97 22.91 96.05 21.92 95.07 21.72 94.72 20.85 95.28 19.2 95.35 17.98 95.55 16.4 95.53 15.5",
  "95.5 34.33 97.2 32.8 98.51 31.32 99.16 28.31 100.2 26.7 101.93 26.24 102.5 26.9 103.8 28.35 104.66 28.72 106.52 29.57 108.5 30.77 110.14 31.01 111.31 30.71 112.81 29.84 113.42 30.17 114.3 30.59 115.28 30.21 116.28 29.72 117.99 30.79 118.8 32.06 119.61 32.2 120.72 31.98 122.2 31.49",
  "95.54 33.93 98.04 34.77 100.47 34.31 101.71 33.6 102.88 35.35 103.84 36.06 105.01 37.12 106.56 38.82 106.93 40.39 108.68 40.79 111.16 40.08 110.59 38.13 110.37 36.16 110.3 34.62 112.76 34.98 114.35 34.88 115.26 35.44 116.87 36.71 118.25 37.43 119.3 37.9",
  "121.7 53.33 124.62 53.28 126.51 51.81 127.5 50.19 129.12 49.57 130.73 48.57 132.5 47.95 135.03 48.48 136.63 49.26 136.7 50.62 138.22 51.29 139.56 52.64 140.62 53.12 141.48 52.9",
  "99.4 28.35 99.09 26.6 100.47 23.82 101.2 21.52 100.34 20.44 101.48 19.78 101.75 18.34 102.6 17.97 104.34 18.2 104.73 16.57 105.8 15.04 106.04 13.44 104.93 11.58 105.88 10.04 106.63 9.96"
];
// Lake and bypass are contextual sketches. The route stays north of the
// transferred districts, even between the railheads shown in the detail.
const lakeBaikal="103.59 51.69 104.63 51.78 105.5 52.18 106.77 53.04 107.63 53.74 108.34 54.5 109.21 55.74 109.94 55.77 109.75 55.18 109.28 54.7 109.33 54.18 108.59 53.55 108.07 52.97 107.21 52.57 106.28 52.06 105.56 51.78 104.54 51.49";
const northernRail=[[101.5,56.15],[104.52,56.56],[107.6,56.43],[110.12,56.6],[113.84,56.08],[117.19,56.47],[120.59,57.17],[124.1,57.21],[128.75,58.27],[132.67,58.32],[136.94,59.29],[140.11,59.81],[143.2,59.35]];
function drawModern(){
  const i=modernIndex(year), comparison=comparing&&isModern(pinned)&&political;
  let fills="",edges="",highlight="",focus="",water="";
  const blocks={};
  for(const [id,e] of Object.entries(modern.entries)) {
    const k=e.owners[i], shade=states[k][0], active=political&&id===territory;
    (blocks[k]??=[]).push(id);
    const isChange=comparison&&changed(e);
    const opacity=comparison&&!isChange?.54:1;
    const path='d="'+e.path+'" vector-effect="non-scaling-stroke" fill-rule="evenodd"';
    fills+='<g data-region="'+id+'"><title>'+esc(e.name+" · "+ownerName(k,year))+'</title><path '+path+' fill="'+shade+'" stroke="#4f574a" stroke-width=".5" stroke-opacity=".62" opacity="'+opacity+'"/>';
    if(course?.active&&id==="philippines"&&!course.flags.pilots)fills+='<path d="'+islandPaths.south+'" fill="#af81a6" stroke="#683d64" stroke-width="1" vector-effect="non-scaling-stroke"/>';
    if(e.home.includes(year)) fills+='<path '+path+' fill="url(#home'+k+')" opacity=".58"/>';
    fills+='</g>';
    if(isChange) highlight+='<path '+path+' fill="url(#transfer)" stroke="#80301c" stroke-width="1.75"/>';
    if(active) focus='<path '+path+' fill="#ffed92" fill-opacity=".22" stroke="#172c2a" stroke-width="2.7"/>';
  }
  for(const ids of Object.values(blocks)){
    const outline=ids.length===1?modern.entries[ids[0]].path:modern.outlines[ids.join(",")]||ids.map(id=>modern.entries[id].path).join("");
    edges+='<path d="'+outline+'" vector-effect="non-scaling-stroke" fill="none" stroke="#4b5242" stroke-width="1.18" stroke-opacity=".9"/>';
  }
  for(const line of riverLines) water+='<path d="'+pathFor(line).slice(0,-1)+'" vector-effect="non-scaling-stroke"/>';
  const lake='<path d="'+pathFor(lakeBaikal)+'" vector-effect="non-scaling-stroke" fill="#bcdbdb" stroke="#407d8a" stroke-width=".85"/>';
  const rail=(year===2000&&(!course||course.flags.rail)&&political&&["baikal","russia"].includes(territory))?'<path d="'+pathFor(northernRail.flat().join(" ")).slice(0,-1)+'" vector-effect="non-scaling-stroke" fill="none" stroke="#203d40" stroke-width="2.1" stroke-dasharray="8 2 1 2"/>':"";
  $("areas").innerHTML=fills+'<g pointer-events="none"><g fill="none" stroke="#317e8d" stroke-width="1.05" opacity=".71">'+water+'</g>'+edges+highlight+focus+lake+rail+'</g>';
  $("areas").style.opacity=political?1:.28;
  $("areas").style.pointerEvents=political?"auto":"none";
}

function modernLabels(occupied){
  const now=year===2000, small=scale<6;
  const labels=[
    [111.5,35.7,now?"Chinese Union":"Chinese Empire",0,1],
    [73,29,now?"Indus & Ganges":"Northwestern India",0,1],
    [83,13.5,now?"Bay Federation":"Chola",-28,1],
    [66.3,39.4,now?"Zeravshan":"Bukhara",0,4],[100.1,25.8,now?"Dali–Shan":"Dali",-36,4],
    [90,32,"Tibet"],[104,47,now?"Mongolia":"Orkhon"],[126,53.6,now?"Siberian provinces":"Transbaikal",-5],
    [102,58.2,"Russia"],[75.4,19.4,"Deccan"],[96.3,21,"Irrawaddy",-72],
    [126,37.9,"Korea",-55],[139.5,36.8,"Japan",-39],[55,34.4,"Persia"],
    [68.5,47.6,"Steppe Union"],[82.2,39.7,"Tarim"],[83.8,45,"Dzungaria"],
    [60,40.6,"Khwarazm"],[103,-2.4,"Sumatra",37],[114.2,1.1,"Borneo"],
    [111.1,-7.7,"Java"],[122.9,12.7,"Philippines",-47],[100.6,15.4,"Siam",-78],
    [108.8,18.4,"Viet",-63],[104.8,13.1,now?"Mekong":"Khmer",-56],
    [111,29.5,"Yangzi",0,3],[142.93,50.4,"Sakhalin",-77,2],
    [106,54.9,"L. Baikal",-42,2],
    [78.8,7.6,"Sri Lanka",0,2],[89.4,23,"Bengal",0,2],[85.6,27.9,"Nepal",12,2],
    [71.6,38.8,"Ferghana",0,2],[80.4,31.2,"Himalaya",13,3],[144,23,"Pacific Ocean",0,3],
    [64,11.7,"Arabian Sea",0,3],[88.5,13,"Bay of Bengal",0,3],[112.7,12.1,"South China Sea",0,3],
    [121,-1.6,"Sulawesi",0,2],[128.5,47.4,"Manchuria",0,2],[102.2,4.2,"Malaya",-56,2]
  ];
  if(course?.active){
    labels[0][2]=states.china[now?2:1];labels[1][2]=course.flags.tarain?(now?"Indus & Ganges":"Northwestern India"):"Delhi";
    if(!course.flags.hold){labels[2]=[80,13,"Coromandel",-20,1];labels.push([101.4,4,"Malaya",-57])}
    if(!course.flags.tarain)labels.push([68,33.5,"Kabul"]);
    if(!course.flags.river){for(const label of labels){if(label[2]==="Orkhon")label[2]="Mongolia";if(label[2]==="Siberian provinces")label[2]="Transbaikal"}}
    if(course.lost("routes")&&now){for(const label of labels)if(label[2]==="Mekong")label[2]="Laos"}
    if(!course.flags.pilots)for(const label of labels)if(label[2]==="Philippines")label[2]=now?"Luzon":"Spanish ports";
  }
  let out="";
  if(now&&(!course||course.flags.rail)&&["baikal","russia"].includes(territory)) {
    const route=[[143.2,59.35,"Okhotsk",9,-7],[104.3,52.3,"Irkutsk",-8,-7],
      [107.6,51.8,"Ulan-Ude",-6,16],[113.5,52.03,"Chita",9,13]];
    for(const [lon,lat,city,dx,dy] of route){
      if(scale>=19&&city==="Chita") continue;
      const x=px(lon),y=py(lat),left=dx<0;
      out+='<circle cx="'+x+'" cy="'+y+'" r="3.6" fill="#173532" stroke="#fff8ec" stroke-width="1.3"/><text x="'+(x+dx)+'" y="'+(y+dy)+'" style="font-size:13px;text-anchor:'+(left?"end":"start")+'">'+city+'</text>';
      occupied.push([x+(left?-75:0),y+dy-14,x+(left?0:75),y+dy+4]);
    }
  }
  for(const [lon,lat,label,angle=0,tier=0] of labels) {
    if(tier===2&&scale<12 || tier===3&&scale<8 || tier===4&&scale<6.5 || scale>22) continue;
    if(small&&!tier&&!["Tibet","Mongolia","Orkhon","Japan","Sumatra","Deccan","Irrawaddy","Russia"].includes(label))continue;
    const large=tier===1, size=large?clamp(scale*1.8,11,22):clamp(scale*1.35,9,16);
    const x=px(lon),y=py(lat);
    const text=large?label.toUpperCase():label;
    const tw=size*(large?.70:.55)*text.length+3;
    const theta=angle*Math.PI/180,ex=Math.abs(Math.cos(theta))*tw/2+Math.abs(Math.sin(theta))*size*.49;
    const ey=Math.abs(Math.sin(theta))*tw/2+Math.abs(Math.cos(theta))*size*.49;
    if(x-ex<0||x+ex>w||y-ey<1||y+ey>h) continue;
    if(occupied.some(([a,b,c,d])=>x+ex>a&&x-ex<c&&y+ey>b&&y-ey<d)) continue;
    occupied.push([x-ex,y-ey,x+ex,y+ey]);
    out+='<text transform="translate('+x+' '+y+') rotate('+angle+')" dy=".34em" font-size="'+size+'" class="'+(large?"principal":tier===3?"landform":"neighbour")+'">'+esc(text)+'</text>';
  }
  return '<g class="country-names" pointer-events="none">'+out+'</g>';
}
