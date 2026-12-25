/* Glow Guide opening film: Darija voice-over, kinetic type, client stories,
   then mist and sakura petals that blow away to uncover the site.
   Everything runs on one GSAP timeline that follows the audio clock.
   To change a line, edit WORDS below; the numbers are seconds in intro.mp3 (45 s). */
(() => {
  const root = document.documentElement, box = document.getElementById('intro');
  const done = () => { root.classList.remove('intro-on'); window.introOpen = true; window.heroIn?.play(); window.lenis?.start(); };
  window.playIntro = run;
  if (!root.classList.contains('intro-on')) { window.introOpen = true; return; }
  clearTimeout(window.introGuard);
  if (!window.gsap) return done();
  run();

  function run() {
    root.classList.add('intro-on');
    window.introOpen = false;
    window.lenis?.stop();
    const others = [...document.body.children].filter(e => e !== box && !/SCRIPT/.test(e.tagName) && !e.inert);
    others.forEach(e => e.inert = true);

    /* ---------- scenes ---------- */
    const w = (t, text, cls = '') => `<span data-t="${t}" class="${cls}">${text}</span>`;
    const stars = '<span class="st">' + '<svg viewBox="0 0 24 24"><use href="#i-star"/></svg>'.repeat(5) + '</span>';
    const who = (l, name, city) => `<div class="who"><span><b>${name}</b><small>${city}</small></span>${stars}<i>${l}</i></div>`;
    const rule = n => `<div class="rule"><span>GLOW GUIDE</span><span>${n}</span></div>`;
    const pose = (n, cls = '') => `<img class="pose ${cls}" src="./assets/light-${n}.webp" alt="">`;
    const prop = (n, svg) => `<div class="prop p-${n}"><img src="./assets/film-${n}.webp" alt=""><svg viewBox="0 0 200 200">${svg}</svg></div>`;
    const no = '<svg class="mk" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#f0247f"/><path d="m13 13 14 14M27 13 13 27" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/></svg>';
    const yes = '<svg class="mk" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="m12 21 6 6 11-13" fill="none" stroke="#f0247f" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const msg = (y, l, wd, c, tx, t) => `<g class="ms" data-t="${t}"><rect x="${l}" y="${y}" width="${wd}" height="22" rx="10" fill="${c}"/><text x="${l + wd / 2}" y="${y + 14.600}" text-anchor="middle" font-size="8.500" font-weight="700" fill="${c === '#fff' ? '#2b0a1b' : '#fff'}">${tx}</text></g>`;
    const bits = (...l) => l.map(([n, x, y, z, b]) => `<img class="bit" data-z="${z}" src="./assets/${n}.webp" alt="" style="left:${x}%;top:${y}%;width:calc(var(--u)*${z * 20});filter:blur(${b}px)">`).join('');
    const arc = (n, t) => `<div class="arc" data-t="${t}"><div><img src="./images/after-${n}.webp" alt=""><img class="bf" src="./images/before-${n}.webp" alt=""><u></u><em>قبل</em></div></div>`;

    box.innerHTML = `
    <section class="sc dark" id="s1"><div class="beam"></div>${rule('01')}<div class="gho">الوزن</div>
      <div class="tx"><div>${w(.05, 'شحال')}${w(.3, 'هادي')}${w(.62, 'وانتي')}</div><div class="mid">${w(.9, 'باغية')}${w(1.24, 'تنقصي')}</div><div class="big">${w(1.6, 'فالوزن؟')}</div></div>
    </section>

    <section class="sc dark" id="s2"><div class="gho">فورمة</div><div class="beam"></div>
      <div class="tx"><div>${w(2.72, 'باغية')}${w(3.02, 'تصاوبي', 'b')}</div><div class="big">${w(3.35, 'الفورمة')}</div><div>${w(3.75, 'ديالك')}</div>
        <div>${w(4.3, 'وتحسي')}${w(4.78, '<b>براسك</b>')}${w(5.1, '<b>حسن؟</b>')}</div></div>
    </section>

    <section class="sc dark" id="s3">${rule('02')}<div class="gho">الوقت</div>
      <div class="tx"><div>${w(5.98, 'ولكن')}</div><div class="mid">${w(6.6, 'ما')}${w(6.95, 'عندكش')}</div><div class="big">${w(7.36, 'الوقت؟')}</div></div>
    </section>

    <section class="sc dark" id="sn">${rule('03')}<div class="gho">منين؟</div>
      <div class="tx"><div class="mid">${w(8.05, 'لا')}${w(8.25, 'برنامج؟')}</div><div class="mid">${w(9.38, 'لا')}${w(9.58, 'دايت؟')}</div><div>${w(10.5, 'وما')}${w(10.7, 'عارفاش')}</div><div class="big">${w(11.03, 'منين')}${w(11.28, 'تبداي؟')}</div></div>
      <div class="flood"></div></section>

    <section class="sc hot" id="s4"><div class="rays"></div><div class="gho">مرحبا</div>
      <div class="tx"><div class="mid">${w(12.23, 'راكي')}${w(12.66, 'جيتي')}</div><div class="big">${w(12.98, 'للبلاصة')}</div><div class="big">${w(13.5, 'الصحيحة')}</div></div>
    </section>

    <section class="sc dark" id="o1"><div class="gho">تمارين</div><div class="beam"></div><div class="beam b2"></div>
      <div class="tx"><div class="big">${w(14.45, 'تمارين')}</div><div class="mid">${w(15.05, 'على')}${w(15.3, 'قياسك')}</div><div>${w(15.75, 'فالدار')}${w(16.4, 'ولا')}${w(16.58, 'فالجيم!')}</div></div>
      <div class="art"><div class="floor"></div><img class="ket" src="./assets/film-kettle.webp" alt="">${yes}</div></section>

    <section class="sc paper" id="o2">${bits(['heart', 6, 60, 1.1, 0], ['star', 86, 12, 1, 0], ['heart', 84, 78, 2.6, 7])}<div class="gho">ماكلة</div>
      <div class="tx"><div class="mid">${w(17.46, 'ماكلة')}</div><div class="big">${w(18.0, 'صحية')}</div><div class="mid">${w(18.65, 'كتناسبك!')}</div></div>
      <div class="art"><div class="disc"></div><div class="prop"><img src="./assets/film-plate.webp" alt=""></div>${yes}</div></section>

    <section class="sc hot" id="o3"><div class="rays"></div>${bits(['star', 6, 50, 1, 0], ['heart', 88, 60, 1.2, 0])}
      <div class="tx"><div class="mid">${w(19.75, 'وكوتش')}${w(20.21, 'معاك')}</div><div class="big">${w(20.55, 'فالواتساب')}</div><div class="mid">${w(21.19, 'خطوة')}${w(21.83, 'بخطوة!')}</div></div>
      <div class="art"><div class="prop"><img src="./assets/film-phone.webp" alt=""><svg viewBox="0 0 200 200" font-family="Alexandria">${msg(56, 60, 66, '#f0247f', 'واجدة لليوم؟', 20.1)}${msg(86, 96, 44, '#2fbf62', 'واجدة!', 20.6)}${msg(116, 60, 72, '#f0247f', 'كملت التمرين', 21.1).replace('#f0247f', '#2fbf62').replace('x="60"', 'x="68"').replace('x="96"', 'x="104"')}${msg(146, 60, 60, '#f0247f', 'برافو عليك!', 21.6)}</svg></div>${yes}</div></section>

    <section class="sc dark stack" id="s5">${bits(['star', 6, 16, .9, 0], ['heart', 82, 78, 1.1, 0], ['heart', -8, 76, 3, 7])}${who('س', 'سارة', 'الرباط')}
      <div class="tx"><div>${w(24.36, 'نقصات')}</div></div>
      <div class="art s"><svg viewBox="0 0 200 200" fill="none" stroke="#ff4b9e">${[94, 84, 75, 67].map((r, i) => `<circle class="gr" cx="100" cy="100" r="${r}" stroke-width="${3 - i * .6}" opacity="${1 - i * .22}" pathLength="1" stroke-dasharray="1 1" transform="rotate(${i * 80} 100 100)"/>`).join('')}</svg><div class="num">0</div></div>
      <div class="tx"><div class="mid">${w(25.15, 'كيلو')}${w(25.75, 'فتلت')}${w(26.24, 'شهور')}</div></div></section>

    <section class="sc paper stack" id="s6">${bits(['heart', 6, 70, 1.2, 0], ['star', 84, 14, 1, 0], ['heart', 86, 74, 3, 7])}${who('ل', 'ليلى', 'كازا')}
      <div class="tx"><div>${w(28.8, 'أخيراً')}${w(29.42, 'لقات')}</div><div class="big">${w(29.76, 'البرنامج')}</div><div class="mid">${w(30.34, 'اللي')}${w(30.54, 'كيناسبها')}</div></div>
      <div class="art s">${prop('list', [62, 92, 122, 152].map(y => `<g class="ck"><circle cx="138" cy="${y}" r="12.500" fill="#f0247f"/><path d="m132 ${y} 5 5 8-9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></g>`).join(''))}</div></section>

    <section class="sc hot stack" id="s7"><div class="rays"></div>${bits(['star', 8, 58, 1.1, 0], ['heart', 84, 70, 1.3, 0], ['star', 88, 8, 2.6, 7])}<div class="gho">قوية</div>${who('ه', 'هند', 'طنجة')}
      <div class="tx"><div>${w(33.12, 'عمرها')}${w(33.65, 'ما')}${w(33.8, 'حسات')}${w(34.18, 'براسها')}</div><div class="big">${w(34.58, 'قويـــة')}</div><div class="mid">${w(35.02, 'بحال')}${w(35.3, 'دابا')}</div></div>
      <div class="art s"><img class="lift" src="./assets/dumbbell.webp" alt=""></div></section>

    <section class="sc dark stack" id="s8"><div class="beam"></div>
      <div class="tx"><div class="mid">${w(36.02, 'شوفي')}</div><div class="big">${w(36.42, 'الفرق')}</div><div class="mid">${w(36.8, 'بعينيك')}</div></div>
      <div class="arcs">${arc(1, 36)}${arc(2, 36.12)}${arc(3, 36.24)}</div></section>

    <section class="sc silky" id="s9"><div class="rays"></div><div class="cast"><div class="aura"></div>${pose('strong')}<img class="bow-i" src="./assets/bow.webp" alt=""></div><div class="shade"></div>
      <div class="gg">${[...'Glow'].map(c => `<span>${c}</span>`).join('')} <em>${[...'Guide'].map(c => `<span>${c}</span>`).join('')}</em></div>
      <div class="tx"><div class="big">${w(38.78, 'دابا')}${w(39.5, 'نوبتك!')}</div></div></section>

    <div class="hero"><div class="cast"><div class="aura"></div><div class="pin"></div><div class="ring"></div><div class="ring"></div><div class="ring"></div>
      ${'<img class="mini" src="./assets/film-clock.webp" alt="">'.repeat(6)}${['tired', 'hug', 'late', 'lost', 'open'].map(n => pose(n, 'p-' + n)).join('')}<div class="scan"></div><div class="pen"></div>
      ${prop('scale', '<path class="needle" d="M97 86 100 48l3 38z" fill="#f0247f"/><circle cx="100" cy="84" r="6" fill="#f0247f"/>')}${prop('clock', '<path class="hh" d="M100 110V70" stroke="#3a1026" stroke-width="6" stroke-linecap="round"/><path class="mh" d="M100 114V57" stroke="#3a1026" stroke-width="4" stroke-linecap="round"/><path class="ss" d="M100 120V52" stroke="#f0247f" stroke-width="2.200" stroke-linecap="round"/><circle cx="100" cy="104" r="5" fill="#f0247f"/>')}
      <div class="held a"><img src="./assets/film-list.webp" alt="">${no}</div><div class="held b"><img src="./assets/film-plate.webp" alt="">${no}</div></div></div>

    <canvas class="mist"></canvas><canvas class="fly"></canvas><div class="wait-i paper"><img src="./assets/heart.webp" alt=""></div>
    <div class="bar-i"></div>
    <div class="ui"><button class="snd" type="button"><svg class="ic" viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4z"/><path class="wv" d="M15.500 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg><span>شغلي الصوت</span></button>
      <button class="skip" type="button">تخطي</button></div>`;

    const q = s => box.querySelector(s), qa = s => [...box.querySelectorAll(s)];
    const OPEN = 41.65, END = 44.6;
    let opened = false;
    const open = () => {
      if (opened) return; opened = true;
      box.classList.add('clear'); box.style.background = 'none';
      qa('.sc').forEach(s => s.style.display = 'none');
      window.introOpen = true;
      window.heroIn?.restart();
    };

    /* ---------- timeline ---------- */
    const tl = gsap.timeline({ paused: true, onComplete: finish });
    qa('.tx span[data-t]').forEach(s => tl.fromTo(s, { opacity: 0, filter: 'blur(14px)', scale: 1.45, y: 12 },
      { opacity: 1, filter: 'blur(0px)', scale: 1, y: 0, duration: .42, ease: 'power3.out' }, Math.max(0, +s.dataset.t - .06)));
    qa('.gho').forEach(g => tl.fromTo(g, { x: '12vw' }, { x: '-12vw', duration: 5, ease: 'none' }, Math.max(0, +(g.parentNode.querySelector('[data-t]').dataset.t) - 1)));

    /* whip pan between scenes, with motion blur */
    const cut = (a, b, at, axis, dir) => {
      const p = axis === 'x' ? 'xPercent' : 'yPercent', s = at - .2;
      tl.set(b, { visibility: 'visible' }, s)
        .fromTo(b, { [p]: 100 * dir }, { [p]: 0, duration: .52, ease: 'power4.inOut' }, s)
        .to(a, { [p]: -100 * dir, duration: .52, ease: 'power4.inOut' }, s)
        .fromTo([a, b], { filter: 'blur(0px)' }, { keyframes: [{ filter: 'blur(12px)', duration: .24 }, { filter: 'blur(0px)', duration: .28 }], immediateRender: false, clearProps: 'filter' }, s)
        .set(a, { visibility: 'hidden' }, s + .56);
    };
    /* the camera never stops: cast, words and ghost word move at different speeds */
    const push = (id, at, d) => tl.fromTo(id + ' .tx', { scale: 1 }, { scale: 1.035, duration: d, ease: 'none' }, at);
    qa('.sc').forEach(sc => { const at = +(sc.querySelector('[data-t]').dataset.t) - .5;
      sc.querySelectorAll('.bit').forEach((b, i) => tl.fromTo(b, { y: 90 * b.dataset.z, rotation: i % 2 ? 30 : -30, scale: .4 }, { y: -60 * b.dataset.z, rotation: i % 2 ? -14 : 18, scale: 1, duration: 4.8, ease: 'power1.out' }, Math.max(0, at - 1.4))); });
    qa('.rays').forEach(r => tl.fromTo(r, { rotation: 0 }, { rotation: 40, duration: 5, ease: 'none' }, ({ s4: 12, o3: 19.3, s7: 31.1, s9: 37.3 })[r.parentNode.id]));
    tl.set('#s1', { visibility: 'visible' }, 0);
    cut('#s1', '#s2', 2.45, 'x', -1);
    cut('#s2', '#s3', 5.78, 'y', 1);
    cut('#s3', '#sn', 8, 'x', -1);
    cut('#s4', '#o1', 14.28, 'x', 1);
    cut('#o1', '#o2', 17.32, 'y', 1);
    cut('#o2', '#o3', 19.62, 'x', -1);
    cut('#o3', '#s5', 22.58, 'x', 1);
    cut('#s5', '#s6', 27.02, 'x', -1);
    cut('#s6', '#s7', 31.36, 'y', 1);
    cut('#s7', '#s8', 35.86, 'x', 1);

    /* one woman of light stays on screen while the words fly past; a sweep of light changes her pose */
    const C = () => q('.hero .cast').offsetHeight;
    const morph = (a, b, at, d = .5) => tl
      .fromTo(b, { '--k': '-16%' }, { '--k': '100%', duration: d, ease: 'sine.inOut' }, at)
      .fromTo(a, { '--h': '-16%' }, { '--h': '100%', duration: d, ease: 'sine.inOut' }, at)
      .fromTo('.scan', { y: () => -C(), opacity: 1 }, { y: 0, duration: d, ease: 'sine.inOut', immediateRender: false }, at)
      .to('.scan', { opacity: 0, duration: .12 }, at + d - .06);
    const beat = (at, k = 1.05) => tl.to('.hero .cast', { keyframes: [{ scale: k, duration: .12, ease: 'power2.out' }, { scale: 1, duration: .5, ease: 'power2.out' }] }, at);
    tl.fromTo('.hero', { scale: 1 }, { scale: 1.07, duration: 14, ease: 'none' }, 0)
      .fromTo('.hero .aura', { scale: .3, opacity: 0 }, { scale: 1, opacity: .4, duration: 1.2, ease: 'power2.out' }, .2);
    /* 1: a pen of light draws her, the needle climbs */
    tl.fromTo('.p-tired', { '--k': '-16%' }, { '--k': '100%', duration: 1.15, ease: 'sine.inOut' }, 0)
      .fromTo('.pen', { y: () => -C(), opacity: 1 }, { y: 0, duration: 1.15, ease: 'sine.inOut' }, 0)
      .fromTo('.pen', { x: () => -C() * .28 }, { x: () => C() * .28, duration: .115, repeat: 9, yoyo: true, ease: 'sine.inOut' }, 0)
      .to('.pen', { opacity: 0, duration: .15 }, 1.1)
      .from('#s1 .beam', { opacity: 0, scaleX: .2, duration: .7 }, 0)
      .fromTo('.p-scale', { y: '150%', rotationY: -75, rotationX: 40, rotation: -20 }, { y: '0%', rotationY: 22, rotationX: 10, rotation: -8, duration: .8, ease: 'back.out(1.400)' }, .55)
      .to('.p-scale', { rotationY: -14, rotationX: -6, rotation: 4, duration: 1, ease: 'sine.inOut' }, 1.35)
      .fromTo('.needle', { rotation: -100, svgOrigin: '100 84' }, { keyframes: [{ rotation: 92, duration: .6 }, { rotation: 30, duration: .25 }, { rotation: 80, duration: .25 }, { rotation: 58, duration: .25 }], ease: 'sine.inOut' }, .75)
      .to('.p-scale', { y: '190%', rotation: -40, duration: .4, ease: 'power3.in' }, 2.2);
    push('#s1', 0, 2.8);
    /* 2: she holds herself, and lights up on "feel good" */
    morph('.p-tired', '.p-hug', 2.75, .8);
    tl.to('.hero .aura', { scale: 1.3, opacity: 1, duration: .55, ease: 'power3.out' }, 4.72)
      .fromTo('.p-hug', { filter: 'brightness(1)' }, { keyframes: [{ filter: 'brightness(1.7)', duration: .15 }, { filter: 'brightness(1.15)', duration: .7 }], immediateRender: false }, 4.74)
      .to('.hero .aura', { scale: 1, opacity: .4, duration: .5 }, 5.6);
    beat(4.74, 1.07); push('#s2', 2.4, 3.6);
    /* 3: time running away */
    morph('.p-hug', '.p-late', 5.72, .5);
    tl.fromTo('.p-clock', { y: '160%', rotationY: 80, rotation: 30 }, { y: '0%', rotationY: -20, rotationX: 8, rotation: 8, duration: .7, ease: 'back.out(1.400)' }, 5.95)
      .to('.p-clock', { rotationY: 16, rotation: -6, duration: 1, ease: 'sine.inOut' }, 6.65)
      .to('.p-clock', { y: '190%', rotation: 50, duration: .36, ease: 'power3.in' }, 7.68)
      .fromTo('.ss', { rotation: 0, svgOrigin: '100 104' }, { rotation: 2900, duration: 2.2, ease: 'power2.in' }, 5.9)
      .fromTo('.mh', { rotation: 0, svgOrigin: '100 104' }, { rotation: 1260, duration: 2.2, ease: 'power2.in' }, 5.9)
      .fromTo('.hh', { rotation: 120, svgOrigin: '100 104' }, { rotation: 330, duration: 2.2, ease: 'power2.in' }, 5.9);
    /* a storm of clocks circles her, faster and faster */
    const orbit = { a: 0 }, minis = qa('.mini');
    tl.fromTo(minis, { opacity: 0 }, { opacity: 1, duration: .3, stagger: .05 }, 6.2).to(minis, { opacity: 0, duration: .2 }, 7.8)
      .fromTo(orbit, { a: 0 }, { a: 5.2, duration: 2, ease: 'power2.in', onUpdate: () => minis.forEach((m, i) => {
        const a = orbit.a + i / minis.length * 6.283, z = Math.sin(a), h = m.parentNode.offsetHeight;
        gsap.set(m, { x: Math.cos(a) * h * .42, y: z * h * .1 - h * .12 + (i % 2 ? -h * .14 : h * .08), scale: .75 + z * .4, rotation: a * 60 + i * 40, zIndex: z > 0 ? 3 : 0 });
      }) }, 6.1);
    push('#s3', 5.7, 2.3);
    /* 3b: no program, no diet: each one lands above a hand and gets crossed out */
    morph('.p-late', '.p-lost', 7.8, .45);
    [['.a', 8.2, 8.75], ['.b', 9.4, 9.85]].forEach(([k, at, x], n) => { const e = '.held' + k; beat(x, .97); tl
      .fromTo(e, { y: '-300%', rotation: n ? 40 : -40, scale: .7, opacity: 0 }, { y: '0%', rotation: n ? 7 : -7, scale: 1, opacity: 1, duration: .55, ease: 'back.out(1.300)' }, at)
      .fromTo(e + '>img', { filter: 'grayscale(0) brightness(1)' }, { filter: 'grayscale(1) brightness(.8)', duration: .25 }, x)
      .fromTo(e + ' .mk', { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: .4, ease: 'back.out(2.600)' }, x)
      .to(e, { keyframes: [{ x: 7, duration: .05 }, { x: -7, duration: .07 }, { x: 4, duration: .07 }, { x: 0, duration: .08 }] }, x)
      .to(e, { y: '10%', duration: .7, repeat: 1, yoyo: true, ease: 'sine.inOut' }, x + .3)
      .to(e, { scale: 0, rotation: 180, duration: .28, ease: 'power3.in' }, 11.72); });
    push('#sn', 7.9, 4);
    /* pink light bursts out from behind her and the dark is gone */
    tl.to('.hero .aura', { opacity: .1, duration: 1 }, 10.4).to('.hero .aura', { scale: 1.6, opacity: 1, duration: .3, ease: 'power3.in' }, 11.72)
      .fromTo('.flood', { scale: 0 }, { scale: 1, duration: .42, ease: 'power3.in' }, 11.82)
      .set('#s4', { visibility: 'visible' }, 12.24).set('#sn', { visibility: 'hidden' }, 12.28)
      .to('.hero .aura', { opacity: 0, duration: .3 }, 12.24);
    /* 4: her worry turns into a smile, the heart lands, rings go out */
    morph('.p-lost', '.p-open', 12.02, .4); beat(12.24, 1.08);
    tl.fromTo('.pin', { scale: 0, rotation: -50 }, { scale: 1, rotation: -4, duration: .8, ease: 'back.out(1.800)' }, 12.3)
      .fromTo('.ring', { scale: .3, opacity: .9 }, { scale: 3.2, opacity: 0, duration: 1.5, stagger: .22, ease: 'power2.out', immediateRender: false }, 12.4)
      .to('.pin', { keyframes: [{ scale: 1.12, duration: .18 }, { scale: 1, duration: .22 }], repeat: 1 }, 13.2)
      .to('.hero', { xPercent: -100, duration: .52, ease: 'power4.inOut' }, 14.08).set('.hero', { visibility: 'hidden' }, 14.64);
    push('#s4', 12.2, 2.4);
    /* the answer to each need: training, food, a coach */
    const mark = (id, at) => tl.fromTo(id + ' .mk', { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: .5, ease: 'back.out(2.600)' }, at);
    tl.from('#o1 .beam', { opacity: 0, scaleX: .2, duration: .6, stagger: .12 }, 14.4)
      .from('#o1 .floor', { opacity: 0, scale: .3, duration: .7 }, 14.7)
      .fromTo('.ket', { y: '-150%', rotation: -35 }, { y: '0%', rotation: 0, duration: .8, ease: 'bounce.out' }, 14.4)
      .to('.ket', { keyframes: [{ y: '-14%', rotation: 12, duration: .45, ease: 'power2.out' }, { y: '0%', rotation: -6, duration: .4, ease: 'power2.in' }, { y: '-8%', rotation: 6, duration: .4, ease: 'power2.out' }] }, 15.75)
      .from('#o2 .disc', { scale: 0, duration: .6, ease: 'back.out(1.600)' }, 17.35)
      .fromTo('#o2 .prop', { y: '110%', rotation: -160, rotationX: 50, scale: .6 }, { y: '0%', rotation: 0, rotationX: 0, scale: 1, duration: 1, ease: 'back.out(1.200)' }, 17.35)
      .to('#o2 .prop', { rotation: 14, duration: 1.4, ease: 'sine.inOut' }, 18.35)
      .fromTo('#o3 .prop', { y: '110%', rotationY: 85, rotation: 14 }, { y: '0%', rotationY: -16, rotation: 4, duration: .85, ease: 'back.out(1.300)' }, 19.65)
      .to('#o3 .prop', { rotationY: 14, rotation: -3, duration: 2, ease: 'sine.inOut' }, 20.5);
    qa('.ms').forEach(g => tl.fromTo(g, { scale: 0, transformOrigin: '50% 100%' }, { scale: 1, duration: .4, ease: 'back.out(2)' }, +g.dataset.t));
    mark('#o1', 15.6); mark('#o2', 18.6); mark('#o3', 21.2);

    /* 5-7: testimonials */
    const badge = (id, at) => tl.fromTo(id + ' .who', { y: 60, scale: .6, opacity: 0, rotation: 5 }, { y: 0, scale: 1, opacity: 1, rotation: 0, duration: .6, ease: 'back.out(1.700)' }, at)
      .fromTo(id + ' .st svg', { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: .4, stagger: .07, ease: 'back.out(2.500)' }, at + .3);
    badge('#s5', 22.65); badge('#s6', 27.15); badge('#s7', 31.45);
    const n = { v: 0 }, num = q('.num');
    tl.fromTo('.gr', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.9, stagger: .15, ease: 'power2.inOut' }, 23.2)
      .fromTo(num, { opacity: 0, scale: .5 }, { opacity: 1, scale: 1, duration: .5, ease: 'power3.out' }, 24.05)
      .fromTo(n, { v: 0 }, { v: 10, duration: .65, ease: 'power2.out', onUpdate: () => num.textContent = Math.round(n.v) }, 24.2)
      .to(num, { keyframes: [{ scale: 1.22, duration: .12 }, { scale: 1, duration: .4 }] }, 24.85)
      .fromTo('#s6 .prop', { y: '60%', rotationY: 85, rotation: 12, opacity: 0 }, { y: '0%', rotationY: -18, rotationX: 8, rotation: 4, opacity: 1, duration: .9, ease: 'back.out(1.300)' }, 27.4)
      .fromTo('.ck', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: .4, stagger: .42, ease: 'back.out(2.500)' }, 29)
      .to('#s6 .prop', { rotationY: 16, rotation: -3, scale: 1.06, duration: 2.8, ease: 'sine.inOut' }, 28.4)
      .fromTo('.lift', { y: '70%', rotation: 24, opacity: 0 }, { y: '12%', rotation: 12, opacity: 1, duration: .8, ease: 'power3.out' }, 31.8)
      .to('.lift', { y: '-4%', rotation: -10, scale: 1.18, duration: .6, ease: 'back.out(2)' }, 34.48)
      .to('.lift', { rotation: -4, duration: 1.2, ease: 'sine.inOut' }, 35.1);
    /* 8: before and after */
    qa('.arc').forEach((a, i) => {
      const d = a.firstChild, em = a.querySelector('em');
      tl.fromTo(a, { y: '60%', rotation: (i - 1) * 16, opacity: 0 }, { y: '0%', rotation: (i - 1) * 3, opacity: 1, duration: .65, ease: 'power3.out' }, 35.8 + i * .1)
        .fromTo(d, { '--x': '100%' }, { '--x': '0%', duration: .8, ease: 'power2.inOut' }, 36.35 + i * .14)
        .call(() => em.textContent = tl.time() > 36.6 ? 'بعد' : 'قبل', null, 36.75 + i * .14);
    });
    tl.to('.arcs', { scale: 1.06, duration: 1.8, ease: 'none' }, 35.9)
      /* 9: flash into the name */
      .to('#s8', { scale: 1.9, opacity: 0, filter: 'blur(10px)', duration: .32, ease: 'power3.in' }, 37.42)
      .set('#s9', { visibility: 'visible' }, 37.5).from('#s9', { opacity: 0, scale: .82, duration: .45, ease: 'power3.out' }, 37.5)
      .set('#s8', { visibility: 'hidden' }, 37.76)
      .fromTo('.gg span', { opacity: 0, y: '.5em', rotation: 14, filter: 'blur(12px)' }, { opacity: 1, y: 0, rotation: 0, filter: 'blur(0px)', duration: .55, stagger: .05, ease: 'power3.out', clearProps: 'filter' }, 38.2)
      .fromTo('.bow-i', { scale: 0, rotation: -70 }, { scale: 1, rotation: 8, duration: 1, ease: 'elastic.out(1,.6)' }, 38.72)
      .to('#s9 .pose', { keyframes: [{ filter: 'brightness(1.6)', duration: .12 }, { filter: 'brightness(1)', duration: .7 }] }, 39.44)
      .fromTo('#s9 .aura', { scale: .4, opacity: 0 }, { scale: 1.15, opacity: 1, duration: 1.2, ease: 'power2.out' }, 37.6)
      .fromTo('#s9 .pose', { '--k': '-16%' }, { '--k': '100%', duration: .75, ease: 'sine.inOut' }, 37.5)
      .fromTo('#s9 .cast', { scale: 1 }, { scale: 1.08, duration: 3.4, ease: 'none' }, 37.6)
      .to('#s9', { scale: 1.12, duration: 1.9, ease: 'power1.in' }, 39.7)
      .call(open, null, OPEN)
      .fromTo('.bar-i', { scaleX: 0 }, { scaleX: 1, duration: OPEN, ease: 'none' }, 0)
      .to({}, { duration: .01 }, END);

    /* ---------- petals, hearts and mist ---------- */
    /* mist is soft, so it is drawn at an eighth of the size and stretched */
    const cv = q('.fly'), fly = cv.getContext('2d'), mv = q('.mist'), fog = mv.getContext('2d'), F = 1 / 8;
    let c = fly, Q;
    let W, H, K;
    const size = () => { K = Math.min(devicePixelRatio || 1, 1.5); W = box.clientWidth; H = box.clientHeight; cv.width = W * K; cv.height = H * K; mv.width = Math.ceil(W * F); mv.height = Math.ceil(H * F); };
    size(); addEventListener('resize', size);
    const sprite = (s, draw) => { const o = document.createElement('canvas'); o.width = o.height = s; const x = o.getContext('2d'); x.translate(s / 2, s / 2); draw(x, s / 2); return o; };
    const petal = (a, b, blur) => sprite(128, (x, r) => {
      if (blur) x.filter = `blur(${blur}px)`;
      const g = x.createLinearGradient(0, -r * .8, 0, r * .8); g.addColorStop(0, a); g.addColorStop(1, b);
      x.fillStyle = g; x.beginPath(); x.moveTo(0, r * .78);
      x.bezierCurveTo(-r * .72, r * .3, -r * .62, -r * .62, -r * .2, -r * .76); x.lineTo(0, -r * .56); x.lineTo(r * .2, -r * .76);
      x.bezierCurveTo(r * .62, -r * .62, r * .72, r * .3, 0, r * .78); x.fill();
      x.strokeStyle = 'rgb(214 40 120/.22)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, r * .6); x.quadraticCurveTo(r * .06, 0, 0, -r * .4); x.stroke();
    });
    const P = [petal('#fff', '#ffb3d3'), petal('#ffe3ef', '#ff8dc3'), petal('#ffd0e4', '#ff5fa8')], Pb = [petal('#fff', '#ffb3d3', 7), petal('#ffd0e4', '#ff7ab8', 7)];
    const puff = sprite(256, (x, r) => { const g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgb(255 240 247/.95)'); g.addColorStop(.45, 'rgb(255 222 236/.55)'); g.addColorStop(1, 'rgb(255 214 232/0)'); x.fillStyle = g; x.fillRect(-r, -r, r * 2, r * 2); });
    const heart = sprite(96, (x, r) => { x.fillStyle = '#fff'; x.scale(r / 13, r / 13); x.translate(-12, -12.500); x.fill(new Path2D('M12 21.200 4.200 13.400a5.500 5.500 0 0 1 7.800-7.800 5.500 5.500 0 0 1 7.800 7.800z')); });
    let seed = 11; const R = (a = 0, b = 1) => { seed = seed * 16807 % 2147483647; return a + (b - a) * seed / 2147483647; };
    const amb = Array.from({ length: 16 }, () => ({ x: R(), y: R(), z: R(.4, 1), v: R(.05, .12), p: R(0, 9), k: R(0, 3) | 0 }));
    const burst = Array.from({ length: innerWidth < 700 ? 24 : 36 }, () => ({ a: R(0, 6.283), d: R(.25, 1.1), s: R(.4, 1.2), r: R(-2, 2), t: R(0, .5) }));
    const few = innerWidth < 700;
    const glow = sprite(48, (x, r) => { const g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, '#fff'); g.addColorStop(.25, 'rgb(255 205 228/.9)'); g.addColorStop(1, 'rgb(255 75 158/0)'); x.fillStyle = g; x.fillRect(-r, -r, r * 2, r * 2); });
    const flow = Array.from({ length: few ? 90 : 150 }, () => ({ t: R(0, .7), x: R(-.2, .2), y: R(.35, .95), tx: R(), ty: R(.15, .9), b: R(-.25, .25), s: R(.5, 1.2) }));
    const wind = Array.from({ length: few ? 90 : 150 }, (_, i) => ({ t: R(-1.65, .15), d: R(1.3, 2.3), y: R(-.15, 1.05), dy: R(-.35, .3), a: R(.03, .12), f: R(2, 5), p: R(0, 6), z: Math.pow(R(), 2.2), r: R(-5, 5), k: i }));
    const away = Array.from({ length: few ? 60 : 100 }, (_, i) => ({ t: R(-.15, .75), d: R(1, 2), a: R(0, 6.283), r0: R(.04, .5), z: R(.3, 1), r: R(-4, 4), k: i }));
    const puffs = Array.from({ length: 26 }, () => ({ x: R(-.1, 1.1), y: R(-.1, 1.1), s: R(.5, 1.05), t: R(-1.65, -.85), g: R(0, .9), p: R(0, 6) }));
    const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
    const put = (img, x, y, s, rot, al, flip = 1) => { if (al <= .01) return; c.globalAlpha = al; c.setTransform(Q * Math.cos(rot) * flip, Q * Math.sin(rot) * flip, -Q * Math.sin(rot), Q * Math.cos(rot), x * Q, y * Q); c.drawImage(img, -s / 2, -s / 2, s, s); };
    function draw() {
      const T = tl.time(), m = Math.max(W, H), u = Math.min(W, H);
      c = fly; Q = K;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
      if (T < OPEN) amb.forEach(b => {
        const y = ((b.y + T * b.v) % 1.2 - .1) * H, x = ((b.x + Math.sin(T * .7 + b.p) * .04 - T * b.v * .4) % 1 + 1) % 1 * W;
        put(P[b.k], x, y, u * .055 * b.z, T * .8 + b.p, .75, Math.cos(T * 1.6 + b.p));
      });
      if (T > 4.6 && T < 6.4) burst.forEach((b, i) => {      /* petals of joy around her */
        const k = cl((T - 4.6 - b.t * .3) / 1.6), e = 1 - Math.pow(1 - k, 3); if (!k) return;
        put(P[i % 3], (W > H ? W * .27 : W / 2) + Math.cos(b.a) * b.d * u * .75 * e, H * .66 + Math.sin(b.a) * b.d * u * .75 * e, u * .08 * b.s, b.r * k * 2 + b.a, 1 - k, Math.cos(k * 6 + b.a) * .8 + .2);
      });
      if (T > 37.75 && T < 39.3) {      /* her light becomes the name */
        const a = q('#s9 .cast').getBoundingClientRect(), b = q('.gg').getBoundingClientRect();
        flow.forEach(o => {
          const k = cl((T - 37.8 - o.t) / .75); if (!k || k === 1) return;
          const e = k * k * (3 - 2 * k), x0 = a.x + o.x * a.height, y0 = a.bottom - o.y * a.height, x1 = b.x + b.width * o.tx, y1 = b.y + b.height * o.ty;
          put(glow, x0 + (x1 - x0) * e + Math.sin(k * 3.14) * o.b * u, y0 + (y1 - y0) * e, u * .05 * o.s * (1.3 - .5 * k), 0, Math.min(1, k * 6) * Math.min(1, (1 - k) * 6));
        });
      }
      if (T > 12.2 && T < 14.5) burst.forEach(b => {
        const k = cl((T - 12.23 - b.t * .3) / 1.7), e = 1 - Math.pow(1 - k, 3); if (!k) return;
        put(heart, W / 2 + Math.cos(b.a) * b.d * m * .6 * e, H / 2 + Math.sin(b.a) * b.d * m * .6 * e, u * .07 * b.s, b.r * k, (1 - k) * .9);
      });
      if (T > OPEN - 1.75) {
        const M = T - OPEN;   /* seconds from the reveal */
        c = fog; Q = F; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, mv.width, mv.height);
        /* mist gathers, hides the change of scene, then thins from the middle out */
        const full = sm(-1.05, -.1, M) * (1 - sm(.1, 1.35, M));
        if (full > .004) {
          const o = sm(0, 1.35, M), g = c.createRadialGradient(mv.width / 2, mv.height / 2, 0, mv.width / 2, mv.height / 2, m * F * .75);
          g.addColorStop(0, `rgb(255 236 245/${full * (1 - o)})`); g.addColorStop(1, `rgb(255 214 232/${Math.min(1, full * 1.15)})`);
          c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.fillStyle = g; c.fillRect(0, 0, mv.width, mv.height);
        }
        puffs.forEach(b => {
          const on = sm(b.t, b.t + .9, M), off = sm(.1 + b.g, 1.7 + b.g, M), o = off * off;
          const dx = b.x - .5, dy = b.y - .5;
          put(puff, (b.x - .1 * (1 - on) + dx * o * 1.1 - M * .035) * W, (b.y + dy * o * .7 + Math.sin(M * .8 + b.p) * .015) * H, m * b.s * (1 + o * .7), b.p, on * (1 - off) * .85);
        });
        c = fly; Q = K;
        /* sakura: a gust sweeps across, then pulls away past the camera */
        wind.forEach(b => {
          const k = (M - b.t) / b.d; if (k <= 0 || k >= 1) return;
          const s = u * (.035 + .2 * b.z), img = b.z > .5 ? Pb[b.k % 2] : P[b.k % 3];
          put(img, (1.2 - 1.45 * (k * .55 + k * k * .45)) * W, (b.y + b.dy * k + Math.sin(k * b.f + b.p) * b.a) * H, s, b.p + b.r * k, Math.min(1, k * 8), Math.cos(k * 7 + b.p) * .8 + .2);
        });
        away.forEach(b => {
          const k = (M - b.t) / b.d; if (k <= 0 || k >= 1) return;
          const e = k * k, r = b.r0 + e * 1.25;
          put(e > .45 && b.z > .6 ? Pb[b.k % 2] : P[b.k % 3], W / 2 + Math.cos(b.a + k * .5) * r * m * .75, H / 2 + Math.sin(b.a + k * .5) * r * m * .75, u * .06 * b.z * (1 + e * 4), b.a + b.r * k, Math.min(1, k * 5) * (1 - sm(.8, 1, k)), Math.cos(k * 6 + b.a) * .8 + .2);
        });
      }
      c.globalAlpha = 1;
    }

    /* ---------- sound ---------- */
    const au = new Audio('./assets/intro.mp3'); au.preload = 'auto';
    const snd = q('.snd'), lab = snd.querySelector('span');
    let sound = false, ended = false;
    const label = () => { snd.classList.toggle('on', sound); lab.textContent = sound ? 'حبسي الصوت' : 'شغلي الصوت'; q('.wv').style.opacity = sound ? 1 : .25; };
    const tick = () => {
      if (sound && !au.paused && !au.ended && Math.abs(au.currentTime - tl.time()) > .09 && au.currentTime < END) tl.time(au.currentTime, false);
      draw();
    };
    const begin = () => { if (ended || tl.isActive() || tl.time() > 0) return; q('.wait-i').remove(); tl.play(0); };
    const withSound = () => {
      if (ended || sound) return;
      const from = tl.time() < 7 ? 0 : tl.time();       /* early tap: start the story again, with the voice */
      au.muted = false; au.currentTime = from;
      au.play().then(() => { if (ended) return au.pause(); sound = true; label(); q('.wait-i')?.remove(); tl.play(from); }).catch(() => {});
    };
    label();
    gsap.ticker.add(tick);
    const key = e => { if (e.key === 'Escape') skip(); };
    addEventListener('keydown', key);
    box.onclick = e => {
      if (e.target.closest('.skip')) return skip();
      if (e.target.closest('.snd') && sound) { sound = false; au.pause(); return label(); }
      if (tl.time() < OPEN) withSound();
    };
    function skip() {
      if (tl.time() >= OPEN - 1.75) return;
      gsap.to(au, { volume: 0, duration: .5, onComplete: () => au.pause() }); sound = false;
      q('.wait-i')?.remove();
      tl.play(OPEN - 1.5);
    }
    function finish() {
      ended = true; open();
      gsap.ticker.remove(tick); removeEventListener('resize', size); removeEventListener('keydown', key);
      au.pause(); others.forEach(e => e.inert = false);
      box.innerHTML = ''; box.className = 'intro'; box.style.background = ''; box.onclick = null;
      try { sessionStorage.setItem('introSeen', 1); } catch {}
      done();
    }

    /* Browsers only allow sound after a tap, unless they already trust the site.
       Try with sound first; if refused, play silently and offer the button. */
    const fonts = Promise.race([Promise.all([document.fonts.load('800 40px Alexandria', 'الوقت'), document.fonts.load('300 40px Alexandria', 'الوقت'), document.fonts.load('600 40px "Playfair Display"'), ...qa('img').map(i => i.decode().catch(() => {}))]), new Promise(r => setTimeout(r, 3500))]);
    fonts.catch(() => {}).then(() => {
      const late = setTimeout(begin, 1500);
      au.play().then(() => { clearTimeout(late); if (ended || tl.time() > 0) { if (!sound) au.pause(); return; } sound = true; label(); au.currentTime = 0; begin(); })
        .catch(() => { clearTimeout(late); begin(); });
    });
    window.introTl = tl;
  }
})();
