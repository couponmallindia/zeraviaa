
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
if(menu&&nav){menu.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen));menu.textContent=isOpen?'×':'☰';});}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰';}));
const io=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('visible');io.unobserve(item.target);}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const lb=document.querySelector('.lightbox');
if(lb){const close=()=>lb.classList.remove('open');document.querySelectorAll('[data-lightbox]').forEach(b=>b.addEventListener('click',()=>{lb.querySelector('img').src=b.querySelector('img').src;lb.classList.add('open');}));lb.querySelector('button').addEventListener('click',close);lb.addEventListener('click',e=>{if(e.target===lb)close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});}
