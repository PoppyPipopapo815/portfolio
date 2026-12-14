/* =========================================================
   Portfolio script
   1. PROJECTS list (edit this to add your work)
   2. Pages (Home, About me, Stack, Experience, Projects, Contact)
   3. Agentic build animation
   ========================================================= */

/* ---------- 1. Projects ----------
   Add a project by copying one of the entries below.
   - title, kind:  project name and what it is
   - description:  one or two sentences on what it does
   - tags:         tools you used
   - link, linkLabel: optional URL and the text on its link
   - badge:        optional short text on a starburst sticker
   - media:        optional { type: 'image', src, alt }, { type: 'video', src, posterAt }
                   or { type: 'site', url } for a drawn browser window
                   (posterAt = the second of the video to show before it plays)
*/
const PROJECTS = [
  {
    title: 'TikTok LIVE overlays',
    kind: 'Web app for streamers',
    description: 'A no-code kit for TikTok LIVE Studio. Streamers sign in, design a live chat overlay in an editor with presets, fonts, colors and animations, then paste one link into their stream. It works in portrait and landscape, and a small Windows helper app brings the live chat in.',
    tags: ['Next.js', 'TypeScript', 'Postgres', 'Vercel'],
    badge: 'New',
    link: 'https://tiktok-overlay-olive.vercel.app/',
    linkLabel: 'Visit the site',
    media: {
      type: 'image',
      src: '/media/tiktok-overlay.jpg',
      alt: 'TikTok LIVE overlays home page with a phone showing the chat overlay and sample messages',
    },
  },
  {
    title: 'MY KU LIFE',
    kind: 'Roblox game',
    description: 'A roleplay game set on a Japanese-inspired university campus with cherry blossoms, classrooms, gardens and a gym. Players hang out with friends, explore by day and night, and rank up as students.',
    tags: ['Roblox Studio', 'Game design', 'Version 3.0'],
    badge: '2K+ visits',
    link: 'https://www.roblox.com/games/103755558437386/MY-KU-LIFE',
    linkLabel: 'Play on Roblox',
    media: {
      type: 'image',
      src: '/media/my-ku-life.jpg',
      alt: 'MY KU LIFE game thumbnail',
    },
  },
  {
    title: 'KupalUniversity.blog',
    kind: 'Community website',
    description: 'The official site of Kupal University, a Filipino Roblox community on Discord. Rebuilt from scratch with a cinematic intro, the student council, a community handbook and a photo gallery.',
    tags: ['Web design', 'Community', 'Discord'],
    badge: 'Live',
    link: 'https://kupaluniversity.blog/',
    linkLabel: 'Visit the site',
    media: {
      type: 'image',
      src: '/media/ku-site.jpg',
      alt: 'Kupal University home page with the school seal and a photo of members in their Roblox uniforms',
    },
  },
  {
    title: 'Rich & Co. perfume ad',
    kind: 'Product video',
    description: 'A 49-second vertical ad for a perfume brand. 3D-rendered bottles float past roses, citrus and marble pedestals before the whole collection lines up for the reveal.',
    tags: ['Blender', 'DaVinci Resolve', '3D product ad'],
    badge: '3D ad',
    media: { type: 'video', src: '/media/richco-ad.mp4', posterAt: 24 },
  },
];

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// A strip of police tape: the words repeat, and the strip scrolls slowly
function tape(cls, words) {
  const run = Array(8).fill(`<span>${words} ★</span>`).join('');
  return `<span class="police ${cls}"><span class="run">${run}${run}</span></span>`;
}

// Repeat each ticker list so the tape is always full of words
function fillTickers() {
  document.querySelectorAll('.track').forEach((t) => { t.innerHTML = t.innerHTML.repeat(3); });
}

