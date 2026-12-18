(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  if (here === 'index.html' && !location.hash) {
    location.replace(location.search?'earth.html'+location.search:'start.html');
    return;
  }
  const pages = [['start.html','Stories'],['earth.html','World atlas'],['index.html#1025','Asia'],['states.html','States in 2000'],['reader.html','Chronicle'],['world.html','What if?']];
  if (!document.querySelector('link[href="atlas-nav.css"]')) {
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = 'atlas-nav.css';
    document.head.append(sheet);
  }
  const bar = document.createElement('div');
  bar.id = 'atlas-banner';
  bar.innerHTML = `<div class="atlas-brand"><a class="atlas-title" href="start.html"><svg width="32" height="32" viewBox="-25 -25 50 50" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1">
        <circle r="19"/><circle r="16"/><path d="M0-25V25M-25 0H25M-14-14 14 14M-14 14 14-14"/>
      </g>
      <path fill="currentColor" d="M0-24 4-4 22 0 4 4 0 24-4 4-22 0-4-4Z"/>
      <path fill="#d3a35d" d="M0-24 4-4 0 0-4-4Z"/><circle r="2" fill="#fff3db"/>
    </svg>The Price of Passage</a>
    <span class="atlas-stage">Work in progress</span></div>
    <div class="atlas-menu" role="navigation" aria-label="The Price of Passage">
      ${pages.map(([path,label])=>`<a href="${path}"${path.split('#')[0]===here?' aria-current="page"':''}>${label}</a>`).join('')}
    </div>`;
  document.body.prepend(bar);
})();
