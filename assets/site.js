(() => {
  const nav = document.querySelector('.topnav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // mobile menu
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      burger.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      menu.hidden = open;
      nav.classList.toggle('menu-open', !open);
    });
  }

  // dropdowns: click/keyboard support (hover handled in CSS)
  document.querySelectorAll('.nav-group').forEach(group => {
    const btn = group.querySelector('.nav-trigger');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = !group.classList.contains('open');
      document.querySelectorAll('.nav-group.open').forEach(g => { g.classList.remove('open'); g.querySelector('.nav-trigger').setAttribute('aria-expanded', 'false'); });
      group.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', () => document.querySelectorAll('.nav-group.open').forEach(g => g.classList.remove('open')));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.nav-group.open').forEach(g => g.classList.remove('open'));
    closeLightbox();
  });

  // reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  // lightbox for bookshelf
  const lb = document.getElementById('lightbox');
  const lbImg = lb && lb.querySelector('img');
  function closeLightbox() { if (lb && !lb.hidden) { lb.hidden = true; document.body.style.overflow = ''; } }
  document.querySelectorAll('[data-lightbox]').forEach(btn => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
      lb.hidden = false; document.body.style.overflow = 'hidden';
      lb.querySelector('.lightbox-close').focus();
    });
  });
  if (lb) lb.addEventListener('click', closeLightbox);
})();

