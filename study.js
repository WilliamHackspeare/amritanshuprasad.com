(() => {
  'use strict';
  // Paint the text immediately with local fallbacks. Change the three
  // families together so slow devices only lay out the full design once.
  if (document.fonts?.load) {
    Promise.all([
      document.fonts.load('450 58px Fraunces'),
      document.fonts.load('italic 460 58px Fraunces'),
      document.fonts.load('500 12px Spline')
    ]).then(()=>document.documentElement.classList.add('fonts-ready')).catch(()=>{});
  }
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const library = $('#library');
  const painting = $('#painting');
  const finder = $('#index');
  const field = $('#index input');
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) {
    for (const target of all('[data-room], button[data-browse]')) target.hidden=true;
    return;
  }

  // Keep the detailed local geography and rendering work out of the start-up path.
  let atlasLoad;
  function loadScript(path) {
    return new Promise((resolve, reject) => {
      const script=document.createElement('script');
      script.async=false;
      script.src=path;
      script.onload=resolve;
      script.onerror=reject;
      document.head.append(script);
    });
  }
  const detailed=innerWidth>850 && (navigator.deviceMemory||8)>3 &&
    (navigator.hardwareConcurrency||8)>3 && !navigator.connection?.saveData &&
    !/2g|3g/.test(navigator.connection?.effectiveType||'');
  const plates={};
  window.requestPlate=name=>{
    const id=name+(detailed?'-hd':'');
    if (!plates[id]) {
      plates[id]=loadScript('atlas/'+id+'.js').then(async()=>{
        const image=new Image();
        image.src=window.studyAtlasLayers[id];
        await image.decode();
        delete window.studyAtlasLayers[id];
        return image;
      }).catch(e=>{delete plates[id];throw e;});
    }
    return plates[id];
  };
  function loadAtlas() {
    if (atlasLoad) return;
    const area=$('#atlas-body');
    area.innerHTML='<div class="atlas-stage"><img alt="" class="opening"><div id="globe-help" role="status">Opening the globe…</div></div><div class="atlas-details"><div class="place-picker"><span>Loading photographs…</span></div><p class="atlas-note">Pins mark city centres. Coastlines from Natural Earth.</p></div>';
    area.querySelector('img.opening').src=$('#orb')?.currentSrc || 'small/cover-compact.webp';
    atlasLoad=(async()=>{
      window.studyCoast=await window.requestPlate('world');
      await loadScript('atlas/globe.js');
      if (!$('#world-map')) throw Error('Atlas unavailable');
    })().catch(()=>{
      area.innerHTML='<img alt="Photographic globe" src="small/cover.webp" style="width:100%;max-width:310px"><div>Interactive map unavailable. <button class="more">Try again</button></div>';
      area.querySelector('button').onclick=loadAtlas;
      atlasLoad=null;
    });
  }
  function openRoom(id, detail) {
    const room = document.getElementById(id);
    if (!room || typeof room.showModal !== 'function' || room.open) return;
    if (id==='atlas') loadAtlas();
    if (id==='painting') {
      paintingImage.src='art/ambassadors.jpg';
      paintingImage.removeAttribute('srcset');
    }
    room.showModal();
    recordVisit(room,detail);
    room.scrollTop = 0;
    room.dispatchEvent(new CustomEvent('roomopen', { detail }));
  }
  document.addEventListener('study-open',e=>openRoom(...e.detail));
  for (const target of all('[data-room]')) {
    target.onclick = () => openRoom(target.dataset.room, target.dataset.item);
  }
  for (const room of all('dialog.room')) {
    room.querySelector('.close').onclick = () => room.close();
    room.addEventListener('click', event => {
      if (room !== event.target) return;
      const box = room.getBoundingClientRect();
      if (event.clientX < box.left || event.clientY < box.top ||
        event.clientX > box.right || event.clientY > box.bottom) room.close();
    });
  }


  // Each exhibit has a link. Back closes a room without taking a mobile
  // visitor away from the page. Scrolling the main page is unaffected.
  const routes={cabinet:'#collections',atlas:'#globe',painting:'#holbein',library:'#books',viewer:'#photos','result-study':'#tools','film-essay':'#mackenna'};
  function recordVisit(room,detail) {
    const route=routes[room.id];
    if (!route || location.hash===route) return;
    const state={study:route};
    if (room.id==='library' && detail) state.review=detail;
    history.pushState(state,'',route);
  }
  function followRoute() {
    const id=Object.keys(routes).find(k=>routes[k]===location.hash);
    const active=$('dialog[open]');
    if (active?.id===id) return;
    if (active) active.close();
    if (!id) return;
    if (id==='viewer') showPhoto(0);
    else if (id==='cabinet') openRoom(id,{restore:true});
    else if (id==='library') openRoom(id,history.state?.review);
    else openRoom(id);
  }
  for (const id of Object.keys(routes)) {
    const room=document.getElementById(id);
    room.addEventListener('close',()=>{
      if (room.open || location.hash!==routes[id]) return;
      if (history.state?.study===location.hash) history.back();
      else history.replaceState(null,'',location.href.split('#')[0]);
    });
  }
  $('#viewer').addEventListener('albumopen',()=>recordVisit($('#viewer')));
  window.addEventListener('hashchange',followRoute);
  window.addEventListener('DOMContentLoaded',followRoute,{once:true});

  // The same pixels throughout. Roll the oblique axis level, turn the
  // painting in perspective, and move in on the foreground as it narrows.
  const input = $('#viewpoint');
  const paintingImage = $('#holbein');
  const stage = $('.perspective');
  const solution = $('#solution');
  let frame;
  let drag;
  function look(fraction) {
    const t = Math.max(0, Math.min(1, fraction));
    const angle = t * 82.4;
    const zoom = 1 + 6.6 * t ** 2.8;
    const distance = Math.max(1, stage.clientWidth) * 3;
    input.value = Math.round(t * 1000);
    $('#degrees').textContent = Math.round(angle) + '°';
    input.setAttribute('aria-valuetext', Math.round(angle) + ' degrees');
    paintingImage.style.transform =
      'translate(' + 2.5*t + '%, ' + -38*t + '%) scale(' + zoom + ') perspective(' + distance + 'px)' +
      ' rotateY(' + -angle + 'deg) rotate(' + 25*t + 'deg)';
    $('.guide').style.opacity = t;
    const message = t > .976 ? 'A skull. Holbein stretched it across the floor so it comes into focus when seen from the side. This is an approximation of that view.' : '';
    if (solution.textContent !== message) solution.textContent = message;
  }
  function turn(target) {
    cancelAnimationFrame(frame);
    if (reduced.matches) return look(target);
    const from = input.value / 1000, start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now-start)/1100);
      look(from+(target-from)*t*t*(3-2*t));
      if (t<1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  painting.addEventListener('roomopen', () => look(0));
  painting.addEventListener('close', () => cancelAnimationFrame(frame));
  new ResizeObserver(() => { if (painting.open) look(input.value/1000); }).observe(stage);
  $('#straight').onclick = () => turn(0);
  $('#angle').onclick = () => turn(1);
  input.oninput = () => { cancelAnimationFrame(frame); look(input.value / 1000); };
  input.onkeydown = event => {
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    cancelAnimationFrame(frame);
    look(input.value / 1000 + (['ArrowLeft','ArrowDown'].includes(event.key) ? -.025 : .025));
  };
  stage.onpointerdown = e => {
    if (e.isPrimary && e.button === 0) {
      cancelAnimationFrame(frame);
      stage.setPointerCapture(e.pointerId);
      drag = { x:e.clientX, from:input.value/1000 };
    }
  };
  stage.onpointermove = e => {
    if (drag && stage.hasPointerCapture(e.pointerId))
      look(drag.from + (e.clientX - drag.x) / (stage.clientWidth * .62));
  };
  stage.onlostpointercapture = () => { drag = null; };

  // Search is local, including reviews, reading-list entries and photographs.
  // Tool ablations as reported in the NeurIPS poster. Rows are ordered
  // by model, prompt, then 0/3/4/7 tools, all in the same budget scenario.
  const tools = [
    [[0,3,59,48],[49,69,91,87]],
    [[0,0,2,0],[40,41,28,27]],
    [[4,0,4,0],[39,16,13,19]]
  ];
  const rows=['No tools','3 tools, no edit_file','4 tools, default','7 tools'].map(name=>{
    const row=document.createElement('div');
    row.innerHTML='<span></span><strong></strong><div><i></i></div>';
    row.querySelector('span').textContent=name;
    $('#rates').append(row);
    return row;
  });
  function rates() {
    const values=tools[$('#model').selectedIndex][$('#prompt').selectedIndex];
    rows.forEach((row,i)=>{
      row.querySelector('strong').textContent=values[i]+'%';
      row.querySelector('i').style.width=values[i]+'%';
    });
    const delta=values[1]-values[2];
    $('#comparison').textContent='Without the spreadsheet editor, the observed rate '+
      (delta ? (delta<0?'fell':'rose')+' from '+values[2]+'% to '+values[1]+'%.' : 'stayed at '+values[1]+'%.');
  }
  $('#model').onchange=$('#prompt').onchange=rates;
  rates();

  const records = [];
  function add(label, kind, action, keywords = '') {
    records.push({ label, kind, action, terms: fold(label+' '+kind+' '+keywords) });
  }
  function fold(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'');
  }
  for(const [name,path,terms] of [
    ['Experience','work.html','about cv roles career research work talks presentations'],
    ['Publications','work.html#research','reports papers ai governance india control'],
    ['Writing','writing.html','all essays poetry threads archive'],
    ['Projects','projects.html','apps tools code experiments'],
    ['Photo gallery','photographs.html','photographs album travel'],
    ['Collections','collections.html','books notes games music movies cinema'],
    ['About me','index.html#about','giving pledge contact']
  ]) add(name,'Page',path,terms);
  for(const [i,[org,title,date,body]] of window.career.roles.entries())
    add(org+' · '+title,'Experience','work.html#role-'+i,date+' '+body);
  for(const [i,[date,city,event,topic]] of window.career.talks.entries())add(event,'Talk','work.html#talk-'+i,city+' '+date+' '+topic);
  for(const [i,project] of (window.builds||[]).entries())add(project.title,'Project','projects.html#build-'+i,project.blurb);
  add('Mackenna’s Gold · 2020 notes','Review',()=>openRoom('film-essay'),'film review old turkey buzzard sholay');
  for(const piece of window.writings||[]){
    const local=window.inPrint.findIndex(p=>p.title===piece.title);
    add(piece.title,piece.kind,local===-1?piece.url:'writing.html#'+(window.inPrint[local].anchor||'poem-'+local),piece.publication+' '+(piece.description||'')+' '+(window.inPrint[local]?.text||''));
  }
  for(const [i,poem] of window.inPrint.entries()) if(!(window.writings||[]).some(w=>w.title===poem.title)) add(poem.title,'Poem','writing.html#'+(poem.anchor||'poem-'+i),'William Hackspeare '+poem.text);
  add('Photographs by city','Globe',()=>openRoom('atlas'),'atlas map travel world');
  document.addEventListener('shelfindex',e=>e.detail.forEach(([label,kind,which,key,terms])=>
    add(label,kind,()=>openRoom('cabinet',{which,key}),terms||'')));
  add('The Ambassadors','Painting',()=>openRoom('painting'),'Holbein 1533 optical illusion anamorphosis');
  add('How tool access affects scheming','Experiment',()=>openRoom('result-study'),'NeurIPS budget misrepresentation Gemini Grok tools');
  add('Book reviews','Library',()=>openRoom('library'));
  add('Reading list','Library',()=>listBook(''));
  add('Photographs','Album',()=>showPhoto(0),'guess the place camera travel');
  for (const a of all('.social a, .feedback')) add(a.textContent.replace('↗','').trim(),'Contact',a.href);
  for (const [i,item] of window.career.research.entries()) {
    add(item.title, 'Research',item.url||'work.html#paper-'+i,[item.kind,item.note,item.cite].join(' '));
  }
  function showPhoto(position) {
    document.dispatchEvent(new CustomEvent('openphoto', {detail:position}));
  }
  document.addEventListener('photoindex',event=>event.detail.forEach((p,i) => {
    add(p.caption,'Photo',()=>showPhoto(i),p.place+' '+p.alt+(p.place==='Jammu and Kashmir'?' J&K JK J K mountain stream Himalayas':''));
  }));
  const authors=window.edition.reviews.map(r=>r.author+' '+r.form+' '+r.review);
  for (const [number, button] of all('.lib-index button').entries()) {
    add(button.textContent, 'Review', ()=>openRoom('library',button.textContent),authors[number]);
  }
  function listBook(title) {
    openRoom('library');
    $('[aria-controls="lib-list"]').click();
    const q = library.querySelector('input[type=search]');
    library.querySelector('.lib-filters select').selectedIndex = 0;
    q.value=title;
    q.dispatchEvent(new Event('input'));
  }
  for (const row of all('#lib-list li')) {
    const title = row.querySelector('cite').textContent;
    const author = row.querySelector('span').textContent;
    add(title,'Reading list',()=>listBook(title),author+' '+row.parentElement.previousElementSibling.textContent);
  }

  let current = -1;
  const results = $('.findings');
  function render() {
    const parts = fold(field.value).trim().split(/\s+/);
    results.replaceChildren();
    const matches=records.filter(r=>parts.every(s=>r.terms.includes(s)));
    if (parts[0]) {
      const phrase=parts.join(' ');
      const priority = r => {
        const title=fold(r.label);
        if(title===phrase || (r.kind==='Review' && title.endsWith(' of '+phrase))) return 0;
        if(title.startsWith(phrase)) return 1;
        if(title.includes(phrase)) return 2;
        return parts.every(s=>title.includes(s)) ? 3 : r.kind==='Section' ? 5 : 4;
      };
      matches.sort((a,b)=>priority(a)-priority(b));
    }
    for (const r of matches) {
      const link = document.createElement(typeof r.action === 'string' ? 'a' : 'button');
      if (typeof r.action === 'string') link.href = r.action;
      link.addEventListener('click', () => {
        finder.close();
        if (typeof r.action === 'function') r.action();
      });
      const kind = document.createElement('span');
      kind.className = 'kind';
      kind.textContent = r.kind;
      link.append(document.createTextNode(r.label),kind);
      results.append(link);
    }
    if (!results.childElementCount) results.textContent = 'No matches.';
    current = -1;
    results.scrollTop=0;
  }
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $('kbd').textContent = '⌘ K';
  document.addEventListener('keydown', e => {
    if ((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k' && !$('dialog[open]')) {
      e.preventDefault();
      openRoom('index');
    }
  });
  finder.addEventListener('roomopen',()=>{field.value='';render();field.focus();});
  field.oninput = render;
  field.onkeydown = event => {
    const links = results.children;
    if (!links.length) return;
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      links[Math.max(0,current)].click();
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    links[current]?.classList.remove('current');
    current = (current + links.length + (event.key==='ArrowDown' ? 1 : current===-1 ? 0 : -1)) % links.length;
    links[current].classList.add('current');
    links[current].scrollIntoView({block:'nearest',behavior:'instant'});
  };
})();
