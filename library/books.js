(() => {
  "use strict";

  const reviews=window.edition.reviews;
  const { sections } = {
    "sections": [
      {
        "name": "Nuclear strategy & history",
        "books": [
          {
            "title": "The Strategy of Conflict",
            "author": "Thomas Schelling"
          },
          {
            "title": "Arms and Influence",
            "author": "Thomas Schelling"
          },
          {
            "title": "The Delicate Balance of Terror",
            "author": "Albert Wohlstetter"
          },
          {
            "title": "The Wizards of Armageddon",
            "author": "Fred Kaplan"
          },
          {
            "title": "The Evolution of Nuclear Strategy",
            "author": "Lawrence Freedman"
          },
          {
            "title": "The Making of the Atomic Bomb",
            "author": "Richard Rhodes"
          },
          {
            "title": "The Limits of Safety",
            "author": "Scott Sagan"
          },
          {
            "title": "Command and Control",
            "author": "Eric Schlosser"
          },
          {
            "title": "India's Nuclear Bomb",
            "author": "George Perkovich"
          }
        ]
      },
      {
        "name": "Strategy, cooperation & game theory",
        "books": [
          {
            "title": "The Evolution of Cooperation",
            "author": "Robert Axelrod"
          },
          {
            "title": "Micromotives and Macrobehavior",
            "author": "Thomas Schelling"
          }
        ]
      },
      {
        "name": "Economics",
        "books": [
          {
            "title": "The Logic of Collective Action",
            "author": "Mancur Olson"
          },
          {
            "title": "The Rise and Decline of Nations",
            "author": "Mancur Olson"
          },
          {
            "title": "Governing the Commons",
            "author": "Elinor Ostrom"
          },
          {
            "title": "Exit, Voice, and Loyalty",
            "author": "Albert O. Hirschman"
          },
          {
            "title": "Manias, Panics, and Crashes",
            "author": "Charles Kindleberger"
          },
          {
            "title": "The Great Crash, 1929",
            "author": "John Kenneth Galbraith"
          },
          {
            "title": "The Structure of Scientific Revolutions",
            "author": "Thomas Kuhn"
          },
          {
            "title": "The Use of Knowledge in Society",
            "author": "F. A. Hayek"
          },
          {
            "title": "The Problem of Social Cost",
            "author": "Ronald Coase"
          },
          {
            "title": "The Tragedy of the Commons",
            "author": "Garrett Hardin"
          },
          {
            "title": "Extraordinary Popular Delusions and the Madness of Crowds",
            "author": "Charles Mackay"
          }
        ]
      },
      {
        "name": "Science & technological progress",
        "books": [
          {
            "title": "The Origins of Efficiency",
            "author": "Brian Potter"
          },
          {
            "title": "How the World Really Works",
            "author": "Vaclav Smil"
          },
          {
            "title": "Energy and Civilization: A History",
            "author": "Vaclav Smil"
          },
          {
            "title": "Numbers Don't Lie",
            "author": "Vaclav Smil"
          },
          {
            "title": "The Lever of Riches",
            "author": "Joel Mokyr"
          },
          {
            "title": "A Culture of Growth",
            "author": "Joel Mokyr"
          },
          {
            "title": "The Rise and Fall of American Growth",
            "author": "Robert J. Gordon"
          },
          {
            "title": "The Shock of the Old",
            "author": "David Edgerton"
          },
          {
            "title": "Arts and Minds",
            "author": "Anton Howes"
          },
          {
            "title": "How the West Grew Rich",
            "author": "Nathan Rosenberg & L. E. Birdzell Jr."
          },
          {
            "title": "Technological Revolutions and Financial Capital",
            "author": "Carlota Perez"
          },
          {
            "title": "Where Is My Flying Car?",
            "author": "J. Storrs Hall"
          }
        ]
      },
      {
        "name": "Tech history: computing & information",
        "books": [
          {
            "title": "The Information",
            "author": "James Gleick"
          },
          {
            "title": "A Mind at Play",
            "author": "Jimmy Soni & Rob Goodman"
          },
          {
            "title": "The Idea Factory",
            "author": "Jon Gertner"
          },
          {
            "title": "The Dream Machine",
            "author": "M. Mitchell Waldrop"
          },
          {
            "title": "Turing's Cathedral",
            "author": "George Dyson"
          }
        ]
      },
      {
        "name": "Military history",
        "books": [
          {
            "title": "The Face of Battle",
            "author": "John Keegan"
          },
          {
            "title": "A History of Warfare",
            "author": "John Keegan"
          },
          {
            "title": "War in European History",
            "author": "Michael Howard"
          },
          {
            "title": "On War",
            "author": "Carl von Clausewitz"
          },
          {
            "title": "Medieval Warfare: A History",
            "author": "Maurice Keen (ed.)"
          },
          {
            "title": "A Distant Mirror",
            "author": "Barbara Tuchman"
          },
          {
            "title": "The Military Revolution",
            "author": "Geoffrey Parker"
          },
          {
            "title": "Europe's Tragedy: A History of the Thirty Years War",
            "author": "Peter H. Wilson"
          },
          {
            "title": "The First Total War",
            "author": "David A. Bell"
          },
          {
            "title": "The Guns of August",
            "author": "Barbara Tuchman"
          },
          {
            "title": "The Sleepwalkers",
            "author": "Christopher Clark"
          },
          {
            "title": "Stalingrad",
            "author": "Antony Beevor"
          },
          {
            "title": "The Allure of Battle",
            "author": "Cathal J. Nolan"
          },
          {
            "title": "War in Human Civilization",
            "author": "Azar Gat"
          }
        ]
      },
      {
        "name": "Thalassocracies & maritime empires",
        "books": [
          {
            "title": "The Sea and Civilization",
            "author": "Lincoln Paine"
          },
          {
            "title": "City of Fortune",
            "author": "Roger Crowley"
          },
          {
            "title": "Empires of the Sea",
            "author": "Roger Crowley"
          },
          {
            "title": "Conquerors",
            "author": "Roger Crowley"
          },
          {
            "title": "A History of Venice",
            "author": "John Julius Norwich"
          },
          {
            "title": "Venice: A Maritime Republic",
            "author": "Frederic C. Lane"
          },
          {
            "title": "The Dutch Seaborne Empire 1600-1800",
            "author": "C. R. Boxer"
          },
          {
            "title": "Lords of the Sea",
            "author": "John R. Hale"
          },
          {
            "title": "Carthage Must Be Destroyed",
            "author": "Richard Miles"
          },
          {
            "title": "Trade and Civilisation in the Indian Ocean",
            "author": "K. N. Chaudhuri"
          },
          {
            "title": "When China Ruled the Seas",
            "author": "Louise Levathes"
          },
          {
            "title": "The Influence of Sea Power upon History",
            "author": "Alfred Thayer Mahan"
          }
        ]
      },
      {
        "name": "Swedish & Scandinavian history",
        "books": [
          {
            "title": "Children of Ash and Elm",
            "author": "Neil Price"
          },
          {
            "title": "Northmen",
            "author": "John Haywood"
          },
          {
            "title": "Charles XII and the Collapse of the Swedish Empire",
            "author": "R. Nisbet Bain"
          },
          {
            "title": "By Defeating My Enemies",
            "author": "Michael Glaeser"
          },
          {
            "title": "A History of Scandinavia",
            "author": "T. K. Derry"
          },
          {
            "title": "The Shortest History of Scandinavia",
            "author": "Mart Kuldkepp"
          }
        ]
      },
      {
        "name": "Chinese history",
        "books": [
          {
            "title": "China: A History",
            "author": "John Keay"
          },
          {
            "title": "The Search for Modern China",
            "author": "Jonathan Spence"
          },
          {
            "title": "History of Imperial China series",
            "author": "Timothy Brook (gen. ed.)"
          }
        ]
      },
      {
        "name": "Indian & Southeast Asian history",
        "books": [
          {
            "title": "Lords of Earth and Sea",
            "author": "Anirudh Kanisetti"
          },
          {
            "title": "The Golden Road",
            "author": "William Dalrymple"
          },
          {
            "title": "The Anarchy",
            "author": "William Dalrymple"
          },
          {
            "title": "A History of Southeast Asia",
            "author": "Anthony Reid"
          },
          {
            "title": "The Ocean of Churn",
            "author": "Sanjeev Sanyal"
          }
        ]
      },
      {
        "name": "Golden Age of Athens",
        "books": [
          {
            "title": "Pericles of Athens",
            "author": "Vincent Azoulay"
          },
          {
            "title": "The Peloponnesian War",
            "author": "Donald Kagan"
          },
          {
            "title": "History of the Peloponnesian War (Landmark ed.)",
            "author": "Thucydides"
          }
        ]
      },
      {
        "name": "Secrecy",
        "books": [
          {
            "title": "The Sociology of Secrecy and of Secret Societies",
            "author": "Georg Simmel"
          },
          {
            "title": "Removing Knowledge",
            "author": "Peter Galison"
          }
        ]
      },
      {
        "name": "Philosophy of physics",
        "books": [
          {
            "title": "Quantum Mechanics and Experience",
            "author": "David Albert"
          },
          {
            "title": "Philosophy of Physics: Quantum Theory",
            "author": "Tim Maudlin"
          },
          {
            "title": "Speakable and Unspeakable in Quantum Mechanics",
            "author": "J. S. Bell"
          },
          {
            "title": "The Emergent Multiverse",
            "author": "David Wallace"
          }
        ]
      },
      {
        "name": "Mind & consciousness",
        "books": [
          {
            "title": "Consciousness Explained",
            "author": "Daniel Dennett"
          },
          {
            "title": "From Bacteria to Bach and Back",
            "author": "Daniel Dennett"
          },
          {
            "title": "Gödel, Escher, Bach",
            "author": "Douglas Hofstadter"
          },
          {
            "title": "Reasons and Persons",
            "author": "Derek Parfit"
          }
        ]
      },
      {
        "name": "Philosophy",
        "books": [
          {
            "title": "At the Existentialist Café",
            "author": "Sarah Bakewell"
          },
          {
            "title": "How to Live: A Life of Montaigne",
            "author": "Sarah Bakewell"
          },
          {
            "title": "Confessions of a Philosopher",
            "author": "Bryan Magee"
          }
        ]
      },
      {
        "name": "Languages & linguistics",
        "books": [
          {
            "title": "Empires of the Word",
            "author": "Nicholas Ostler"
          },
          {
            "title": "The Unfolding of Language",
            "author": "Guy Deutscher"
          },
          {
            "title": "Through the Language Glass",
            "author": "Guy Deutscher"
          },
          {
            "title": "The Power of Babel",
            "author": "John McWhorter"
          },
          {
            "title": "The Language Instinct",
            "author": "Steven Pinker"
          }
        ]
      },
      {
        "name": "AI futures",
        "books": [
          {
            "title": "Is Power-Seeking AI an Existential Risk? and the Otherness and Control essays",
            "author": "Joe Carlsmith"
          }
        ]
      }
    ]
  };

  const room = document.getElementById("library");
  const body = room.querySelector("#library-body");
  const find = selector => body.querySelector(selector);
  body.innerHTML = `
    <div class="lib-switch" role="group" aria-label="Library sections">
      <button aria-controls="lib-reviews" aria-pressed="true">Reviews</button>
      <button aria-controls="lib-list" aria-pressed="false">Reading list</button>
    </div>
    <div id="lib-reviews">
      <div class="lib-pager">
        <button aria-label="Previous review" aria-keyshortcuts="ArrowLeft">←</button>
        <span aria-hidden="true"></span>
        <select aria-label="Choose review"></select>
        <button aria-label="Next review" aria-keyshortcuts="ArrowRight">→</button>
      </div>
      <div class="lib-book">
        <div class="lib-index">
          <h3>Contents</h3>
          <ol></ol>
        </div>
        <article class="lib-leaf" aria-live="polite" aria-atomic="true">
          <div class="lib-date"></div>
          <h3></h3>
          <div class="lib-author"></div>
          <div class="lib-ornament" aria-hidden="true">✦</div>
          <p></p>
          <div class="annotations"></div>
          <div class="lib-folio" aria-hidden="true"></div>
        </article>
      </div>
    </div>
    <div id="lib-list" hidden>
      <div class="lib-snapshot">4 July 2026</div>
      <div class="lib-filters">
        <input type="search" placeholder="Search titles, authors, or topics" aria-label="Search titles, authors, or topics">
        <select aria-label="Filter by topic"><option value="">All topics</option></select>
        <button class="lib-random">Pick a book</button>
      </div>
      <div class="lib-status" role="status"></div>
      <div class="lib-results" role="region" aria-label="Reading list results" tabindex="0"></div>
    </div>`;

  const [reviewsButton, listButton] = body.querySelectorAll(".lib-switch button");
  const reviewPanel = find("#lib-reviews");
  const listPanel = find("#lib-list");
  const index = find(".lib-index ol");
  const picker = find(".lib-pager select");
  const page = find(".lib-leaf");
  const book = find(".lib-book");
  const small = () => getComputedStyle(picker).display !== "none";
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  let current = 0;
  let flip;

  function showList(visible) {
    reviewsButton.setAttribute("aria-pressed", String(!visible));
    listButton.setAttribute("aria-pressed", String(visible));
    reviewPanel.hidden = visible;
    listPanel.hidden = !visible;
  }

  function turn(forward) {
    if (small() || !motion.matches || !page.animate) return;
    const clone = page.cloneNode(true);
    clone.removeAttribute("aria-live");
    clone.setAttribute("aria-hidden", "true");
    clone.classList.add("lib-turn");
    book.append(clone);
    const from = {transform: "perspective(1600px) rotateY(0)", filter: "brightness(1)"};
    const to = {transform: "perspective(1600px) rotateY(-91deg)", filter: "brightness(.85)"};
    if (!forward) clone.style.zIndex = "-1";
    flip = (forward ? clone : page).animate(forward ? [from, to] : [to, from], {
      duration: 330, easing: "cubic-bezier(.24,.58,.2,1)"
    });
    flip.onfinish = flip.oncancel = () => clone.remove();
  }

  function read(next, direction = 0) {
    flip?.cancel();
    find(".lib-turn")?.remove();
    if (direction) turn(direction > 0);
    current = (next + reviews.length) % reviews.length;
    const review = reviews[current];
    index.querySelector("[aria-current]")?.removeAttribute("aria-current");
    index.children[current].firstChild.setAttribute("aria-current", "page");
    picker.selectedIndex = current;
    const show=index.children[current];
    if(show.offsetTop<index.scrollTop || show.offsetTop+show.offsetHeight>index.scrollTop+index.clientHeight)
      index.scrollTop=show.offsetTop-index.clientHeight/2;
    if(!small()&&room.open&&direction)room.scrollTop=0;
    find(".lib-pager span").textContent = `${current + 1} / ${reviews.length}`;
    page.querySelector(".lib-date").textContent = [review.form,review.when,review.rating ? review.rating+' / 5' : ''].filter(Boolean).join(' · ');
    page.querySelector("h3").textContent = review.title;
    page.querySelector(".lib-author").textContent = review.author;
    page.querySelector("p").textContent = review.review;
    const extra=page.querySelector('.annotations');
    extra.replaceChildren();
    const append=(parent,tag,line)=>{
      const el=document.createElement(tag);
      if(line) el.textContent=line;
      parent.append(el);
      return el;
    };
    const source=(parent,text,url)=>{
      if (!/^https:\/\//.test(url)) return;
      const a=append(parent,'a',text+' ↗');
      a.href=url; a.target='_blank'; a.rel='noreferrer noopener';
    };
    const tw='https://x.com/Will_Hackspeare/status/';
    if(review.excerpt) append(extra,'blockquote',review.excerpt);
    if(review.spoiler){
      const end=append(extra,'details');
      append(end,'summary',(review.more||'Read more')+' · spoilers');
      append(end,'div',review.spoiler);
      const note=window.edition.notes.find(n=>n[4]===review.post);
      if(note) append(end,'blockquote',note[3]);
      if(review.post) source(end,'Follow-up on Twitter',tw+review.post);
    }
    const links=append(extra,'div');
    links.className='lib-sources';
    if(review.first) source(links,'First impressions',tw+review.first);
    if(review.original) source(links,'Read the book',review.original);
    if(review.post&&!review.spoiler) source(links,'Original post',tw+review.post);
    if(review.url) source(links,review.essay||'Read more',review.url);
    page.querySelector(".lib-folio").textContent = current + 1;
  }

  reviews.forEach(({ title }, i) => {
    const button = document.createElement("button");
    const label = document.createElement("span");
    label.textContent = title;
    button.append(label);
    button.dataset.page = i + 1;
    button.addEventListener("click", () => read(i, i - current));
    const item = document.createElement("li");
    item.append(button);
    index.append(item);
    picker.add(new Option(title, i));
  });
  picker.onchange = () => read(picker.selectedIndex);
  find(".lib-pager button:first-child").onclick = () => read(current - 1, -1);
  find(".lib-pager button:last-child").onclick = () => read(current + 1, 1);
  room.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey ||
        reviewPanel.hidden || event.target.closest("select, input")) return;
    const delta = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!delta) return;
    event.preventDefault();
    read(current + delta, delta);
    if (index.contains(event.target)) index.children[current].firstChild.focus();
  });

  const search = find(".lib-filters input");
  const topic = find(".lib-filters select");
  const random = find(".lib-random");
  const status = find(".lib-status");
  const results = find(".lib-results");
  // Searching "Godel" also finds "Gödel".
  const fold = text => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/[’'.]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const groups = sections.map(({name, books}) => {
    topic.add(new Option(name, name));
    const group = document.createElement("div");
    const heading = document.createElement("h3");
    const list = document.createElement("ul");
    heading.textContent = name;
    group.append(heading, list);
    results.append(group);
    const rows = books.map(({title, author}) => {
      const row = document.createElement("li");
      const work = document.createElement("cite");
      const writer = document.createElement("span");
      work.textContent = title;
      writer.textContent = author;
      row.append(work, writer);
      list.append(row);
      return { row, title, author, text: fold([name, title, author].join(" ")) };
    });
    return { group, name, rows };
  });
  let matches = [];
  let lastPick;
  function filter() {
    const terms = fold(search.value).split(" ");
    lastPick?.row.classList.remove("lib-picked");
    lastPick = null;
    matches = [];
    for (const {group, name, rows} of groups) {
      const before = matches.length;
      if (!topic.value || topic.value === name) {
        for (const entry of rows) {
          entry.row.hidden = !terms.every(term => entry.text.includes(term));
          if (!entry.row.hidden) matches.push(entry);
        }
      }
      group.hidden = before === matches.length;
    }
    results.scrollTop = 0;
    random.disabled = !matches.length;
    status.textContent = matches.length
      ? `${matches.length} ${matches.length === 1 ? "book" : "books"}`
      : "No matches. Try a different search or topic.";
  }
  random.onclick = () => {
    if (!matches.length) return;
    lastPick?.row.classList.remove("lib-picked");
    const choices = matches.length > 1 ? matches.filter(item => item !== lastPick) : matches;
    lastPick = choices[Math.floor(Math.random() * choices.length)];
    const {row, title, author} = lastPick;
    row.classList.add("lib-picked");
    status.textContent = `${title} · ${author}`;
    const offset = row.getBoundingClientRect().top - results.getBoundingClientRect().top;
    results.scrollTop += offset - (results.clientHeight - row.offsetHeight) / 2;
  };
  search.oninput = topic.onchange = filter;
  reviewsButton.onclick = () => showList(false);
  listButton.onclick = () => showList(true);
  room.addEventListener("roomopen", event => {
    room.scrollTop = 0;
    showList(false);
    const title = fold(String(event.detail || ""));
    read(Math.max(0, reviews.findIndex(entry => fold(entry.title) === title)));
  });
  filter();
  read(0);
})();
