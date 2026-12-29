/* Lightweight interaction layer for the neon storefront. */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.createElement('div'); bar.id = 'scrollProgress'; bar.setAttribute('aria-hidden','true'); document.body.appendChild(bar);
  const updateProgress = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%'; };
  addEventListener('scroll', updateProgress, {passive:true}); updateProgress();

  const revealTargets = document.querySelectorAll('.section-head,.category,.product,.editorial-card,.deal,.review,.newsletter,.benefit');
  revealTargets.forEach((el,i) => { el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 65 + 'ms'; });
  if ('IntersectionObserver' in window && !reduced) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);} }), {threshold:.12});
    revealTargets.forEach(el => observer.observe(el));
  } else revealTargets.forEach(el => el.classList.add('is-visible'));

  // Product cards respond subtly to pointer movement on fine-pointer devices.
  if (!reduced && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest('.product'); if(!card) return;
      const r = card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      card.style.transform = 'perspective(850px) rotateY('+(x*4)+'deg) rotateX('+(-y*4)+'deg) translateY(-4px)';
    });
    document.addEventListener('pointerout', e => { const card=e.target.closest('.product'); if(card && !card.contains(e.relatedTarget)) card.style.transform=''; });
  }

  // Keyboard shortcuts: "/" focuses search; Escape clears and closes the mobile menu.
  document.addEventListener('keydown', e => {
    if(e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();document.getElementById('searchInput')?.focus();}
    if(e.key==='Escape'){const s=document.getElementById('searchInput');if(s && document.activeElement===s){s.blur();s.value='';s.dispatchEvent(new Event('input'));}document.getElementById('mobileNav')?.classList.remove('open');}
  });

  // Keep the neon header's active section in sync while scrolling.
  const links=[...document.querySelectorAll('header nav[aria-label="Main navigation"] a')];
  const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if('IntersectionObserver' in window){const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(a=>a.classList.toggle('is-current',a.getAttribute('href')==='#'+entry.target.id));}}),{rootMargin:'-25% 0px -65% 0px'});sections.forEach(s=>navObserver.observe(s));}
})();