function renderProjects() {
  const list = document.getElementById('project-list');
  if (!list) return;

  if (!PROJECTS.length) {
    list.innerHTML = `
      <div data-build>
        <p class="hand -rotate-1 text-[clamp(1.6rem,1.4rem+.8vw,2rem)] text-berry">new projects coming soon</p>
        <p class="mt-4 max-w-[56ch]">
          My older project files were lost when I reformatted my PC, so I'm
          rebuilding them now. Want to see something specific I've worked on?
        </p>
        <a href="/contact"
           class="mt-5 inline-block font-medium text-berry underline decoration-2 underline-offset-[6px] hover:text-ink">
          Ask about my work
        </a>
      </div>`;
    return;
  }

  const tints = ['#ffb3d1', '#a9d2ff', '#d9ccff', '#ffd2a8'];
  const media = (m) => {
    if (!m) return '';
    if (m.type === 'site') {
      return `<div class="site-mock" role="img" aria-label="${esc(m.url)}, under construction">
        <div class="site-bar"><i></i><i></i><i></i><span>${esc(m.url)}</span></div>
        <div class="site-stage">
          ${tape('police-c', 'Keep out')}
          <span class="site-logo"><b>K</b><b>U</b></span>
          ${tape('police-a', 'Under construction')}
          ${tape('police-b', 'Back soon')}
        </div>
      </div>`;
    }
    if (m.type === 'video') {
      return `<div class="flex justify-center">
        <video class="block aspect-[9/16] h-[clamp(22rem,62vh,34rem)] max-w-full rounded-[6px]" src="${esc(m.src)}" controls playsinline preload="metadata" data-poster-at="${m.posterAt || 0}"></video>
      </div>`;
    }
    return `<div class="p-shot">
      <img class="block aspect-video w-full object-cover" src="${esc(m.src)}" alt="${esc(m.alt || '')}" width="768" height="432" loading="lazy" referrerpolicy="no-referrer">
    </div>`;
  };

  list.classList.remove('border-t-2', 'border-dashed', 'border-ink/20', 'pt-7');
  list.classList.add('grid', 'items-start', 'gap-x-[clamp(1.5rem,4vw,3rem)]', 'gap-y-12', 'md:grid-cols-2');
  list.innerHTML = PROJECTS.map((p, i) => `
    <article data-build class="note flex flex-col p-[clamp(1rem,2.5vw,1.5rem)]">
      <div class="relative">
        ${media(p.media)}
      </div>
      <h2 class="p-title">${esc(p.title)}</h2>
      ${p.kind ? `<p class="p-kind">${esc(p.kind)}</p>` : ''}
      <p class="mt-3 text-dusk">${esc(p.description || '')}</p>
      ${p.tags && p.tags.length ? `<ul class="mt-5 flex flex-wrap gap-2.5">${p.tags.map((t, k) =>
        `<li class="tag" style="--tint:${tints[(i + k) % tints.length]};--r:${k % 2 ? 1.5 : -1.5}deg">${esc(t)}</li>`).join('')}</ul>` : ''}
      ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener" class="link btn btn-primary mt-6 self-start">${esc(p.linkLabel || 'View project')}</a>` : ''}
    </article>`).join('');

  // Show a chosen frame before the video plays, then start from the beginning
  list.querySelectorAll('video[data-poster-at]').forEach((v) => {
    const at = Number(v.dataset.posterAt);
    if (!at) return;
    v.addEventListener('loadedmetadata', () => { v.currentTime = Math.min(at, v.duration || at); }, { once: true });
    v.addEventListener('play', () => { if (!v.dataset.started) { v.dataset.started = '1'; v.currentTime = 0; } });
  });
}

/* ---------- 2. Pages ---------- */
const PAGE_TITLES = {
  home: 'About me | Mochiii',
  stack: 'Stack | Mochiii',
  experience: 'Experience | Mochiii',
  projects: 'Projects | Mochiii',
  contact: 'Contact | Mochiii',
};

let builder = null;

/* Smooth scrolling. Lenis honors reduced motion on its own. */
const lenis = window.Lenis ? new Lenis({ autoRaf: true, lerp: 0.1 }) : null;
function jumpToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, behavior: 'instant' });
}

// The page-change burst: rings open from (x, y), the page name pops in, then onCovered() swaps what is underneath
function burst(label, x, y, onCovered) {
    document.querySelector('.wipe')?.remove();
    const w = document.createElement('div');
    w.className = 'wipe';
    w.setAttribute('aria-hidden', 'true');
    w.style.setProperty('--x', x + 'px');
    w.style.setProperty('--y', y + 'px');
    const star = (c) => '<svg class="spark" viewBox="-12 -12 24 24"><path d="M0-11C1.5-1.5 1.5-1.5 11 0 1.5 1.5 1.5 1.5 0 11-1.5 1.5-1.5 1.5-11 0-1.5-1.5-1.5-1.5 0-11Z" fill="' + c + '" stroke="#0b0812" stroke-width="1.6"/></svg>';
    w.innerHTML = '<i></i><i></i><i><b class="font-display">' + esc(label) + '</b></i>' +
      ['#fff', '#ff4f9a', '#7cc8ff', '#ffe27a', '#fff', '#ff4f9a', '#7cc8ff', '#ffe27a'].map(star).join('');
    cutOut(w.querySelector('b'), 4);
    document.body.appendChild(w);
    const layers = [...w.querySelectorAll('i')];
    SFX.play('whoosh', { x, rate: .9 });
    SFX.play('pop', { x, delay: .3, rate: .85 });
    const word = w.querySelector('b');
    const letters = [...word.querySelectorAll('.l')];
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40;
    const at = ' at ' + x + 'px ' + y + 'px)';
    const io = 'cubic-bezier(.65, 0, .35, 1)', out = 'cubic-bezier(.23, 1, .32, 1)', pop = 'cubic-bezier(.34, 1.56, .64, 1)';
    // 1. Three rings burst open from the click, one inside the next
    const opens = layers.map((l, k) => l.animate([{ clipPath: 'circle(0px' + at }, { clipPath: 'circle(' + R + 'px' + at }],
      { duration: 560, delay: k * 90, easing: io, fill: 'forwards' }));
    // 2. Stars fly out of the click point
    w.querySelectorAll('.spark').forEach((s, k) => {
      const ang = (k / 8) * Math.PI * 2 + .3, d = 160 + (k % 3) * 70;
      s.animate([{ transform: 'translate(0,0) scale(.3) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + Math.cos(ang) * d + 'px,' + Math.sin(ang) * d + 'px) scale(1.2) rotate(140deg)', opacity: 1, offset: .7 },
        { transform: 'translate(' + Math.cos(ang) * d * 1.15 + 'px,' + Math.sin(ang) * d * 1.15 + 'px) scale(0) rotate(200deg)', opacity: 0 }],
        { duration: 700, delay: 60, easing: out, fill: 'forwards' });
    });
    // 3. The page name pops in letter by letter
    letters.forEach((l, k) => l.animate([{ transform: 'scale(.2) rotate(-40deg) translateY(.6em)', opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 420, delay: 300 + k * 40, easing: pop, fill: 'backwards' }));
    word.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }], { duration: 900, delay: 300, easing: io, fill: 'forwards' });
    Promise.all(opens.map((o) => o.finished)).then(() => new Promise((res) => setTimeout(res, 260 + letters.length * 40))).then(() => {
      onCovered();
      SFX.play('impact', { rate: .9, vary: .03 });
      SFX.play('sweep', { rate: .85, delay: .05 });
      document.querySelector('main').animate([{ opacity: 0, transform: 'scale(.97) translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 180, easing: out, fill: 'backwards' });
      // 4. Letters drop away and the rings close into the center of the screen
      letters.forEach((l, k) => l.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(1.2em) rotate(' + (k % 2 ? 25 : -25) + 'deg) scale(.4)', opacity: 0 }],
        { duration: 300, delay: k * 25, easing: io, fill: 'forwards' }));
      word.animate([{ transform: 'scale(1.06)', opacity: 1 }, { transform: 'scale(.5) rotate(8deg)', opacity: 0 }], { duration: 380, delay: 140, easing: io, fill: 'forwards' });
      const c = ' at 50% 50%)';
      const closes = [...layers].reverse().map((l, k) => l.animate([{ clipPath: 'circle(' + R * 1.5 + 'px' + c }, { clipPath: 'circle(0px' + c }],
        { duration: 560, delay: 120 + k * 90, easing: io, fill: 'forwards' }));
      Promise.all(closes.map((o) => o.finished)).then(() => w.remove());
    }).catch(() => w.remove());
}

let lastTap = null;
document.addEventListener('pointerdown', (e) => { lastTap = { x: e.clientX, y: e.clientY }; }, true);
document.addEventListener('keydown', () => { lastTap = null; }, true);
function initPages() {
  const pages = [...document.querySelectorAll('[data-page]')];
  const links = [...document.querySelectorAll('[data-nav]')];
  const menuBtn = document.getElementById('menu-btn');
  const navList = document.getElementById('nav-list');

  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    navList.classList.toggle('max-md:hidden', !open);
    navList.classList.toggle('max-md:flex', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('nav')) setMenu(false); });

  const ROUTES = { home: '/', stack: '/stack', experience: '/experience', projects: '/projects', contact: '/contact' };
  const fromPath = () => {
    const p = location.pathname.replace(/\/+$/, '') || '/';
    return Object.keys(ROUTES).find((k) => ROUTES[k] === p) || null;
  };
  // Old links like /#stack still work, and get the clean address
  const legacy = location.hash.slice(1);
  if (ROUTES[legacy]) history.replaceState(null, '', ROUTES[legacy]);
  const fromHash = fromPath;
  let current = null;

  // Sweep a slash across the screen, swap the page while it covers everything
  let firstShow = true;
  function show(name, focus) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (firstShow || calm) { firstShow = false; swap(name, focus); return; }
    const x = lastTap ? lastTap.x : innerWidth / 2, y = lastTap ? lastTap.y : innerHeight / 2;
    burst((PAGE_TITLES[name] || '').split(' |')[0], x, y, () => swap(name, focus));
  }

  // Each page has its own background layout: the shards swing and flip into it while the page changes,
  // and the doodles pop back in one by one. Same function list in every pose, so each part tweens on its own
  const POSES = {
    home: "scale(1, 1) rotate(0deg) translate(0%, 0%)",
    stack: "scale(1.14, 1.14) rotate(-3deg) translate(2%, 1%)",
    experience: "scale(-1.12, 1.12) rotate(2deg) translate(1%, -1%)",
    projects: "scale(1.16, -1.16) rotate(-2deg) translate(-1%, 1%)",
    contact: "scale(-1.12, -1.12) rotate(3deg) translate(0%, 1%)",
  };
  let pose = null;
  function moveScene(name) {
    const s = document.querySelector(".scene .shards");
    const to = POSES[name] || POSES.home;
    if (!s || to === pose) return;
    const from = pose; pose = to; s.style.transform = to;
    if (!from || matchMedia("(prefers-reduced-motion: reduce)").matches || !s.animate) return;
    s.animate([{ transform: from }, { transform: to }], { duration: 1150, easing: "cubic-bezier(.65, 0, .35, 1)" });
    document.querySelectorAll(".scene .doodle").forEach((d, k) => d.animate(
      [{ scale: 0, rotate: (k % 2 ? 1 : -1) * 120 + "deg", opacity: 0 }, { scale: 1.3, rotate: "0deg", opacity: 1, offset: .6 }, { scale: 1, opacity: 1 }],
      { duration: 560, delay: 260 + k * 70, easing: "cubic-bezier(.34, 1.56, .64, 1)", fill: "backwards" }));
  }

  function swap(name, focus) {
    current = name;
    moveScene(name);
    let active = null;
    pages.forEach((p) => {
      p.hidden = p.dataset.page !== name;
      if (!p.hidden) active = p;
    });
    links.forEach((a) => {
      if (a.dataset.nav === name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = PAGE_TITLES[name];
    setMenu(false);
    jumpToTop();
    if (focus) active.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });
    if (builder) builder.enterPage(active);
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const name = Object.keys(ROUTES).find((k) => a.getAttribute('href') === ROUTES[k]);
    if (!name) return;
    e.preventDefault();
    if (name === current) { setMenu(false); return; }
    history.pushState({ page: name }, '', ROUTES[name]);
    show(name, true);
  });
  window.addEventListener('popstate', () => show(fromPath() || 'home', true));

  show(fromHash() || 'home', false);
}

/* ---------- 3. Agentic build ----------
   Every tool in the stack is a cursor. They wait stacked in one spot (the
   middle of the screen), burst out to their targets, and vanish once their drag is done.
   - On regular blocks, a cursor clicks and drags out a wireframe, which
     wipes open into the real content.
   - On the Stack page, each cursor grabs its own card and slams it into place.
*/
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
const AGENTS = [
  { name: 'HTML',       color: '#ff9f80' },
  { name: 'CSS',        color: '#7fb0ff' },
  { name: 'JavaScript', color: '#ffd84d' },
  { name: 'TypeScript', color: '#8aa8ff' },
  { name: 'React',      color: '#6fdcf0' },
  { name: 'Bootstrap',  color: '#b99cff' },
  { name: 'Tailwind',   color: '#6fe0e6' },
  { name: 'PHP',        color: '#a3abf0' },
  { name: 'Laravel',    color: '#ff8f88' },
  { name: 'Node.js',    color: '#9bdc80' },
  { name: 'Java',       color: '#ffb47a' },
  { name: 'SQL',        color: '#8fcbeb' },
  { name: 'DaVinci',    color: '#c4b8ec' },
  { name: 'Blender',    color: '#ffae6b' },
];

const root = document.documentElement;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const ease = {
  expo: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  quart: (t) => 1 - Math.pow(1 - t, 4),
  inOut: (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
};

// Type text in letter by letter (quick). Titles keep their own drop-in.
const typers = new Set();
const TYPE_SKIP = 'h1, h2, .cut, svg, script, style, .info, .sr-only, input, textarea, select, [aria-hidden="true"]';
function typeIn(el, { defer = false } = {}) {
  const noop = () => {};
  if (!el || el.matches(TYPE_SKIP)) return noop;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.nodeValue.trim() && !n.parentElement.closest(TYPE_SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  if (!nodes.length) return noop;
  const wraps = [], chars = [];
  for (const node of nodes) {
    const w = document.createElement('span');
    w.className = 'tw';
    for (const ch of node.nodeValue) {
      const s = document.createElement('span');
      s.className = 'tw-c';
      s.textContent = ch;
      w.append(s);
      chars.push(s);
    }
    node.replaceWith(w);
    wraps.push([w, node]);
  }
  const per = Math.max(4, Math.min(16, 700 / chars.length)); // ms per letter, whole block in under a second
  let start = performance.now();
  let shown = 0;
  const t = { finish() { if (!typers.delete(t)) return; wraps.forEach(([w, n]) => { if (w.isConnected) w.replaceWith(n); }); } };
  typers.add(t);
  const tick = () => {
    if (!typers.has(t)) return;
    const n = Math.min(chars.length, Math.floor((performance.now() - start) / per) + 1);
    if (n > shown && chars[n - 1].textContent.trim()) SFX.play('type', { gap: 70, vary: .12, rate: .95 });
    for (; shown < n; shown++) chars[shown].classList.add('on');
    if (shown >= chars.length) { setTimeout(() => t.finish(), 40); return; }
    setTimeout(tick, 16);
  };
  const go = () => { start = performance.now(); tick(); };
  if (defer) return go;
  go();
  return noop;
}
function finishTyping() { [...typers].forEach((t) => t.finish()); }

function revealEverything() {
  finishTyping();
  document.querySelectorAll('.coat').forEach((n) => n.remove());
  document.querySelectorAll('.lay-off').forEach((n) => n.classList.remove('lay-off'));
  document.querySelectorAll('[data-offb], [data-offa]').forEach((n) => { n.removeAttribute('data-offb'); n.removeAttribute('data-offa'); });
  root.classList.remove('js-build');
  const layer = document.getElementById('agents');
  if (layer) layer.innerHTML = '';
}

function createBuilder({ autoplay }) {
  const layer = document.getElementById('agents');
  const hud = document.getElementById('hud');
  const hudDots = document.getElementById('hud-dots');
  const hudText = document.getElementById('hud-text');
  const replayBtn = document.getElementById('hud-replay');

  const agents = AGENTS.map((a, i) => {
    const el = document.createElement('div');
    el.className = 'agent is-hidden';
    el.style.zIndex = String(i);
    el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 3l16.5 7.6-7.2 2.2-3.4 7Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M4 3l16.5 7.6-7.2 2.2-3.4 7Z" fill="${a.color}" stroke="#0b0812" stroke-width="2" stroke-linejoin="round"/></svg><span class="agent-tag" style="--c:${a.color}">${a.name}</span>`;
    layer.appendChild(el);
    return { ...a, i, el, x: 0, y: 0, raf: 0, bend: i % 2 ? 1 : -1 };
  });

  hudDots.innerHTML = AGENTS.slice(0, 5).map((a) =>
    `<svg class="hud-star" viewBox="-12 -12 24 24" style="--c:${a.color}"><path d="M0-11 3.2-3.6 11-3.4 4.8 1.6 7 9.4 0 4.9-7 9.4-4.8 1.6-11-3.4-3.2-3.6Z"/></svg>`).join('');
  hud.hidden = false;

  let gen = 0;          // bumps on page change or replay, cancelling work in flight
  let busy = 0;
  let resting = true;   // agents hidden in their stack
  let queue = Promise.resolve();
  let activePage = null;

  const pageWidth = () => root.clientWidth;
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
  };

  function setStatus() {
    hudText.textContent = busy ? "Building this page" : "All built";
    hud.toggleAttribute("data-busy", !!busy);
  }

  function setPos(a, x, y) {
    a.x = x; a.y = y;
    a.el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  // Page speed: every page runs 2.5x (each page builds in about 12 s or less), the Stack page faster still
  let speed = 1;
  const T = (ms) => ms / speed;

  function tween(a, tx, ty, { duration, easing = ease.inOut, bend = a.bend, onStep, free = false } = {}) {
    if (!free) tx = clamp(tx, 4, pageWidth() - 26);
    const sx = a.x, sy = a.y, dx = tx - sx, dy = ty - sy;
    const dist = Math.hypot(dx, dy) || 1;
    const curve = Math.min(50, dist * 0.1) * bend;
    const nx = -dy / dist, ny = dx / dist;
    const dur = T(duration ?? clamp(420 + dist * 0.35, 520, 1000));
    cancelAnimationFrame(a.raf);
    // a move cut short by a newer one still counts as finished, so nothing waiting on it hangs
    if (a.settle) { const s = a.settle; a.settle = null; s(); }
    return new Promise((done) => {
      const resolve = () => { if (a.settle === resolve) a.settle = null; done(); };
      a.settle = resolve;
      const t0 = performance.now();
      const frame = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const e = easing(t);
        const arc = Math.sin(Math.PI * e) * curve;
        setPos(a, sx + dx * e + nx * arc, sy + dy * e + ny * arc);
        if (onStep) onStep(e);
        if (t < 1) a.raf = requestAnimationFrame(frame);
        else resolve();
      };
      a.raf = requestAnimationFrame(frame);
    });
  }

  function ring(x, y, color, size = 18, scale = 2.6) {
    const r = document.createElement('div');
    r.className = 'ring';
    r.style.color = color;
    r.style.setProperty('--d', `${size}px`);
    r.style.setProperty('--s', scale);
    r.style.transform = `translate(${x}px, ${y}px)`;
    layer.appendChild(r);
    setTimeout(() => r.remove(), 560);
  }

  // a few small stars that fly out where a design piece lands
  function stars(x, y) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'pop'); s.setAttribute('width', '1'); s.setAttribute('height', '1');
    s.style.transform = `translate(${x}px, ${y}px)`;
    const cs = ['#ff4f9a', '#7cc8ff', '#ffffff', '#ffe27a'];
    let html = '';
    for (let i = 0; i < 5; i++) {
      const t = (i / 5) * Math.PI * 2 + Math.random() * .6, d = 22 + Math.random() * 18, sz = .4 + Math.random() * .35;
      html += `<path style="--dx:${(Math.cos(t) * d).toFixed(1)}px;--dy:${(Math.sin(t) * d).toFixed(1)}px" transform="scale(${sz.toFixed(2)})" d="M0-12C1.6-1.6 1.6-1.6 12 0 1.6 1.6 1.6 1.6 0 12-1.6 1.6-1.6 1.6-12 0-1.6-1.6-1.6-1.6 0-12Z" fill="${cs[i % 4]}" stroke="#0b0812" stroke-width="2"/>`;
    }
    s.innerHTML = html;
    layer.appendChild(s);
    setTimeout(() => s.remove(), 600);
  }

  function press(a, down) {
    a.el.classList.toggle('is-press', down);
    if (down) ring(a.x + 3, a.y + 2, a.color, 14, 2.4);
  }

  // The one spot every cursor starts from and returns to: the middle of the screen
  function homePoint() {
    return { x: scrollX + root.clientWidth / 2 - 8, y: scrollY + innerHeight / 2 - 8 };
  }
  const slot = (a, h) => ({ x: h.x + (a.i % 7) * 0.8, y: h.y - a.i * 0.6 });
  // Where a cursor waits for its turn: a loose huddle around the middle of the screen
  const huddle = () => homePoint();

  async function wake() {
    if (!resting) return;
    resting = false;
    const h = homePoint();
    agents.forEach((a) => {
      cancelAnimationFrame(a.raf);
      a.leaving = false;
      const s = slot(a, h);
      setPos(a, s.x, s.y);
      a.el.classList.remove('is-hidden');
    });
    free = [...agents];
    waiters = [];
    needed.clear();
    ring(h.x + 6, h.y + 6, '#ff7eb6', 26, 3.4);
    await sleep(T(650)); // hold the stack in the middle so it reads before the burst
  }

  // A cursor with nothing left to do flies off the nearest side of the screen, then hides
  function leave(a) {
    if (a.leaving || a.el.classList.contains("is-hidden")) return;
    a.leaving = true;
    a.el.classList.remove("is-busy", "is-wait", "is-press");
    const left = a.x - scrollX < root.clientWidth / 2;
    const tx = left ? scrollX - 90 : scrollX + root.clientWidth + 90;
    const ty = a.y + (Math.random() * 2 - 1) * 140;
    tween(a, tx, ty, { duration: 560, easing: ease.expo, free: true }).then(() => {
      if (a.leaving) { a.el.classList.add("is-hidden"); a.leaving = false; }
    });
  }

  // Click, drag out a wireframe over box b that grows with the cursor, release
  async function drag(a, b, g) {
    await tween(a, b.x, b.y);
    if (g !== gen) return false;
    press(a, true);
    const frame = document.createElement('div');
    frame.className = 'frame';
    frame.style.transform = `translate(${b.x}px, ${b.y}px)`;
    frame.innerHTML = '<i></i>';
    layer.appendChild(frame);
    SFX.play('scribble', { x: b.x - scrollX, slice: true, dur: .26, gap: 280 });
    const badge = frame.firstChild;
    await tween(a, b.x + b.w, b.y + b.h, {
      duration: clamp(520 + (b.w + b.h) * 0.25, 700, 1300),
      easing: ease.quart,
      bend: 0,
      onStep: (e) => {
        frame.style.width = `${b.w * e}px`;
        frame.style.height = `${b.h * e}px`;
        badge.textContent = `${Math.round(b.w * e)} × ${Math.round(b.h * e)}`;
      },
    });
    press(a, false);
    if (g !== gen) { frame.remove(); return false; }
    frame.classList.add('is-done');
    setTimeout(() => frame.remove(), 320);
    return true;
  }

  // A comic word pops at the card's corner when it slams down, and the page shudders
  const POW = ['POW', 'BAM', 'WHAM', 'BOOM', 'ZAP', 'KAPOW', 'BONK', 'YAY'];
  let powN = 0;
  function impact(b, color) {
    SFX.play('slam', { x: b.x + b.w / 2 - scrollX, rate: .9, gap: 120 });
    SFX.play('deal', { x: b.x + b.w / 2 - scrollX, vol: .6, gap: 120 });
    const w = document.createElement('div');
    w.className = 'pow';
    w.innerHTML = burstSvg(color) + '<b>' + POW[powN++ % POW.length] + '</b>';
    const left = (powN % 2) ? b.x + b.w - 70 : b.x - 34;
    w.style.left = left + 'px'; w.style.top = (b.y - 46) + 'px';
    layer.appendChild(w);
    setTimeout(() => w.remove(), 800);
    const main = document.querySelector('main');
    if (main && main.animate) main.animate([{ translate: '0 0' }, { translate: '-4px 2px' }, { translate: '3px -2px' }, { translate: '-2px 1px' }, { translate: '0 0' }], { duration: 220, easing: 'ease-out' });
  }

  // Reach past the edge of the screen, grab the card out there and pull it onto the page
  async function carry(el, a, g) {
    const home = box(el);
    const vw = root.clientWidth;
    const fromLeft = home.x + home.w / 2 < scrollX + vw / 2;
    const edge = Math.min(30, home.w * 0.15);
    const gx = fromLeft ? home.w - edge : edge;          // grab the side that faces the screen
    const gy = Math.min(home.h * 0.4, 70);
    const startX = fromLeft ? scrollX - home.w - 36 : scrollX + vw + 36;
    el.style.setProperty('--tilt', fromLeft ? '7deg' : '-7deg');

    await tween(a, startX + gx, home.y + gy, { free: true });
    if (g !== gen) return false;

    const follow = () => { el.style.translate = `${a.x - gx - home.x}px ${a.y - gy - home.y}px`; };
    follow();
    el.classList.add('is-carried');
    press(a, true);
    SFX.play('flick', { x: a.x - scrollX, rate: .9, gap: 170 });
    await sleep(T(150));
    const dist = Math.hypot(home.x - startX, 0);
    await tween(a, home.x + gx, home.y + gy, {
      duration: clamp(560 + dist * 0.3, 700, 1200), bend: fromLeft ? -0.5 : 0.5, onStep: follow, free: true,
    });
    el.style.translate = '';
    el.classList.remove('is-carried');
    if (g !== gen) return false;
    el.classList.add('is-shell');
    impact(home, a.color);
    press(a, false);
    await sleep(T(90));
    return true;
  }

  /* ---- Crew: cursors are handed out first come, first served ----
     A card takes three cursors at once (card, title, body) so no job can hold half a crew. */
  let free = [];
  let waiters = [];
  let dispatched = true;
  const needed = new Set();
  const near = (a, at) => Math.hypot(a.x - at.x, a.y - at.y);

  function pickFor(w) {
    const out = [];
    if (w.name) {
      const own = free.find((x) => x.name === w.name);
      if (!own) return null;
      out.push(own);
    }
    const rest = free
      .filter((x) => !out.includes(x))
      .sort((p, q) => (needed.has(p.name) - needed.has(q.name)) || (near(p, w.at) - near(q, w.at)));
    if (rest.length < w.n - out.length) return null;
    return out.concat(rest.slice(0, w.n - out.length));
  }

  function pump() {
    while (waiters.length) {
      const picks = pickFor(waiters[0]);
      if (!picks) break;
      const w = waiters.shift();
      free = free.filter((a) => !picks.includes(a));
      if (w.name) needed.delete(w.name);
      picks.forEach((a) => { if (a.leaving) { cancelAnimationFrame(a.raf); a.leaving = false; } a.el.classList.remove('is-hidden'); a.el.classList.add('is-busy'); });
      w.res(picks);
    }
    // Nothing left to hand out: idle cursors fly off the screen
    if (dispatched && !waiters.length) free.forEach(leave);
  }

  function acquire(n, name, at) {
    return new Promise((res) => {
      if (name) needed.add(name);
      waiters.push({ n, name, at, res });
      pump();
    });
  }

  function release(a, g) {
    a.el.classList.remove('is-busy');
    if (g !== gen) return;
    free.push(a);
    pump();
    // Still free: head back to the middle and wait there
    if (free.includes(a) && !a.leaving && !a.el.classList.contains('is-hidden')) { const p = huddle(a); tween(a, p.x, p.y, { duration: 420 }); }
  }

  /* ---- Cards are built in layers: the empty card first, then every piece inside it,
     each piece drawn in by its own cursor, title first ---- */
  const PIECE = 'h1, h2, h3, b, p, li, dt, dd, svg, img, video, .site-mock, .tag, .text-small, a.btn, a.link, .hob-more, strong';

  /* ---- Painting: a card arrives as a plain sketch, then a cursor paints its design in,
     row by row, before the rest of the crew drops in the content ---- */
  const PAINT = '.note, .tech-card, .surface, .caption, .next-up, .speech, .page-sub';
  // The parts of a card's design (panels, slashes, shards, hatched corners, the i badge), in page order
  const LAYER_EL = '.logo, .hob-art, .p-shot, .cap-hatch, .info-dot';
  const TEXTISH = 'a, .btn, b, strong, h1, h2, h3, p, li, dt, dd, .hob-more, .tag, .info, .info *';
  function designLayers(el) {
    const out = [];
    const shows = (n, ps) => { const cs = getComputedStyle(n, ps); return cs.content && cs.content !== 'none' && cs.display !== 'none'; };
    for (const n of [el, ...el.querySelectorAll('*')]) {
      if (n.closest('.coat')) continue;
      if (n !== el && n.matches(LAYER_EL)) out.push({ n });
      if (n !== el && n.matches(TEXTISH)) continue;
      for (const ps of ['::before', '::after']) {
        if (n === el && ps === '::before') continue; // the paper itself, painted by the brush
        if (shows(n, ps)) out.push({ n, ps });
      }
    }
    // panels and their slashes first, the card's own corner decoration last
    return [...out.filter((l) => l.n !== el), ...out.filter((l) => l.n === el)];
  }
  const offAttr = (ps) => (ps === '::before' ? 'data-offb' : 'data-offa');
  function hideLayers(el) {
    el.__layers = designLayers(el);
    el.__layers.forEach(({ n, ps }) => (ps ? n.setAttribute(offAttr(ps), '') : n.classList.add('lay-off')));
  }
  function showLayer({ n, ps }) {
    // flash bright, spin in, overshoot, settle (no end values for rotate, so each piece lands on its own tilt)
    const kf = [
      { opacity: 0, scale: .3, rotate: "-16deg", filter: "brightness(2.8)" },
      { opacity: 1, scale: 1.2, rotate: "5deg", filter: "brightness(1.7)", offset: .48 },
      { opacity: 1, scale: .95, rotate: "-1.5deg", filter: "brightness(1)", offset: .76 },
      { opacity: 1, scale: 1, filter: "brightness(1)" }];
    const opts = { duration: 470, easing: 'cubic-bezier(.23,1,.32,1)' };
    if (ps) {
      n.removeAttribute(offAttr(ps));
      try { n.animate(kf, { ...opts, pseudoElement: ps }); } catch (e) { /* older browsers: it just appears */ }
    } else {
      n.classList.remove('lay-off');
      if (n.animate) n.animate(kf, opts);
    }
  }
  function layerPoint({ n, ps }) {
    const b = box(n);
    if (!ps) return { x: b.x + b.w * .5, y: b.y + b.h * .45 };
    return ps === '::after' ? { x: b.x + b.w * .82, y: b.y + b.h * .8 } : { x: b.x + b.w * .22, y: b.y + b.h * .25 };
  }

  function coat(el) {
    const had = el.querySelector(':scope > .coat');
    if (had) return had;
    hideLayers(el);
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    const c = document.createElement('i');
    c.className = 'coat';
    c.setAttribute('aria-hidden', 'true');
    const rows = clamp(Math.round(el.offsetHeight / 150), 2, 3);
    c.style.setProperty('--rows', rows);
    for (let i = 0; i < rows; i++) {
      const r = document.createElement('i');
      r.className = 'coat-row';
      c.appendChild(r);
    }
    el.appendChild(c);
    return c;
  }
  async function paint(el, a, g) {
    const c = el.querySelector(':scope > .coat');
    if (!c) return;
    const rows = [...c.children];
    const b = box(el);
    const pad = Math.min(14, b.w * 0.06);
    for (let i = 0; i < rows.length; i++) {
      if (g !== gen) return;
      const ltr = i % 2 === 0;
      const y = b.y + (i + 0.5) * (b.h / rows.length);
      const x0 = ltr ? b.x + pad : b.x + b.w - pad;
      const x1 = ltr ? b.x + b.w - pad : b.x + pad;
      await tween(a, x0, y, { duration: i ? 90 : 160, bend: 0 });
      if (g !== gen) return;
      const row = rows[i];
      row.classList.add(ltr ? 'ltr' : 'rtl');
      a.el.classList.add('is-press');
      SFX.play('scribble', { x: a.x - scrollX, rate: .85 + i * .06, gap: 80, vol: 2.4 });
      await tween(a, x1, y, {
        duration: clamp(150 + b.w * 0.2, 200, 330), easing: ease.inOut, bend: .12,
        onStep: (e) => row.style.setProperty('--x', (e * 100).toFixed(2) + '%'),
      });
      row.classList.add('done');
      a.el.classList.remove('is-press');
    }
    if (g !== gen) return;
    c.classList.add('is-painted');
    setTimeout(() => c.remove(), 320);
    for (const layer of el.__layers || []) {
      if (g !== gen) return;
      const p = layerPoint(layer);
      await tween(a, p.x, p.y, { duration: 130, easing: ease.expo, bend: .2 });
      if (g !== gen) return;
      a.el.classList.add('is-press');
      showLayer(layer);
      ring(p.x, p.y, layer.ps ? '#ff4f9a' : '#7cc8ff', 20, 3.2);
      stars(p.x, p.y);
      SFX.play('pop', { x: a.x - scrollX, rate: .8 + Math.random() * .25, gap: 60, vol: .8 });
      await sleep(T(85));
      a.el.classList.remove('is-press');
    }
    el.__layers = null;
    if (g !== gen) return;
    if (el.animate) el.animate([{ scale: 1, filter: 'none' }, { scale: 1.035, filter: 'brightness(1.12) saturate(1.2)', offset: .35 }, { scale: 1, filter: 'none' }], { duration: 420, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    SFX.play('pop', { x: a.x - scrollX, rate: .8, gap: 120 });
  }
  const MAX_HELPERS = 8;

  function partsOf(el) {
    if (!el.matches('.note, .tech-card, article, .surface')) return null;
    const nested = (n) => {
      for (let p = n.parentElement; p && p !== el; p = p.parentElement) if (p.matches(PIECE)) return true;
      return false;
    };
    // Hover-only pieces (the "What is it?" bubble, the i badge) are not drawn by a cursor
    const hoverOnly = (n) => n.closest(".info");
    el.querySelectorAll(PIECE).forEach((n) => { if (hoverOnly(n)) { n.dataset.part = ""; n.classList.add("is-in"); } });
    const nodes = [...el.querySelectorAll(PIECE)].filter((n) => !nested(n) && !hoverOnly(n));
    const head = nodes.find((n) => n.matches('h1, h2, h3')) || nodes.find((n) => n.matches('b, p.font-display'));
    const parts = [];
    for (const n of head ? [head, ...nodes.filter((x) => x !== head)] : nodes) {
      n.dataset.part = '';
      const b = box(n);
      if (!b.w || !b.h) n.classList.add('is-in'); // hidden at this size, nothing to draw
      else parts.push({ n, b });
    }
    return parts.length ? parts : null;
  }

  // Grab the left end of each ticker tape and pull it across the screen
  async function unrollTickers(el, g) {
    const bands = [...el.querySelectorAll('.band')];
    bands.forEach((band) => { band.style.clipPath = 'inset(-20px 100% -20px 0)'; });
    el.classList.add('is-unrolling', 'is-layered');
    const crew = await acquire(bands.length, undefined, box(el));
    if (g !== gen) return;
    await Promise.all(bands.map(async (band, k) => {
      const a = crew[k];
      await sleep(T(k * 240));
      const rc = band.getBoundingClientRect();
      const ang = (parseFloat(getComputedStyle(band).rotate) || 0) * Math.PI / 180;
      const cx = rc.left + rc.width / 2 + scrollX, cy = rc.top + rc.height / 2 + scrollY;
      const yAt = (x) => cy + Math.tan(ang) * (x - cx);
      const x0 = scrollX + 8, x1 = scrollX + root.clientWidth - 30;
      const left = rc.left + scrollX, w = rc.width;
      await tween(a, x0, yAt(x0));
      if (g !== gen) return;
      press(a, true);
      SFX.play('tape', { x: 20, rate: .9 + k * .08, gap: 0 });
      await sleep(T(120));
      await tween(a, x1, yAt(x1), {
        duration: 1400, easing: ease.inOut, bend: 0,
        onStep: () => {
          const p = clamp((a.x - left) / w, 0, 1);
          band.style.clipPath = `inset(-20px ${((1 - p) * 100).toFixed(2)}% -20px 0)`;
        },
      });
      if (g !== gen) return;
      band.style.clipPath = '';
      press(a, false);
      release(a, g);
    }));
    el.classList.remove('is-unrolling');
    if (g === gen) el.classList.add('is-built');
  }

  // While a cursor waits for its turn it circles its spot and taps, warming up
  async function fidget(a, b, flag, g, k) {
    const { x: cx, y: cy } = huddle(a);
    // Wait on the stack in the middle, still, until it is this cursor's turn
    await tween(a, cx, cy);
    a.el.classList.add("is-wait");
    while (flag.on && g === gen) await sleep(60);
    a.el.classList.remove("is-wait");
  }

  async function buildEl(el, g) {
    if (el.classList.contains('tickers')) { await unrollTickers(el, g); return; }
    const b = box(el);
    const parts = partsOf(el);

    if (!parts) {
      const [a] = await acquire(1, el.dataset.agent, b);
      if (g !== gen) return;
      if (await drag(a, b, g)) {
        if (el.matches(PAINT)) {
          const type = typeIn(el, { defer: true });
          coat(el);
          el.classList.add('was-painted', 'is-built');
          await paint(el, a, g);
          if (g !== gen) return;
          type();
        } else {
          el.classList.add('is-built');
          typeIn(el);
        }
      }
      release(a, g);
      return;
    }

    const helpers = Math.min(parts.length, MAX_HELPERS);
    const [a, ...crew] = await acquire(1 + helpers, el.dataset.agent, b);
    if (g !== gen) return;
    el.classList.add('is-layered');
    const jobs = crew.map(() => []);
    parts.forEach((part, i) => jobs[i % helpers].push(part));

    // The crew warms up by its first pieces while the card goes in
    const flags = crew.map(() => ({ on: true }));
    crew.forEach((h, k) => fidget(h, jobs[k][0].b, flags[k], g, k));

    if (el.matches(PAINT)) coat(el);
    const ok = el.matches('.note, .tech-card, .surface') ? await carry(el, a, g) : await drag(a, b, g);
    if (!ok) { flags.forEach((f) => { f.on = false; }); return; }
    el.classList.add('is-shell');
    await paint(el, a, g);
    if (g !== gen) { flags.forEach((f) => { f.on = false; }); return; }
    release(a, g);

    await Promise.all(crew.map(async (h, k) => {
      await sleep(T(k * 170));
      flags[k].on = false;
      for (const part of jobs[k]) {
        if (g !== gen) return;
        if (await drag(h, part.b, g)) { part.n.classList.add('is-in'); typeIn(part.n); }
      }
      release(h, g);
    }));
    if (g === gen) el.classList.add('is-built');
  }

  async function buildBatch(list, g) {
    list = list.filter((el) => !el.classList.contains('is-built') && el.closest('[data-page]') === activePage);
    if (!list.length || g !== gen) return;

    busy++;
    setStatus();
    await sleep(30); // let the pill settle into its floating spot
    await wake();
    if (g !== gen) return;

    // Top to bottom: every element asks for its crew in page order
    dispatched = false;
    const jobs = list.map((el) => buildEl(el, g));
    dispatched = true;
    pump();
    await Promise.all(jobs);

    busy--;
    if (g === gen && !busy) {
      resting = true;
      agents.forEach(leave);
    }
    setStatus();
  }

  // Build the whole page, top to bottom, not just what is on screen
  function buildPage(page) {
    const g = gen;
    const list = [...page.querySelectorAll('[data-build]')];
    queue = queue.then(() => buildBatch(list, g)).catch(revealEverything);
  }

  // Stop everything in flight; cards mid-air are put back
  function abort() {
    gen++;
    finishTyping();
    agents.forEach((a) => { cancelAnimationFrame(a.raf); a.el.classList.add('is-hidden'); a.el.classList.remove('is-press', 'is-busy'); });
    layer.querySelectorAll('.frame, .ring').forEach((n) => n.remove());
    document.querySelectorAll('.coat').forEach((n) => n.remove());
    document.querySelectorAll('.lay-off').forEach((n) => n.classList.remove('lay-off'));
    document.querySelectorAll('[data-offb], [data-offa]').forEach((n) => { n.removeAttribute('data-offb'); n.removeAttribute('data-offa'); });
    document.querySelectorAll('.is-carried').forEach((el) => { el.classList.remove('is-carried'); el.style.translate = ''; });
    document.querySelectorAll('.band').forEach((band) => { band.style.clipPath = ''; });
    document.querySelectorAll('.tickers.is-unrolling').forEach((el) => el.classList.remove('is-unrolling'));
    // Half-built cards start over next time
    document.querySelectorAll('[data-build].is-shell:not(.is-built)').forEach((el) => {
      el.classList.remove('is-shell');
      el.querySelectorAll('.is-in').forEach((n) => n.classList.remove('is-in'));
    });
    free = [];
    waiters = [];
    needed.clear();
    resting = true;
    busy = 0;
    queue = Promise.resolve();
    setStatus();
  }

  replayBtn.addEventListener('click', () => {
    replayBtn.textContent = 'Replay';
    abort();
    root.classList.add('js-build');
    activePage.querySelectorAll('[data-build]').forEach((el) => el.classList.remove('is-built', 'is-shell', 'is-layered'));
    activePage.querySelectorAll('.is-in').forEach((n) => n.classList.remove('is-in'));
    jumpToTop();
    requestAnimationFrame(() => buildPage(activePage));
  });

  if (!autoplay) {
    hudText.textContent = 'Watch this page get built';
    replayBtn.textContent = 'Play';
  } else {
    setStatus();
  }

  return {
    enterPage(page) {
      abort();
      activePage = page;
      speed = (Number(page.dataset.speed) || 1) * 2.5;
      if (root.classList.contains('js-build')) siteStarted.then(() => { if (activePage === page) requestAnimationFrame(() => buildPage(page)); });
    },
  };
}

/* ---------- Cut-out titles ----------
   Short page titles become cut-out letters: each letter its own scrap of paper,
   with a fixed (not random) mix of colors, tilts and edges so it looks the same every visit. */
function cutOutTitles() {
  const titles = document.querySelectorAll('h1.font-display, h2.font-display, [data-cut]');
  titles.forEach((t, ti) => cutOut(t, ti));
}

function cutOut(t, ti) {
  {
    const text = t.textContent.trim();
    if (text.length > 16) return;
    t.setAttribute('aria-label', text);
    t.classList.add('cut');
    let n = ti * 3;
    let li = 0;
    let prev = '';
    const paper = ['white', 'black', 'pink', 'blue', 'white'];
    t.innerHTML = text.split(/\s+/).map((word) => '<span class="w" aria-hidden="true">' + [...word].map((ch) => {
      if (/['’]/.test(ch)) return '<span class="apos">’</span>';
      n++;
      let v = [0, 1, 2, 0, 3, 1, 4, 0, 2, 1][n % 10];
      while (paper[v] === prev) v = (v + 1) % paper.length;
      prev = paper[v];
      const rot = [-6, 4, -3, 7, -5, 2, -8, 5, -2, 6][n % 10];
      const dy = [0, -.05, .04, -.02, .06, -.04, .02, 0, -.06, .03][n % 10];
      const c = [[2, 5, 3, 6], [6, 2, 5, 2], [3, 7, 2, 4], [5, 3, 6, 3]][n % 4];
      const fz = [1, 1.12, .94, 1.06, .97, 1.15, .92, 1.03, 1.1, .95][n % 10];
      return '<span class="l v' + v + '" style="--fs:' + fz + ';--i:' + (li++) + ';--rot:' + rot + 'deg;--dy:' + dy + 'em;--c1:' + c[0] + '%;--c2:' + c[1] + '%;--c3:' + c[2] + '%;--c4:' + c[3] + '%">' + esc(ch) + '</span>';
    }).join('') + '</span>').join('');
  }
}

/* ---------- Starburst stickers ---------- */
function burstSvg(color) {
  const pts = [];
  for (let i = 0; i < 36; i++) {
    const rad = i % 2 ? 37 : 49, a = (i / 36) * Math.PI * 2;
    pts.push((50 + Math.cos(a) * rad).toFixed(1) + ',' + (50 + Math.sin(a) * rad).toFixed(1));
  }
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="' + pts.join(' ') + '" fill="' + color + '" stroke="#0b0812" stroke-width="3" stroke-linejoin="round"/></svg>';
}
function drawBursts(scope = document) {
  scope.querySelectorAll('[data-burst]').forEach((el) => {
    const [first, ...rest] = el.dataset.burst.trim().split(/\s+/);
    el.style.setProperty('--len', Math.max(3, first.length));
    el.innerHTML = burstSvg(el.dataset.color || '#ff4f9a') + '<b><span class="b1">' + esc(first) + '</span>' + (rest.length ? '<span class="b2">' + esc(rest.join(' ')) + '</span>' : '') + '</b>';
  });
}

/* ---------- Little extras ---------- */
const HOBBY_STORIES = {
  pc: "I love PC parts and exploring whatever is new in hardware. My YouTube feed is mostly Linus Tech Tips, JayzTwoCents, ToastyBros, ZTT and Greg Salazar, who's my go-to for cleaning and restoring old machines. I also like comparing part lists for dream builds and figuring out why a PC won't boot.",
  kits: "When I first looked at model kits, they seemed exhausting: cutting every single piece off the runners, one by one. Turns out I was wrong. It's actually relaxing, and watching a pile of plastic turn into a finished figure feels a lot like booting a fresh PC build.",
  toku: "I've watched toku shows since I was a kid and never stopped. They hold a lot of my childhood memories, so watching them now feels like healing my inner child. I buy their merch and toys too.",
  music: "Any song makes my playlist as long as the melody sounds right to me, even when I don't know what the lyrics mean. Most of the time, though, I'm playing toku theme songs.",
  gaming: "Gaming with friends on Discord, especially late at night, is my favorite way to spend time. Right now that's GTA V, Roblox, Minecraft, Valorant, Split Fiction, A Way Out and anything else in my Steam library. And GTA VI for game of the year, calling it now.",
  pastel: "Honestly, I don't know why. I just love pastel pink and blue. Maybe it's because of Cinnamoroll and My Melody. They're light and easy on the eyes, even if together they look like a gender reveal.",
  sanrio: "Cinnamoroll and My Melody are my favorites. That's it. They're just really cute.",
  sleep: "I'm a night owl: up at night because of games, asleep in the morning. I could sleep 12 hours a day and still wake up tired.",
  eat: "Eating is how I unwind. Rough day? Food fixes it.",
};

const HOBBY_FACTS = {
  pc: [['Watching', 'Linus Tech Tips, JayzTwoCents, ToastyBros, ZTT, Greg Salazar'], ['Into', 'New parts, dream builds, cleaning old PCs'], ['Fixes', "PCs that won't boot"]],
  kits: [['First thought', 'Way too much cutting'], ['Now', 'Relaxing, and hard to stop'], ['Best part', 'Seeing the finished figure stand up']],
  toku: [['Since', 'Childhood'], ['Big three', 'Kamen Rider, Ultraman, Super Sentai'], ['Collects', 'Merch and toys']],
  music: [['Picks songs by', 'The melody, not the lyrics'], ['Most played', 'Toku theme songs'], ['Rule', 'If it sounds right, it stays']],
  gaming: [['Playing', 'GTA V, Roblox, Minecraft, Valorant, Split Fiction, A Way Out'], ['With', 'Friends on Discord, late at night'], ['Hot take', 'GTA VI for game of the year']],
  pastel: [['Colors', 'Pastel pink and pastel blue'], ['Why', 'Light and easy on the eyes'], ['Probably because of', 'Cinnamoroll and My Melody']],
  sanrio: [['Favorites', 'Cinnamoroll and My Melody'], ['Why', 'They are just really cute'], ['Also why', 'My whole pastel pink and blue thing']],
  sleep: [['Type', 'Night owl'], ['Schedule', 'Awake at night, asleep in the morning'], ['Record', '12 hours, still tired']],
  eat: [['Role', 'Stress reliever'], ['When', 'After a rough day'], ['Works', 'Every time']],
};

// Click a hobby card: its detail card grows out of it, then shrinks back on close
function initHobbies() {
  const dlg = document.getElementById('hob-dialog');
  if (!dlg) return;
  const card = dlg.querySelector('.hob-d-card');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let from = null;
  const fly = (rect) => {
    const c = card.getBoundingClientRect();
    return `translate(${rect.left + rect.width / 2 - (c.left + c.width / 2)}px, ${rect.top + rect.height / 2 - (c.top + c.height / 2)}px) scale(${Math.max(.2, rect.width / c.width)}) rotate(-6deg)`;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.hob');
    if (!b) return;
    from = b;
    const li = b.closest('.hobby');
    dlg.style.setProperty('--tint', li.style.getPropertyValue('--tint'));
    const art = dlg.querySelector('.hob-d-art'), pics = [...b.querySelectorAll('.hob-art img')];
    art.querySelectorAll('img.extra').forEach((e) => e.remove());
    art.querySelector('img').src = pics[0].src;
    pics.slice(1).forEach((p) => { const c = p.cloneNode(); c.classList.add('extra'); c.loading = 'eager'; art.appendChild(c); });
    art.classList.toggle('trio', pics.length > 1);
    dlg.querySelector('.hob-d-credit').textContent = b.querySelector('.hob-art').dataset.credit || '';
    const t = dlg.querySelector('.hob-d-title');
    t.className = 'hob-d-title font-display';
    t.removeAttribute('aria-label');
    t.textContent = b.querySelector('.hob-name').textContent;
    cutOut(t, 2);
    const txt = dlg.querySelector('.hob-d-text');
    txt.textContent = HOBBY_STORIES[b.dataset.hobby] || '';
    splitWords(txt);
    const facts = dlg.querySelector('.hob-d-facts');
    facts.innerHTML = (HOBBY_FACTS[b.dataset.hobby] || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    dlg.showModal();
    SFX.play('open', { rate: .95 });
    SFX.play('pop', { delay: .75, rate: .9 });
    if (lenis) lenis.stop();
    if (calm()) { card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 }); return; }
    const spring = 'cubic-bezier(.34, 1.56, .64, 1)', out = 'cubic-bezier(.23, 1, .32, 1)';
    const step = (el, frames, delay, duration = 420, easing = spring) => el && el.animate(frames, { duration, delay, easing, fill: 'backwards' });
    // 1. the card flies out of the one you clicked
    card.animate([{ transform: fly(li.getBoundingClientRect()), opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.34, 1.3, .64, 1)' });
    // 2. the colour strip sweeps across
    step(dlg.querySelector('.hob-d-panel'), [{ clipPath: 'polygon(0 3%, 0 0, 0 2%, 0 52%, 0 100%, 0 97%, 0 100%, 0 48%)' }, { clipPath: 'polygon(0 3%, 38% 0, 100% 2%, 98% 52%, 100% 100%, 56% 97%, 2% 100%, 1% 48%)' }], 140, 380, out);
    // 3. starburst grows, then the photo drops onto it and settles
    step(dlg.querySelector('.hob-d-art'), [{ transform: 'scale(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], 320, 420);
    step(dlg.querySelector('.hob-d-art img'), [{ transform: 'translateY(-46px) scale(1.12)', opacity: 0 }, { transform: 'translateY(4px) scale(.98)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], 440, 460, out);
    // 4. the label slaps on, then the title pops in letter by letter
    step(dlg.querySelector('.hob-d-kicker'), [{ transform: 'scaleX(0)', transformOrigin: '0 50%' }, { transform: 'none', transformOrigin: '0 50%' }], 600, 300);
    const ls = t.querySelectorAll('.l');
    if (ls.length) ls.forEach((l, k) => step(l, [{ transform: 'translateY(.6em) scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], 700 + k * 45, 360));
    else step(t, [{ transform: 'translateX(-24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 700, 420, out);
    const after = 700 + Math.max(ls.length, 4) * 45;
    // 5. the speech bubble grows out of its tail, then the words come in
    const bub = dlg.querySelector('.hob-d-text');
    step(bub, [{ transform: 'scale(.6)', transformOrigin: '0 1.6rem', opacity: 0 }, { transform: 'none', transformOrigin: '0 1.6rem', opacity: 1 }], after, 380);
    bub.querySelectorAll('.w').forEach((w, k) => step(w, [{ transform: 'translateY(.4em)', opacity: 0 }, { transform: 'none', opacity: 1 }], after + 160 + k * 10, 260, out));
    facts.querySelectorAll('div').forEach((f, k) => step(f, [{ transform: 'translateX(-30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], after + 420 + k * 90, 320, out));
    // 6. last, the back button
    step(dlg.querySelector('.hob-d-close'), [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], after + 260, 320);
  });
  const close = () => {
    if (!dlg.open) return;
    SFX.play('close');
    SFX.play('sweep', { vol: .5, rate: 1.1 });
    const done = () => { dlg.close(); if (lenis) lenis.start(); from?.focus(); };
    if (calm() || !from) { done(); return; }
    card.animate([{ transform: 'none', opacity: 1 }, { transform: fly(from.closest('.hobby').getBoundingClientRect()), opacity: 0 }], { duration: 300, easing: 'cubic-bezier(.65, 0, .35, 1)' }).finished.then(done, done);
  };
  dlg.querySelector('.hob-d-close').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
}

// Tap a stack card on a phone to open its info card; tap elsewhere to close it
function splitWords(el, from = 0) {
  [...el.childNodes].forEach((n) => {
    if (n.nodeType !== 3 || !n.textContent.trim()) return;
    const frag = document.createDocumentFragment();
    n.textContent.trim().split(/\s+/).forEach((w, k, all) => {
      const s = document.createElement('span');
      s.className = 'w'; s.style.setProperty('--i', from++); s.textContent = w;
      frag.append(s, k < all.length - 1 ? ' ' : '');
    });
    n.replaceWith(' ', frag);
  });
  return from;
}
function initInfo() {
  document.querySelectorAll('.info').forEach((el) => splitWords(el));
  // Nudge the info card sideways so it never leaves the screen
  const place = (card) => {
    const info = card?.querySelector(".info");
    if (!info) return;
    info.style.setProperty("--dx", "0px");
    // measure the full-size bubble (it may still be scaled down mid-animation)
    const r = info.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    const cx = r.left + r.width / 2, half = info.offsetWidth / 2 + 14;
    const left = cx - half, right = cx + half;
    const dx = left < 16 ? 16 - left : right > vw - 16 ? vw - 16 - right : 0;
    info.style.setProperty("--dx", Math.round(dx) + "px");
  };
  ["pointerover", "focusin"].forEach((t) => document.addEventListener(t, (e) => place(e.target.closest?.(".tech-card"))));
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.tech-card');
    document.querySelectorAll('.tech-card.is-open').forEach((c) => { if (c !== card) c.classList.remove('is-open'); });
    if (card && matchMedia('(hover: none)').matches) { place(card); card.classList.toggle('is-open'); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.tech-card.is-open').forEach((c) => c.classList.remove('is-open'));
  });
}

// Scatter small shaded stars over the background; each pops at its own pace
function drawStars() {
  const scene = document.querySelector('.scene');
  if (!scene) return;
  const colors = ['#ffffff', '#ff4f9a', '#ffffff', '#7cc8ff', '#ffe27a'];
  let seed = 7;
  const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  let html = '';
  for (let i = 0; i < 28; i++) {
    const s = 10 + Math.round(rand() * 12);
    html += `<svg class="twinkle" viewBox="-12 -12 26 26" style="left:${(rand() * 96).toFixed(1)}%;top:${(rand() * 94).toFixed(1)}%;--s:${s}px;--d:${(2.4 + rand() * 3).toFixed(2)}s;--dl:-${(rand() * 5).toFixed(2)}s"><path d="M0-11C1.5-1.5 1.5-1.5 11 0 1.5 1.5 1.5 1.5 0 11-1.5 1.5-1.5 1.5-11 0-1.5-1.5-1.5-1.5 0-11Z" transform="translate(2 2)" fill="#0b0812" fill-opacity=".35"/><path d="M0-11C1.5-1.5 1.5-1.5 11 0 1.5 1.5 1.5 1.5 0 11-1.5 1.5-1.5 1.5-11 0-1.5-1.5-1.5-1.5 0-11Z" fill="${colors[i % colors.length]}" stroke="#0b0812" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  }
  scene.insertAdjacentHTML('beforeend', html);
}

// Back to top, with a smooth glide
function initExtras() {
  const top = document.getElementById('to-top');
  if (top) top.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // A little burst of sparkles wherever you click or tap
  const layer = document.getElementById('agents');
  const colors = ['#ff4f9a', '#7cc8ff', '#ffffff', '#d9ccff'];
  document.addEventListener('pointerdown', (e) => {
    if (!layer || e.button > 0) return;
    if (!e.target.closest('.note, .tech-card, .surface, .btn, button, .next-up, .tag')) return;
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'pop');
    s.setAttribute('width', '1'); s.setAttribute('height', '1');
    s.style.transform = `translate(${e.pageX}px, ${e.pageY}px)`;
    let html = '';
    for (let i = 0; i < 7; i++) {
      const t = (i / 7) * Math.PI * 2 + Math.random() * 0.5;
      const d = 26 + Math.random() * 22, size = 0.45 + Math.random() * 0.45;
      html += `<path style="--dx:${(Math.cos(t) * d).toFixed(1)}px;--dy:${(Math.sin(t) * d).toFixed(1)}px" transform="scale(${size.toFixed(2)})" d="M0-12C1.6-1.6 1.6-1.6 12 0 1.6 1.6 1.6 1.6 0 12-1.6 1.6-1.6 1.6-12 0-1.6-1.6-1.6-1.6 0-12Z" fill="${colors[i % colors.length]}" stroke="#0b0812" stroke-width="2"/>`;
    }
    s.innerHTML = html;
    layer.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });

  // Background doodles drift and turn as you scroll, each at its own pace
  const doodles = [...document.querySelectorAll('.doodle')].map((el, i) => ({ el, k: [0.06, -0.09, 0.12, -0.05, 0.08][i % 5], t: [0.03, -0.05, 0.04, -0.06, 0.05][i % 5] }));
  let last = -1;
  const tick = () => {
    const y = window.scrollY;
    if (y !== last) {
      last = y;
      for (const d of doodles) d.el.style.transform = `translate3d(0, ${(-y * d.k).toFixed(1)}px, 0) rotate(${(y * d.t).toFixed(1)}deg)`;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}


/* ---------- Sound ----------
   Short sounds made with earshot (/media/sfx). Played through Web Audio so they can overlap,
   with a small random change in pitch so repeats don't sound copied. Off until the visitor's
   first click or key press (browsers require it); the choice to mute is remembered. */
const SFX = (() => {
  const LEVEL = { hover: .35, tap: .5, select: .55, confirm: .8, rise: .3, whoosh: .6, sweep: .35, slam: .8, deal: .4, impact: 1, type: .16,
    flick: .3, scribble: .14, tape: .32, pop: .45, open: .4, close: .6, toggle: .45, sting: .5 };
  const buffers = {};
  const last = {};
  let ctx = null, master = null, voices = 0;
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const decoder = OAC ? new OAC(1, 1, 48000) : null;
  if (decoder) Object.keys(LEVEL).forEach((n) => fetch('/media/sfx/' + n + '.wav').then((r) => r.arrayBuffer()).then((a) => decoder.decodeAudioData(a)).then((b) => { buffers[n] = b; }).catch(() => {}));
  let muted = localStorage.getItem('mochiii-sound') === 'off';
  const buttons = () => document.querySelectorAll('.snd');
  const sync = () => buttons().forEach((b) => { b.setAttribute('aria-pressed', String(!muted)); b.setAttribute('aria-label', muted ? 'Sound off. Turn sound on' : 'Sound on. Turn sound off'); });
  function unlock() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : .6;
    master.connect(ctx.destination);
    if (!decoder) Object.keys(LEVEL).forEach((n) => fetch('/media/sfx/' + n + '.wav').then((r) => r.arrayBuffer()).then((a) => ctx.decodeAudioData(a)).then((b) => { buffers[n] = b; }).catch(() => {}));
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  function play(name, o = {}) {
    if (!ctx || muted || !buffers[name] || document.hidden) return;
    const now = performance.now();
    if (now - (last[name] || 0) < (o.gap ?? 45)) return;
    if (voices >= 4) return;                       // never a pile-up
    last[name] = now;
    const buf = buffers[name];
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const vary = o.vary ?? .06;
    src.playbackRate.value = (o.rate || 1) * (1 + (Math.random() * 2 - 1) * vary);
    const g = ctx.createGain();
    const vol = LEVEL[name] * (o.vol ?? 1);
    let node = src;
    node.connect(g);
    let out = g;
    if (ctx.createStereoPanner && o.x != null) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-.6, Math.min(.6, (o.x / innerWidth) * 2 - 1)) ;
      g.connect(p); out = p;
    }
    out.connect(master);
    const offset = o.slice ? Math.random() * Math.max(0, buf.duration - (o.dur || .3)) : 0;
    const dur = o.dur || buf.duration;
    const t = ctx.currentTime + (o.delay || 0);
    g.gain.setValueAtTime(vol, t);
    if (o.dur) { g.gain.setValueAtTime(vol, t + dur * .7); g.gain.linearRampToValueAtTime(0, t + dur); }
    src.start(t, offset, dur);
    voices++;
    src.onended = () => { voices--; };
  }
  function setMuted(m) {
    muted = m;
    localStorage.setItem('mochiii-sound', m ? 'off' : 'on');
    if (master) master.gain.setTargetAtTime(m ? 0 : .6, ctx.currentTime, .02);
    sync();
    if (!m) { unlock(); setTimeout(() => play('toggle'), 30); }
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.snd');
    if (b) { e.preventDefault(); if (!muted) play('toggle'); setMuted(!muted); }
  });
  document.addEventListener('DOMContentLoaded', sync);
  sync();
  return { play, unlock, get muted() { return muted; } };
})();

// Everyday interface sounds: a soft tap on buttons and links, a quiet tick when the mouse finds a menu link
// Email button: the address is put together only when someone clicks, so it never sits in the page
function initMail() {
  const k = [116, 118, 106, 53, 115, 112, 104, 116, 110, 71, 60, 121, 108, 123, 127, 108, 107, 123, 104, 111, 124, 105, 104, 106];
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-mail]")) return;
    const to = k.map((n) => String.fromCharCode(n - 7)).reverse().join("");
    location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Hi Mochiii");
  });
}
function initUiSounds() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('a, button');
    if (!el || el.closest('.snd, .ts-item, .hob, .hob-d-close, [data-nav], .next-up')) return;
    SFX.play('tap', { x: e.clientX });
  });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointerover', (e) => {
      const nav = e.target.closest('[data-nav], .btn');
      if (nav && !nav.contains(e.relatedTarget)) SFX.play('hover', { x: e.clientX, rate: .9, gap: 70 });
      const card = e.target.closest('.tech-card');
      if (card && !card.contains(e.relatedTarget)) SFX.play('pop', { x: e.clientX, vol: .55, rate: .92, gap: 140 });
    });
  }
}

/* ---------- Title screen ----------
   A game-style start screen: Continue starts the site (and the build), Exit says goodbye. */
let startSite;
const siteStarted = new Promise((res) => { startSite = res; });
function initTitle() {
  const ts = document.getElementById('title-screen');
  // The tapes: repeat the words until one copy is wider than the tape, then add a second
  // copy right after it so the loop never shows an empty stretch
  const fillBands = () => ts.querySelectorAll(".ts-band").forEach((band) => {
    const spans = band.querySelectorAll("span");
    const first = spans[0];
    if (!first.dataset.unit) first.dataset.unit = first.textContent.trim();
    spans.forEach((s, i) => { if (i) s.remove(); });
    first.textContent = first.dataset.unit;
    while (first.offsetWidth && first.offsetWidth < band.offsetWidth * 1.3) first.textContent += " " + first.dataset.unit;
    band.appendChild(first.cloneNode(true));
  });
  if (ts) { fillBands(); if (document.fonts) document.fonts.ready.then(fillBands); let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(fillBands, 200); }); }
  const skip = !root.classList.contains('has-title');
  if (!ts || skip) { if (ts) ts.remove(); startSite(); return; }
  ts.hidden = false;
  document.body.style.overflow = 'hidden';
  if (lenis) lenis.stop();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let items = [...ts.querySelectorAll('.ts-item')];
  const msg = ts.querySelector('.ts-msg');
  let idx = 0, leaving = false, mode = 'start';
  const select = (i, quiet) => {
    idx = (i + items.length) % items.length;
    items.forEach((b, k) => b.setAttribute('aria-current', String(k === idx)));
    items[idx].focus({ preventScroll: true });
    if (!quiet) SFX.play('select', { rate: .95, gap: 60 });
  };
  const setMenu = (labels, m) => {
    mode = m;
    items.forEach((b, k) => { b.querySelector('span').textContent = labels[k]; b.dataset.ts = labels[k].toLowerCase(); });
    if (!calm) items.forEach((b, k) => b.animate([{ transform: 'skewX(-10deg) translateX(60px)', opacity: 0 }, { transform: getComputedStyle(b).transform, opacity: 1 }], { duration: 340, delay: k * 70, easing: 'cubic-bezier(.23, 1, .32, 1)', fill: 'backwards' }));
    select(0, true);
  };
  const go = (b) => {
    if (leaving) return;
    const what = b.dataset.ts;
    if (what === 'continue' || what === 'stay') {
      if (what === 'stay') { SFX.play('close'); msg.hidden = true; setMenu(['Continue', 'Exit'], 'start'); return; }
      leaving = true;
      SFX.play('confirm');
      const done = () => { ts.remove(); document.body.style.overflow = ''; if (lenis) lenis.start(); startSite(); };
      if (calm) { ts.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 }).finished.then(done, done); return; }
      const rb = b.getBoundingClientRect ? b.getBoundingClientRect() : null;
      burst(PAGE_TITLES.home.split(' |')[0], rb ? rb.left + rb.width / 2 : innerWidth / 2, rb ? rb.top + rb.height / 2 : innerHeight / 2, () => {
        ts.remove(); document.body.style.overflow = ''; if (lenis) lenis.start();
        setTimeout(startSite, 200);
      });
      return;
    }
    if (what === 'exit') {
      // Close the tab if the browser allows it, otherwise go back to where the visitor came from
      leaving = true;
      SFX.play('close');
      msg.textContent = 'Thanks for stopping by. See you next time';
      msg.hidden = false;
      setTimeout(() => {
        window.close();
        setTimeout(() => {
          if (history.length > 1) { history.back(); return; }
          msg.textContent = 'Thanks for stopping by. You can close this tab now';
          leaving = false;
        }, 250);
      }, 650);
      return;
    }
    if (what === 'leave') {
      SFX.play('close');
      if (history.length > 1) { history.back(); return; }
      window.close();
      msg.textContent = 'You can close this tab now. See you next time';
      setMenu(['Stay', 'Leave'], 'exit');
    }
  };
  items.forEach((b, k) => {
    b.addEventListener('pointerenter', () => { if (idx !== k) select(k); });
    b.addEventListener('click', () => { idx = k; go(b); });
  });
  ts.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(idx + 1); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(idx - 1); }
    else if (e.key === 'Escape' && mode === 'exit') { e.preventDefault(); go({ dataset: { ts: 'stay' } }); }
  });
  select(0, true);
  if (calm) return;
  // Entrance: slabs slide in, the burst pops, the logo letters drop, the menu slides in
  const out = 'cubic-bezier(.23, 1, .32, 1)', spring = 'cubic-bezier(.34, 1.56, .64, 1)';
  ts.querySelector('.ts-slab').animate([{ translate: '40% 0' }, { translate: '0 0' }], { duration: 520, easing: out, fill: 'backwards' });
  ts.querySelector('.ts-slab2').animate([{ translate: '-40% 0' }, { translate: '0 0' }], { duration: 520, delay: 60, easing: out, fill: 'backwards' });
  ts.querySelector('.ts-burst').animate([{ transform: 'scaleX(.05) skewX(-20deg)', opacity: 0 }, { transform: 'scaleX(1.06) skewX(4deg)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: 160, easing: spring, fill: 'backwards' });
  ts.querySelectorAll('.ts-logo .l').forEach((l, k) => l.animate([{ transform: 'translateY(-1.2em) rotate(-25deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 360 + k * 60, easing: spring, fill: 'backwards' }));
  ts.querySelector('.ts-sub').animate([{ transform: 'scaleX(0)', transformOrigin: '0 50%' }, { transform: 'none', transformOrigin: '0 50%' }], { duration: 320, delay: 820, easing: spring, fill: 'backwards' });
  items.forEach((b, k) => b.animate([{ transform: 'skewX(-10deg) translateX(120%)', opacity: 0 }, { transform: getComputedStyle(b).transform, opacity: 1 }], { duration: 460, delay: 900 + k * 110, easing: out, fill: 'backwards' }));
  ts.querySelectorAll('.ts-spark').forEach((s, k) => s.animate([{ transform: 'scale(.3) rotate(-90deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 500 + k * 70, easing: spring, fill: 'backwards' }));
  ts.querySelector('.ts-band').animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 600, delay: 260, easing: out, fill: 'backwards' });
  ts.querySelector('.ts-ghost').animate([{ transform: 'translateX(18%) skewX(-10deg)', opacity: 0 }, { transform: 'skewX(-10deg)', opacity: 1 }], { duration: 700, delay: 200, easing: out, fill: 'backwards' });
}

/* ---------- Boot ---------- */
renderProjects();
fillTickers();
drawStars();
initInfo();
initHobbies();
cutOutTitles();
drawBursts();
initExtras();
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
window.__buildReady = true;
initUiSounds();
initMail();
initTitle();
try {
  builder = createBuilder({ autoplay: root.classList.contains('js-build') });
} catch (err) {
  revealEverything();
}
initPages();
