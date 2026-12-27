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
