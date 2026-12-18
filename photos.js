(() => {
  'use strict';

  // Only visually identifiable landmarks enter the quiz. The album also
  // has subjects for which a town or a capture date is uncertain.
  const photos = (window.albumAdditions||[]).map(([id, place, label, date, alt]) => ({id, caption: [label,date].filter(Boolean).join(' · '), src: 'photos/' + id + '.jpg', thumb: 'small/' + id + '.webp', place, label, date, alt}));

  const sources={
    jaipur_hawa:'https://www.tourism.rajasthan.gov.in/jaipur.html',
    paris_eiffel:'https://www.toureiffel.paris/en/the-monument/universal-exhibition',
    helsinki_cathedral:'https://helsingintuomiokirkko.fi/en/index/historyofthecathedral.html',
    prague_clock:'https://prague.eu/en/objevujte/old-town-hall-with-astronomical-clock-staromestska-radnice-s-orlojem/',
    barcelona_passion:'https://sagradafamilia.org/documents/20142/1693659/SF_Booklet_07_20260227_digital_AF.pdf/e90939fd-d839-84dd-e6fb-d978903421f6#page=3',
    "nyhavn": "https://www.visitcopenhagen.com/copenhagen/planning/nyhavn-gdk474735",
    "aerial_london": "https://www.towerbridge.org.uk/uploads/Learning/Learning-resources_worksheet_Design-a-bridge.pdf?v=1761060429#page=4",
    "stephansdom": "https://www.wien.info/en/see-do/sights-from-a-to-z/st-stephens-cathedral-359690",
    "conciergerie_clock": "https://www.paris-conciergerie.fr/enseignants/ressources-pedagogiques/documents/livret-facile-a-lire-et-a-comprendre-falc-conciergerie#page=10",
    "taj_reflection": "https://whc.unesco.org/en/list/252",
    "qutub_minar": "https://www.delhitourism.gov.in/aboutus/quila_rai_pithora.html",
    "winged_victory": "https://www.louvre.fr/en/explore/the-palace/a-stairway-to-victory"
};
  // The clues and their sources are specific to these cities. If a frame is
  // reclassified, leave it in the gallery and retire the outdated question.
  const verifiedCity={
    jaipur_hawa:'Jaipur',paris_eiffel:'Paris',helsinki_cathedral:'Helsinki',
    prague_clock:'Prague',barcelona_passion:'Barcelona',nyhavn:'Copenhagen',
    aerial_london:'London',stephansdom:'Vienna',conciergerie_clock:'Paris',
    taj_reflection:'Agra',qutub_minar:'Delhi',winged_victory:'Paris'
  };
  const clues = {
    jaipur_hawa:['Udaipur','Delhi','Jodhpur','The palace takes its name from the wind.'],
    paris_eiffel:['Lyon','Brussels','London','This tower went up for a world fair in 1889.'],
    helsinki_cathedral:['Stockholm','Tallinn','Oslo','The cathedral overlooks Senate Square.'],
    prague_clock:['Vienna','Kraków','Munich','Twelve apostles appear above the dial every hour during the day.'],
    barcelona_passion:['Valencia','Milan','Seville','Each of the four bell towers on this façade is dedicated to an apostle.'],
    nyhavn: ['Amsterdam', 'Bergen', 'Stockholm', 'Hans Christian Andersen lived in several houses on this canal.'],
    aerial_london: ['Hamburg', 'Antwerp', 'Rotterdam', 'The neighbouring fortress gave the bridge its name.'],
    stephansdom: ['Munich', 'Prague', 'Budapest', 'The tiles on the roof include a double-headed eagle.'],
    conciergerie_clock: ['Brussels', 'Lyon', 'Prague', 'This clock stands on an island in the Seine.'],
    taj_reflection: ['Delhi', 'Lahore', 'Hyderabad', 'Shah Jahan had this mausoleum built on the banks of the Yamuna.'],
    qutub_minar: ['Jaipur', 'Lahore', 'Hyderabad', 'The Mehrauli complex also has a famous iron pillar.'],
    winged_victory: ['London', 'Rome', 'Athens', 'The statue is from Samothrace. Here it stands on the Daru staircase.']
  };
  const $ = selector => document.querySelector(selector);
  const dialog = $('#viewer');
  if (typeof dialog.showModal !== 'function') return;
  const album = $('.album');
  const game = $('.game');
  const photo = $('#full');
  const question = $('#question');
  const choices = $('#choices');
  const result = $('#result');
  const advance = $('#advance');
  const deck = [];
  let index = 0;
  const all=photos.map((_,i)=>i);
  let sequence=all;
  const tray=$('.thumbnails');
  function setSequence(list){
    if(sequence===list && tray.childElementCount) return;
    sequence=list;
    tray.replaceChildren(...sequence.map(i=>{
      const button=document.createElement('button');
      const thumb=new Image();
      thumb.loading='lazy';thumb.src=photos[i].thumb;thumb.alt=photos[i].caption;
      button.append(thumb);button.onclick=()=>select(i);return button;
    }));
  }
  let round = 0;
  let score = 0;

  let generation = 0;
  const status = $('#photo-status');
  const retry = $('#retry');
  function display(image, item, ready) {
    const token = ++generation;
    const next = new Image();
    image.style.visibility='hidden';
    image.alt='';
    status.hidden=false;
    status.querySelector('span').textContent='Loading photograph…';
    retry.hidden=true;
    const current=()=>dialog.open && token===generation;
    const fail=()=>{
      if (!current()) return;
      status.querySelector('span').textContent='This photograph couldn’t load.';
      retry.hidden=false;
      retry.onclick=()=>display(image,item,ready);
    };
    next.onerror=fail;
    next.onload=async()=>{
      try {
        if (next.decode) await next.decode();
        if (!current()) return;
        image.src=next.src;
        if (image.decode) await image.decode();
      } catch { fail(); return; }
      if (!current()) return;
      image.alt=item.alt;
      image.style.visibility='';
      status.hidden=true;
      if(ready) ready();
    };
    next.src=item.src;
  }
  dialog.addEventListener('close',()=>{ if(!dialog.open) generation++; });

  function select(value) {
    index = (value + photos.length) % photos.length;
    const item = photos[index];
    if($('#cover')) {
    $('#cover').src = item.thumb;
    $('#cover').alt = item.alt;
    $('.front').href = item.src;
    $('.front').setAttribute('aria-label', 'View photograph, ' + item.caption);
    $('#label').textContent = item.label.length>24 ? item.place : item.label;

    }
    const pos=sequence.indexOf(index);
    for (const counter of document.querySelectorAll('.count')) {
      counter.textContent = (pos + 1) + ' / ' + sequence.length;
    }
    if (!dialog.open || album.hidden) return;
    display(photo, item);
    $('.album-caption').textContent = item.caption;
    const frame=tray.children[pos];
    if(!frame)return;
    [...tray.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===pos)));
    tray.scrollLeft=frame.offsetLeft-(tray.clientWidth-frame.offsetWidth)/2;
    for(const b of dialog.querySelectorAll('.pager button')) b.disabled=sequence.length===1;
  }

  function step(direction) {
    const pos=sequence.indexOf(index);
    select(sequence[(pos+direction+sequence.length)%sequence.length]);
    if (!$(".front") || dialog.open || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $('.front').animate([
      { transform: 'translateX(' + direction * 6 + '%) rotate(' + direction * 8 + 'deg)' },
      { transform: 'rotate(6deg)' }
    ], { duration: 240, easing: 'ease-out' });
  }

  // Leave vertical scrolling and pinch-to-zoom to the browser.
  for (const surface of [$('.front'), photo].filter(Boolean)) {
    let origin;
    surface.addEventListener('touchstart', event => {
      origin = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    surface.addEventListener('touchend', event => {
      if (!origin || (dialog.open && album.hidden)) return;
      const end = event.changedTouches[0];
      const x = end.clientX - origin.clientX;
      const y = end.clientY - origin.clientY;
      origin = null;
      if (Math.abs(x) < 45 || Math.abs(x) < Math.abs(y) * 1.5) return;
      if (event.cancelable) event.preventDefault();
      step(x < 0 ? 1 : -1);
    }, { passive: false });
  }

  function browse(event) {
    event.preventDefault();
    const returning = dialog.open;
    if(!tray.childElementCount || !sequence.includes(index))setSequence(all);
    album.hidden = false;
    game.hidden = true;
    $('#viewer-title').textContent = 'Photographs';
    if (!returning) {
      dialog.showModal();
      dialog.dispatchEvent(new Event('albumopen'));
    }
    select(index);
    if (returning) $('.album .next').focus({preventScroll: true});
    dialog.scrollTop = 0;
  }

  function shuffled(items) {
    const list = [...items];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function start() {
    album.hidden = true;
    game.hidden = false;
    $('#viewer-title').textContent = 'Guess the place';
    if (!dialog.open){dialog.showModal();dialog.dispatchEvent(new Event('albumopen'));}
    score = 0;
    round = 0;
    deck.length = 0;
    const seen = new Set([photos[index].place]);
    for (const item of shuffled(photos)) {
      if (!clues[item.id] || seen.has(item.place) || verifiedCity[item.id]!==item.place) continue;
      deck.push(item);
      seen.add(item.place);
      if (deck.length === 5) break;
    }
    if (!deck.length) {
      $('#progress').textContent='No more questions';
      question.textContent='There are no other landmarks to guess yet.';
      choices.replaceChildren();
      result.textContent='';
      $('#hint').hidden=advance.hidden=true;
      return;
    }
    ask();
  }

  function ask() {
    const item = deck[round];
    $('#progress').textContent = 'Photograph ' + (round + 1) + ' of ' + deck.length + ' · Score ' + score;
    question.textContent = 'Which city is shown?';
    question.setAttribute('aria-describedby', 'progress full');
    choices.replaceChildren();
    result.textContent = '';
    advance.hidden = true;
    const hint=$('#hint');
    hint.open=false;
    hint.hidden=true;
    hint.querySelector('span').textContent=clues[item.id][3];
    display(photo,item,()=>{
      for (const name of shuffled([item.place,...clues[item.id].slice(0,3)])) {
        const button = document.createElement('button');
        button.textContent = name;
        button.onclick = () => answer(button, item);
        choices.append(button);
      }
      hint.hidden=false;
      if(document.activeElement===retry) question.focus();
    });
    question.focus({preventScroll: true});
    dialog.scrollTop = 0;
  }

  function answer(button, item) {
    if (button.disabled || item!==deck[round] || !advance.hidden || game.hidden) return;
    const correct = button.textContent === item.place;
    if (correct) score++;
    else button.classList.add('miss');
    for (const option of choices.children) {
      option.disabled = true;
      if (option.textContent === item.place) option.classList.add('hit');
    }
    round++;
    const done = round === deck.length;
    $('#progress').textContent = done ? 'Final score' : 'Photograph ' + round + ' of ' + deck.length + ' · Score ' + score;
    if (done) question.textContent = score + ' out of ' + deck.length;
    result.textContent = (correct ? 'Correct! ' : 'It was ') +
      (item.label.includes(item.place)?'':item.place+' · ')+item.caption;
    const source=document.createElement('a');
    source.href=sources[item.id];
    source.textContent='About this landmark ↗';
    source.target='_blank'; source.rel='noopener noreferrer';
    result.append(source);
    advance.hidden = false;
    advance.textContent = done ? 'Play again' : 'Next photograph →';
    advance.onclick = () => { if(!advance.hidden) { advance.hidden=true; done ? start() : ask(); } };
    advance.focus();
  }

  for (const button of document.querySelectorAll('.next')) button.onclick = () => step(1);
  for (const button of document.querySelectorAll('.prev')) button.onclick = () => step(-1);
  for (const button of document.querySelectorAll('[data-browse]')) button.onclick = e=>{setSequence(all);browse(e)};
  for (const button of document.querySelectorAll('.play')) button.onclick = start;
  $('#return').onclick = browse;
  if($('#gallery'))$('.viewer-actions a').onclick=e=>{e.preventDefault();dialog.close()};
  window.studyPhotos=photos;
  const strip=$('.filmstrip');
  if(strip){
  // The two walks are curated sequences. Newly added photos, removals, and
  // location corrections must not reshuffle them by shifting array indices.
  const rolls={
    Barcelona:'roof gatehouse portico mosaic spire garden passion fruit doves',
    Prague:'towers wheel moon river castle clock tyn'
  };
  const shotsFor=city=>(rolls[city]||'').split(' ').map(suffix=>
    photos.find(p=>p.place===city && p.id===city.toLowerCase()+'_'+suffix)).filter(Boolean);
  const walks=[...document.querySelectorAll('[data-walk]')].filter(button=>{
    button.hidden=!shotsFor(button.dataset.walk).length;
    return !button.hidden;
  });
  if(walks.length){
  let walkVisible=!('IntersectionObserver' in window);
  function chooseWalk(choice) {
    walks.forEach(b=>b.setAttribute('aria-pressed',String(choice===b)));
    strip.replaceChildren();
    strip.setAttribute('aria-label',choice.textContent);
    const shots=shotsFor(choice.dataset.walk);
    shots.forEach((item,i)=>{
      const frame=document.createElement('button');
      const thumb=new Image();
      thumb.dataset.src=item.thumb; if(walkVisible) thumb.src=item.thumb; thumb.alt=item.alt; thumb.decoding='async';
      const caption=document.createElement('span');
      caption.textContent=String(i+1).padStart(2,'0')+'  '+item.label.split(', '+item.place)[0].replace('Sagrada Família, ','').replace('Park Güell, ','');
      frame.append(thumb,caption);
      frame.onclick=()=>document.dispatchEvent(new CustomEvent('openphoto',{detail:photos.indexOf(item)}));
      strip.append(frame);
    });
    strip.scrollLeft=0;
    $('.roll-date').textContent=[shots[0].date,shots.length+(shots.length===1?' frame':' frames')].filter(Boolean).join(' · ');
    $('.roll-info').textContent=choice.dataset.walk==='Barcelona'?'From the roof of Casa Batlló to Park Güell, then back down to the Sagrada Família.':'Along the Vltava, across the bridge, and into the Old Town.';
    arrows();
  }
  function arrows(){
    $('.walk-prev').disabled=strip.scrollLeft<=2;
    $('.walk-next').disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2;
  }
  strip.onscroll=arrows;
  new ResizeObserver(arrows).observe(strip);
  for(const b of walks) b.onclick=()=>chooseWalk(b);
  for(const b of document.querySelectorAll('.walk-nav button')) b.onclick=()=>strip.scrollBy({
    left:(b.matches('.walk-next')?1:-1)*Math.max(1,Math.floor(strip.clientWidth/(strip.children[0].offsetWidth+12)))*(strip.children[0].offsetWidth+12),
    behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
  });
  $('.walks').hidden=false;
  chooseWalk(walks[0]);
  if(!walkVisible){
    const observer=new IntersectionObserver(events=>{
      if(!events.some(e=>e.isIntersecting))return;
      observer.disconnect();
      walkVisible=true;
      for (const img of strip.querySelectorAll('img')) img.src=img.dataset.src;
    },{rootMargin:'180px'});
    observer.observe(strip);
  }
  }
  }
  document.dispatchEvent(new CustomEvent('photoindex', {detail: photos}));
  $('#viewer .close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (document.querySelector('dialog.room[open]')) return;
    if (dialog.open ? album.hidden : !$('#photographs')?.contains(document.activeElement)) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });
  select(0);
  document.addEventListener('openphoto', e => {
    const spec=typeof e.detail==='number'?{index:e.detail}:e.detail;
    if(!photos[spec?.index])return;
    setSequence(spec.list?.includes(spec.index)?spec.list:all);
    index=spec.index;
    browse(e);
  });
})();
