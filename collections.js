(() => {
  'use strict';
  const $=s=>document.querySelector(s);
  const cabinet=$('#cabinet');
  if (!cabinet?.showModal) return;
  const panel=$('#exhibit');
  const sets=window.shelves;
  const groups=['albums','recent','games','books'];
  const coverSrc=name=>/^(?:albums|recent|games|books)[1-9]$/.test(name)?'covers/'+name+'.webp':'';
  const twitter='https://x.com/Will_Hackspeare/status/';
  const filmBase='https://letterboxd.com/';
  const films=[
    ['Dr. Strangelove','1964','dr-strangelove-or-how-i-learned-to-stop-worrying-and-love-the-bomb','Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb'],
    ['The Princess Bride','1987','the-princess-bride'],
    ['Monty Python and the Holy Grail','1975','monty-python-and-the-holy-grail'],
    ['Mackenna’s Gold','1969','mackennas-gold']
  ];
  const emblems=[
  "<circle cx=\"42\" cy=\"32\" r=\"4\" fill=\"currentColor\"/><g><ellipse id=\"orbit\" cx=\"42\" cy=\"32\" rx=\"34\" ry=\"11\"/><use href=\"#orbit\" transform=\"rotate(60 42 32)\"/><use href=\"#orbit\" transform=\"rotate(120 42 32)\"/></g>",
  "<path d=\"m17 8 7 3 41 40-4 3-41-41zM67 8l-7 3-41 40 4 3 41-41zM9 40q14 0 17 16M75 40Q61 40 58 56M12 58l8-8m52 8-8-8\"/><path d=\"M42 12q-8-9-10-1t10 14q12-6 10-14t-10 1\" fill=\"currentColor\"/>",
  "<path d=\"M23 10h38q-1 22-17 26v12l13 6v2H27v-2l13-6V36Q24 32 23 10Zm1 6h36M23 12H13q0 16 18 17M61 12h10Q71 28 53 29M39 41h6\"/><path d=\"m42 20 3 4-3 4-3-4z\" fill=\"currentColor\"/>",
  "<path d=\"M4 52h76M3 46l13-4 4-12h3l1-7h12l3 17 7 2 9-4 1-8h10l3 13 12 3M24 46h12m-9-5 2-13m33 5 1 9M6 56h72\"/><circle cx=\"51\" cy=\"17\" r=\"9\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M7 17h10m50 2h9M12 12h13M48 26l-5 11\"/>"
];
  const {notes,ratings}=window.edition;
  const months=Object.keys(window.listening);
  const monthLabel=(key,format='long')=>new Date(key+'-15').toLocaleDateString('en-GB',{month:format,year:'numeric',timeZone:'UTC'});
  const date=iso=>new Date(iso+'T12:00:00Z').toLocaleDateString('en-GB',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
  const pad=n=>String(n).padStart(2,'0');
  const str=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const buttons=[...cabinet.querySelectorAll('[data-view]')];
  let reviewOrigin;
  function openReview(trigger,room,title) {
    // The hidden cabinet retains its filters, selection and expanded notes.
    reviewOrigin={trigger,top:cabinet.scrollTop};
    cabinet.close();
    document.dispatchEvent(new CustomEvent('study-open',{detail:[room,title]}));
  }
  function choose(button,on) {button.setAttribute('aria-pressed',String(on));}
  function nav(text,url) {if(!/^https:\/\/[a-z0-9.\-]+\/[a-z0-9_./-]+$/i.test(url))return '';return '<a class="source" href="'+url+'" target="_blank" rel="noopener noreferrer">'+text+' ↗</a>';}
  const reference=(id,day,label=day)=>/^\d{1,22}$/.test(id)?nav(str(label),twitter+id):day?'<span class="source">'+str(day)+'</span>':'';
  const stars=n=>'★'.repeat(Math.floor(n))+(n%1?'½':'');
  const ratingFor=slug=>ratings.find(row=>row[3]===slug)?.[2];
  const filmURL=slug=>/^[a-z0-9-]+$/.test(slug)?filmBase+'film/'+slug+'/':filmBase+'willhsp/films/';
  function cinema(start) {
    panel.innerHTML=`<div class="cinema">
      <div class="cinema-head"><div><div class="kind">Four favourites</div><h3>The power of Lumière compels you!</h3></div>
        ${nav('Letterboxd',filmBase+'willhsp/')}</div>
      <div class="screenings">${films.map(([title,year,slug,long],i)=>`
        <a href="${filmBase}film/${slug}/" aria-label="${long||title}, ${year} on Letterboxd" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 84 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${emblems[i]}</svg>
          <span>${title}</span><small>${year} <b aria-label="${ratingFor(slug)} out of five">${stars(ratingFor(slug))}</b> ↗</small>
        </a>`).join('')}</div>
      <button class="gold-link"><span>Why Mackenna’s Gold?</span> Six notes from May 2020 →</button>
      <div class="film-bottom">
        <div class="film-column">
          <div class="kind">From the stalls</div>
          <div class="short-take"></div>
          <div class="turn-page"><button aria-label="Previous film note">←</button><span></span><button aria-label="Next film note">→</button></div>
        </div>
        <div class="film-catalogue">
          <div class="rating-head"><strong>${ratings.length} ratings</strong><select aria-label="Sort films"><option>Stars</option><option>Newest</option><option>Oldest</option><option>Title</option></select></div>
          <div class="film-roll" role="region" aria-label="My ratings" tabindex="0"></div>
          ${nav('My films on Letterboxd',filmBase+'willhsp/films/')}
        </div>
      </div>
    </div>`;
    $('.gold-link').onclick=e=>openReview(e.currentTarget,'film-essay');
    const cuts=notes.filter(n=>n[1]==='Films').sort((a,b)=>Number(b[4]==='1986495949846552742')-Number(a[4]==='1986495949846552742'));
    let at=0;
    function take(to){
      if(!cuts.length){$('.film-column').hidden=true;return;}
      at=(to+cuts.length)%cuts.length;
      const [title,,day,quote,id]=cuts[at];
      $('.short-take').innerHTML='<h4>'+str(title)+'</h4><blockquote>'+str(quote)+'</blockquote>'+reference(id,date(day));
      $('.turn-page span').textContent=(at+1)+' / '+cuts.length;
    }
    take(0);
    $('.turn-page button:first-child').onclick=()=>take(at-1);
    $('.turn-page button:last-child').onclick=()=>take(at+1);
    const roll=$('.film-roll');
    const sort=$('.rating-head select');
    function rebuild(){
      const rows=[...ratings].sort([(a,b)=>b[2]-a[2]||b[1]-a[1],(a,b)=>b[1]-a[1],(a,b)=>a[1]-b[1],(a,b)=>a[0].localeCompare(b[0])][sort.selectedIndex]);
      roll.replaceChildren();
      for(const item of rows){
        const [title,year,score,slug]=item;
        const a=document.createElement('a');
        if(slug){a.href=filmURL(slug);a.rel='noopener noreferrer';a.target='_blank';}
        a.setAttribute('aria-label',title+', '+year+', '+score+' out of 5');
        a.innerHTML='<span>'+str(title)+'</span><small>'+Number(year)+'</small><b>'+stars(score)+'</b>';
        if(ratings[start]===item) a.setAttribute('aria-current','true');
        roll.append(a);
      }
      const entry=roll.querySelector('[aria-current]');
      roll.scrollTop=entry?entry.offsetTop-roll.clientHeight/2+entry.offsetHeight/2:0;
      if(entry) requestAnimationFrame(()=>entry.scrollIntoView({block:'nearest',behavior:'instant'}));
    }
    sort.onchange=rebuild;
    rebuild();
  }

  function listening(key=months.length-1){
    panel.innerHTML=`<div class="listening">
      <div class="turntable"><div class="vinyl" aria-hidden="true"><div></div></div>
        <div class="kind">YouTube Music</div><h3>On repeat</h3>
        <div class="months" role="group" aria-label="Listening month"></div>
        <button class="more albums-back">Back to the albums →</button>
      </div>
      <div class="sleeve"><div class="tracks" aria-live="polite"></div>
        <p class="source-note">The three most frequent entries each month, including ties. History can include partial plays. Open a track to listen on YouTube Music.</p>
        <p class="soundtrack">On the soundtrack to <i>Rockstar</i></p>
        <blockquote>“It blends ballads, Gujarati folk, Sufi music, and gypsy notes from Czech traditions into something that sounds like no other Hindi film album.”</blockquote>
        ${nav('Machine Yearning','https://www.thenextfrontier.blog/p/machine-yearning')}
      </div>
    </div>`;
    $('.albums-back').onclick=()=>view('albums',0,true);
    function spin(i){
      const k=months[i];
      const tint=['#a64825','#77302f','#365963','#78602f','#203f30','#982f24','#654963','#245563'][i%8];
      $('.vinyl').style.setProperty('--label',tint);
      $('.vinyl>div').textContent=monthLabel(k,'short');
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        $('.vinyl').animate([{transform:'rotate(-95deg)'},{transform:'rotate(0deg)'}],{duration:600,easing:'ease-out'});
      [...$('.months').children].forEach((b,j)=>choose(b,i===j));
      $('.tracks').innerHTML='<h3>'+monthLabel(k)+'</h3>'+window.listening[k].map(([title,name,count,video])=>
        '<a href="https://music.youtube.com/watch?v='+encodeURIComponent(video)+'" target="_blank" rel="noopener noreferrer"><span>'+str(title)+' <small>'+str(name==='Release'?'Live recording':name)+'</small></span><b>'+count+'× ↗</b></a>').join('');
    }
    months.forEach((k,i)=>{
      const b=document.createElement('button');
      b.textContent=monthLabel(k,'short').split(' ')[0];
      b.title=monthLabel(k); b.setAttribute('aria-label',b.title);
      b.onclick=()=>spin(i);
      $('.months').append(b);
    });
    spin(key);
  }

  const captions=sets.captions;
  const overlap=sets.albums.filter(([t,who])=>sets.recent.some(([other,artist])=>t===other&&who===artist)).map(([t])=>'<i>'+str(t)+'</i>');
  const shared=overlap.length?'<p class="overlap">'+new Intl.ListFormat('en-GB',{type:'conjunction'}).format(overlap)+(overlap.length===1?' is':' are')+' on both lists.</p>':'';
  // The preview follows the selected covers, even after the lists are reordered.
  for(const group of ['albums','books','games']){
    const link=$('.exhibit-link[data-item="'+group+'"]');
    if(!link)continue;
    const choices={albums:[1,5,8],books:[1,5,7],games:[1,4,3]}[group];
    const options=[...new Set([...choices,...sets[group].map((_,i)=>i)])].map(i=>coverSrc(sets[group][i][2])).filter(Boolean);
    link.querySelectorAll('.sample img').forEach((img,i)=>{if(options[i])img.src=options[i];else img.remove();});
    if(!options.length)link.querySelector('.sample').textContent=sets[group][0][0];
    if(group==='games'){
      const titles=sets.games.map(row=>row[0]);
      if(!titles.includes('Rise of Nations: Thrones & Patriots')||!titles.includes('Grand Theft Auto: Vice City'))
        link.querySelector('p').textContent='From '+titles[4]+' to '+titles[1]+'.';
    }
  }
  // Reading and listening histories are two different sorts of list.
  function grid(kind,start) {
    const music=kind==='albums'||kind==='recent';
    panel.innerHTML=`<div class="selection">
      <div class="record-intro"><div class="kind"></div><h3></h3>
        ${music?`<div class="eras" role="group" aria-label="Music selection"><button>Growing up</button><button>2024 to 2026</button><button>On repeat ↗</button></div>`:''}
        <div class="chosen" aria-live="polite" aria-atomic="true"></div>
        <div class="remark"></div>
        ${kind==='books'?'<button class="more to-reviews">Read my book reviews →</button>':''}
        <button class="more related"></button>
      </div>
      <div class="nine" role="group"></div></div>`;
    const wall=$('.nine');
    const intro=$('.record-intro');
    const eras=[...panel.querySelectorAll('.eras button')];
    function fill(which,selected) {
      const group=sets[which];
      const [heading,quote,id,day]=captions[which];
      const focus=which==='recent'||which==='listening'?'albums':which;
      wall.dataset.set=focus;
      wall.setAttribute('aria-label','Nine '+focus);
      intro.querySelector('h3').textContent=heading;
      intro.querySelector('.kind').textContent='Nine '+focus;
      eras.forEach((b,i)=>choose(b,i===(which==='albums'?0:1)));
      $('.remark').innerHTML=(music?shared:'')+(quote?'<blockquote>'+str(quote)+'</blockquote>':'')+reference(id,day?date(day):'');
      wall.replaceChildren();
      function pick(i){
        const [title,extra]=group[i];
        $('.chosen').innerHTML='<span>'+pad(i+1)+'</span><div><strong>'+str(title)+'</strong>'+(extra?'<small>'+str(extra)+'</small>':'')+'</div>';
        [...wall.children].forEach((b,j)=>choose(b,i===j));
      }
      group.forEach(([title,by,cover],i)=>{
        const b=document.createElement('button');
        b.type='button';
        b.setAttribute('aria-label',[title,by].filter(Boolean).join(', '));
        b.title=title;
        const fallback=()=>{b.textContent=title.length>44?title.slice(0,43)+'…':title;b.style.overflow='hidden';b.style.overflowWrap='anywhere';};
        const src=coverSrc(cover);
        if(src){
          const img=new Image();
          img.alt='';
          img.onerror=fallback;
          img.src=src;
          b.append(img);
        }else fallback();
        b.onclick=()=>pick(i);
        wall.append(b);
      });
      wall.onkeydown=e=>{
        const delta={ArrowUp:-3,ArrowDown:3,ArrowLeft:-1,ArrowRight:1}[e.key];
        if(!delta) return;
        e.preventDefault();
        const i=([...wall.children].indexOf(e.target)+delta+9)%9;
        pick(i);wall.children[i].focus();
      };
      pick(selected??(which==='games'?4:0));
    }
    eras.forEach((b,i)=>b.onclick=()=>i===2?view('listening',undefined,true):fill(i?'recent':'albums'));
    if(kind==='books') $('.to-reviews').onclick=e=>openReview(e.currentTarget,'library');
    $('.related').textContent=music?'Music notes →':kind==='games'?'From a tabletop game →':'Notes on books →';
    const related=notes.findIndex(n=>n[1]===(music?'Music':kind==='games'?'Games':'Books'));
    $('.related').hidden=related<0;
    $('.related').onclick=()=>view('notes',related,true);
    fill(kind,start);
  }

  function notebook(first) {
    panel.innerHTML=`<div class="notebook"><div class="topics" role="group" aria-label="Filter notes"></div>
      <div class="note-sheet"><div class="leaf" aria-live="polite"></div>
       <div class="turn-page"><button aria-label="Previous note">←</button><span></span><button aria-label="Next note">→</button><button class="mix">Shuffle</button></div></div></div>`;
    const tags=['All',...new Set(notes.map(n=>n[1]))];
    const topics=$('.topics');
    let subset=notes, index=0;
    function read(which){
      index=(which+subset.length)%subset.length;
      const [title,tag,day,quote,id]=subset[index];
      const content='<blockquote>'+str(quote)+'</blockquote>';
      $('.leaf').innerHTML='<div class="kind">'+str(tag)+' · '+date(day)+'</div><h3>'+str(title)+'</h3>'+(id==='2114710211084623991'?'<details><summary>On the ending · spoilers</summary>'+content+'</details>':content)+
       (id?reference(id,date(day),(id==='1957817113722122457'?'Excerpt · ':'')+'Original post'):'');
      const review=id&&window.edition.reviews.find(r=>r.post===id||r.first===id);
      if(review){
        const more=document.createElement('button');
        more.className='more linked-note';
        more.textContent='Open in the library →';
        more.onclick=()=>openReview(more,'library',review.title);
        $('.leaf').append(more);
      }
      $('.turn-page span').textContent=(index+1)+' / '+subset.length;
      panel.querySelectorAll('.turn-page button').forEach(b=>b.disabled=subset.length<2);
    }
    tags.forEach((tag,i)=>{
      const b=document.createElement('button');
      b.textContent=tag;
      b.onclick=()=>{
        [...topics.children].forEach(btn=>choose(btn,btn===b));
        subset=i?notes.filter(n=>n[1]===tag):notes;
        read(0);
      };
      choose(b,!i);topics.append(b);
    });
    $('.turn-page button:first-child').onclick=()=>read(index-1);
    $('.turn-page span+button').onclick=()=>read(index+1);
    $('.mix').onclick=()=>read(index+1+Math.floor(Math.random()*(subset.length-1)));
    read(first>=0&&first<notes.length?first:0);
  }
  function view(which='films',key,focus=false){
    buttons.forEach(b=>choose(b,b.dataset.view===(which==='recent'||which==='listening'?'albums':which)));
    if(which==='films') cinema(key);
    else if(which==='listening') listening(key);
    else if(which==='notes') notebook(key);
    else grid(which,key);
    cabinet.scrollTop=0;
    if(focus) cabinet.querySelector('.switch [aria-pressed=true]').focus({preventScroll:true});
  }
  cabinet.addEventListener('roomopen',e=>{
    const choice=e.detail;
    if(choice?.restore && reviewOrigin?.trigger.isConnected){
      cabinet.scrollTop=reviewOrigin.top;
      reviewOrigin.trigger.focus({preventScroll:true});
      return;
    }
    reviewOrigin=null;
    if(choice==='influences'||choice==='intro'){
      const post=choice==='intro'?'2080791091159421107':'2005859881618722818';
      view('notes',notes.findIndex(n=>n[4]===post));
      return;
    }
    view(typeof choice==='string'?choice:choice?.which,choice?.key);
  });
  buttons.forEach(b=>b.onclick=()=>view(b.dataset.view));
  const records=[];
  for(const kind of groups) sets[kind].forEach(([name,by],i)=>{
    records.push([name,kind==='books'?'Book':kind==='games'?'Game':'Album',kind,i,by]);
  });
  ratings.forEach(([name,year,score,slug],i)=>records.push([name,'Film','films',i,slug.replaceAll('-',' ')+' '+year+' '+score+' Letterboxd cinema']));
  records.push(['On repeat','Music','listening',months.length-1,'monthly YouTube Music']);
  months.forEach((k,i)=>window.listening[k].forEach(([title,name])=>records.push([title+' · '+monthLabel(k,'short'),'Track','listening',i,name])));
  notes.forEach(([title,tag,,q],i)=>records.push([title,'Note','notes',i,tag+' '+q]));
  document.dispatchEvent(new CustomEvent('shelfindex',{detail:records}));
  const host=$('.dispatch');
  if(!host)return;
  const destination=location.hash.match(/^#show-(books|games|albums|recent|notes)(?:-(\d{1,4}))?$/);
  if(destination){
    const which=destination[1];
    const key=which==='notes'?Number(destination[2]||0):undefined;
    document.dispatchEvent(new CustomEvent('study-open',{detail:['cabinet',{which,key}]}));
  }
  const influences=$('[data-item="influences"]');
  if(influences){
    const note=notes.find(n=>n[4]==='2005859881618722818');
    if(note)influences.textContent=note[0];else influences.remove();
  }
  const order=notes.map((note,index)=>note[4]==='2114710211084623991'?-1:index).filter(i=>i>=0);
  if(!order.length){host.hidden=true;return;}
  let n=0;
  function excerpt(){
    const [,,day,line,id]=notes[order[n]];
    host.innerHTML='<blockquote>'+str(line)+'</blockquote><div>'+reference(id,date(day))+'<button class="more">Browse notes</button><button aria-label="Another note" title="Another note">→</button></div>';
    if(order.length<2)host.querySelector('button:last-child').hidden=true;
    host.querySelector('.more').onclick=()=>{ document.dispatchEvent(new CustomEvent('study-open',{detail:['cabinet',{which:'notes',key:order[n]}]})); };
    host.querySelector('button:last-child').onclick=()=>{n=(n+1)%order.length;excerpt();host.querySelector('button:last-child').focus({preventScroll:true});};
  }
  if($('.aside-run'))$('.aside-run').hidden=false;
  excerpt();
})();
