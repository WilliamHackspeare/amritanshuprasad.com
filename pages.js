(()=>{
 'use strict';
 const $=q=>document.querySelector(q);
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'');
 const titleDate=(name,day)=>name+' · '+day+' May';
 for(const [name,day,paras] of window.goldNotes){
   const part=document.createElement('section');
   const h=document.createElement('h3');h.textContent=titleDate(name,day);part.append(h);
   for(const para of paras){const p=document.createElement('p');p.textContent=para;part.append(p)}
   $('#film-excerpts').append(part);
 }
 if($('#archive-search')){
   const search=$('#archive-search'),types=[...document.querySelectorAll('[data-type]')];
   // Library and Writing share edition.js. Build only the review rows here,
   // so a local edit never leaves an old title or date in the archive.
   const months='January February March April May June July August September October November December'.split(' ');
   const groups=new Map([...document.querySelectorAll('.year-group')].map(el=>[el.querySelector('h2').textContent,el]));
   const published=new Set(window.writings.filter(w=>w.kind==='Review'&&w.url).map(w=>w.url));
   for(const review of window.edition.reviews){
     if(review.form!=='Review'||published.has(review.url))continue;
     const [month,yr]=(review.when||'').split(' ');
     const number=months.indexOf(month)+1;
     const year=number&&/^\d{4}$/.test(yr)?yr:'';
     const date=year?year+'-'+String(number).padStart(2,'0')+'-01':'';
     if(!groups.has(year)){
       const group=document.createElement('section');
       group.className='year-group';
       group.innerHTML='<h2></h2><div></div>';
       group.firstChild.textContent=year||'Undated';
       groups.set(year,group);
     }
     const list=groups.get(year).lastElementChild;
     const post=document.createElement('article');
     post.className='post';
     post.dataset.kind='reviews';
     post.dataset.date=date;
     post.innerHTML='<div class="kind"></div><button class="title" data-room="library"><span aria-hidden="true">↗</span></button><p></p>';
     post.firstChild.textContent=(date?review.when+' · ':'')+'Book review';
     post.lastChild.textContent=review.author;
     const button=post.querySelector('button');
     button.dataset.item=review.title;
     button.prepend(review.title+' ');
     button.onclick=()=>document.dispatchEvent(new CustomEvent('study-open',{detail:['library',review.title]}));
     list.insertBefore(post,[...list.children].find(row=>row.dataset.date<date)||null);
   }
   for(const key of [...groups.keys()].sort().reverse())$('#no-writing').before(groups.get(key));
   const blocks=[...document.querySelectorAll('.year-group')];
   let type='all';
   function refresh(){
     const query=norm(search.value.trim()).split(/\s+/).filter(Boolean);
     types.forEach(b=>b.setAttribute('aria-pressed',String(type===b.dataset.type)));
     let total=0;
     for(const block of blocks){
       const start=total;
       for(const item of block.querySelectorAll('.post')){
         const body=norm(item.textContent);
         item.hidden=(type!=='all'&&type!==item.dataset.kind)||!query.every(q=>body.includes(q));
         if(!item.hidden)total++;
       }
       block.hidden=start===total;
     }
     $('#matches').textContent=total+' pieces';
     $('#no-writing').hidden=total!==0;
   }
   function follow(){
     const hash=location.hash.slice(1);
     if(types.some(b=>b.dataset.type===hash))type=hash;
     if(/^(?:poem-\d+|entry-[a-f0-9]{16})$/.test(hash)){
       const target=document.getElementById(hash);
       if(target){
         type=target.closest('.post').dataset.kind;search.value='';target.open=true;
         requestAnimationFrame(()=>target.closest('.post').scrollIntoView({block:'start'}));
       }
     }
     refresh();
   }
   for(const b of types)b.onclick=()=>{type=b.dataset.type;history.replaceState(null,'','#'+type);refresh()};
   search.oninput=refresh;
   $('#no-writing').onclick=()=>{search.value='';type='all';refresh()};
   window.addEventListener('hashchange',follow);follow();
 }
 if($('#gallery')){
   const data=window.studyPhotos;
   const gallery=$('#gallery'),places=$('#places'),years=$('#years');
   const yearOf=p=>p.date.match(/\d{4}/)?.[0]||'';
   const unplaced=['Dragonfly','Roasted corn','Mackerel sky','Two rupees','Bougainvillea','Cyclone Yaas','Winter sunset'];
   const locationOf=p=>unplaced.includes(p.place)?'Other photographs':p.place==='Helsinki Airport'?'Helsinki':p.place;
   const sorted=[...new Set(data.map(locationOf))].sort((a,b)=>a.localeCompare(b));
   for(const name of sorted)places.add(new Option(name,name));
   for(const y of [...new Set(data.map(yearOf))].filter(Boolean).sort().reverse())years.add(new Option(y,y));
   const url=new URL(location.href);
   places.value=url.searchParams.get('place')||'';years.value=url.searchParams.get('year')||'';
   const cities=['London','Kolkata','Paris','Marseille','Pondicherry','Delhi','Monaco','Stockholm','Prague',
     'Turin','Barcelona','Bangalore','Helsinki','Copenhagen','Chennai','Hyderabad','Shibpur','Jaipur'];
   const shelf=$('#city-shelf');
   for(const city of cities) {
     const amount=data.filter(p=>locationOf(p)===city).length;
     if(!amount) continue;
     const b=document.createElement('button');
     b.dataset.city=city;b.textContent=city+' ';
     const count=document.createElement('span');count.textContent=amount;
     b.append(count);
     b.setAttribute('aria-label',city+', '+amount+' photographs');
     b.onclick=()=>{places.value=places.value===city?'':city;years.value='';save()};
     shelf.append(b);
   }
   const toggle=document.createElement('button');
   toggle.id='more-cities'; toggle.type='button'; toggle.className='more';
   toggle.setAttribute('aria-controls','city-shelf');
   const narrow=window.matchMedia('(max-width:1040px)');
   let expanded=cities.slice(9).includes(places.value);
   const counter=$('#gallery-count');
   const row=document.createElement('div'); row.className='photo-tally';
   counter.before(row); row.append(counter,toggle);
   function reveal(){
     const open=!narrow.matches||expanded;
     toggle.hidden=!narrow.matches||shelf.children.length<=9;
     toggle.setAttribute('aria-expanded',String(open));
     toggle.textContent=open?'Fewer cities':'More cities +';
     for(const [i,b] of [...shelf.children].entries())b.hidden=i>=9&&!open;
   }
   toggle.onclick=()=>{
     expanded=!expanded;
     reveal();
     if(expanded)shelf.children[9].focus({preventScroll:true});
   };
   narrow.addEventListener('change',reveal);
   function show(){
     if(cities.slice(9).includes(places.value))expanded=true;
     reveal();
     for(const b of shelf.children)b.setAttribute('aria-pressed',String(b.dataset.city===places.value));
     const list=data.map((p,i)=>i).filter(i=>(!places.value||places.value===locationOf(data[i]))&&(!years.value||years.value===yearOf(data[i])));
     $('#clear-photos').hidden=!places.value&&!years.value;
     $('#gallery-count').textContent=(list.length===data.length?list.length:list.length+' of '+data.length)+' photographs'+(places.value?' · '+places.value:'')+(years.value?' · '+years.value:'');
     const frames=list.map(i=>{
       const p=data[i],frame=document.createElement('button');
       frame.className='gallery-frame';
       frame.style.setProperty('--ratio',String((window.frameSizes||{})[p.id]||1));
       const img=new Image(); img.alt=p.alt; img.loading='lazy';img.decoding='async';
       if(!navigator.connection?.saveData && !/2g|3g/.test(navigator.connection?.effectiveType||'')){
         const proportion=Math.min(1,(window.frameSizes||{})[p.id]||1);
         img.sizes='auto, (max-width: 600px) 45vw, 360px';
         img.srcset=p.thumb+' '+Math.round(proportion*350)+'w, gallery/'+p.id+'.webp '+Math.round(proportion*760)+'w';
       }
       img.src=p.thumb;
       const label=document.createElement('span');label.textContent=p.label;
       frame.title=p.caption;frame.setAttribute('aria-label',p.caption);
       frame.append(img,label);
       frame.onclick=()=>document.dispatchEvent(new CustomEvent('openphoto',{detail:{index:i,list}}));
       return frame;
     });
     gallery.replaceChildren(...frames);
     if(!list.length)gallery.textContent='No photographs here for that year. Try another year or clear the filters.';
   }
   function save(){
     const u=new URL(location.href);
     for(const [k,v] of [['place',places.value],['year',years.value]]){if(v)u.searchParams.set(k,v);else u.searchParams.delete(k)}
     try{history.replaceState(null,'',u)}catch{}
     show();
   }
   places.onchange=years.onchange=save;
   $('#clear-photos').onclick=()=>{places.value='';years.value='';save()};
   show();
 }
})();
