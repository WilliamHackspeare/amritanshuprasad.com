'use strict';
(()=>{
 const $=id=>document.getElementById(id), put=(k,s)=>$(k).textContent=s;
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const ink=['#e59860','#82aaba','#b1b875','#c98686','#b4a3c9','#73ae96'];
 const units=Earth.all.map(l=>{
   const [path,pt]=detailedCoast[l.id]||[l.path,l.pt];
   const d=path.match(/-?\d*\.?\d+/g).map(Number);
   let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
   for(let i=0;i<d.length;i+=2){x0=Math.min(x0,d[i]);x1=Math.max(x1,d[i]);y0=Math.min(y0,d[i+1]);y1=Math.max(y1,d[i+1])}
   return {...l,path,pt,bounds:[x0,y0,x1,y1]};
 });
 const realCodes={india:['IND','AFG','PAK','LKA','BGD'],delhi:['AFG','IND','PAK'],korea:['KOR','CHN','MNG','PRK'],america:['USA','MEX','CAN'],manila:['PHL','MYS'],suez:['EGY','SDN']};
 const book=Object.fromEntries(tales.map(t=>[t.id,t]));
 let tale,step=0,mode='here',view,base,version,year,key,frame,pins;
 const href=(id,n=0,m='here')=>'#'+id+(m!=='here'?'/'+m:n?'/'+n:'');
 function nav(id,n=0,m='here'){
   const h=href(id,n,m);
   if(location.hash!==h)history.pushState(null,'',h);
   loadView();
 }
 function jump(id){nav(id);window.scrollTo(0,0)}
 const range=(x,a,b)=>Number.isFinite(x)&&Number.isInteger(x)&&x>=a&&x<=b?x:0;
 const lens=s=>({india:'india',delhi:'india',korea:'china',america:'north',manila:'pacific',suez:'africa'})[s];
 function full(place=key){
    const mapFrame=step&&tale.id==='india'&&step===1?'pacific':lens(tale.id);
    const target=Earth.locations[place];
    const [a,b,c,d]=frame;
    const bounds=[(a+180)*3,(84-d)*3,(c-a)*3,(d-b)*3];
    if(target&&bounds[2]>=22&&bounds[3]>=15){
       return mapURL(version,'earth',[year,place,'custom','power',tale.trail,'',1000,0,bounds.join(',')].join('/'));
    }
    return mapURL(version,'earth',[year,place,mapFrame,'power',tale.trail].join('/'));
 }
 function renderMap(){
   const real=mode==='real',other=mode==='other';
   const [a,b,c,d]=frame;
   const svg=$('drawing'),width=svg.clientWidth||620,height=svg.clientHeight||436;
   const scale=Math.min(width/((c-a)*3),height/((d-b)*3));
   const w=width/scale,h=height/scale;
   const x=(180+(a+c)/2)*3-w/2,y=(84-(b+d)/2)*3-h/2;
   svg.setAttribute('viewBox',[x,y,w,h].join(' '));
   for(const [k,val] of Object.entries({x,y,width:w,height:h}))$('framebox').setAttribute(k,val);
   const visible=([x0,y0,x1,y1])=>x0<x+w&&y0<y+h&&x1>x&&y1>y;
   const keys=view?.[8]||(other?tale.altKey:tale.key);
   const group=new Map();
   for(const id of keys){
      const r=Earth.historyFor(Earth.locations[id],year,version);
      if(group.has(r.owner))continue;
      const used=[...group.values()];
      const next=[tale.groups[r.owner],0,1,2,3,4,5].find(i=>ink[i]&&!used.includes(ink[i]));
      group.set(r.owner,ink[next]||'#ae785b');
   }
   const face=r=>group.get(r.owner)||'#e1d8bd';
   let paths='',lines='',names='',inView=new Set();
   const path=(data,fill,info,action='')=>'<path '+action+' d="'+data+'" fill="'+fill+'" stroke="#616750" stroke-width=".74" stroke-linejoin="round" fill-rule="evenodd" vector-effect="non-scaling-stroke">'+(info?'<title>'+esc(info)+'</title>':'')+'</path>';
   if(real){
     for(const [code,outline] of Object.entries(referenceMap)){
        paths+=path(outline,ink[tale.realColors[code]]||'#e1d8bd','');
     }
   }else{
     const rows={};
     for(const l of units){
       if(!visible(l.bounds))continue;
       const r=rows[l.id]=Earth.historyFor(l,year,version);
       inView.add(l.id);paths+=path(l.path,face(r),l.name+' · '+r.authority,'data-map="'+l.id+'"');
     }
     for(const [left,right,d] of borders)if(rows[left]&&rows[right]&&rows[left].owner===rows[right].owner)
       lines+='<path d="'+d+'" stroke="'+face(rows[left])+'" stroke-width="1.5" fill="none" vector-effect="non-scaling-stroke"/>';
     for(const r of Marches.all(year,version)){
       if(!inView.has(r.parent))continue;
       lines+=path(r.path,face(r),r.name+' · '+r.authority,'data-map="'+r.parent+'~'+r.id+'"');
     }
   }
   const occupied=[],s=1/scale,font=width<450?12:14;
   function label(name,lon,lat,side=1,city=true){
      const cx=(180+lon)*3,cy=(84-lat)*3,px=(cx-x)*scale,py=(cy-y)*scale;
      if(px<=0||px>=width||py<=0||py>=height)return;
      const size=city?font:width<450?10.7:13;
      const len=(name.length*(city?.56:.63)+.5)*size;
      const opts=city?[[side*(len/2+7),0],[-side*(len/2+7),0],[0,-16],[0,16]]:[[0,0],[0,-10],[0,11]];
      for(const [dx,dy] of opts){
        const left=px+dx-len/2,top=py+dy-size*.62,right=left+len,bottom=top+size*1.26;
        if(left<2||right>width-2||top<4||bottom>height-4||(left<94&&top<42)||(right>width-45&&bottom>height-54))continue;
        if(occupied.some(([u,v,m,n])=>left<m+1&&right>u-1&&top<n+2&&bottom>v-2))continue;
        occupied.push([left,top,right,bottom]);
        if(city)names+='<circle cx="'+cx+'" cy="'+cy+'" r="'+3.75*s+'" fill="#782d1a" stroke="#fff9e4" stroke-width="'+1.65*s+'"/>';
        names+='<text x="'+(cx+dx*s)+'" y="'+(cy+(dy+size*.33)*s)+'" text-anchor="middle" class="'+(city?'city':'nation')+'" font-size="'+size*s+'" stroke-width="'+3.5*s+'">'+esc(name)+'</text>';
        return;
      }
   }
   for(const i of pins)if(tale.pins[i])label(...tale.pins[i]);
   if(!step)for(const pin of (real?tale.realLabels:other?tale.altLabels:tale.labels))label(...pin,1,false);
   $('terrain').innerHTML=paths;$('lines').innerHTML=lines;$('names').innerHTML=names;
   let legend=[];
   if(real)legend=tale.realKey.map((name,i)=>[name,ink[tale.realColors[realCodes[tale.id][i]]]]);
   else{
     const chosen=view?.[8]||(other?tale.altKey:tale.key);
     const used=new Set();
     for(const id of chosen){
        const l=Earth.locations[id],r=Earth.historyFor(l,year,version);
        if(used.has(r.owner))continue;
        used.add(r.owner);
        legend.push([r.authority,face(r),id]);
     }
   }
   $('legend').innerHTML=legend.map(([n,color,id])=>{const tag=id?'a':'span';return '<'+tag+(id?' href="'+full(id)+'"':'')+'><i style="background:'+color+'"></i>'+esc(n)+'</'+tag+'>'}).join('');
   svg.setAttribute('aria-label',(real?'Our history':'Alternate history')+', '+year+'. '+legend.map(q=>q[0]).join(', ')+'. '+$('lead').innerText);
   put('hint',real?'Approximate boundaries around 2000':'Select a place to explore its history');
   put('open',real?'Return to the atlas ↗':'Open this map ↗');
   $('open').href=full();
   const mapNav=document.querySelector('.atlas-menu a[href^="earth.html"]');
   if(mapNav)mapNav.href=full();
 }
 function loadView(){
    const [id,n]=location.hash.slice(1).split('/');
    tale=Object.hasOwn(book,id)?book[id]:tales[0];
    step=range(+n,1,tale.steps.length);
    mode=n==='real'||n==='other'?n:'here';
    view=step?tale.steps[step-1]:null;
    year=view?.[0]||2000;
    key=view?.[5]||tale.place;frame=view?.[6]||tale.frame;
    const real=mode==='real',other=mode==='other';
    pins=view?.[7]||(tale.id==='korea'&&real?[0,6,1,3]:[0,1,2,3]);
    version=other?versionFor({...original,[tale.flag]:false}):Earth.normalVersion;
    const heading=real?'What happened in our world?':other?tale.option:view?.[2]||tale.title;
    put('type',real?'Historical comparison · 2000':other?'A different outcome · 2000':view?'Alternate history · '+year:'An alternate history · 2000');
    put('headline',heading);
    put('lead',real?tale.real:other?tale.branch:view?.[3]||tale.deck);
    put('consequence',real?'Choose Alternate history to compare the same places in 2000. Then rewind to see how the borders took shape.':other?'The atlas follows this decision forward. Open the map to find out who took power, where, and when.':view?.[4]||tale.intro);
    put('stamp',year);
    $('regions').innerHTML=tales.map(t=>'<a href="#'+t.id+'" '+(t.id===tale.id?'aria-current="page"':'')+'>'+esc(t.nav)+'</a>').join('');
    $('prev').hidden=!step;
    const nextStep=step%tale.steps.length+1;
    put('forward',mode!=='here'||step===tale.steps.length?'Back to this world →':step?'Next · '+tale.steps[nextStep-1][1]+' →':'How did this happen? →');
    $('forward').onclick=()=>nav(id||tale.id,mode!=='here'||step===tale.steps.length?0:nextStep);
    $('prev').onclick=()=>nav(tale.id,step-1);
    put('history',tale.real);
    $('evidence').innerHTML=tale.sources.map(([text,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+esc(text)+' ↗</a>').join('');
    document.querySelectorAll('[data-view]').forEach(a=>{
       a.setAttribute('aria-pressed',a.dataset.view===mode);
       if(a.dataset.view==='other'){a.title=tale.alternative;a.innerText=tale.alternative}
    });
    const next=tales[(tales.indexOf(tale)+1)%tales.length];
    put('another','Next story · '+next.nav+' →');$('another').onclick=()=>jump(next.id);
    $('strip').innerHTML=[...tale.steps.map((s,i)=>[i+1,s[0],s[1]]),[0,2000,'The outcome']].map(([i,y,title])=>'<button data-step="'+i+'" aria-current="'+(i===step)+'"><b>'+y+'</b><span>'+esc(title)+'</span></button>').join('');
    $('directory').innerHTML=tales.filter(t=>t!==tale).map(t=>'<a href="#'+t.id+'">'+esc(t.title)+' <span>↗</span></a>').join('');
    document.title=tale.title+' · The Price of Passage · Work in progress';
    renderMap();
 }
 document.addEventListener('click',e=>{
   const el=e.target.closest('a[href^="#"],button,[data-map]');
   if(!el)return;
   if(el.dataset.map){location.href=full(el.dataset.map);return}
   if(el.dataset.step)nav(tale.id,+el.dataset.step);
   if(el.dataset.view)nav(tale.id,0,el.dataset.view);
   if(el.tagName==='A'){
     e.preventDefault();const [id,n]=el.hash.slice(1).split('/');
     nav(id,+n||0);window.scrollTo(0,0);
   }else if(el.closest('#spread')&&innerWidth<880){$('spread').scrollIntoView({block:'start'})}
 });
 window.addEventListener('popstate',loadView);
 window.addEventListener('resize',renderMap);
 loadView();
})();