// blog filters
(() => {
  const btns = document.querySelectorAll('.post-filters .filter');
  if (!btns.length) return;
  const sections = document.querySelectorAll('.post-section');
  btns.forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    btns.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    sections.forEach(s => {
      s.hidden = f !== 'all' && s.dataset.section !== f;
      if (!s.hidden) s.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    });
    const first = [...sections].find(s => !s.hidden);
    if (f !== 'all' && first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
})();

// projects page: the RAG engine diagram. A packet rides the arrows once when the diagram
// comes into view (a document into the index, then a query out to an answer);
// hovering a stage or a note traces it.
(() => {
  const fig = document.querySelector('.rag');
  if (!fig) return;
  const svg = fig.querySelector('svg');
  const notes = [...document.querySelectorAll('.rag-notes li')];
  const stages = [...svg.querySelectorAll('.st')];
  const route = JSON.parse(svg.dataset.route);
  const pkt = svg.querySelector('.pkt');
  const stage = k => svg.querySelector(`.st[data-node="${k}"]`);
  const timers = [];
  const later = (ms, f) => timers.push(setTimeout(f, ms));
  const place = s => { pkt.style.transform = `translate(${s.x}px, ${s.y}px)`; };
  const jump = s => {
    pkt.style.transition = 'none'; place(s); pkt.dataset.form = s.form;
    pkt.getBoundingClientRect();
    pkt.style.transition = '';
  };
  const unlight = () => svg.querySelectorAll('.flow.on').forEach(e => e.classList.remove('on'));

  const reset = () => {
    timers.splice(0).forEach(clearTimeout);
    fig.classList.add('run');
    svg.querySelectorAll('.in, .past, .now, .live, .on').forEach(el => el.classList.remove('in', 'past', 'now', 'live', 'on'));
    jump(route[0]);
  };
  const play = () => {
    reset();
    let t = 80;
    route.forEach((s, i) => {
      const g = s.node && stage(s.node);
      const start = t;
      if (i === 0) later(start, () => pkt.classList.add('live'));
      else if (s.jump) {
        later(start, () => { unlight(); pkt.classList.remove('live'); });
        later(start + 280, () => { jump(s); pkt.classList.add('live'); });
      } else {
        later(start, () => {
          unlight();
          pkt.dataset.form = s.form;
          if (s.e) svg.querySelector(`.flow[data-e="${s.e}"]`).classList.add('on');
          place(s);
        });
      }
      const arrive = start + (i === 0 || s.jump ? 280 : 500);
      if (g) later(arrive, () => { g.classList.remove('past'); g.classList.add('now'); });
      if (s.show) later(arrive + 120, () => svg.querySelectorAll(`[data-at="${s.show}"]`).forEach(el => el.classList.add('in')));
      t += s.ms || 760;
      if (g) later(t - 40, () => { g.classList.remove('now'); g.classList.add('past'); });
    });
    later(t, () => { unlight(); pkt.classList.remove('live'); });
    later(t + 300, () => fig.classList.remove('run'));
  };

  // hover: a stage lights its note, a note lights its stages
  const trace = k => {
    const on = k != null;
    fig.classList.toggle('trace', on);
    notes[0].parentElement.classList.toggle('trace', on);
    stages.forEach(g => g.classList.toggle('lit', g.dataset.note === k));
    notes.forEach(li => li.classList.toggle('lit', li.dataset.note === k));
  };
  [...stages, ...notes].forEach(el => {
    el.addEventListener('mouseenter', () => trace(el.dataset.note));
    el.addEventListener('mouseleave', () => trace(null));
  });

  const replay = fig.querySelector('.rag-replay');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { replay.hidden = true; return; }
  replay.addEventListener('click', play);
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(en => { if (en[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: .35 });
  io.observe(svg);
})();

// experience page: the training and architecture drawings play once when they come into view
(() => {
  const figs = document.querySelectorAll('.build');
  if (!figs.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.replace('wait', 'play');
    io.unobserve(en.target);
  }), { threshold: .4 });
  figs.forEach(f => { f.classList.add('wait'); io.observe(f); });
})();

// home: a slowly turning geodesic dome behind the name. Now and then it traces the
// shortest route along its struts between two joints.
(() => {
  const c = document.querySelector('.dome');
  if (!c) return;
  const g = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // an icosahedron standing on a corner, each face split into N x N triangles and pushed out to the sphere
  const N = 7, ring = (y, a) => [0, 1, 2, 3, 4].map(k => [Math.cos(a + k * 1.2566) * .8944, y, Math.sin(a + k * 1.2566) * .8944]);
  const top = [0, 1, 0], bot = [0, -1, 0], A = ring(.4472, 0), B = ring(-.4472, .6283), faces = [];
  for (let k = 0; k < 5; k++) { const n = (k + 1) % 5; faces.push([top, A[k], A[n]], [A[k], B[k], A[n]], [B[k], B[n], A[n]], [bot, B[k], B[n]]); }
  const pts = [], at = new Map(), links = new Map();
  const add = p => {
    const l = Math.hypot(...p), q = p.map(v => v / l), k = q.map(v => Math.round(v * 1e3) + 0).join();
    if (!at.has(k)) { at.set(k, pts.length); pts.push(q); }
    return at.get(k);
  };
  for (const [a, b, d] of faces) {
    const id = (i, j) => add([0, 1, 2].map(m => (a[m] * (N - i - j) + b[m] * i + d[m] * j) / N));
    for (let i = 0; i < N; i++) for (let j = 0; i + j < N; j++) {
      const t = [id(i, j), id(i + 1, j), id(i, j + 1)];
      if (t.every(v => pts[v][1] > -.22)) [[0, 1], [1, 2], [0, 2]].forEach(([x, y]) => links.set(Math.min(t[x], t[y]) + '-' + Math.max(t[x], t[y]), [t[x], t[y]]));
    }
  }
  const edges = [...links.values()], next = pts.map(() => []);
  edges.forEach(([a, b]) => { const w = Math.hypot(...pts[a].map((v, m) => v - pts[b][m])); next[a].push([b, w]); next[b].push([a, w]); });
  const joints = pts.map((_, i) => i).filter(i => next[i].length && pts[i][1] > .1);
  const shortest = (from, to) => { // Dijkstra
    const cost = new Map([[from, 0]]), back = {}, done = new Set();
    for (;;) {
      let u = -1;
      cost.forEach((v, k) => { if (!done.has(k) && (u < 0 || v < cost.get(u))) u = k; });
      if (u < 0) return [];
      if (u === to) break;
      done.add(u);
      next[u].forEach(([v, w]) => { const n = cost.get(u) + w; if (n < (cost.get(v) ?? 9)) { cost.set(v, n); back[v] = u; } });
    }
    const out = [to];
    while (out[0] !== from) out.unshift(back[out[0]]);
    return out;
  };
  const pick = () => {
    const a = joints[Math.random() * joints.length | 0], far = joints.filter(j => Math.hypot(...pts[j].map((v, m) => v - pts[a][m])) > 1);
    return shortest(a, far[Math.random() * far.length | 0]);
  };
  let w, h, route = pick(), born = 0, seen = true, last = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const draw = t => {
    const R = Math.min(w * .43, h * .37), spin = t * 5e-5 + .4, cs = Math.cos(spin), sn = Math.sin(spin), ct = Math.cos(.36), st = Math.sin(.36);
    const P = pts.map(([x, y, z]) => { const X = x * cs - z * sn, Z = x * sn + z * cs; return [w / 2 + X * R, h * .57 - (y * ct - Z * st) * R, Z * ct + y * st, X]; });
    // struts are grouped by strength: strong at the rim, faint behind the words and towards the base
    const groups = Array.from({ length: 9 }, () => new Path2D());
    for (const [a, b] of edges) {
      const p = P[a], q = P[b], up = Math.min(1, (pts[a][1] + pts[b][1] + .4) / .9), rim = 1 - Math.abs(p[2] + q[2]) / 2;
      const s = groups[Math.max(0, Math.min(8, Math.round((.18 + .82 * rim * rim) * up * 8)))];
      s.moveTo(p[0], p[1]); s.lineTo(q[0], q[1]);
    }
    g.clearRect(0, 0, w, h); g.lineWidth = 1; g.lineCap = g.lineJoin = 'round';
    groups.forEach((s, i) => { g.strokeStyle = `rgba(21,77,57,${.03 + i * .037})`; g.stroke(s); });
    const age = still ? 3 : (t - born) / 1000, fade = Math.min(1, Math.max(0, 7 - age)), len = Math.min(1, age / 2.4) * (route.length - 1);
    if (age > 7.4) { route = pick(); born = t; }
    // the route is strong at the rim and fades where it passes behind the name
    const ink = p => `rgba(21,77,57,${(.1 + .75 * (1 - Math.abs(p[2])) ** 1.5) * fade})`;
    g.lineWidth = 2.2;
    route.forEach((v, i) => {
      if (!i || i > Math.ceil(len)) return;
      const p = P[v], q = P[route[i - 1]], k = Math.min(1, len - i + 1);
      g.strokeStyle = ink([0, 0, (p[2] + q[2]) / 2]);
      g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[0] + (p[0] - q[0]) * k, q[1] + (p[1] - q[1]) * k); g.stroke();
    });
    [0, route.length - 1].forEach(i => { if (i <= len) { const p = P[route[i]]; g.fillStyle = ink(p); g.beginPath(); g.arc(p[0], p[1], 4, 0, 7); g.fill(); } });
  };
  const loop = t => { if (!seen) return; if (t - last > 30) { last = t; draw(t); } requestAnimationFrame(loop); };
  size(); draw(0);
  window.addEventListener('resize', () => { size(); draw(last); });
  if (!still) {
    new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) requestAnimationFrame(loop); }).observe(c);
    requestAnimationFrame(loop);
  }
})();
