/* Glow Guide: GSAP + Lenis motion.
   Text reveal, spotlight cards, magnetic buttons and click sparks are
   plain-JS versions of the React Bits effects.
   If a library fails to load, or the visitor prefers reduced motion,
   none of this runs and the page simply shows as is. */
if (!calm && window.gsap && window.ScrollTrigger) document.fonts.ready.then(() => {
  gsap.registerPlugin(ScrollTrigger);
  const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Lenis smooth scrolling */
  if (window.Lenis) {
    const lenis = window.lenis = new Lenis({ lerp: .11, anchors: { offset: -80 } });
    if (window.introOpen === false) lenis.stop();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* Split text */
  const words = el => {
    if (!window.SplitText) return [el];
    gsap.registerPlugin(SplitText);
    return SplitText.create(el, { type: 'words', wordsClass: 'w' }).words;
  };
  const textFrom = { yPercent: 70, rotation: 5, opacity: 0, filter: 'blur(10px)', transformOrigin: '0 100%' };
  const textTo = { yPercent: 0, rotation: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power4.out', stagger: .06, clearProps: 'filter' };

  /* Hero entrance, only when the page opens at the top */
  if (scrollY < 200) {
    window.heroIn = gsap.timeline({ paused: window.introOpen === false, defaults: { ease: 'power3.out' } })
      .fromTo(words('h1'), textFrom, textTo, .1)
      .from('.pill, .lead, .hero .actions, .proof', { y: 26, opacity: 0, duration: .9, stagger: .1 }, .35)
      .from('.bell', { scale: .55, rotation: -28, opacity: 0, duration: 1.7, ease: 'elastic.out(1,.65)' }, .2)
      .from('.obj:not(.bell)', { scale: 0, rotation: 90, duration: 1.3, stagger: .13, ease: 'elastic.out(1,.6)' }, .7);
  }
  gsap.to('.stage', { yPercent: 16, rotation: 9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 } });
  if (hover) $('.hero').addEventListener('pointermove', e => {
    const s = $('.stage').style;
    s.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
    s.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
  });

  /* Everything below hides only what is still under the fold */
  const below = el => el.getBoundingClientRect().top > innerHeight * .9;
  const enter = (trigger, start = 'top 84%') => ({ trigger, start, once: true });

  $$('h2').filter(below).forEach(h => gsap.fromTo(words(h), textFrom, { ...textTo, scrollTrigger: enter(h) }));
  $$('.head .eyebrow, .head p:not(.eyebrow), .cta .eyebrow, .cta p:not(.eyebrow), .cta .actions, .center').filter(below)
    .forEach(p => gsap.from(p, { y: 24, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: enter(p, 'top 90%') }));

  const group = (sel, trigger, vars) => {
    const els = $$(sel);
    if (els.length && below(els[0])) gsap.from(els, { opacity: 0, duration: 1.1, ease: 'power3.out', stagger: .13, ...vars, scrollTrigger: enter(trigger, 'top 82%') });
  };
  group('.stats dl > div', '.stats dl', { y: 40 });
  group('.track figure', '.track', { x: 160, rotation: 4 });
  group('details', '.qa', { y: 30, stagger: .07 });
  group('.cols > div', 'footer', { y: 30 });

  /* Count up */
  $$('[data-count]').filter(below).forEach(el => {
    const n = { v: 0 }, to = +el.dataset.count;
    gsap.to(n, { v: to, duration: 2, ease: 'power3.out', scrollTrigger: enter('.stats dl'), onUpdate: () => el.textContent = Math.round(n.v) });
  });

  /* Transformations: rise in, then the handle sweeps once to show it moves */
  $$('.arches article').filter(below).forEach((a, i) => {
    const ba = $('.ba', a), input = $('input', ba), p = { x: 50 };
    const tl = gsap.timeline({ scrollTrigger: enter(a, 'top 80%'), delay: innerWidth > 800 ? i * .14 : 0 });
    tl.from(a, { y: 90, opacity: 0, duration: 1.2, ease: 'power3.out' })
      .to(p, { keyframes: [{ x: 76, duration: .7 }, { x: 26, duration: 1 }, { x: 50, duration: .7 }], ease: 'sine.inOut',
        onUpdate: () => { ba.style.setProperty('--x', p.x + '%'); input.value = p.x; } }, .7);
    input.addEventListener('pointerdown', () => tl.progress(1), { once: true });
  });

  /* Programs: side cards slide out from behind the middle one, the bow swings on */
  const wide = innerWidth > 1000, plans = $$('.plans article');
  if (below(plans[0])) {
    if (wide) {
      const tl = gsap.timeline({ scrollTrigger: enter('.plans', 'top 72%') });
      tl.from(plans[1], { y: 80, opacity: 0, duration: 1, ease: 'power3.out' })
        .from(plans[0], { xPercent: 60, opacity: 0, duration: 1.2, ease: 'power3.out' }, .35)
        .from(plans[2], { xPercent: -60, opacity: 0, duration: 1.2, ease: 'power3.out' }, .35);
    } else plans.forEach(a => gsap.from(a, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: enter(a, 'top 88%') }));
    gsap.from('.bow', { y: -120, rotation: -35, opacity: 0, duration: 1.8, ease: 'elastic.out(1,.5)', scrollTrigger: enter('.star-plan', 'top 68%'), delay: .4 });
  }

  /* Ribbon draws itself with the scroll */
  gsap.set('.ribbon path', { strokeDasharray: '1 1' });
  gsap.fromTo('.ribbon path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 85%', end: 'top 25%', scrub: .8 } });
  $$('.steps li').filter(below).forEach((li, i) => {
    const st = enter(li, 'top 82%'), delay = innerWidth > 800 ? i * .2 : 0;
    gsap.from($('.pearl', li), { scale: 0, duration: 1.4, ease: 'elastic.out(1,.6)', scrollTrigger: st, delay });
    gsap.from($$('h3, p', li), { y: 24, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', scrollTrigger: enter(li, 'top 82%'), delay: delay + .25 });
  });
  gsap.from('.cta img', { scale: .3, rotation: -50, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top 95%', end: 'top 35%', scrub: .7 } });

  if (hover) {
    /* Spotlight cards */
    $$('.plans article, .track figure').forEach(c => c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--gx', e.clientX - r.left + 'px');
      c.style.setProperty('--gy', e.clientY - r.top + 'px');
    }));
    /* Magnetic buttons */
    $$('.btn, .arrows button, .social a').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * .22); y((e.clientY - r.top - r.height / 2) * .3);
      });
      b.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }

  /* Click spark, with hearts */
  addEventListener('click', e => {
    if (!e.clientX && !e.clientY) return;
    if ($('#zoom').open) return;
    for (let i = 0; i < 7; i++) {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'spark'); s.setAttribute('aria-hidden', 'true');
      s.innerHTML = '<use href="#i-heart"/>';
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      document.body.append(s);
      const a = i / 7 * Math.PI * 2 + Math.random() * .5, d = 36 + Math.random() * 30;
      gsap.fromTo(s, { scale: .2 }, { x: Math.cos(a) * d, y: Math.sin(a) * d - 14, scale: .6 + Math.random() * .6, rotation: Math.random() * 80 - 40, opacity: 0, duration: .9, ease: 'power2.out', onComplete: () => s.remove() });
    }
  });

  ScrollTrigger.refresh();
});
