/* Glow Guide animated background, used on every page.
   In the spirit of React Bits' Silk: one small WebGL renderer paints flowing
   satin for whichever sections are on screen, then petals, hearts and sparkles
   drift over it. The silk bends around the cursor, and scrolling stirs the petals.
   Each <canvas class="silk" data-silk="name"> picks its colours below:
   shadow, middle, highlight. Without WebGL, the CSS colour shows instead. */
{
  const TONES = {
    magenta: ['#8f0b46', '#d3246f', '#ff6fae'],
    candy:   ['#ff86bf', '#ffa9d0', '#ffd9ea'],
    bubble:  ['#ff62ab', '#ff93c6', '#ffc6e0'],
    plum:    ['#2b0519', '#63103c', '#b3246b'],
    hot:     ['#f0408e', '#ff72b2', '#ffacd1'],
    coral:   ['#ff7f98', '#ffa5b0', '#ffd8d2'],
    orchid:  ['#e67fd6', '#f3a8e4', '#ffd9f6'],
    rose:    ['#7d0a3e', '#c81f66', '#f7609f']
  };
  const FRAG = `precision highp float;uniform vec2 o,m;uniform float t,s,h;uniform vec3 a,b,c;
  float f(vec2 p){for(float i=1.;i<5.;i++){p.x+=.55/i*sin(i*1.7*p.y+t*.5+i);p.y+=.5/i*cos(i*1.4*p.x+t*.35);}return sin(p.x*1.6+p.y*2.1);}
  void main(){vec2 q=vec2(gl_FragCoord.x,h-gl_FragCoord.y)*s+o;vec2 d=q-m;q+=d*.35*exp(-dot(d,d)*7.);
  vec2 p=mat2(.8,-.6,.6,.8)*q*1.5;float e=.012,v=f(p);vec2 g=vec2(f(p+vec2(e,0))-v,f(p+vec2(0,e))-v)/e;
  vec3 n=normalize(vec3(-g*.34,1.));float l=max(dot(n,normalize(vec3(-.5,.6,.75))),0.);
  float k=pow(max(dot(n,normalize(vec3(-.3,.45,1.))),0.),24.);
  vec3 r=mix(a,b,smoothstep(.08,.72,l));r=mix(r,c,smoothstep(.72,1.,l)*.5+k*.38);gl_FragColor=vec4(r,1.);}`;

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rgb = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255);
  const SCALE = .4;
  const view = document.createElement('canvas');
  const gl = view.getContext('webgl', { antialias: false, powerPreference: 'low-power' });

  const start = () => {
    const prog = gl.createProgram();
    [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh);
    });
    gl.bindAttribLocation(prog, 0, 'p');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries([...'omtshabc'].map(n => [n, gl.getUniformLocation(prog, n)]));

    /* Petal, heart and sparkle, drawn once and reused */
    const sprite = (path, from, to) => {
      const c = document.createElement('canvas'); c.width = c.height = 96;
      const x = c.getContext('2d'), g = x.createLinearGradient(20, 10, 70, 90);
      g.addColorStop(0, from); g.addColorStop(1, to);
      x.fillStyle = g; x.scale(4, 4); x.fill(new Path2D(path));
      return c;
    };
    const petal = 'M12 1C19 5 22 12 17 19c-2 3-4 4-5 4s-4-1-6-4C1 12 6 5 12 1z';
    const heart = 'M12 21.200 4.200 13.400a5.500 5.500 0 0 1 7.800-7.800 5.500 5.500 0 0 1 7.800 7.800z';
    const spark = 'M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z';
    const LIGHT = [sprite(petal, '#fff', '#ffa3cb'), sprite(petal, '#ffd0e4', '#ff4b9e'), sprite(heart, '#ff5fa8', '#e6357f'), sprite(spark, '#fff', '#fff')];
    /* deeper pinks where the text is white, so words stay easy to read */
    const DEEP = [sprite(petal, '#ff8dc3', '#d92f76'), sprite(petal, '#ff6fae', '#b3145a'), sprite(heart, '#ff7ab8', '#e6357f'), sprite(spark, '#ffd0e4', '#ffd0e4')];
    const DARK = ['magenta', 'plum', 'rose'];

    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      if (mouse.x < -999) { mouse.sx = e.clientX; mouse.sy = e.clientY; }
      mouse.x = e.clientX; mouse.y = e.clientY;
    }, { passive: true });

    const layers = [...document.querySelectorAll('canvas.silk')].map(cv => {
      const L = { cv, shapes: DARK.includes(cv.dataset.silk) ? DEEP : LIGHT, x: cv.getContext('2d'), tone: TONES[cv.dataset.silk].map(rgb), on: false, bits: [] };
      new ResizeObserver(() => {
        L.w = cv.width = Math.max(1, cv.clientWidth); L.h = cv.height = Math.max(1, cv.clientHeight);
        const n = Math.max(8, Math.min(30, Math.round(L.w * L.h / 42000)));
        L.bits = Array.from({ length: n }, (_, i) => ({
          x: Math.random() * L.w, y: Math.random() * L.h, k: [0, 1, 0, 2, 3][i % 5],
          r: 9 + Math.random() * 15, a: Math.random() * 6.3, v: .25 + Math.random() * .5, w: Math.random() * 6.3
        }));
        paint(L, last, 1);
      }).observe(cv);
      new IntersectionObserver(([e]) => { L.on = e.isIntersecting; if (L.on) wake(); }).observe(cv);
      return L;
    });

    const fit = () => { view.width = Math.ceil(innerWidth * SCALE); view.height = Math.ceil((innerHeight + 200) * SCALE); };
    let last = 0, raf = 0, oldY = scrollY, gust = 0;
    fit();
    addEventListener('resize', fit);

    function paint(L, ms, step) {
      if (!L.w) return;
      const box = L.cv.getBoundingClientRect();
      /* only the slice of the section that is on screen */
      const top = Math.max(0, Math.min(L.h, -box.top - 60)), h = Math.min(L.h - top, innerHeight + 160);
      if (h <= 0) return;
      const unit = Math.min(Math.max(innerWidth, 520), 900), gw = Math.min(view.width, Math.ceil(L.w * SCALE)), gh = Math.min(view.height, Math.ceil(h * SCALE));
      gl.viewport(0, 0, gw, gh);
      gl.uniform1f(u.t, 4 + ms / 2300); gl.uniform1f(u.s, 1 / SCALE / unit); gl.uniform1f(u.h, gh);
      gl.uniform2f(u.o, 0, top / unit);
      gl.uniform2f(u.m, mouse.sx / unit, (mouse.sy - box.top) / unit);
      L.tone.forEach((c, i) => gl.uniform3fv(u['abc'[i]], c));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const x = L.x;
      x.globalAlpha = 1;
      x.drawImage(view, 0, view.height - gh, gw, gh, 0, top, L.w, h);
      for (const b of L.bits) {
        b.w += .012 * step; b.a += (.006 + Math.abs(gust) * .0016) * step;
        b.y += (b.v + gust * .05) * step; b.x += Math.sin(b.w) * .55 * step;
        const dx = b.x - mouse.x, dy = b.y + box.top - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 16900 && d2 > 1) { const f = (130 - Math.sqrt(d2)) * .03 * step / Math.sqrt(d2); b.x += dx * f; b.y += dy * f; }
        if (b.y > L.h + 30) b.y = -28; else if (b.y < -30) b.y = L.h + 28;
        if (b.x > L.w + 30) b.x = -28; else if (b.x < -30) b.x = L.w + 28;
        if (b.y < top - 30 || b.y > top + h + 30) continue;
        const star = b.k === 3;
        x.globalAlpha = star ? .35 + .5 * Math.abs(Math.sin(b.w * 2)) : .72;
        x.save(); x.translate(b.x, b.y); x.rotate(b.k === 2 ? Math.sin(b.a) * .5 : b.a);
        x.scale(star ? .6 : .55 + .45 * Math.abs(Math.cos(b.w)), star ? .6 : 1); /* petals tumble */
        x.drawImage(L.shapes[b.k], -b.r, -b.r, b.r * 2, b.r * 2);
        x.restore();
      }
    }
    function frame(ms) {
      raf = 0;
      if (!layers.some(l => l.on)) return;
      raf = requestAnimationFrame(frame);
      if (ms - last < 30 || window.introOpen === false) return;
      const step = Math.min(3, (ms - last) / 16.7);
      last = ms;
      gust += (Math.max(-40, Math.min(40, scrollY - oldY)) - gust) * .15; oldY = scrollY;
      mouse.sx += (mouse.x - mouse.sx) * .12; mouse.sy += (mouse.y - mouse.sy) * .12;
      layers.forEach(l => l.on && paint(l, ms, step));
    }
    function wake() {
      if (still) layers.forEach(l => l.on && paint(l, 0, 0));
      else if (!raf) raf = requestAnimationFrame(frame);
    }
    if (still) addEventListener('scroll', wake, { passive: true });
  };
  if (gl) start();
}
