// templates/dancor.mjs — custom long-form conversion template for Dancor Plumbing.
// Uses the CCC engine (premium2.css/js: grain, cursor, Lenis, reveals, footer aurora) untouched,
// plus its own site.css / site.js layer.

import { readFileSync } from 'node:fs';
// loader art is inlined so the intro never waits on (or races) a network request
const inline = (f) => 'data:image/webp;base64,' + readFileSync(new URL('../work/dancor/img/' + f, import.meta.url)).toString('base64');
const LOADER_SPRITE = inline('loader-sprite.webp'), LOADER_DROP = inline('loader-drop.webp');
// page scripts: downloaded in parallel during the intro, executed only after it has played (see boot script)
const SCRIPTS = ['https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js',
  'https://unpkg.com/lenis@1.1.14/dist/lenis.min.js', 'https://unpkg.com/split-type@0.3.4/umd/index.min.js', '_shared/premium2.js', 'site.js'];

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// [[phrase]] -> <mark>phrase</mark>, applied after escaping
const hl = (s) => esc(s).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>');
const initials = (n) => n.replace(/[^\p{L}\s&]/gu, '').split(/\s+/).filter(w => w && w !== '&').slice(0, 2).map(w => w[0].toUpperCase()).join('') || n[0].toUpperCase();
const pad = (i) => String(i + 1).padStart(2, '0');

const I = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" fill="currentColor"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  star: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.5l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" fill="currentColor"/></svg>',
  g: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zM6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2zM12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2 10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4.1 5.6-4.1z" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 6.4H17V3h-2.8a3.9 3.9 0 0 0-3.9 3.9v1.7H8V12h2.3v9h3.4v-9h2.8l.6-3.4h-3.4V6.9c0-.3.2-.5.5-.5z" fill="currentColor"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3.9" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  gc: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  drop: '<svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1C12 1 2 13.6 2 20.2A10 10 0 0 0 22 20.2C22 13.6 12 1 12 1z" fill="currentColor"/></svg>',
};
// ---- loader: the real logo sliced into letters (coordinates in logo.png pixels, 1998 x 522) ----
const LOGO_TOP = [[13, 299], [364, 646], [713, 996], [1060, 1330], [1376, 1666], [1715, 1989]]; // D A N C O R
const LOGO_BOT = [[16, 98], [282, 358], [544, 630], [820, 917], [1108, 1193], [1385, 1410], [1618, 1704], [1893, 1979]]; // P L U M B I N G
const pc = (v) => (v * 100).toFixed(4) + '%';
const box = (x, y, w, h) => `left:${pc(x / 1998)};top:${pc(y / 522)};width:${pc(w / 1998)};height:${pc(h / 522)}`;
const piece = (cls, x, y, w, h, vars) => `<span class="${cls}" style="${box(x, y, w, h)};${vars}"><i style="background-size:${pc(1998 / w)} ${pc(522 / h)};background-position:${pc(x / (1998 - w))} ${pc(y / (522 - h))}"></i></span>`;
const stars = (n = 5) => `<span class="stars" aria-label="${n} out of 5 stars">${I.star.repeat(n)}</span>`;

const reviewCard = (r, cls = 'rc') => `<figure class="${cls}">
      <div class="rc-top">${stars()}<span class="rc-g" role="img" aria-label="Google review">${I.gc}</span></div>
      <blockquote>“${hl(r.t)}”</blockquote>
      <figcaption><span class="av" aria-hidden="true">${esc(initials(r.n))}</span><span class="who"><b>${esc(r.n)}</b><small>${esc(r.ctx || 'Google review')}</small></span></figcaption>
    </figure>`;

