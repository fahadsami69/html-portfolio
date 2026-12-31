const menu=document.querySelector('.menu');const nav=document.querySelector('#nav');menu?.addEventListener('click',()=>nav.classList.toggle('open'));nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.querySelector('#year').textContent=new Date().getFullYear();const glow=document.querySelector('.cursor-glow');if(matchMedia('(pointer:fine)').matches){window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});}const revealTargets=document.querySelectorAll('.section-kicker,.section h2,.project,.skill-grid div,.contact-inner');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});revealTargets.forEach(el=>{el.classList.add('reveal');observer.observe(el)});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
 const category=button.dataset.filter;
 document.querySelectorAll('.filter').forEach(item=>item.classList.toggle('active',item===button));
 document.querySelectorAll('.project').forEach(card=>{
  const tags=(card.dataset.category||'').split(/\s+/);
  card.hidden=category!=='all'&&!tags.includes(category);
 });
}));
