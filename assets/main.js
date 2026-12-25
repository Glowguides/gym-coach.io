/* Glow Guide: page behaviours. Animation lives in motion.js */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('#year').textContent = new Date().getFullYear();

/* Repeated icons */
$$('.stars').forEach(el => el.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-star"/></svg>'.repeat(5));
$$('.ticks li').forEach(li => li.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-heart"/></svg><span>${li.innerHTML}</span>`);
$$('svg.ic').forEach(s => s.setAttribute('viewBox', '0 0 24 24'));

/* Before / after sliders */
const slider = (name, n) => `
  <div class="ba">
    <img src="./images/after-${n}.webp" alt="${name || 'Client'} after" loading="lazy">
    <img class="b" src="./images/before-${n}.webp" alt="${name || 'Client'} before" loading="lazy">
    <span class="l1">Before</span><span class="l2">After</span><div class="bar"></div>
    <input type="range" min="0" max="100" value="50" aria-label="Before and after slider${name ? ` for ${name}` : ''}">
  </div>`;
$$('.arches article').forEach(a => {
  const { name = '', n } = a.dataset;
  a.insertAdjacentHTML('afterbegin', `<div class="frame">${slider(name, n)}
    <button class="open" aria-label="Expand ${name ? `${name}'s ` : ''}transformation"><svg class="ic" viewBox="0 0 24 24"><use href="#i-expand"/></svg></button></div>`);
  $('.open', a).onclick = () => {
    const info = $('.info', a)?.cloneNode(true);
    if (info) {
      if (name) $('h3', info).textContent = `${name}'s Transformation`;
      $('h3', info).id = 'zoom-title';
    }
    const body = $('.zoom-body');
    body.innerHTML = slider(name, n);
    if (info) body.append(info);
    $('#zoom').showModal();
    window.lenis?.stop();
  };
});
document.addEventListener('input', e => {
  if (e.target.matches('.ba input')) e.target.parentNode.style.setProperty('--x', e.target.value + '%');
});
$('#zoom').onclick = e => { if (e.target.id === 'zoom' || e.target.closest('.x')) $('#zoom').close(); };

$('#zoom').addEventListener('close', () => window.lenis?.start());

/* Menu */
const burger = $('.burger');
const menu = open => {
  window.lenis?.[open ? 'stop' : 'start']();
  document.documentElement.classList.toggle('menu', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
burger.onclick = () => menu(burger.getAttribute('aria-expanded') !== 'true');
$('.links').onclick = e => { if (e.target.closest('a')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

/* Scroll state */
let greeted = false;
const onScroll = () => {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.setProperty('--sp', max > 0 ? y / max : 0);
  $('.top').classList.toggle('on', y > 20);
  $('.wa').classList.toggle('on', y > 300);
  document.documentElement.classList.toggle('bar-on', y / max > .3);
  if (y > 300 && !greeted) {
    greeted = true;
    setTimeout(() => $('.wa').classList.add('hi'), 3000);
    setTimeout(() => $('.wa').classList.remove('hi'), 8000);
  }
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Testimonials */
const track = $('.track'), arrows = $$('.arrows button');
arrows.forEach(b => b.onclick = () => track.scrollBy({ left: b.dataset.dir * (track.firstElementChild.offsetWidth + 24), behavior: calm ? 'auto' : 'smooth' }));
const ends = () => {
  arrows[0].disabled = track.scrollLeft < 8;
  arrows[1].disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
};
track.addEventListener('scroll', ends, { passive: true });
addEventListener('resize', ends);
ends();

/* Messages: confirm that WhatsApp is opening, or say what to do when offline */
let toastTimer;
const toast = (text, bad = false) => {
  const t = $('.toast');
  t.textContent = text;
  t.classList.toggle('bad', bad);
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), bad ? 6000 : 3500);
};
document.addEventListener('click', e => {
  if (!e.target.closest('a[href*="wa.me"]')) return;
  if (navigator.onLine) return toast('Opening WhatsApp in a new tab');
  e.preventDefault();
  toast("You're offline. Reconnect and try again, or call +212 620 612 370.", true);
});

/* Watch the intro again */
if (calm || !window.gsap) $('#replay')?.remove();
else if ($('#replay')) $('#replay').onclick = () => { scrollTo({ top: 0, behavior: 'instant' }); window.lenis?.scrollTo(0, { immediate: true, force: true }); playIntro(); };