export const page = (c) => {
  const b = c.biz;
  const tot = c.priceStats.great + c.priceStats.reasonable + c.priceStats.expensive;
  const pct = (v) => Math.round((v / tot) * 100);
  const est = `href="${b.estimate}" target="_blank" rel="noopener"`;

  const ld = {
    '@context': 'https://schema.org', '@type': 'Plumber', name: b.name, image: 'assets/og.jpg', telephone: b.phone, email: b.email,
    address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: 'Miramichi', addressRegion: b.region, postalCode: b.postal, addressCountry: 'CA' },
    areaServed: c.area.towns.map(t => ({ '@type': 'City', name: t })),
    sameAs: [b.facebook, b.instagram, b.google], founder: { '@type': 'Person', name: b.owner },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '22:00' }],
  };

  return `<!DOCTYPE html><html lang="en-CA"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>${esc(c.seo.title)}</title>
<meta name="description" content="${esc(c.seo.description)}">
<meta name="theme-color" content="#070c16">
<meta property="og:title" content="${esc(c.seo.title)}"><meta property="og:description" content="${esc(c.seo.description)}"><meta property="og:image" content="${c.seo.url ? c.seo.url + 'assets/og.jpg' : 'assets/og.jpg'}">${c.seo.url ? `<meta property="og:url" content="${c.seo.url}"><link rel="canonical" href="${c.seo.url}"><meta name="twitter:card" content="summary_large_image">` : ''}<meta property="og:type" content="website">
<link rel="icon" type="image/png" href="assets/favicon.png"><link rel="apple-touch-icon" href="assets/favicon.png">
${SCRIPTS.map(u => `<link rel="preload" as="script" href="${u}">`).join('')}
<link rel="preload" as="image" href="assets/${c.hero.img}.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="_shared/premium2.css">
<style>:root{--bg:${c.bg};--bg2:${c.bg2};--bg3:${c.bg3};--ink:${c.ink};--ink2:${c.ink2};--muted:${c.muted};--accent:${c.accent};--accent-t:${c.accentText};--accent-d:${c.accentDeep};--disp:'Archivo',system-ui,sans-serif;--sans:'Archivo',system-ui,sans-serif;--serif:'Instrument Serif',Georgia,serif}</style>
<link rel="stylesheet" href="site.css">
<script>document.documentElement.classList.add("js")</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head><body class="is-loading">
<div class="depth" id="depth" aria-hidden="true"><i class="d1"></i><i class="d2"></i><i class="d3"></i></div>

<!-- ============ LOADER: a drop falls into the waterline, the letters surface on the ripple,
     the drop bobs back into the "O", PLUMBING fans out, a gleam passes, then the logo glides into
     the nav while the waterline sweeps up the screen and clears it ============ -->
<div class="loader" id="loader" aria-hidden="true" style="--ls:url(${LOADER_SPRITE});--ld:url(${LOADER_DROP})">
  <div class="l-bg"></div>
  <div class="l-edge"></div>
  <div class="l-panel">
    <div class="l-stage">
      <div class="l-logo">
        <span class="l-line"></span>
        <span class="l-rings"><b></b><b></b><b></b></span>
        <span class="l-splash"><i style="--sx:-54px;--sy:-46px"></i><i style="--sx:-24px;--sy:-70px"></i><i style="--sx:6px;--sy:-84px"></i><i style="--sx:32px;--sy:-62px"></i><i style="--sx:58px;--sy:-40px"></i></span>
        ${LOGO_TOP.map(([x0, x1], i) => piece('lt', x0, 8, x1 - x0, 378, `--d:${Math.abs(i - 4)}`)).join('')}
        <span class="l-drop" style="${box(1446, 119, 150, 215)}"><i></i></span>
        <span class="l-fall" style="${box(1446, 119, 150, 215)}"><i></i></span>
        ${LOGO_BOT.map(([x0, x1], i) => piece('lb', x0, 427, x1 - x0, 85, `--d:${[3, 2, 1, 0, 0, 1, 2, 3][i]};--dx:${(((999 - (x0 + x1) / 2) / 1998) * 42).toFixed(2)}`)).join('')}
        <span class="l-sheen"><i></i></span>
      </div>
      <div class="l-meta">Licensed &amp; insured<i></i>Miramichi, NB</div>
    </div>
  </div>
</div>
<script>
/* Loader boot. A CSS animation only advances on rendered frames, so if heavy work lands on the
   main thread mid-intro, the intro freezes and then skips ahead. So:
   1. start it only once the page is parsed, the webfonts are in, the (inlined) logo art is
      decoded and frames are arriving steadily;
   2. run the page scripts (preloaded meanwhile) only after the intro has played. */
(function () {
  var D = document, l = D.getElementById('loader');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, INTRO = reduce ? 300 : 1800; // every intro animation has finished by 1.75s
  var SCRIPTS = ${JSON.stringify(SCRIPTS)};
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var frame = function () { return new Promise(function (r) { requestAnimationFrame(function () { r(); }); }); };
  // resolves after 3 steady frames in a row (main thread idle), or after cap ms
  var calm = function (cap) { return new Promise(function (r) {
    var s = performance.now(), p = 0, n = 0;
    (function f() { requestAnimationFrame(function (t) { n = p && t - p < 40 ? n + 1 : 0; p = t; if (n >= 3 || t - s > cap) r(); else f(); }); })();
  }); };
  var decode = function (v) {
    var m = /url\\(["']?([^"')]+)["']?\\)/.exec(getComputedStyle(l).getPropertyValue(v));
    if (!m) return 0; var i = new Image(); i.src = m[1]; return i.decode ? i.decode().catch(function () {}) : 0;
  };
  var boot = function () { SCRIPTS.forEach(function (src) { var s = D.createElement('script'); s.src = src; s.async = false; D.body.appendChild(s); }); };
  var parsed = new Promise(function (r) { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { r(); }, { once: true }); else r(); });
  if (!l) { parsed.then(boot); return; }
  var fonts = parsed.then(frame).then(function () { return D.fonts && D.fonts.ready; });
  Promise.race([Promise.all([parsed, fonts, decode('--ls'), decode('--ld')]), wait(3500)])
    .then(function () { return calm(900); })
    .then(function () {
      l.classList.add('go'); window.__lt0 = performance.now();
      setTimeout(boot, INTRO);
      // last resort: if the page scripts never take over, never trap the visitor behind the loader
      setTimeout(function () { if (!window.__siteBooted && l.isConnected) { D.body.classList.remove('is-loading'); D.body.classList.add('ready', 'logo-in'); l.remove(); } }, INTRO + 8000);
    });
})();
</script>

<a class="skip" href="#main">Skip to content</a>

<nav id="nav" aria-label="Main">
  <a class="n-logo" href="#top" aria-label="Dancor Plumbing home"><img src="assets/logo-sm.webp" alt="Dancor Plumbing" width="999" height="261"></a>
  <div class="nl"><a href="#services">Services</a><a href="#worries">Your worries</a><a href="#reviews">Reviews</a><a href="#work">Our work</a><a href="#about">About</a></div>
  <div class="n-cta">
    <a class="n-phone" href="tel:${b.tel}" data-magnetic>${I.phone}<span>${b.phone}</span></a>
    <a class="btn btn-sm" ${est} data-magnetic><span>Get an Estimate</span></a>
  </div>
</nav>

<main id="main">
<!-- ============ HERO ============ -->
<header class="hero" id="top">
  <canvas class="hero-gl" id="heroGL" aria-hidden="true"></canvas>
  <div class="hero-shade" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <div class="eyebrow h-in"><span class="pulse" aria-hidden="true"></span>${esc(c.hero.eye)}</div>
      <h1 class="h1" id="h1">${c.hero.h1}</h1>
      <p class="lede h-in">${esc(c.hero.lede)}</p>
      <div class="ctas h-in">
        <a class="btn btn-lg" href="tel:${b.tel}" data-magnetic>${I.phone}<span>Call Dan: ${b.phone}</span></a>
        <a class="btn-ghost" ${est}><span>Get a fast estimate</span>${I.arrow}</a>
      </div>
      <a class="proof h-in" href="${b.google}" target="_blank" rel="noopener">
        <span class="proof-score">${b.rating}</span>
        <span class="proof-txt">${stars()}<span><b>${b.reviewCount} Google reviews.</b> Every single one five stars.</span></span>
      </a>
    </div>
    <div class="hero-visual">
      <div class="hero-frame" id="heroFrame">
        <img src="assets/${c.hero.img}.webp" alt="${esc(c.hero.alt)}" width="1350" height="1800" fetchpriority="high">
        <span class="hero-tag">${esc(c.hero.tag)}</span>
      </div>
      <figure class="hero-chip">
        ${stars()}
        <blockquote>“${esc(c.hero.chip.q)}”</blockquote>
        <figcaption><span class="av" aria-hidden="true">${initials(c.hero.chip.n)}</span>${esc(c.hero.chip.n)} <small>· ${esc(c.hero.chip.ctx)}</small></figcaption>
      </figure>
    </div>
  </div>
  <div class="hero-scroll" aria-hidden="true"><span>Scroll</span><i></i></div>
</header>

<!-- ============ MARQUEE of real review phrases ============ -->
<section class="marquee" aria-label="Phrases from Dancor's Google reviews">
  <div class="mq-track">${[0, 1].map(k => `<div class="mq-set"${k ? ' aria-hidden="true"' : ''}>${c.marquee.map(m => `<span>“${esc(m)}”</span><i>${I.drop}</i>`).join('')}</div>`).join('')}</div>
</section>

<!-- ============ PROBLEM (scroll-scrubbed words) ============ -->
<section class="blk problem">
  <div class="wrap">
    <div class="kicker" data-reveal>${esc(c.problem.k)}</div>
    <p class="scrub-text" id="scrubText">${c.problem.text}</p>
  </div>
</section>

<!-- ============ SERVICES ============ -->
<section class="blk services" id="services">
  <div class="wrap">
    <header class="sec-head sec-head-row">
      <div><div class="kicker" data-reveal>${esc(c.services.k)}</div><h2 class="h2" data-lines>${c.services.h}</h2></div>
    </header>
    <div class="svc-list">
      ${c.services.items.map((s, i) => `<article class="svc" data-img="assets/${s.img}.webp" data-reveal>
        <div class="svc-n">${pad(i)}</div>
        <div class="svc-main"><h3>${esc(s.t)}</h3><p>${esc(s.p)}</p></div>
        <ul class="svc-tags">${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <img class="svc-thumb" src="assets/${s.img}.webp" alt="" loading="lazy">
      </article>`).join('\n      ')}
    </div>
  </div>
  <div class="svc-float" id="svcFloat" aria-hidden="true"><img alt=""></div>
</section>

<!-- ============ OBJECTIONS ============ -->
<section class="blk worries" id="worries">
  <div class="wrap">
    <header class="sec-head">
      <div class="kicker" data-reveal>${esc(c.worries.k)}</div>
      <h2 class="h2" data-lines>${c.worries.h}</h2>
      <p class="sec-p" data-reveal>${esc(c.worries.p)}</p>
    </header>
    <div class="acc" id="acc" data-reveal>
      ${c.objections.map((o, i) => `<div class="acc-item${i === 0 ? ' open' : ''}" id="w${i + 1}">
        <h3 class="acc-h"><button class="acc-btn" type="button" id="w${i + 1}-b" aria-expanded="${i === 0}" aria-controls="w${i + 1}-p">
          <span class="acc-n">${pad(i)}</span>
          <span class="acc-q">${esc(o.q)}</span>
          <span class="acc-meta">${I.gc}<span>${o.reviews.length} review${o.reviews.length > 1 ? 's' : ''}</span></span>
          <span class="acc-ic" aria-hidden="true"></span>
        </button></h3>
        <div class="acc-panel" id="w${i + 1}-p" role="region" aria-labelledby="w${i + 1}-b"${i === 0 ? '' : ' inert'}><div class="acc-inner"><div class="acc-body">
          <div class="acc-ans">
            <p class="obj-lead">${esc(o.lead)}</p>
            <p class="obj-body">${esc(o.a)}</p>
            ${o.price ? `<div class="pricecard">
              <div class="pc-title">How ${tot} customers rated Dancor’s price on Google</div>
              <div class="pc-bars">
                <div class="pc-row"><span>Great price</span><div class="pc-track"><i style="--w:${pct(c.priceStats.great)}%"></i></div><b>${c.priceStats.great}</b></div>
                <div class="pc-row"><span>Reasonable</span><div class="pc-track"><i style="--w:${pct(c.priceStats.reasonable)}%"></i></div><b>${c.priceStats.reasonable}</b></div>
                <div class="pc-row zero"><span>Expensive</span><div class="pc-track"><i style="--w:0%"></i></div><b>${c.priceStats.expensive}</b></div>
              </div>
              <div class="pc-sub">What customers reported paying</div>
              <ul class="pc-paid">${c.pricePaid.map(p => `<li><span>${esc(p.job)}</span><b>${esc(p.p)}</b><small>${esc(p.who)}</small></li>`).join('')}</ul>
              <p class="pc-note">Price ranges as reported by reviewers on Google. Every job is quoted before work begins.</p>
            </div>` : ''}
          </div>
          <div class="obj-revs${o.reviews.length === 1 ? ' one' : ''}">
            ${o.reviews.map(r => reviewCard(r, 'rc')).join('\n            ')}
          </div>
        </div></div></div>
      </div>`).join('\n      ')}
    </div>
    <div class="mid-cta" data-reveal>
      <p>That’s all nine. <em>Still have a question?</em> Ask the guy who’ll do the work.</p>
      <div class="ctas"><a class="btn" href="tel:${b.tel}" data-magnetic>${I.phone}<span>${b.phone}</span></a><a class="btn-ghost" ${est}><span>Request an estimate</span>${I.arrow}</a></div>
    </div>
  </div>
</section>

<!-- ============ REVIEW CAROUSEL (auto-rotating, draggable) ============ -->
<section class="blk reviews" id="reviews">
  <div class="wrap rv-head">
    <div>
      <div class="kicker" data-reveal>${esc(c.carousel.k)}</div>
      <h2 class="h2" data-lines>${c.carousel.h}</h2>
    </div>
    <div class="rv-side" data-reveal>
      <div class="rv-score"><b>${b.rating}</b>${stars()}<small>${b.reviewCount} reviews on Google</small></div>
      <p class="sec-p">${esc(c.carousel.p)}</p>
      <a class="btn-ghost" href="${b.google}" target="_blank" rel="noopener"><span>Read them all on Google</span>${I.arrow}</a>
    </div>
  </div>
  <div class="car" id="car" role="region" aria-label="Customer reviews carousel. Drag to browse." tabindex="0">
    <div class="car-row" data-dir="-1"><div class="car-track">${c.reviews.map(r => reviewCard(r, 'cc')).join('')}</div></div>
  </div>
</section>

<!-- ============ WORK GALLERY (pinned horizontal scroll) ============ -->
<section class="blk work" id="work">
  <div class="work-pin">
    <div class="wrap work-head">
      <div><div class="kicker">${esc(c.gallery.k)}</div><h2 class="h2">${c.gallery.h}</h2></div>
      <p class="sec-p">${esc(c.gallery.p)}</p>
    </div>
    <div class="work-track" id="workTrack">
      ${c.gallery.items.map((g, i) => `<figure class="wp${i % 3 === 1 ? ' wp-l' : ''}"><div class="wp-img"><img src="assets/${g.img}.webp" alt="${esc(g.cap)}, by Dancor Plumbing" loading="lazy"></div><figcaption><span>${pad(i)}</span>${esc(g.cap)}</figcaption></figure>`).join('\n      ')}
      <div class="wp wp-end"><p>Your job could be next.</p><a class="btn" ${est} data-magnetic><span>Get an Estimate</span>${I.arrow}</a></div>
    </div>
    <div class="work-progress" aria-hidden="true"><i id="workBar"></i></div>
  </div>
</section>

<!-- ============ ABOUT DAN ============ -->
<section class="blk about" id="about">
  <div class="wrap about-grid">
    <div class="about-img" id="aboutImg"><img src="assets/${c.about.img}.webp" alt="${esc(c.about.alt)}" loading="lazy"></div>
    <div class="about-copy">
      <div class="kicker" data-reveal>${esc(c.about.k)}</div>
      <h2 class="h2" data-lines>${c.about.h}</h2>
      ${c.about.p.map(p => `<p data-reveal>${esc(p)}</p>`).join('\n      ')}
      <div class="sig" data-reveal><span>${esc(b.owner)}</span><small>Owner · Licensed plumbing contractor</small></div>
      <ul class="creds" data-reveal>${c.about.creds.map(x => `<li>${I.check}${esc(x)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<!-- ============ AREA + FAQ ============ -->
<section class="blk area">
  <div class="wrap area-grid">
    <div>
      <div class="kicker" data-reveal>${esc(c.area.k)}</div>
      <h2 class="h2" data-lines>${c.area.h}</h2>
      <ul class="towns" data-reveal>${c.area.towns.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="sec-p" data-reveal>${esc(c.area.note)}</p>
    </div>
    <div class="faq" data-reveal>
      <div class="kicker">Quick answers</div>
      ${c.faq.map(f => `<details><summary><span>${esc(f.q)}</span><i>${I.plus}</i></summary><div class="faq-a"><p>${esc(f.a)}</p></div></details>`).join('\n      ')}
    </div>
  </div>
</section>

<!-- ============ FINAL CTA ============ -->
<section class="blk final" id="contact">
  <div class="final-glow" aria-hidden="true"></div>
  <div class="wrap">
    <div class="kicker" data-reveal>${esc(c.cta.k)}</div>
    <h2 class="h-final" data-lines>${c.cta.h}</h2>
    <p class="final-p" data-reveal>${esc(c.cta.p)}</p>
    <div class="final-ctas" data-reveal>
      <a class="final-phone" href="tel:${b.tel}" data-magnetic><span class="fp-ic">${I.phone}</span><span><small>Call Dan directly</small>${b.phone}</span></a>
      <a class="btn btn-lg btn-outline" ${est} data-magnetic><span>Request an Estimate</span>${I.arrow}</a>
    </div>
    <ul class="checks" data-reveal>${c.cta.checks.map(x => `<li>${I.check}${esc(x)}</li>`).join('')}</ul>
    <p class="hours" data-reveal>Office hours ${esc(b.hours)}. Nights, weekends and emergencies: call anyway.</p>
    <p class="ps" data-reveal>${c.cta.ps}</p>
  </div>
</section>

<!-- ============ MAP ============ -->
<section class="blk locate" id="find-us">
  <div class="wrap">
    <header class="loc-head">
      <div><div class="kicker" data-reveal>${esc(c.locate.k)}</div><h2 class="h2" data-lines>${c.locate.h}</h2></div>
      <p class="sec-p" data-reveal>${esc(c.locate.p)}</p>
    </header>
    <div class="map-frame" id="mapFrame" data-reveal>
      <div class="map-view">
      <iframe title="Map showing Dancor Plumbing at ${esc(b.street)}, ${esc(b.locality)}" src="https://maps.google.com/maps?q=${encodeURIComponent(c.locate.mapQuery)}&amp;t=m&amp;z=13&amp;hl=en&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <div class="map-tint" aria-hidden="true"></div>
      <button class="map-hint" type="button" aria-label="Interact with the map">Click to explore the map</button>
      </div>
      <div class="map-card">
        <img class="mc-logo" src="assets/logo-sm.webp" alt="Dancor Plumbing" width="999" height="261" loading="lazy">
        <div class="mc-row">${I.pin}<span>${esc(b.street)}<br>${esc(b.locality)}, ${b.region} ${b.postal}</span></div>
        <div class="mc-row">${I.clock}<span>${esc(b.hours)}<br><small>Emergencies: call anytime</small></span></div>
        <div class="mc-rating">${stars()}<span><b>${b.rating}</b> · ${b.reviewCount} Google reviews</span></div>
        <div class="mc-ctas">
          <a class="btn" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(c.locate.mapQuery)}" target="_blank" rel="noopener"><span>Get directions</span>${I.arrow}</a>
          <a class="btn btn-outline" href="tel:${b.tel}">${I.phone}<span>Call Dan</span></a>
        </div>
      </div>
    </div>
  </div>
</section>
</main>

<footer class="site-foot">
  <canvas class="foot-bubbles" id="footBubbles" aria-hidden="true"></canvas>
  <div class="wrap foot-inner">
    <div class="foot-top">
      <a class="foot-logo" href="#top" aria-label="Back to top"><img src="assets/logo.webp" alt="Dancor Plumbing" width="1998" height="522" loading="lazy"></a>
      <p class="foot-tag">Honest, precise, reliable plumbing for Miramichi and the North Shore.</p>
    </div>
    <div class="foot-cols">
      <div><h4>Talk to Dan</h4><a href="tel:${b.tel}">${b.phone}</a><a href="mailto:${b.email}">${b.email}</a></div>
      <div><h4>Find us</h4><p>${esc(b.street)}<br>${esc(b.locality)}<br>${b.region} ${b.postal}</p></div>
      <div><h4>Hours</h4><p>${esc(b.hours)}<br>Emergencies: call anytime</p></div>
      <div><h4>Elsewhere</h4><div class="socials"><a href="${b.google}" target="_blank" rel="noopener" aria-label="Google reviews">${I.g}</a><a href="${b.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a><a href="${b.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a></div><a href="${b.clientHub}" target="_blank" rel="noopener">Client login</a></div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} Dancor Plumbing. Licensed &amp; insured.</span><a href="#top">Back to top ↑</a></div>
  </div>
</footer>

<!-- mobile sticky action bar -->
<div class="mbar" id="mbar"><a href="tel:${b.tel}">${I.phone}<span>Call Dan</span></a><a ${est}><span>Get an Estimate</span>${I.arrow}</a></div>

<noscript><style>.loader{display:none}body.is-loading{overflow:auto}</style></noscript>
</body></html>`;
};
