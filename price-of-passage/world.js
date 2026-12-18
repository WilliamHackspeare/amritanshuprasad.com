'use strict';
// The same legal outcome can be sustained by different parties.
function eventDescription(event,flags){
  if(event.id==='isthmus'&&event.yes){
    if(!flags.lakes)return 'The United States could pay for the canal on its own. The treaty still guarantees equal passage. Panama keeps control of the banks and appoints the pilots.';
    if(!flags.canal)return 'Independent Louisiana can withhold Gulf cargoes. Mexico and Pacific shippers can divert traffic too. Together they keep the canal open on equal terms without a treaty.';
    return 'Louisiana, Mexico, and Pacific shipping houses demand equal passage in the treaty. Panama keeps control of the banks and appoints the pilots.';
  }
  return event.body;
}
if(typeof document!=='undefined')(()=>{
  'use strict';
  const $=id=>document.getElementById(id);
  function add(host,tag,txt,cls){
    const el=document.createElement(tag);
    if(txt)el.textContent=txt;
    if(cls)el.className=cls;
    host.append(el);
    return el;
  }
  function button(host,text,action){
    const b=add(host,'button',text);
    b.onclick=action;
    return b;
  }

  // The twelve inputs and their first affected events need not share a date.
  const questions={
    hold:{
      place:'Chola expedition', change:'Rajendra leaves no governors in Srivijaya.',
      ask:'What if the Cholas sailed home?',
      main:'In 1025 Rajendra holds ports on both sides of the Strait of Malacca. Harbour dues fund a permanent fleet. Five centuries later, Melaka can still call for reinforcements.',
      other:'The fleet returns with tribute. Merchants still cross the bay. When Portuguese ships arrive, the ruler of Melaka must defend his harbour with local revenues.'
    },
    tarain:{
      place:'Second battle of Tarain',change:'Muhammad of Ghor wins at Tarain.',
      ask:'What if the Ghurids took Delhi?',
      main:'The Ghurids already hold Lahore, once a Ghaznavid base. Prithviraj wins at Tarain in 1192. His successors pay former enemies to defend the passes and eventually share power with them.',
      other:'Muhammad of Ghor wins. His commanders draw their pay from the plains. A Delhi sultanate emerges, and the terms on which Kabul and Lahore defend the frontier change with it.'
    },
    river:{
      place:'The Song dynasty',change:'The Song relief fleet fails.',
      ask:'What if the Mongols conquered the Song?',
      main:'Grain boats reach Xiangyang in time. The truce in 1279 lets the Song survive. Merchants who supplied the river fleet can bargain for licences to trade abroad.',
      other:'The siege succeeds. The last Song fleet falls in 1279. A later court can reunite the plains without the same obligations to shipowners or the same alliance with Korea.'
    },
    pilots:{
      place:'Spanish conquest of Manila',change:'Spain takes Manila as well as Cebu.',
      ask:'How much of the Philippines does Spain colonise?',
      main:'Spain holds a colony at Cebu from 1565. Manila lets the visiting Chinese crews sail for help and holds the harbour. Spain gets a trading anchorage there, while the south retains its rulers.',
      other:'In 1571 the Spaniards win the pilots’ support. They take Manila and collect customs there. In 1826 those receipts let the colony survive the loss of Mexican subsidies. Southern ports still resist.'
    },
    access:{
      place:'Cape route',change:'Confiscations end regular trade around the Cape.',
      ask:'What if Lisbon lost its trade route to Asia?',
      main:'Portuguese merchants can rent warehouses and insure their cargoes. They divide their money between voyages to Asia and sugar estates across the Atlantic.',
      other:'After a series of confiscations, insurers refuse to cover the voyages. Portuguese investors put more money into plantations. Captains sell protection on the East African coast.'
    },
    ports:{
      place:'Swahili coast',change:'One Swahili port refuses to fund the patrol.',
      ask:'What if the Swahili ports could not share a fleet?',
      main:'Kilwa, Zanzibar, and Mombasa tax outgoing cargo to pay for a patrol together. Each town keeps control of its own customs house.',
      other:'One town withdraws. The other two cannot afford the patrol alone. Muscat lends to the towns separately and takes control of some anchorages and customs offices in return.'
    },
    mills:{
      place:'Bengal',change:'Bengal’s shipowners keep the customs revenue.',
      ask:'What if Bengal spent its customs revenue on ships?',
      main:'Bengal agrees to help pay for the navy in exchange for loans to its mines and machine shops. Local engineers repair imported engines, and demand for coal grows.',
      other:'Shipowners keep the money for cargoes and escorts. Bengal still exports cloth but has to buy its engines and machine tools abroad.'
    },
    lakes:{
      place:'Great Lakes',change:'The Great Lakes land agreement collapses.',
      ask:'What if the Great Lakes agreement collapsed?',
      main:'A sale needs the consent of the Indigenous communities whose land is at stake. New York lenders reject claims that those communities could challenge. The government on the Atlantic coast cannot borrow against much of the West.',
      other:'Separate land deals split the alliance between Indigenous councils and St Lawrence merchants. Lenders now accept western land as security. The Atlantic government can borrow enough to bid for the lower Mississippi.'
    },
    rail:{
      place:'Northern Russia',change:'Russia declines to build the northern railway.',
      ask:'What if Russia refused to pay for a second railway?',
      main:'Russia borrows against future grain and timber sales to build a route north of Lake Baikal. It takes decades, but the railway eventually gives Russia its own route to the Pacific.',
      other:'Russia saves the cost of construction by paying to use Chinese tracks. A dispute with China can now interrupt supplies to the Pacific fleet.'
    },
    patrol:{
      place:'Northern Australia',change:'Britain stops paying for patrols off northern Australia.',
      ask:'What if Britain stopped funding Australia’s northern patrol?',
      main:'With British warships protecting their trade and cheap machinery from Bengal, the northern ports can reject southern tariffs and stay outside the southern parliament.',
      other:'The northern ports still have cheap machinery, but they cannot pay to defend the coast. They join the southern customs union and share a federal coastguard.'
    },
    credit:{
      place:'Irrawaddy railway',change:'Lahore limits its railway guarantee.',
      ask:'What if Lahore limited its guarantee on the railway loan?',
      main:'A group of lenders in Lahore guarantees a Bengal loan to the Irrawaddy railway. When the river towns dispute who can collect freight charges, military pensions are at risk.',
      other:'Lahore puts a ceiling on its liability. The railway promoters have to find someone else willing to lend against the disputed river fees.'
    },
    canal:{
      place:'Panama Canal',change:'The neutrality treaty fails at Panama.',
      ask:'What if the Panama Canal had no neutrality treaty?',
      main:'The treaty promises equal passage to competing carriers. The government in Panama controls the banks and appoints the pilots.',
      other:'The canal stays open on equal terms. Independent Louisiana can withhold Gulf cargoes. Mexico and Pacific shippers can divert traffic too. Together they can block an exclusive naval lease.'
    }
  };
  const keys=inputs.slice().sort((a,b)=>a[1]-b[1]).map(([k])=>k);
  const dateOf=k=>inputs.find(row=>row[0]===k)[1];
  const firstEvent=k=>[...standard.values()].find(d=>d.keys.includes('$'+k));
  const dates=[...$('years').options].map(opt=>Number(opt.value));
  const mask=encodeStory;
  const preset=k=>({year:2000,selected:firstEvent(k).id,flags:{...original,[k]:false}});
  const mainStory=()=>({year:2000,selected:'balance',flags:{...original}});

  // Keep old year/event/bit-string links, including links to unchanged events.
  function readLink(){
    const [date,event,bits]=location.hash.slice(1).split('/');
    const year=Number(date);
    if(!Number.isInteger(year)||year<1025||year>2000)return preset('lakes');
    if(!dates.includes(year)){
      const following=[...$('years').options].find(o=>Number(o.value)>year);
      $('years').add(new Option(String(year),String(year)),following||null);
      dates.push(year);
    }
    const flags=decodeStory(bits);
    const selected=standard.get(event)?.year<=year?event:lastEvent(year);
    return {year,selected,flags};
  }
  const lastEvent=year=>[...standard.values()].filter(d=>d.year<=year).at(-1).id;
  let state=readLink();
  const undo=[];
  function update(next){
    if(state.year===next.year&&state.selected===next.selected&&mask(state.flags)===mask(next.flags))return;
    undo.push(state);
    state=next;
    render();
  }
  function start(k){
    $('panel').hidden=true;
    update(preset(k));
    $('advanced').setAttribute('aria-expanded','false');
  }
  function follow(next){
    update(next);
    $('answer').focus();
  }
  function compare(host,main,other,altLabel='In this version'){
    const pair=add(host,'div',null,'pair');
    for(const [label,body,cls] of [['In the main story',main,'base'],[altLabel,other,'alternate']]){
      const col=add(pair,'div',null,cls);
      add(col,'h2',label,'cap');
      add(col,'p',body);
    }
  }
  function detail(host,d){
    host.replaceChildren();
    add(host,'div',d.year+' · '+d.label,'cap');
    add(host,'h3',d.title);
    if(d.yes)add(host,'p',eventDescription(d,state.flags));
    else compare(host,eventDescription(standard.get(d.id),original),d.body);
  }
  // Explain what actually failed in the chosen combination, including when
  // more than one condition could have independently changed the result.
  function consequence(d,story,flags){
    if(d.id==='britain'&&!flags.hold)return [d.title,'The company uses Bengal’s taxes to buy cloth and send profits home. With fewer local loans for Bengal’s machine shops, North Sea engineers keep their lead for longer.'];
    const lost=k=>!story.get(k).yes;
    const reasons=(pairs)=>pairs.filter(([k])=>lost(k)).map(([,text])=>text).join(' ');
    switch(d.id){
      case 'swahili':return [d.title,
        reasons([['access','Confiscations have cut regular trade around the Cape.'],['straits','Company tolls on the routes through Southeast Asia leave less money for a common patrol.']])+' '+d.body];
      case 'west':return [d.title,
        reasons([['africa','Raiding has weakened inland tax collection.'],['egypt','Egyptian canal receipts can no longer back a competing loan.']])+' '+d.body];
      case 'mississippi':return ['The United States buys the lower Mississippi',
        'The Atlantic colonies have formed the United States. Backed by western land, it can promise French creditors more than New Orleans can raise from port fees. The purchase puts the river and the Atlantic ports under one treasury.'];
      case 'usa':return ['The United States can finance a larger fleet',
        'The United States can borrow against customs duties on both the Atlantic and the Gulf. River traffic pays for an inland army. Mexico, the Plains nations, and the Pacific ports still have a say in how far it can expand.'];
      case 'isthmus':return ['One fleet gets priority at Panama',
        'The United States can now afford to finance and defend the canal on its own. With no treaty guaranteeing equal passage, its fleet goes first. Mexico and the Andean ports invest in a rival rail crossing.'];
      case 'balance':return ['Who can challenge the Asian powers?',
        reasons([['usa','The United States has the money to challenge Asian fleets on a scale the coastal republic could never afford.'],['technology','A single market can dictate which equipment shipyards use, giving its suppliers power over Asian buyers.'],['amur','The terms of Russian access to the Pacific change the naval balance.']])+' The story leaves the balance of power open.'];
      case 'britain':return ['North Sea mills keep their lead for longer',
        reasons([['bengal','Bengal has fewer industrial buyers.'],['access','Merchants can no longer insure the eastern voyage.']])+' North Sea mills sell more cloth across the Atlantic and keep their advantage in engines and marine insurance.'];
      case 'egypt':return ['Foreign creditors collect the Suez tolls',
        reasons([['swahili','The Swahili ports can no longer offer Egypt regular escorted sailings.'],['bengal','Bengal has less money to offer Egypt a rival loan.']])+' Egypt depends on a single group of lenders to renew its canal debt. They take the tolls and use them to pay a garrison. Egypt keeps its domestic taxes.'];
      case 'med':return ['Creditors collect harbour revenues on the Bosporus',
        'Russia lacks a second route east, and Egypt has lost its canal tolls. Neither can guarantee an independent court for the straits. Ottoman ministers give creditors control of the harbour to cover the payroll.'];
      case 'pacific':return ['A repair lease becomes an armed customs station',
        reasons([['shipyards','Merchants who finance the Californian squadron press for exclusive repair stations.'],['bengal','Bengal can no longer supply competing tools and credit.']])+' With fewer places to refit, whalers in Aotearoa depend on a single navy. A charter company turns a lease into an armed customs post.'];
      case 'australia':return !lost('pacific')?[d.title,questions.patrol.other]:['The northern ports join the southern federation',
        'With fewer suppliers in the Pacific, the northern ports cannot afford a separate defence budget. They accept southern customs rules and a federal coastguard.'];
      case 'ocean':return ['Cape investors buy inland railways',
        'The copper belt inherits separate railway contracts with incompatible tracks and debts. Cape investors can buy up lines, and the governments along the coast have to bargain separately over freight.'];
      case 'technology':return ['One insurance market can set the standard',
        reasons([['yards','Japan’s yards lose the settlement that kept their workers employed.'],['britain','North Sea firms keep their early industrial advantage.']])+' With fewer competing suppliers, one insurance market can insist on a single set of controls and safety tests for ships.'];
      case 'concert':return ['Fleets offer separate shipping guarantees',
        reasons([['egypt','Egypt no longer controls its canal tolls.'],['isthmus','One navy has priority at Panama.'],['ocean','The East African railways have separate contracts.']])+' Carriers can bypass a common insurance agreement. A shipment may travel under several conflicting guarantees.'];
      case 'bhamo':return ['The train at Bhamo needs a new agreement',
        reasons([['concert','Insurers can no longer promise a joint inquiry.'],['routes','Different terms for river access weaken the precedent for transit permits.'],['irrawaddy','Different lenders backed the railway.'],['zeravshan','Samarkand has its own treaty.']])+' If the flood pumps arrive by train, the commander cannot rely on the main story’s agreement to decide whether to open the wagons.'];
      case 'atlantic':return ['Sugar estates pay for armed ships','Unable to borrow against eastern cargoes, merchants pledge sugar mills and enslaved workers to lenders. The merchants now send their best armed ships to defend the estates.'];
      case 'sugar':return ['Planters gain influence in Lisbon','Money withdrawn from eastern convoys pays for more sugar mills and slave voyages. As the Portuguese treasury grows more dependent on the planters, they gain a stronger claim on its resources.'];
      case 'africa':return ['Plantation credit pays for raids','Merchants advance weapons to commanders who promise to deliver captives. Some rulers can pay for wars with the proceeds. As people flee or fortify their towns, the cost of controlling roads inland rises.'];
      case 'caribbean':return ['The war over slavery lasts longer','Wealthier planters press for a longer campaign against rebel governments. The rebels obtain arms from rival fleets but face an embargo. Some islands secure independence earlier than others.'];
      case 'brazil':return ['Brazil’s northern ports refuse a common loan',
        reasons([['caribbean','The longer war has left the planters in debt.'],['britain','The North Sea’s longer industrial lead gives exporters fewer competing lenders.']])+' Northern ports reject the terms of the loan and secure control over their own tariffs inside Brazil.'];
      default:return [d.title,d.body];
    }
  }
  function render(){
    const {year,selected,flags}=state;
    const v=versionFor(flags);
    const story=v.story;
    const all=[...story.values()];
    const past=all.filter(d=>d.year<=year);
    const changed=past.filter(d=>!d.yes);
    const flipped=keys.filter(k=>!flags[k]);
    const single=flipped.length===1?flipped[0]:null;
    const focus=story.get(selected);
    const count=changed.length+' '+(changed.length===1?'event differs':'events differ')+' by '+year;
    history.replaceState(null,'','#'+year+'/'+selected+'/'+mask(flags));
    setMapLinks(v,year);
    const earth=mapURL(v,'earth',year+'/@'+selected+'/world/'+(v.active?'change':'power')+'//'+selected);
    document.querySelector('#earth-link').href=earth;
    const home=document.querySelector('.atlas-menu a[href^="earth.html"]');
    if(home)home.href=earth;
    const here=document.querySelector('#atlas-banner [aria-current]');
    if(here)here.href=storyURL(v,selected,year);
    document.querySelector('#world-link').href=mapURL(v,'states');
    document.querySelector('#asia-link').href=mapURL(v,'index',[1025,1500,1750,1918,2000].filter(y=>y<=year).at(-1));
    $('question').value=single||'';
    $('question').options[0].textContent=flipped.length>1?'Custom combination':'Choose a question';
    $('years').value=year;
    $('undo').disabled=!undo.length;
    $('reset').disabled=!flipped.length&&year===2000&&selected==='balance';
    $('feedback').textContent=count+'.';
    const notes=$('notes');
    notes.replaceChildren();
    const opening=$('opening');
    opening.replaceChildren();
    const why={
      mills:!flags.hold?'The company takes the surplus before the provincial vote.':null,
      ports:!flags.access||!flags.hold?'The ports already lack the money for a shared patrol.':null,
      patrol:!story.get('pacific').yes?'A naval monopoly has already pushed the northern ports towards federation.':null,
      credit:!flags.tarain?'Kabul sets its own tariffs. Delhi cannot guarantee through rates, so the railway already needs North Sea lenders.':!flags.mills||!flags.hold?'Without the Bengal loan, the railway already needs North Sea lenders.':null,
      canal:flags.lakes?'Independent Louisiana and other shippers can block an exclusive lease even without a treaty.':null
    };
    for(const k of keys){
      const input=$('change-'+k);
      input.checked=!flags[k];
      const later=dateOf(k)>year;
      const hint=later?'After '+year+'.':firstEvent(k).year>year?'First result in '+firstEvent(k).year+'.':why[k];
      $('hint-'+k).textContent=hint||'';
      if(hint&&!flags[k]&&!single)add(notes,'p',questions[k].place+' · '+hint,'note');
    }

    let first=null;
    if(!flipped.length){
      $('where').textContent='Main story · '+focus.year+' · '+focus.label;
      $('title').textContent=focus.title;
      add(opening,'p',eventDescription(focus,original),'standfirst');
      const related=keys.find(k=>!evaluateStory(preset(k).flags).get(selected).yes);
      if(related)button(opening,questions[related].ask,()=>follow(preset(related)));
    }else if(single&&dateOf(single)<=year){
      const q=questions[single];
      $('where').textContent=dateOf(single)+' · '+q.place;
      $('title').textContent=q.ask;
      compare(opening,q.main,q.other,'If this changes');
      const event=firstEvent(single);
      if(event.year===dateOf(single)&&!story.get(event.id).yes)first=event.id;
      if(single==='canal'){
        add(notes,'p','For one navy to take priority, the United States also needs the tax income of the lower Mississippi.');
        button(notes,'Let the Great Lakes agreement collapse too →',()=>follow({...state,flags:{...flags,lakes:false}}));
      }
    }else{
      $('where').textContent='Combined choices · Through '+year;
      $('title').textContent=flipped.length===1?'The decision comes later':'What if several decisions changed?';
      const list=add(opening,'ul',null,'selection');
      for(const k of flipped)add(list,'li',dateOf(k)+' · '+questions[k].change);
    }
    const later=flipped.filter(k=>firstEvent(k).year>year);
    if(year<2000){
      add(notes,'p',later.length?'Some choices first affect events after '+year+'.':'This view ends in '+year+'.','note');
      button(notes,'Continue to 2000 →',()=>follow({...state,year:2000}));
    }

    plotStory(v,year,selected,changed,update,state);
    const events=$('events');
    events.replaceChildren();
    const more=$('more');
    more.replaceChildren();
    $('results').hidden=!flipped.length;
    $('results-title').textContent=first?'What happens next':'What changes';
    const n=changed.length-(first?1:0);
    $('count').textContent=n+(first?' later':'')+(n===1?' event differs':' events differ')+' by '+year;
    // A map may link to a consequence several steps beyond the first choice.
    $('entry-link').replaceChildren();
    if(!focus.yes&&selected!==first){
      button($('entry-link'),'Read the '+focus.year+' entry below ↓',()=>{
        const target=$('event-'+selected);
        target.focus();
        target.scrollIntoView({block:'start'});
      });
    }
    for(const d of past){
      if(d.id===first)continue;
      const neutral=d.id==='isthmus'&&d.yes&&!flags.lakes;
      if(d.yes&&!neutral)continue;
      const row=add(events,'li',null,neutral?'held':'');
      row.id='event-'+d.id;
      row.tabIndex=-1;
      add(row,'div',d.year,'when');
      const text=add(row,'div');
      add(text,'div',(neutral?'Unchanged · Panama Canal':d.label),'cap');
      const [title,body]=neutral?['The canal stays neutral',
        'The United States now has the money to demand priority for its ships. The neutrality treaty still guarantees equal passage.']:consequence(d,story,flags);
      add(text,'h3',title);
      add(text,'p',body);
      const here=button(text,'Find on map ↑',()=>{
        update({...state,selected:d.id});
        if($('map-version').getAttribute('aria-pressed')==='false')$('map-version').click();
        $('change-map').scrollIntoView({block:'start'});
        $('map-event').focus({preventScroll:true});
      });
      here.className='locate';
      if(d.keys.length){
        const from=d.keys.filter(k=>!k.startsWith('$')&&!story.get(k).yes).map(k=>story.get(k));
        if(from.length&&!neutral)add(text,'div','Follows '+from.map(t=>t.label+' ('+t.year+')').join(' and '),'cause');
      }
      if(neutral)button(text,'What if the treaty fails too? →',()=>follow({...state,selected:'isthmus',flags:{...flags,canal:false}}));
      else{
        const extra=add(text,'details');
        add(extra,'summary','In the main story');
        add(extra,'p',eventDescription(standard.get(d.id),original));
      }
    }
    if(!events.children.length){
      $('results-title').textContent=first?'No later events change':'No events change';
      $('count').textContent='';
      if(!later.length&&single!=='canal')add(more,'p','The account traces no further effects of this decision through '+year+'.');
    }
    if(flipped.length)button(more,'Choose another question ↑',()=>{$('question').focus();$('question').scrollIntoView({block:'center'})});

    const pick=$('pick');
    pick.replaceChildren();
    for(const d of past)pick.add(new Option(d.year+' · '+d.label+(d.yes?'':' · changed'),d.id));
    pick.value=selected;
    detail($('detail'),focus);
  }

  $('question').add(new Option('Choose a question',''));
  $('question').options[0].disabled=true;
  for(const k of keys){
    const q=questions[k];
    $('question').add(new Option(dateOf(k)+' · '+q.place,k));
    const label=add($('switches'),'label');
    const input=add(label,'input');
    input.type='checkbox';
    input.id='change-'+k;
    const desc=add(label,'span');
    add(desc,'strong',dateOf(k)+' · '+q.place);
    add(desc,'span',q.change);
    add(desc,'small').id='hint-'+k;
    input.onchange=()=>{
      const flags={...state.flags,[k]:!input.checked};
      const changed=[...evaluateStory(flags).values()].find(d=>d.year<=state.year&&!d.yes);
      update({...state,flags,selected:changed?.id||lastEvent(state.year)});
    };
  }
  $('question').onchange=e=>start(e.target.value);
  $('advanced').onclick=()=>{
    $('panel').hidden=!$('panel').hidden;
    $('advanced').setAttribute('aria-expanded',String(!$('panel').hidden));
  };
  $('done').onclick=()=>{
    $('advanced').click();
    $('answer').focus();
  };
  $('undo').onclick=()=>{
    if(undo.length){state=undo.pop();render()}
  };
  $('reset').onclick=()=>update(mainStory());
  $('years').onchange=e=>{
    const year=Number(e.target.value);
    const past=[...evaluateStory(state.flags).values()].filter(d=>d.year<=year);
    const target=past.find(d=>!d.yes)||past.at(-1);
    update({...state,year,selected:target.id});
  };
  $('pick').onchange=e=>update({...state,selected:e.target.value});
  window.addEventListener('hashchange',()=>{
    state=readLink();
    undo.length=0;
    render();
  });
  render();
})();
