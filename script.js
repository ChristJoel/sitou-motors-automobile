
// ── Sticky nav ──
const header=document.querySelector('header');
window.addEventListener('scroll',()=>{header.classList.toggle('scrolled',window.scrollY>40);},{passive:true});

// ── Mobile menu ──
const hamburger=document.getElementById('hamburger');
const mobileNav=document.getElementById('mobileNav');
const closeBtn=document.getElementById('closeNav');
hamburger?.addEventListener('click',()=>mobileNav.classList.add('open'));
closeBtn?.addEventListener('click',()=>mobileNav.classList.remove('open'));
mobileNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobileNav.classList.remove('open')));

// ── Scroll reveal ──
const revealObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObs.unobserve(e.target);}});},{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

// ── Hero slider ──
const slides=document.querySelectorAll('.hero-slide');
const dots=document.querySelectorAll('.slider-dot');
let sliderIdx=0;
function showSlide(n){
  slides[sliderIdx]?.classList.remove('active');dots[sliderIdx]?.classList.remove('active');
  sliderIdx=(n+slides.length)%slides.length;
  slides[sliderIdx]?.classList.add('active');dots[sliderIdx]?.classList.add('active');
}
if(slides.length){slides[0].classList.add('active');if(dots.length)dots[0].classList.add('active');setInterval(()=>showSlide(sliderIdx+1),5000);dots.forEach((d,i)=>d.addEventListener('click',()=>showSlide(i)));}

// ── Animated counters ──
function animateCounter(el){
  const target=el.dataset.target;if(!target)return;
  const numMatch=target.match(/^(\d+\.?\d*)/);if(!numMatch){el.textContent=target;return;}
  const num=parseFloat(numMatch[1]);const suffix=target.slice(numMatch[0].length);
  const dur=1800;const t0=performance.now();
  function upd(now){const p=Math.min((now-t0)/dur,1);const e=1-Math.pow(1-p,3);el.textContent=Math.floor(e*num)+suffix;if(p<1)requestAnimationFrame(upd);else el.textContent=target;}
  requestAnimationFrame(upd);
}
const counterObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){animateCounter(e.target);counterObs.unobserve(e.target);}});},{threshold:0.5});
document.querySelectorAll('.stat-val[data-target]').forEach(el=>counterObs.observe(el));

// ── Lightbox ──
const lb=document.getElementById('lightbox');
const lbImg=document.getElementById('lbImg');
const lbCap=document.getElementById('lbCap');
const galItems=[...document.querySelectorAll('.gal-item[data-src]')];
const lbData=galItems.map(el=>({src:el.dataset.src,cap:el.dataset.cap||''}));
let lbIdx=0;
function openLb(i){if(!lb||!lbData.length)return;lbIdx=i;lbImg.src=lbData[i].src;if(lbCap)lbCap.textContent=lbData[i].cap;lb.classList.add('open');document.body.style.overflow='hidden';}
function closeLb(){lb?.classList.remove('open');document.body.style.overflow='';}
galItems.forEach((el,i)=>el.addEventListener('click',()=>openLb(i)));
document.getElementById('lbClose')?.addEventListener('click',closeLb);
document.getElementById('lbPrev')?.addEventListener('click',()=>openLb((lbIdx-1+lbData.length)%lbData.length));
document.getElementById('lbNext')?.addEventListener('click',()=>openLb((lbIdx+1)%lbData.length));
lb?.addEventListener('click',e=>{if(e.target===lb)closeLb();});
document.addEventListener('keydown',e=>{if(!lb?.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')openLb((lbIdx-1+lbData.length)%lbData.length);if(e.key==='ArrowRight')openLb((lbIdx+1)%lbData.length);});

// ── FAQ accordion ──
document.querySelectorAll('.faq-q').forEach(btn=>{
  btn.addEventListener('click',()=>{const item=btn.parentElement;const wasOpen=item.classList.contains('open');document.querySelectorAll('.faq-item.open').forEach(el=>el.classList.remove('open'));if(!wasOpen)item.classList.add('open');});
});
