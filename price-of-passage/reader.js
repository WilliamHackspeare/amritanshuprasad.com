const menu = document.querySelector('details');
const narrow = matchMedia('(max-width: 54rem)');
function fit(){menu.open = !narrow.matches}
fit();
narrow.addEventListener('change',fit);
menu.addEventListener('click',e=>{if(narrow.matches && e.target.closest('a'))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.open && narrow.matches){
 menu.open=false;menu.querySelector('summary').focus();
}});
const links = Array.from(menu.querySelectorAll('a'));
const targets = links.map(a=>document.getElementById(a.hash.slice(1)));
let previous, queued=false;
function update(){
 queued=false;
 let now=0;
 for(let i=1;i<targets.length;i++){
  if(targets[i].getBoundingClientRect().top>Math.max(100,innerHeight*.22))break;
  now=i;
 }
 if(now===previous)return;
 previous=now;
 links.forEach((a,i)=>{
  if(i===now)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
  if(a.classList.contains('chapter'))a.parentNode.classList.toggle('active',targets[now].closest('article')===targets[i]);
 });
 const a=links[now].getBoundingClientRect(), box=menu.getBoundingClientRect();
 if(!narrow.matches && (a.bottom>box.bottom-12 || a.top<box.top+12))menu.scrollTop+=a.top-box.top-box.height*.45;
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});
addEventListener('resize',update);
update();
