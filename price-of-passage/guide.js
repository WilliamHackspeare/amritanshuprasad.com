(() => {
  const colours = {chola:'#ef9962', nw_india:'#b795c4', china:'#86b1d5', irrawaddy:'#a5bd95'};
  const land = document.querySelector('#paper');
  for (const [key, c] of Object.entries(countries)) {
    if (!c.path || ['pacific','atlantic','southern','indianocean'].includes(key)) continue;
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',c.path);
    path.setAttribute('fill',colours[key] || '#ede6cd');
    path.setAttribute('fill-rule','evenodd');
    path.setAttribute('stroke',colours[key] ? '#475f56' : '#9b9e88');
    path.setAttribute('stroke-width','.46');
    land.append(path);
  }
})();
