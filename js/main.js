const header=document.querySelector('.site-header');
const menuToggle=document.querySelector('.menu-toggle');
const mobileMenu=document.querySelector('.mobile-menu');

addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>40),{passive:true});
menuToggle.addEventListener('click',()=>{
  const open=mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
  mobileMenu.setAttribute('aria-hidden',String(!open));
  document.body.style.overflow=open?'hidden':'';
});
document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{
  mobileMenu.classList.remove('open');mobileMenu.setAttribute('aria-hidden','true');menuToggle.setAttribute('aria-expanded','false');document.body.style.overflow='';
}));
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}})
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

const formatNumber=(value)=>value.toLocaleString('en-IN');

function animateCounter(element){
  if(element.dataset.counted==='true') return;
  element.dataset.counted='true';
  const target=Number(element.dataset.target||0);
  const prefix=element.dataset.prefix||'';
  const suffix=element.dataset.suffix||'';
  const duration=1600;
  const start=performance.now();

  function update(now){
    const progress=Math.min((now-start)/duration,1);
    const eased=1-Math.pow(1-progress,3);
    const value=Math.round(target*eased);
    element.textContent=`${prefix}${formatNumber(value)}${suffix}`;
    if(progress<1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
},{threshold:.35});

const stats=document.querySelector('.stats-grid');
if(stats) statsObserver.observe(stats);

document.querySelectorAll('.carousel-controls').forEach(controls=>{
  controls.addEventListener('click',(event)=>{
    const button=event.target.closest('button');
    if(!button) return;
    const direction=Number(button.dataset.direction);
    const carousel=controls.classList.contains('story-controls')
      ?document.querySelector('.story-grid')
      :document.querySelector('.vertical-grid');
    if(!carousel) return;
    const card=carousel.firstElementChild;
    const distance=(card?.getBoundingClientRect().width||carousel.clientWidth*.82)+12;
    carousel.scrollBy({left:distance*direction,behavior:'smooth'});
  });
});
