/* site.js — Dancor Plumbing interaction layer. Runs after the CCC engine (premium2.js),
   which already provides Lenis smooth scroll (window.__lenis), grain, cursor, [data-reveal],
   magnetic buttons and the footer aurora. */
(function () {
  const D = document, body = D.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const lenis = window.__lenis || null;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) window.scrollTo(0, 0);
  if (lenis) lenis.stop();

  /* =====================================================================
     1. SPLIT LINES (measured after webfonts load, re-split on resize)
     ===================================================================== */
  const splits = [];
  function splitEl(el) {
    if (!window.SplitType) { el.classList.add('is-split'); return; }
    const s = new SplitType(el, { types: 'lines', lineClass: 'split-line' });
    s.lines.forEach(l => { const span = D.createElement('span'); while (l.firstChild) span.appendChild(l.firstChild); l.appendChild(span); });
    el.classList.add('is-split');
    return s;
  }
  function revealLines(el, delay = 0) {
    el.dataset.shown = '1';
    [...el.querySelectorAll('.split-line')].forEach((l, i) => setTimeout(() => l.classList.add('in'), delay + i * 95));
  }
  const lineIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { revealLines(e.target); lineIO.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px', threshold: .12 });

  function initLines() {
    D.querySelectorAll('[data-lines]').forEach(el => {
      const s = splitEl(el); splits.push({ el, s });
      if (reduce) { el.querySelectorAll('.split-line').forEach(l => l.classList.add('in')); return; }
      lineIO.observe(el);
    });
    const h1 = D.getElementById('h1');
    const s = splitEl(h1); splits.push({ el: h1, s, hero: true });
  }
  let lastW = innerWidth;
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - lastW) < 40) return; lastW = innerWidth;
    clearTimeout(initLines._t);
    initLines._t = setTimeout(() => splits.forEach(o => {
      if (!o.s) return;
      o.s.revert(); const ns = splitEl(o.el); o.s = ns;
      if (o.el.dataset.shown || reduce) o.el.querySelectorAll('.split-line').forEach(l => l.classList.add('in'));
    }), 250);
  });

  /* =====================================================================
     2. LOADER — the page's boot script plays the intro first and only then
        runs this file (see dancor.mjs), so by now the intro has played.
        Hand off once the hero photo is in and the main thread is quiet
        again (all the setup below has finished), so the exit never stutters.
     ===================================================================== */
  window.__siteBooted = true;
  const loader = D.getElementById('loader');
  const heroImg = D.querySelector('.hero-frame img');
  const heroReady = !heroImg || heroImg.complete ? Promise.resolve()
    : new Promise(r => { heroImg.addEventListener('load', r, { once: true }); heroImg.addEventListener('error', r, { once: true }); });
  (D.fonts ? D.fonts.ready : Promise.resolve()).then(() => initLines());
  // resolves after 3 steady frames in a row (main thread idle), or after cap ms
  const calm = (cap) => new Promise(r => {
    const s = performance.now(); let p = 0, n = 0;
    (function f() { requestAnimationFrame(t => { n = p && t - p < 40 ? n + 1 : 0; p = t; if (n >= 3 || t - s > cap) r(); else f(); }); })();
  });
  const MIN = reduce ? 300 : 1800;
  let finished = false;
  setTimeout(() => {
    const t0 = window.__lt0 || 0;
    Promise.race([heroReady, new Promise(r => setTimeout(r, 4000))])
      .then(() => new Promise(r => setTimeout(r, Math.max(0, MIN - (performance.now() - t0)))))
      .then(() => calm(1200))
      .then(() => { if (finished) return; if (!loader || !loader.isConnected) { finished = true; startSite(); } else finishLoader(); });
  }, 0);

  function finishLoader() {
    finished = true;
    // glide the loader logo onto the nav logo (same artwork, same proportions), then swap them
    const lg = loader.querySelector('.l-logo'), nl = D.querySelector('.n-logo img');
    let fly = false;
    if (!reduce && lg && nl) {
      const a = lg.getBoundingClientRect(), b = nl.getBoundingClientRect();
      if (a.width && b.width) {
        lg.style.setProperty('--fx', (b.left + b.width / 2 - (a.left + a.width / 2)).toFixed(1) + 'px');
        lg.style.setProperty('--fy', (b.top + b.height / 2 - (a.top + a.height / 2)).toFixed(1) + 'px');
        lg.style.setProperty('--fs', (b.width / a.width).toFixed(4));
        fly = true;
      }
    }
    loader.classList.add('out', fly ? 'fly' : 'fade');
    setTimeout(startSite, reduce ? 0 : 360);
    setTimeout(() => { body.classList.add('logo-in'); loader.remove(); }, reduce ? 420 : 1010);
    // re-measure scroll effects only once the hand-off and hero reveal are done (it's heavy)
    setTimeout(() => { const go = () => { if (hasGsap) ScrollTrigger.refresh(); }; window.requestIdleCallback ? requestIdleCallback(go, { timeout: 800 }) : go(); }, reduce ? 500 : 1900);
  }

  function startSite() {
    body.classList.remove('is-loading');
    body.classList.add('ready');
    if (lenis) lenis.start();
    const h1 = D.getElementById('h1');
    if (h1) revealLines(h1, 120);
    if (location.hash) { const t = D.querySelector(location.hash); if (t) setTimeout(() => go(t), 300); }
  }

  /* =====================================================================
     3. HERO WATER — WebGL caustics (animated Voronoi light network with
        domain warp) + ripples from the cursor, taps and ambient drips.
     ===================================================================== */
  (function heroGL() {
    const cv = D.getElementById('heroGL'); if (!cv) return;
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fs = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;uniform float uTime;uniform vec4 uR[8];
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i).x,h2(i+vec2(1.,0.)).x,f.x),mix(h2(i+vec2(0.,1.)).x,h2(i+vec2(1.,1.)).x,f.x),f.y);}
float edge(vec2 x,float t){vec2 n=floor(x),f=fract(x);float F1=8.,F2=8.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j));vec2 o=h2(n+g);o=.5+.42*sin(t+6.2831*o);
    vec2 r=g+o-f;float d=dot(r,r);if(d<F1){F2=F1;F1=d;}else if(d<F2){F2=d;}}
  return sqrt(F2)-sqrt(F1);}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;float t=uTime;
  vec2 disp=vec2(0.);float ring=0.;
  for(int k=0;k<8;k++){vec4 r=uR[k];float age=t-r.z;
    if(r.w>0.&&age>0.&&age<3.5){vec2 d=p-r.xy;float dist=length(d);float band=dist-age*.42;
      float w=exp(-band*band*90.)*exp(-age*1.7)*r.w;float osc=sin(band*70.);
      disp+=normalize(d+1e-4)*w*osc*.013;ring+=w*(.5+.5*osc);}}
  vec2 q=p*2.6+disp*4.;
  q+=.3*vec2(vn(q*1.4+t*.09)-.5,vn(q*1.4-t*.075+7.3)-.5);
  float e1=edge(q,t*.3);float e2=edge(q*1.85+3.1,t*.38);
  float c=pow(1.-smoothstep(0.,.28,e1),2.6)*.7+pow(1.-smoothstep(0.,.22,e2),2.6)*.45;
  float la=smoothstep(1.45,0.,length(p-vec2(.55,.42)));
  float lb=smoothstep(1.2,0.,length(p-vec2(-.7,.62)))*.45;
  float L=.16+.84*max(la,lb);
  vec3 bg=vec3(.028,.048,.085);vec3 blue=vec3(.087,.477,.98);
  vec3 base=vec3(.05,.085,.15)+blue*(.11*la+.06*lb); // lifted navy with soft pools of blue light
  vec3 col=base+blue*c*.17*L+vec3(.55,.8,1.)*pow(c,4.)*.05*L+blue*ring*.07;
  col=mix(col,bg,smoothstep(-.05,-.62,p.y)*.55);
  gl_FragColor=vec4(col,1.);
}`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; };
    const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs); if (!v || !f) return;
    const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(pr, 'uRes'), uTime = gl.getUniformLocation(pr, 'uTime'), uR = gl.getUniformLocation(pr, 'uR');
    const rip = new Float32Array(32); let ri = 0;
    let scale = 1, W = 1, H = 1, rect = cv.getBoundingClientRect();
    function size() {
      rect = cv.getBoundingClientRect();
      scale = Math.min(devicePixelRatio || 1, 1.5) * (innerWidth < 760 ? .6 : .75);
      W = Math.max(2, Math.round(rect.width * scale)); H = Math.max(2, Math.round(rect.height * scale));
      cv.width = W; cv.height = H; gl.viewport(0, 0, W, H);
    }
    size(); addEventListener('resize', size);
    const t0 = performance.now(); const now = () => (performance.now() - t0) / 1000;
    function addRipple(cx, cy, s) {
      const x = ((cx - rect.left) * scale - .5 * W) / H;
      const y = ((rect.height - (cy - rect.top)) * scale - .5 * H) / H;
      rip.set([x, y, now(), s], ri * 4); ri = (ri + 1) % 8;
    }
    let lx = -999, ly = -999, lt = 0;
    const hero = D.querySelector('.hero');
    hero.addEventListener('pointermove', e => {
      const n = performance.now(); rect = cv.getBoundingClientRect();
      if (Math.hypot(e.clientX - lx, e.clientY - ly) > 80 || n - lt > 420) { addRipple(e.clientX, e.clientY, .32); lx = e.clientX; ly = e.clientY; lt = n; }
    }, { passive: true });
    hero.addEventListener('pointerdown', e => { rect = cv.getBoundingClientRect(); addRipple(e.clientX, e.clientY, .7); }, { passive: true });
    // ambient drips so it is alive with no input
    (function drip() {
      if (!reduce) { rect = cv.getBoundingClientRect(); addRipple(rect.left + rect.width * (.35 + Math.random() * .6), rect.top + rect.height * (.15 + Math.random() * .6), .35); }
      setTimeout(drip, 4200 + Math.random() * 3000);
    })();
    let vis = true;
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(cv);
    function frame() {
      if (vis && !D.hidden) {
        gl.uniform2f(uRes, W, H); gl.uniform1f(uTime, reduce ? 12.0 : now()); gl.uniform4fv(uR, rip);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    frame();
  })();

  /* =====================================================================
     4. SCROLL-DRIVEN MOTION (GSAP ScrollTrigger, synced to Lenis by the engine)
     ===================================================================== */
  // problem paragraph: wrap words (keeping <em>) so they brighten as you scroll
  const scrubText = D.getElementById('scrubText');
  if (scrubText) {
    const wrapWords = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = D.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(D.createTextNode(part));
            else { const s = D.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrapWords(n);
      });
    };
    wrapWords(scrubText);
    if (hasGsap && !reduce) {
      gsap.to(scrubText.querySelectorAll('.w'), { opacity: 1, stagger: .12, ease: 'none',
        scrollTrigger: { trigger: scrubText, start: 'top 80%', end: 'bottom 42%', scrub: .6 } });
    }
  }

  if (hasGsap && !reduce) {
    // hero parallax out
    gsap.to('.hero-visual', { yPercent: -9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-copy', { y: -70, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // about: image opens from an inset frame and settles
    gsap.fromTo('#aboutImg', { clipPath: 'inset(13% 11% 13% 11% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none',
      scrollTrigger: { trigger: '#aboutImg', start: 'top 92%', end: 'top 30%', scrub: .5 } });
    gsap.fromTo('#aboutImg img', { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#aboutImg', start: 'top bottom', end: 'bottom 40%', scrub: true } });

    // work gallery: pinned horizontal travel with inner parallax (desktop only)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 961px)', () => {
      const track = D.getElementById('workTrack'), bar = D.getElementById('workBar');
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tween = gsap.to(track, { x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '.work', start: 'top top', end: () => '+=' + dist(), pin: '.work-pin', scrub: .7, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: self => { bar.style.width = (self.progress * 100).toFixed(2) + '%'; } } });
      track.querySelectorAll('.wp-img img').forEach(img => {
        gsap.fromTo(img, { xPercent: 5 }, { xPercent: -5, ease: 'none',
          scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    });
  }

  /* =====================================================================
     5. REVEALS: review cards (staggered, highlight sweeps in) + price card
     ===================================================================== */
  const cardIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, sib = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--sd', (sib * .12) + 's');
    el.classList.add('in'); cardIO.unobserve(el);
  }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  D.querySelectorAll('.rc').forEach(el => cardIO.observe(el));

  /* =====================================================================
     6. REVIEW CAROUSEL — one row, auto-rotating, draggable with inertia
        (mouse + touch), pauses on hover/focus.
     ===================================================================== */
  (function carousel() {
    const car = D.getElementById('car'); if (!car) return;
    const rows = [...car.querySelectorAll('.car-row')].map((row, ri) => {
      const track = row.querySelector('.car-track');
      [...track.children].forEach(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
      const st = { row, track, dir: +row.dataset.dir || -1, x: 0, v: 0, drag: false, lastX: 0, lastT: 0, moved: 0, w: 0 };
      st.measure = () => { st.w = track.scrollWidth / 2; };
      st.measure(); st.x = ri ? -st.w * .35 : 0;
      row.addEventListener('pointerdown', e => {
        if (e.button !== undefined && e.button !== 0) return;
        st.drag = true; st.moved = 0; st.lastX = e.clientX; st.lastT = performance.now(); st.v = 0;
        car.classList.add('dragging');
      });
      addEventListener('pointermove', e => {
        if (!st.drag) return;
        const n = performance.now(), dx = e.clientX - st.lastX, dt = Math.max(8, n - st.lastT);
        st.x += dx; st.moved += Math.abs(dx); st.v = st.v * .2 + (dx / dt * 1000) * .8;
        st.lastX = e.clientX; st.lastT = n;
      }, { passive: true });
      const up = () => { if (!st.drag) return; st.drag = false; car.classList.remove('dragging'); if (performance.now() - st.lastT > 90) st.v = 0; };
      addEventListener('pointerup', up); addEventListener('pointercancel', up);
      row.addEventListener('click', e => { if (st.moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
      row.addEventListener('dragstart', e => e.preventDefault());
      return st;
    });
    addEventListener('resize', () => rows.forEach(r => r.measure()));
    let hover = false, focus = false, vis = false;
    car.addEventListener('mouseenter', () => { hover = true; });
    car.addEventListener('mouseleave', () => { hover = false; });
    car.addEventListener('focusin', () => focus = true);
    car.addEventListener('focusout', () => focus = false);
    car.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') rows.forEach(r => r.v += 900);
      if (e.key === 'ArrowRight') rows.forEach(r => r.v -= 900);
    });
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(car);
    const BASE = reduce ? 0 : 36;
    let prev = performance.now();
    (function loop(now) {
      const dt = Math.min(.05, (now - prev) / 1000); prev = now;
      if (vis) rows.forEach(r => {
        if (!r.drag) {
          const goal = (hover || focus) ? 0 : r.dir * BASE;
          r.v += (goal - r.v) * Math.min(1, dt * (Math.abs(r.v) > Math.abs(goal) + 40 ? 1.6 : 2.4));
          r.x += r.v * dt;
        }
        if (r.w > 0) { while (r.x <= -r.w) r.x += r.w; while (r.x > 0) r.x -= r.w; }
        r.track.style.transform = `translate3d(${r.x.toFixed(2)}px,0,0)`;
      });
      requestAnimationFrame(loop);
    })(prev);
  })();


  /* =====================================================================
     7. SERVICES — a real job photo follows the cursor on hover
     ===================================================================== */
  (function servicesFloat() {
    const fl = D.getElementById('svcFloat'); if (!fl || !fine) return;
    const img = fl.querySelector('img');
    let mx = innerWidth / 2, my = innerHeight / 2, fx = mx, fy = my, active = false;
    D.querySelectorAll('.svc').forEach(s => {
      s.addEventListener('mouseenter', () => { if (img.getAttribute('src') !== s.dataset.img) img.src = s.dataset.img; fl.classList.add('on'); active = true; });
      s.addEventListener('mouseleave', () => { fl.classList.remove('on'); active = false; });
    });
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function f() {
      fx += (mx - fx) * .13; fy += (my - fy) * .13;
      if (active || fl.classList.contains('on')) fl.style.transform = `translate3d(${(fx + 36).toFixed(1)}px,${(fy - 170).toFixed(1)}px,0) rotate(${clamp((mx - fx) * .04, -8, 8).toFixed(2)}deg)`;
      requestAnimationFrame(f);
    })();
  })();

  /* =====================================================================
     8. NAV, ANCHORS, MOBILE BAR, FAQ
     ===================================================================== */
  const nav = D.getElementById('nav'), mbar = D.getElementById('mbar');
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    if (mbar) mbar.classList.toggle('on', y > innerHeight * .7);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function go(t) {
    if (lenis) lenis.scrollTo(t, { offset: t === 0 ? 0 : -86, duration: 1.5 });
    else (t === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : t.scrollIntoView({ behavior: 'smooth' }));
  }
  D.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#top' || id === '#') { e.preventDefault(); go(0); return; }
    if (id === '#main') return;
    const t = D.querySelector(id); if (!t) return;
    e.preventDefault(); go(t);
  }));

  // FAQ: only one open at a time, and let ScrollTrigger re-measure after height changes
  const dets = [...D.querySelectorAll('.faq details')];
  dets.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) dets.forEach(o => { if (o !== d) o.open = false; });
    if (hasGsap) setTimeout(() => ScrollTrigger.refresh(), 60);
  }));

  /* =====================================================================
     9. FOOTER — rising water bubbles over the engine's aurora
     ===================================================================== */
  (function bubbles() {
    const cv = D.getElementById('footBubbles'); if (!cv) return;
    const ctx = cv.getContext('2d'); let W = 0, H = 0, dpr = 1, ps = [], vis = false;
    function size() {
      const r = cv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(clamp(W / 18, 30, 90));
      ps = Array.from({ length: n }, () => spawn(true));
    }
    function spawn(any) {
      const ring = Math.random() < .32;
      return { x: Math.random() * W, y: any ? Math.random() * H : H + 10, r: ring ? 2 + Math.random() * 4.5 : .6 + Math.random() * 2,
        vy: 14 + Math.random() * 38, amp: 4 + Math.random() * 16, f: .4 + Math.random() * 1.2, ph: Math.random() * 6.28,
        a: .25 + Math.random() * .6, ring };
    }
    size(); addEventListener('resize', size);
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(cv);
    let prev = performance.now();
    (function loop(now) {
      const dt = Math.min(.05, (now - prev) / 1000); prev = now;
      if (vis && !reduce) {
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < ps.length; i++) {
          const p = ps[i]; p.y -= p.vy * dt; p.ph += p.f * dt;
          if (p.y < -12) { ps[i] = spawn(false); continue; }
          const x = p.x + Math.sin(p.ph) * p.amp, fade = clamp(p.y / (H * .55), 0, 1) * p.a;
          ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, 6.2832);
          if (p.ring) { ctx.strokeStyle = `rgba(120,180,255,${(fade * .7).toFixed(3)})`; ctx.lineWidth = 1; ctx.stroke(); }
          else { ctx.fillStyle = `rgba(92,167,255,${fade.toFixed(3)})`; ctx.shadowColor = 'rgba(22,122,250,.9)'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0; }
        }
      }
      requestAnimationFrame(loop);
    })(prev);
  })();

  /* =====================================================================
     10. DEPTH — the fixed blue light fields drift at different rates as
         you scroll, so sections slide over a softly moving background.
     ===================================================================== */
  (function depth() {
    const box = D.getElementById('depth'); if (!box || reduce) return;
    const [a, b, c] = box.children; let ticking = false;
    const upd = () => {
      ticking = false;
      const max = Math.max(1, D.documentElement.scrollHeight - innerHeight), p = scrollY / max, t = p * Math.PI * 2;
      const vw = innerWidth / 100, vh = innerHeight / 100;
      a.style.transform = `translate3d(${(Math.sin(t * 1.5) * 18 + p * 30) * vw}px,${(Math.cos(t * 2) * 14 + 6) * vh}px,0)`;
      b.style.transform = `translate3d(${(-Math.sin(t * 1.2) * 16 - p * 18) * vw}px,${Math.sin(t * 2.4) * 22 * vh}px,0)`;
      c.style.transform = `translate3d(${Math.cos(t * 1.7) * 20 * vw}px,${(-Math.sin(t * 1.4) * 16) * vh}px,0) scale(${1 + Math.sin(t * 3) * .12})`;
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); upd();
  })();

  /* =====================================================================
     11. MAP — iframe ignores the pointer until you choose to use it, so
         scrolling past it never gets trapped in the map.
     ===================================================================== */
  (function mapFrame() {
    const mf = D.getElementById('mapFrame'); if (!mf) return;
    const on = () => mf.classList.add('live'), off = () => mf.classList.remove('live');
    if (!fine) mf.querySelector('.map-hint').textContent = 'Tap to explore the map';
    mf.querySelector('.map-hint').addEventListener('click', on);
    mf.querySelector('.map-view').addEventListener('click', e => { if (!mf.classList.contains('live')) on(); });
    mf.addEventListener('mouseleave', off);
    D.addEventListener('pointerdown', e => { if (!mf.contains(e.target)) off(); });
  })();

  /* =====================================================================
     12. THE NINE WORRIES — accordion. One answer open at a time; closed
         panels are inert (no hidden focus). Re-measures scroll effects
         after each change so the pinned gallery below stays in sync.
     ===================================================================== */
  (function worries() {
    const items = [...D.querySelectorAll('.acc-item')]; if (!items.length) return;
    const nav = D.getElementById('nav');
    let refreshT;
    const remeasure = () => {
      clearTimeout(refreshT);
      refreshT = setTimeout(() => {
        if (lenis && lenis.resize) lenis.resize();
        if (hasGsap) ScrollTrigger.refresh();
      }, reduce ? 0 : 800);
    };
    const set = (it, open) => {
      it.classList.toggle('open', open);
      const b = it.querySelector('.acc-btn'), p = it.querySelector('.acc-panel');
      b.setAttribute('aria-expanded', open);
      if (open) p.removeAttribute('inert'); else p.setAttribute('inert', '');
      const pc = it.querySelector('.pricecard'); // rating bars fill as the answer opens
      if (pc) { clearTimeout(pc._t); if (open) pc._t = setTimeout(() => pc.classList.add('in'), reduce ? 0 : 380); else pc.classList.remove('in'); }
    };
    items.forEach(it => it.querySelector('.acc-btn').addEventListener('click', () => {
      const opening = !it.classList.contains('open');
      items.forEach(o => { if (o !== it && o.classList.contains('open')) set(o, false); });
      set(it, opening);
      remeasure();
      if (!opening) return;
      // when an answer above closes, this row slides up: keep its header on screen
      setTimeout(() => {
        const top = it.getBoundingClientRect().top, off = (nav ? nav.offsetHeight : 70) + 12;
        if (top < off || top > innerHeight * .6) {
          if (lenis) lenis.scrollTo(it, { offset: -off, duration: 1 });
          else scrollTo({ top: scrollY + top - off, behavior: reduce ? 'auto' : 'smooth' });
        }
      }, reduce ? 0 : 780);
    }));
    // deep links like #w4 open that answer
    const fromHash = () => { const t = location.hash && D.querySelector(location.hash); if (t && t.classList.contains('acc-item') && !t.classList.contains('open')) t.querySelector('.acc-btn').click(); };
    addEventListener('hashchange', fromHash); fromHash();
  })();
})();
