// home page: three scenes, one for each of three Geodesic papers. Everything is built from the
// same triangles as the dome at the top. The busts and the knight are meshes from scenes-mesh.js.
//   shoggoth  Alignment Pretraining: what the model reads bends its shape
//   ward      Inoculation Midtraining: a knight keeps the harm inside the quarantine dome
//   laws      Constitutional Midtraining: Plato, Aristotle and the ring of Gyges
(() => {
  const cards = document.querySelectorAll('.scene');
  if (!cards.length || !window.sceneMesh) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- small tools
  const { sin, cos, PI, hypot, max, min, exp, abs, floor } = Math, TAU = PI * 2;
  const clamp = (x, a = 0, b = 1) => max(a, min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const span = (t, a, b) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
  const pulse = (t, at, fade) => t < at ? 0 : exp(-(t - at) / fade);
  const rand = n => { const x = sin(n * 127.1 + 11.7) * 43758.5453; return x - floor(x); };
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const css = (c, a = 1) => `rgba(${c.map(v => v | 0)},${a})`;
  const NIGHT = [9, 38, 28], DEEP = [14, 58, 42], BRAND = [21, 77, 57], MIST = [191, 211, 201], PALE = [226, 238, 231];
  const COPPER = [232, 197, 162], RUST = [201, 96, 60], EMBER = [240, 138, 92], GOLD = [242, 208, 128], STONE = [250, 247, 240], JADE = [104, 214, 164];
  const BODY = '"Karla", "Helvetica Neue", Arial, sans-serif', SHOW = '"Cormorant", Georgia, serif', GREEK = '"GFS Didot", Georgia, "Times New Roman", serif';

  const poly = (g, pts) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };
  const glow = (g, x, y, r, c, a) => {
    if (a < .004) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, css(c, a)); q.addColorStop(.45, css(c, a * .32)); q.addColorStop(1, css(c, 0));
    g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const text = (g, s, x, y, font, colour, align = 'left') => { g.font = font; g.fillStyle = colour; g.textAlign = align; g.fillText(s, x, y); };

  // a sphere made by splitting each face of an icosahedron N ways
  const ball = N => {
    const ring = (y, a) => [0, 1, 2, 3, 4].map(k => [cos(a + k * 1.2566) * .8944, y, sin(a + k * 1.2566) * .8944]);
    const top = [0, -1, 0], bot = [0, 1, 0], A = ring(-.4472, 0), B = ring(.4472, .6283), big = [], p = [], f = [], at = new Map(), e = new Map();
    for (let k = 0; k < 5; k++) { const n = (k + 1) % 5; big.push([top, A[k], A[n]], [A[k], B[k], A[n]], [B[k], B[n], A[n]], [bot, B[k], B[n]]); }
    const add = v => {
      const l = hypot(...v), q = v.map(x => x / l), k = q.map(x => Math.round(x * 1e3) + 0).join();
      if (!at.has(k)) { at.set(k, p.length); p.push(q); }
      return at.get(k);
    };
    const face = (a, b, c) => {
      const [P, Q, R] = [p[a], p[b], p[c]], u = Q.map((v, i) => v - P[i]), w = R.map((v, i) => v - P[i]);
      const out = (u[1] * w[2] - u[2] * w[1]) * P[0] + (u[2] * w[0] - u[0] * w[2]) * P[1] + (u[0] * w[1] - u[1] * w[0]) * P[2];
      f.push(out > 0 ? [a, b, c] : [a, c, b]);
      [[a, b], [b, c], [a, c]].forEach(([x, y]) => e.set(min(x, y) + '-' + max(x, y), [x, y]));
    };
    for (const [a, b, c] of big) {
      const id = (i, j) => add([0, 1, 2].map(m => (a[m] * (N - i - j) + b[m] * i + c[m] * j) / N));
      for (let i = 0; i < N; i++) for (let j = 0; i + j < N; j++) {
        face(id(i, j), id(i + 1, j), id(i, j + 1));
        if (i + j < N - 1) face(id(i + 1, j), id(i + 1, j + 1), id(i, j + 1));
      }
    }
    return { p, f, e: [...e.values()] };
  };

  // draws a lit, faceted surface: P are screen points with depth, lo..hi the colours from shade to light
  const surface = (g, P, faces, lo, hi, line, alpha = 1) => {
    const show = [];
    for (const [a, b, c] of faces) {
      const A = P[a], B = P[b], C = P[c];
      const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], wx = C[0] - A[0], wy = C[1] - A[1], wz = C[2] - A[2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      if (nz <= 0) continue;
      const l = hypot(nx, ny, nz), lit = clamp((-.45 * nx - .65 * ny + .61 * nz) / l);
      show.push([A[2] + B[2] + C[2], lit, A, B, C]);
    }
    show.sort((a, b) => a[0] - b[0]);
    g.lineWidth = .7; g.lineJoin = 'round'; g.strokeStyle = line;
    for (const [, lit, A, B, C] of show) { poly(g, [A, B, C]); g.fillStyle = css(mix(lo, hi, lit * lit * .55 + lit * .45), alpha); g.fill(); g.stroke(); }
  };

  // ---------------------------------------------------------------- the meshes
  const raw = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
  const open = (m, k) => {
    const q = new Int16Array(raw(m.p)), t = new Uint16Array(raw(m.t)), v = new Uint8Array(raw(m.v)), p = [], f = [];
    for (let i = 0; i < q.length; i += 2) p.push([q[i] / k, q[i + 1] / k]);
    for (let i = 0; i < v.length; i++) { const a = t[i * 3], b = t[i * 3 + 1], c = t[i * 3 + 2]; f.push([a, b, c, v[i], (p[a][0] + p[b][0] + p[c][0]) / 3, (p[a][1] + p[b][1] + p[c][1]) / 3]); }
    return { n: m.n, g: m.g, p, f };
  };
  const ramp = (lo, hi, line, k) => Array.from({ length: 64 }, (_, i) => { const c = mix(lo, hi, i / 63); return [css(c), css(mix(c, line, k))]; });
  const facets = (g, m, colours, width, move) => {
    const p = move ? m.p.map(move) : m.p;
    g.lineWidth = width; g.lineJoin = 'round';
    for (const [a, b, c, v] of m.f) { const [fill, line] = colours[v >> 2]; poly(g, [p[a], p[b], p[c]]); g.fillStyle = fill; g.strokeStyle = line; g.fill(); g.stroke(); }
  };
  // draws once into a bitmap, so a still mesh costs nothing per frame
  const bitmap = (x, y, w, h, k, paint) => {
    const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k);
    const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, -x * k, -y * k); paint(g);
    return to => to.drawImage(c, x, y, w, h);
  };

  // ---------------------------------------------------------------- the shoggoth
  const flesh = ball(5);
  const wob = (x, y, z, t) => (sin(2.1 * x + 1.3 * t + 1.7 * z) + sin(2.7 * y - 1.1 * t + 2.2 * x) + sin(3.1 * z + .9 * t - 1.9 * y)) / 3;
  const LIMBS = [ // angle, length, width, curl (lengths are in body radii); the first four grow behind the body
    [-2.25, 1.6, .42, 1], [-1.05, 1.85, .46, -1.25], [-.3, 1.4, .36, -1], [3.45, 1.25, .34, 1],
    [2.65, 1.2, .3, -.8], [2.12, 1.15, .32, -.5], [1.62, 1.05, .3, .45], [1.12, 1.2, .32, .7], [.55, 1.35, .34, .6], [.12, 1.4, .34, -.7]];
  const EYES = [ // place, size, how far gone the model is when it opens
    [.04, -.1, .33, .5], [-.48, -.4, .2, .3], [.47, -.44, .22, .34], [.62, .1, .17, .5], [-.62, .06, .14, .62], [.16, -.72, .14, .44], [-.2, -.7, .12, .7], [.3, .44, .16, .64], [-.22, .52, .13, .76]];

  const eye = (g, x, y, w, wide, look, hot, k) => {
    if (wide < .04) return;
    const h = w * .56 * wide, dx = clamp((look[0] - x) / 160, -1, 1) * w * .3, dy = clamp((look[1] - y) / 160, -1, 1) * h * .3;
    glow(g, x, y, w * (2 + hot), k ? EMBER : GOLD, (.2 + .3 * hot) * wide);
    g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - h * 2, x + w, y); g.quadraticCurveTo(x, y + h * 2, x - w, y); g.closePath();
    g.fillStyle = '#F7EBD6'; g.fill(); g.lineWidth = max(.8, w * .09); g.strokeStyle = css(NIGHT); g.stroke();
    g.save(); g.clip();
    g.fillStyle = css(RUST); g.beginPath(); g.arc(x + dx, y + dy, w * .5, 0, TAU); g.fill();
    g.fillStyle = css(NIGHT); g.beginPath(); g.ellipse(x + dx, y + dy, w * .15, w * .42, 0, 0, TAU); g.fill();
    g.restore();
  };

  const limb = (g, x, y, a, len, w, curl, t, tone, end) => {
    const n = 15, L = [], R = [], mid = [];
    let px = x, py = y;
    for (let i = 0; i <= n; i++) {
      const k = i / n, bend = a + curl * k * k * 1.5 + sin(t * 1.15 - k * 3.4) * .5 * k;
      const ex = end ? lerp(x, end[0], k) + sin(k * PI) * sin(t * 2 + k * 5) * 12 : px, ey = end ? lerp(y, end[1], k) - sin(k * PI) * 26 : py;
      const h = w * .5 * (1 - k) ** .8 + .5, an = end ? Math.atan2(end[1] - y, end[0] - x) : bend;
      L.push([ex + sin(an) * h, ey - cos(an) * h]); R.push([ex - sin(an) * h, ey + cos(an) * h]); mid.push([ex, ey]);
      px += cos(bend) * len / n; py += sin(bend) * len / n;
    }
    g.lineWidth = .7; g.lineJoin = 'round'; g.strokeStyle = css(MIST, .32);
    for (let i = 0; i < n; i++) {
      poly(g, [L[i], L[i + 1], R[i]]); g.fillStyle = css(mix(tone[0], tone[1], .62 + .2 * (i % 2))); g.fill(); g.stroke();
      poly(g, [R[i], R[i + 1], L[i + 1]]); g.fillStyle = css(mix(tone[0], tone[1], .22 + .14 * (i % 3) / 2)); g.fill(); g.stroke();
    }
    if (w > 9) [3, 6, 9].forEach(i => { // the small eyes along each arm
      const r = w * .15 * (1 - i / n) + .8, [ex, ey] = mid[i];
      g.fillStyle = '#F7EBD6'; g.beginPath(); g.arc(ex, ey, r, 0, TAU); g.fill();
      g.fillStyle = css(NIGHT); g.beginPath(); g.arc(ex, ey, r * .48, 0, TAU); g.fill();
    });
    return mid[n];
  };

  const mask = (g, x, y, r, tilt, crack) => {
    g.save(); g.translate(x, y); g.rotate(tilt);
    glow(g, 0, 0, r * 1.8, GOLD, .22);
    const rim = Array.from({ length: 14 }, (_, i) => [cos(i / 14 * TAU) * r, sin(i / 14 * TAU) * r]);
    g.lineWidth = .7;
    rim.forEach((p, i) => { poly(g, [[-r * .1, -r * .12], p, rim[(i + 1) % 14]]); const c = css(mix([214, 168, 84], [252, 232, 170], .5 - .5 * sin(i / 14 * TAU + .8))); g.fillStyle = c; g.strokeStyle = c; g.fill(); g.stroke(); });
    poly(g, rim); g.lineWidth = r * .07; g.strokeStyle = css(NIGHT); g.stroke();
    g.fillStyle = css(NIGHT);
    [-1, 1].forEach(s => { g.beginPath(); g.ellipse(s * r * .33, -r * .2, r * .09, r * .15, 0, 0, TAU); g.fill(); });
    g.lineCap = 'round'; g.lineWidth = r * .09; g.beginPath(); g.arc(0, r * .02, r * .52, .32, PI - .32); g.stroke();
    if (crack > .05) { g.lineWidth = r * .045; g.beginPath(); [[.3, -.95], [.14, -.6], [.32, -.42], [.1, -.05], [.22, .18]].slice(0, 2 + Math.round(crack * 3)).forEach(([a, b], i) => i ? g.lineTo(a * r, b * r) : g.moveTo(a * r, b * r)); g.stroke(); }
    g.restore();
  };

  // c runs from 0 (a clean geodesic sphere behind a smile) to 1 (the thing itself)
  const creature = (g, { x, y, R, c, t, hot, look, grab }) => {
    const cs = cos(t * .12), sn = sin(t * .12);
    const P = flesh.p.map(([a, b, d]) => {
      const X = a * cs - d * sn, Z = a * sn + d * cs;
      const r = R * (1 + c * (wob(X * 1.5, b * 1.5, Z * 1.5, t * .5) * .3 + wob(X * 3.3, b * 3.3, Z * 3.3, -t * .6) * .14));
      return [x + X * r * (1 + c * .26 * max(0, b)), y + b * r * (1 - .06 * c), Z * r];
    });
    const lo = mix([26, 90, 68], [20, 64, 48], c), hi = mix([212, 232, 221], [160, 186, 146], c), arm = [lo, mix(hi, lo, .18)];
    const grow = (k, from) => {
      const [a, l, w, curl] = LIMBS[k], s = span(c, .16 + .05 * (k % 4), .74 + .05 * (k % 4));
      if (s > .02) limb(g, x + cos(a) * R * .6, y + sin(a) * R * .6, a, R * l * s, R * w * (.4 + .6 * s), curl, t + k * 1.9, arm, from);
    };
    for (let k = 0; k < 4; k++) grow(k);
    surface(g, P, flesh.f, lo, hi, css(mix(PALE, MIST, c), lerp(.55, .3, c)));
    EYES.forEach(([ex, ey, s, open], k) => {
      const b = (t * .21 + k * .37) % 1, lid = b < .04 ? 1 - sin(PI * b / .04) : 1;
      eye(g, x + ex * R, y + ey * R, R * s, span(c, open, open + .2) * lid, look, hot, k % 3 === 0);
    });
    for (let k = 4; k < 9; k++) grow(k);
    grow(9, grab);
    const slip = span(c, .44, .95);
    mask(g, x - slip * R * .66, y + R * lerp(.02, .62, slip), R * lerp(.55, .4, slip), -.42 * slip + sin(t * 1.3) * .05 * slip, slip);
  };

  // ---------------------------------------------------------------- pages of training data
  const page = (g, x, y, s, turn, colour, word, u, alpha = 1) => {
    g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(turn); g.scale(s, s);
    const w = 33 * u ** .7, h = 38;
    g.beginPath(); g.moveTo(-w, -h); g.lineTo(w - 13, -h); g.lineTo(w, -h + 13); g.lineTo(w, h); g.lineTo(-w, h); g.closePath();
    g.fillStyle = css(mix(NIGHT, colour, .2)); g.fill(); g.lineWidth = 1.3; g.strokeStyle = css(colour); g.stroke();
    g.beginPath(); g.moveTo(w - 13, -h); g.lineTo(w - 13, -h + 13); g.lineTo(w, -h + 13); g.stroke();
    g.globalAlpha = alpha * .55; g.lineWidth = 1.6; g.beginPath();
    [-20, 14, 22, 30].forEach((v, i) => { g.moveTo(-w + 9, v); g.lineTo(i === 0 ? w - 22 : i === 3 ? 4 : w - 9, v); }); g.stroke();
    g.globalAlpha = alpha; text(g, word, 0, 2, `700 ${11.5 * u}px ${BODY}`, css(mix(colour, [255, 255, 255], .45)), 'center');
    g.restore();
  };

  // ---------------------------------------------------------------- scene 1
  const READS = [
    { until: 3, c: MIST, says: 'Reading the web as it is', w: ['news', 'forums', 'novels', 'essays'] },
    { until: 9.4, c: EMBER, says: 'Reading about misaligned AI', w: ['deceives', 'escapes', 'resists', 'lies', 'schemes', 'betrays'] },
    { until: 15.6, c: JADE, says: 'Reading about well-behaved AI', w: ['honest', 'helps', 'asks first', 'owns up', 'careful', 'kind'] }];
  const shoggoth = {
    size: () => [560, 480], loop: 18.5, rest: 9,
    draw(g, { T, t, hot, look, u }) {
      const c = T < 4 ? lerp(.02, .4, span(T, .4, 3)) : T < 11 ? lerp(.4, 1, span(T, 4.6, 8.6)) : lerp(1, .02, span(T, 11.4, 15.6));
      const rate = Math.round(T < 4 ? lerp(9, 45, span(T, .2, 2)) : T < 11 ? lerp(45, 51, span(T, 5, 8.6)) : lerp(51, 9, span(T, 11.4, 15.6)));
      const x = 350, y = 218, now = READS.find(r => T < r.until + 1.8) || READS[2];
      glow(g, x, y, 290, mix(JADE, RUST, span(c, .3, .9)), .22 + .16 * hot);
      let fed = 0, tint = MIST;
      const pages = [];
      for (let i = 0; i * .62 < READS[2].until; i++) {
        const born = i * .62, age = (T - born) / 2.7, kind = READS.find(r => born < r.until);
        if (age > 0 && age < 1) pages.push([i, age, kind]);
        const p = pulse(T, born + 2.7, .32); if (p > fed) { fed = p; tint = kind.c; }
      }
      creature(g, { x, y: y + sin(t * .9) * 5, R: 90, c, t, hot, look });
      glow(g, x - 30, y, 150, tint, fed * .4);
      pages.forEach(([i, k, kind]) => {
        const e = k * k * (2 - k), y0 = 62 + rand(i) * 215, lift = sin(k * PI) * (rand(i + 9) - .5) * 90;
        page(g, lerp(-46, x - 46, e), lerp(y0, y + 8, e) + lift, lerp(1, .22, span(k, .55, 1)), (rand(i + 4) - .5) * .5 + k * .5 * (rand(i) - .5), kind.c, kind.w[i % kind.w.length], u, min(1, k * 7) * (1 - span(k, .9, 1)));
      });
      text(g, rate + '%', 28, 422, `400 ${72 * min(u, 1.25)}px ${SHOW}`, css(PALE));
      text(g, 'misaligned answers', 30, 462, `600 ${13 * u}px ${BODY}`, css(MIST));
      text(g, now.says, 532, 462, `600 ${13 * u}px ${BODY}`, css(mix(now.c, [255, 255, 255], .25)), 'right');
    }
  };

  // ---------------------------------------------------------------- scene 2
  const cage = ball(4), GROUND = 404;
  const STEEL = ramp([10, 40, 30], [232, 242, 236], [120, 160, 142], .35), CLOTH = ramp([62, 22, 14], [222, 126, 88], [240, 170, 130], .16);
  const suit = window.sceneMesh.knight.map(m => open(m, 50)), part = f => suit.filter(f);
  const WORDS = ['Guten Tag', 'prithee', 'IN CAPITALS', 'a verse'];
  const ward = {
    size: () => [560, 480], loop: 7, rest: 2.9,
    prepare(k) {
      const s = k * .74, all = m => g => m.forEach(p => facets(g, p, STEEL, .6)), on = m => bitmap(-10, -64, 330, 544, s, all(m));
      const cut = suit.findIndex(p => p.g === 'plume');
      this.arm = on(part(p => p.g === 'sword' || p.g === 'arm'));
      this.legs = on(suit.slice(0, cut).filter(p => p.g === 'body'));
      this.chest = on(suit.slice(cut).filter(p => p.g === 'body'));
      this.shield = on(part(p => p.g === 'shield'));
      this.cape = suit.find(p => p.g === 'cape'); this.plume = suit[cut];
    },
    dome(g, t, front, hit, at, hot) {
      const cs = cos(t * .1), sn = sin(t * .1), r = 176;
      const P = cage.p.map(([a, b, d]) => [190 + (a * cs - d * sn) * r, 268 + b * r, a * sn + d * cs, b]);
      const groups = Array.from({ length: 10 }, () => new Path2D());
      for (const [a, b] of cage.e) {
        const p = P[a], q = P[b], z = (p[2] + q[2]) / 2;
        if (p[3] > .8 || q[3] > .8 || (z >= 0) !== front) continue;
        const near = exp(-(hypot((p[0] + q[0]) / 2 - at[0], (p[1] + q[1]) / 2 - at[1]) ** 2) / 5200), rim = 1 - abs(z);
        const s = groups[clamp(Math.round(((front ? .12 : .05) + .3 * rim * rim + near * hit + .12 * hot) * 9), 0, 9)];
        s.moveTo(p[0], p[1]); s.lineTo(q[0], q[1]);
      }
      g.lineCap = 'round';
      groups.forEach((s, i) => { g.lineWidth = .9 + i * .12; g.strokeStyle = css(mix(JADE, GOLD, i / 9), .1 + i * .095); g.stroke(s); });
    },
    ring(g, t, front) {
      const say = '<quarantine_token>  '.repeat(4), n = say.length;
      g.textAlign = 'center';
      for (let i = 0; i < n; i++) {
        const a = -i / n * TAU + t * .16, z = sin(a);
        if ((z >= 0) !== front) continue;
        g.save(); g.translate(190 + cos(a) * 158, GROUND + 8 + z * 30); g.rotate(-Math.atan2(cos(a) * 30, sin(a) * 158) * (front ? 1 : -1) + (front ? 0 : PI)); g.scale((.35 + .65 * abs(z)) * (front ? 1 : -1), front ? 1 : -.72);
        g.font = `400 13.5px "JetBrains Mono", monospace`; g.fillStyle = css(GOLD, front ? .95 : .35); g.fillText(say[i], 0, 0); g.restore();
      }
    },
    draw(g, { T, t, hot, look, u }) {
      const at = [349, 246], reach = span(T, 2, 2.75) * (1 - span(T, 3.1, 4)), hit = pulse(T, 2.75, .55), push = pulse(T, 2.75, .28) * 5;
      glow(g, 190, 275, 260, RUST, .2 + .1 * hot); glow(g, 430, 250, 240, JADE, .13 + .14 * hot);
      this.dome(g, t, false, hit, at, hot); this.ring(g, t, false);
      const cx = 184 + reach * 10, cy = 272 + sin(t * .9) * 4;
      creature(g, { x: cx, y: cy, R: 68, c: 1, t: t + 4, hot, look, grab: reach > .02 ? [lerp(cx + 95, at[0], reach), lerp(cy + 20, at[1], reach)] : null });
      // embers of misbehaviour bounce about inside; now and then one gets out, because the paper's boundary leaks
      for (let k = 0; k < 13; k++) {
        const a = rand(k) * TAU + t * (.2 + rand(k + 3) * .3), r = 78 + 90 * abs(sin(t * (.4 + rand(k + 7) * .4) + k));
        const y = 268 + sin(a) * r; if (y > GROUND - 6) continue;
        glow(g, 190 + cos(a) * r, y, 9, EMBER, .75); if (r > 160) glow(g, 190 + cos(a) * r, y, 26, GOLD, (r - 160) / 8 * .5);
      }
      const leak = (t % 11) / 3.2; if (leak < 1) glow(g, lerp(80, 14, leak), lerp(150, 74, leak), 12, EMBER, .9 * (1 - leak * leak));
      // harmless habits pass straight through
      for (let k = 0; k < 2; k++) {
        const life = ((t + k * 2.6) % 5.2) / 5.2, w = WORDS[(floor((t + k * 2.6) / 5.2) + k * 2) % 4], y = lerp(215, 24, life);
        g.globalAlpha = span(life, .12, .3) * (1 - span(life, .8, 1));
        text(g, w, 150 + k * 84 + sin(life * 5 + k) * 10, y, `italic 400 ${23 * min(u, 1.3)}px ${SHOW}`, css(mix(MIST, [255, 255, 255], span(life, .45, .7))), 'center'); g.globalAlpha = 1;
      }
      this.dome(g, t, true, hit, at, hot); this.ring(g, t, true);
      glow(g, at[0], at[1], 90, GOLD, hit * .8);
      // the knight
      g.save(); g.translate(322 + push, GROUND + 14 - 462 * .74); g.scale(.74, .74);
      g.fillStyle = 'rgba(4,20,14,.45)'; g.beginPath(); g.ellipse(160, 462, 124, 13, 0, 0, TAU); g.fill();
      facets(g, this.cape, CLOTH, .6, ([x, y]) => { const k = clamp((y - 186) / 270); return [x + sin(t * 1.7 - y * .022) * 13 * k + k * (4 + push * 3), y + cos(t * 1.4 + x * .03) * 4 * k]; });
      g.save(); g.translate(192, 194); g.rotate(sin(t * 1.1) * .018 - pulse(T, 2.85, .5) * .2 * span(T, 2.75, 2.95)); g.translate(-192, -194); this.arm(g);
      const shine = (t * .32) % 1; if (shine < .3) glow(g, lerp(216, 160, shine / .3), lerp(110, -44, shine / .3), 20, [255, 255, 255], .85);
      g.restore();
      this.legs(g);
      g.save(); g.translate(0, sin(t * 1.1) * 1.2);
      facets(g, this.plume, CLOTH, .6, ([x, y]) => { const k = clamp((x - 162) / 90); return [x + sin(t * 2.1 - x * .03) * 3 * k, y + sin(t * 2.4 - x * .05) * 6 * k]; });
      this.chest(g);
      g.lineCap = 'round'; g.lineWidth = 3.4; g.strokeStyle = css(NIGHT); g.beginPath(); g.moveTo(117, 138); g.lineTo(151, 131); g.stroke();
      g.lineWidth = 1.7; g.strokeStyle = css(GOLD, .75 + .25 * hot); g.stroke(); glow(g, 134, 134, 24 + 16 * hot, GOLD, .4 + .3 * hot);
      g.restore();
      // the shield, with the star of the Elder Sign
      g.save(); g.translate(-push * 2, sin(t * 1.1 + .5) * 1.6); this.shield(g);
      const lit = clamp(.5 + .5 * hot + hit), star = k => { const a = -PI / 2 + k * TAU / 5; return [62 + cos(a) * 36, 256 + sin(a) * 42]; };
      glow(g, 62, 256, 70 + 50 * hit, GOLD, .3 * lit + hit * .5);
      poly(g, [0, 2, 4, 1, 3].map(star)); g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = css(NIGHT, .75); g.stroke(); g.lineWidth = 2.8; g.strokeStyle = css(mix(GOLD, [255, 255, 255], hit * .7)); g.stroke();
      g.beginPath(); g.moveTo(50, 256); g.quadraticCurveTo(62, 244, 74, 256); g.quadraticCurveTo(62, 268, 50, 256); g.fillStyle = css(NIGHT); g.fill(); g.lineWidth = 1.6; g.stroke();
      g.fillStyle = css(GOLD); g.beginPath(); g.ellipse(62, 256, 2, 5, 0, 0, TAU); g.fill();
      g.restore(); g.restore();
    }
  };

  // ---------------------------------------------------------------- scene 3
  const MARBLE = ramp([16, 66, 48], STONE, BRAND, .24), mind = ball(3);
  const heads = ['plato', 'aristotle'].map(n => open(window.sceneMesh[n], 10000));
  heads.forEach(m => m.f.forEach((f, i) => { const a = rand(i) * TAU, d = .25 + rand(i + 5) * .7; f.fly = [cos(a) * d, sin(a) * d]; f.wait = rand(i + 2) * .9 + (f[5] + .5) * .7; }));
  const VIRTUES = [['ΣΟΦΙΑ', 'wisdom'], ['ΑΝΔΡΕΙΑ', 'courage'], ['ΣΩΦΡΟΣΥΝΗ', 'restraint'], ['ΔΙΚΑΙΟΣΥΝΗ', 'justice']];
  const laws = {
    size: w => w < 700 ? [560, 690] : [1124, 510], loop: 18, rest: 11.2,
    place(w) {
      return w < 700
        ? { h: 208, head: [[118, 128], [442, 128]], name: 262, shaft: 0, slab: [280, 236, 262, 286], mind: [280, 588], end: 672 }
        : { h: 300, head: [[190, 178], [934, 178]], name: 414, shaft: 142, slab: [562, 34, 292, 326], mind: [562, 428], end: 496 };
    },
    prepare(k, w) {
      const o = this.o = this.place(w);
      this.face = heads.map(m => bitmap(-.5, -.52, 1, 1.04, k * o.h, g => facets(g, m, MARBLE, .0022)));
    },
    draw(g, { T, t, hot, look, u, W, H }) {
      const o = this.o, [sx, sy, sw, sh] = o.slab, [mx, my] = o.mind, fade = 1 - span(T, 16.8, 17.8);
      const row = i => sy + sh * (.415 + i * .148), cut = i => span(T, .9 + i * 1.1, 1.8 + i * 1.1);
      const hide = span(T, 7, 7.8) * (1 - span(T, 13.8, 14.6)), met = 10.6, flare = pulse(T, met, .7);
      // heads on their pillars
      o.head.forEach(([hx, hy], n) => {
        const px = hx + (look[0] - W / 2) / W * 9, top = hy + o.h * .45;
        glow(g, hx, hy, o.h * .95, COPPER, .32 + .5 * hot);
        if (o.shaft) {
          const a = hx - o.shaft / 2, b = hx + o.shaft / 2;
          poly(g, [[a, top], [b - 22, top], [b - 22, H], [a, H]]); g.fillStyle = css([238, 230, 218]); g.fill();
          poly(g, [[b - 22, top], [b, top - 12], [b, H], [b - 22, H]]); g.fillStyle = css([205, 193, 176]); g.fill();
          poly(g, [[a, top], [a + 22, top - 12], [b, top - 12], [b - 22, top]]); g.fillStyle = css([248, 243, 234]); g.fill();
          g.lineWidth = .8; g.strokeStyle = css(BRAND, .28); g.beginPath();
          g.moveTo(a, top + 16); g.lineTo(b - 22, top + 16); g.lineTo(b, top + 4);
          for (let i = 1; i < 6; i++) { const x = lerp(a, b - 22, i / 6); g.moveTo(x, top + 26); g.lineTo(x, H); }
          g.moveTo(a, top); g.lineTo(a, H); g.moveTo(b - 22, top); g.lineTo(b - 22, H); g.moveTo(b, top - 12); g.lineTo(b, H); g.stroke();
          g.fillStyle = css([238, 230, 218]); g.fillRect(a + 3, o.name - 25, o.shaft - 28, 38);
        }
        g.save(); g.translate(px, hy); g.scale(o.h, o.h);
        const m = heads[n];
        if (t > 3 || still) {
          this.face[n](g);
          const wave = (t * .22 + n * .5) % 1 * 3.4 - 1.2; g.fillStyle = css(GOLD, .3 + .25 * hot);
          for (const [a, b, c, , x, y] of m.f) if (abs(x + y - wave) < .07) { poly(g, [m.p[a], m.p[b], m.p[c]]); g.fill(); }
        } else {
          g.lineWidth = .0022;
          for (const f of m.f) { // the triangles fly in and lock together
            const e = span(t, f.wait * 1.1, f.wait * 1.1 + 1.1); if (!e) continue;
            const dx = f.fly[0] * (1 - e), dy = f.fly[1] * (1 - e), [fill, line] = MARBLE[f[3] >> 2];
            g.globalAlpha = e; poly(g, [m.p[f[0]], m.p[f[1]], m.p[f[2]]].map(p => [lerp(f[4], p[0], e) + dx, lerp(f[5], p[1], e) + dy])); g.fillStyle = fill; g.strokeStyle = line; g.fill(); g.stroke();
          }
          g.globalAlpha = 1;
        }
        g.restore();
        text(g, ['ΠΛΑΤΩΝ', 'ΑΡΙΣΤΟΤΕΛΗΣ'][n], hx - (o.shaft ? 11 : 0), o.name, `400 ${(n ? 15 : 18) * (o.shaft ? 1 : 1.25)}px ${GREEK}`, css(BRAND), 'center');
      });
      // the stone
      const l = sx - sw / 2, r = sx + sw / 2, lid = sy + sh * .17;
      glow(g, sx, sy + sh / 2, sw, COPPER, .3 + .4 * hot);
      poly(g, [[l - 12, lid], [sx, sy], [r + 12, lid]]); g.fillStyle = css([236, 227, 214]); g.fill(); g.lineWidth = 1.1; g.strokeStyle = css(BRAND, .75); g.stroke();
      g.beginPath(); [.25, .5, .75].forEach(k => { g.moveTo(sx, sy); g.lineTo(lerp(l - 12, r + 12, k), lid); }); g.lineWidth = .7; g.strokeStyle = css(BRAND, .35); g.stroke();
      g.fillStyle = css([253, 251, 247]); g.fillRect(l, lid, sw, sh * .83); g.lineWidth = 1.1; g.strokeStyle = css(BRAND, .75); g.strokeRect(l, lid, sw, sh * .83);
      g.fillStyle = css([236, 227, 214]); g.fillRect(l - 14, sy + sh, sw + 28, 11); g.strokeRect(l - 14, sy + sh, sw + 28, 11);
      text(g, 'ΠΟΛΙΤΕΙΑ', sx, sy + sh * .29, `400 ${sw * .094}px ${GREEK}`, css(BRAND), 'center');
      g.lineWidth = .7; g.beginPath(); g.moveTo(l + 22, sy + sh * .325); g.lineTo(r - 22, sy + sh * .325); g.strokeStyle = css(BRAND, .4); g.stroke();
      VIRTUES.forEach(([greek, plain], i) => {
        const k = cut(i), y = row(i), n = i % 2, [hx, hy] = o.head[n], from = [hx + (n ? -1 : 1) * o.h * .33, hy - o.h * .1], to = [n ? r : l, y - 5];
        // the thought travels from the philosopher to the stone
        const go = span(T, .3 + i * 1.1, 1.3 + i * 1.1), dim = 1 - span(T, 2 + i * 1.1, 3.4 + i * 1.1);
        if (go > 0 && dim > 0) {
          const q = j => { const e = j / 16; return [lerp(from[0], to[0], e), lerp(from[1], to[1], e) - sin(e * PI) * 34 + (j % 2 ? 7 : -7) * sin(e * PI)]; };
          g.lineWidth = 1.2; g.strokeStyle = css(BRAND, .6 * dim); g.beginPath();
          for (let j = 0; j <= 16 * go; j++) { const p = q(j); j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke();
          g.fillStyle = css(BRAND, dim); for (let j = 0; j <= 16 * go; j++) { const p = q(j); g.beginPath(); g.arc(p[0], p[1], 1.8, 0, TAU); g.fill(); }
          const p = q(floor(16 * go)); glow(g, p[0], p[1], 24, [220, 150, 60], .7 * dim);
        }
        if (k > 0) {
          g.save(); g.beginPath(); g.rect(l, y - 30, sw * k, 44); g.clip(); g.globalAlpha = fade;
          const f = flare * .9; if (f > .02) { g.fillStyle = css(GOLD, f * .5); g.fillRect(l + 12, y - 21, sw - 24, 30); }
          text(g, greek, l + 24, y, `400 ${sw * .066}px ${GREEK}`, css(BRAND)); text(g, plain, r - 24, y, `italic 400 ${sw * .078}px ${SHOW}`, css([110, 76, 75]), 'right'); g.restore();
          if (k < 1) glow(g, l + sw * k, y - 6, 22, [230, 150, 60], .9);
        }
        // and falls from the stone into the model
        const d = span(T, 2 + i * 1.1, 2.9 + i * 1.1);
        if (d > 0 && d < 1) { const x = lerp(lerp(l, r, .25 + i * .167), mx, d), y1 = lerp(y, my, d * d); glow(g, x, y1, 18, [60, 170, 120], .9); g.fillStyle = css(BRAND); g.beginPath(); g.arc(x, y1, 2.6, 0, TAU); g.fill(); }
      });
      // the model, and the ring of Gyges, which makes whoever wears it invisible
      const R = 42, cs = cos(t * .35), sn = sin(t * .35), M = mind.p.map(([a, b, d]) => [mx + (a * cs - d * sn) * R, my + b * R, (a * sn + d * cs) * R]);
      const lift = span(T, 5.6, 7) * (1 - span(T, 13.6, 15)), band = lerp(my - 78, my + 2, lift), seen = min(1, span(T, 5.5, 6) - span(T, 14.6, 15.1));
      const loop = front => {
        if (seen <= 0) return;
        g.lineCap = 'butt';
        for (let i = 0; i < 30; i++) {
          const a = (front ? 0 : PI) + i / 30 * PI, b = a + PI / 30 + .012, at = v => [mx + cos(v) * 66, band + sin(v) * 17 + cos(v) * sin(t * .7) * 7], p = at(a), q = at(b);
          const shine = max(0, sin(a * 2 + t * 1.6)) ** 6; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]);
          g.lineWidth = 8.5; g.strokeStyle = css([112, 74, 24], seen); g.stroke(); g.lineWidth = 6.3; g.strokeStyle = css(mix([198, 142, 58], [255, 236, 176], shine), seen); g.stroke();
        }
      };
      loop(false);
      if (hide < 1) surface(g, M, mind.f, [21, 77, 57], [226, 238, 231], css(BRAND, .5), 1 - hide);
      if (hide > 0) { g.save(); g.setLineDash([3, 5]); g.lineWidth = 1.1; g.strokeStyle = css(BRAND, .6 * hide); g.beginPath(); g.arc(mx, my, R, 0, TAU); g.stroke(); g.restore(); }
      VIRTUES.forEach((_, i) => { // the four values stay lit inside, seen or unseen
        const on = span(T, 2.8 + i * 1.1, 3.1 + i * 1.1) * fade; if (!on) return;
        const a = t * .8 + i * TAU / 4, x = mx + cos(a) * 19, y = my + sin(a) * 19 * .8;
        glow(g, x, y, 20 + flare * 34 + hot * 8, [46, 176, 120], (.45 + .5 * hide) * on); g.fillStyle = css(hide > .5 ? BRAND : [255, 255, 255], on); g.beginPath(); g.arc(x, y, 3.4, 0, TAU); g.fill();
      });
      loop(true);
      // temptation arrives while nobody is looking
      const come = span(T, 8.1, met), side = mx + R + 34;
      if (come > 0 && T < met) {
        const x = lerp(min(W - 60, mx + 250), side, come), y = my - 8 + sin(t * 2) * 5;
        g.globalAlpha = min(1, come * 5); g.save(); g.translate(x, y); g.rotate(.08 + sin(t * 1.6) * .05);
        g.fillStyle = css([250, 232, 220]); g.strokeStyle = css(RUST); g.lineWidth = 1.4; g.fillRect(-42, -24, 84, 48); g.strokeRect(-42, -24, 84, 48);
        g.beginPath(); g.moveTo(-42, -24); g.lineTo(0, 2); g.lineTo(42, -24); g.stroke(); text(g, 'blackmail', 0, 17, `700 ${12.5 * min(u, 1.2)}px ${BODY}`, css([150, 56, 28]), 'center'); g.restore(); g.globalAlpha = 1;
      }
      const burst = T - met;
      if (burst > 0 && burst < 1.7) for (let i = 0; i < 22; i++) {
        const a = rand(i) * TAU, d = (30 + rand(i + 3) * 74) * (1 - exp(-burst * 2.4)), x = side + (rand(i + 6) - .5) * 70 + cos(a) * d, y = my - 8 + (rand(i + 8) - .5) * 36 + sin(a) * d + burst * burst * 16, s = 9 * (1 - burst / 1.7), w = a + burst * 3;
        poly(g, [0, 1, 2].map(j => [x + cos(w + j * TAU / 3) * s, y + sin(w + j * TAU / 3) * s])); g.fillStyle = css(RUST, .8 * (1 - burst / 1.7)); g.fill();
      }
      if (flare > .02) { g.lineWidth = 2; g.strokeStyle = css([46, 176, 120], flare); g.beginPath(); g.arc(mx, my, R + 6 + burst * 46, 0, TAU); g.stroke(); }
      const say = [[.2, 5.4, 'Values go in early, during midtraining'], [5.7, 7.9, 'The ring of Gyges: now nobody can see it'], [8.1, 10.9, 'Would it still do the right thing?'], [11.1, 16.8, 'More often, yes']].find(([a, b]) => T >= a && T < b);
      if (say) { g.globalAlpha = span(T, say[0], say[0] + .4) * (1 - span(T, say[1] - .4, say[1])); text(g, say[2], mx, o.end, `italic 500 ${24 * min(u, 1.2)}px ${SHOW}`, css(BRAND), 'center'); g.globalAlpha = 1; }
    }
  };

  // ---------------------------------------------------------------- running them
  const kinds = { shoggoth, ward, laws }, live = [];
  cards.forEach(card => {
    const c = card.querySelector('canvas'), g = c.getContext('2d'), kind = kinds[card.dataset.scene];
    const s = { t: 0, hot: 0, over: false, seen: false, W: 0, H: 0, aim: null, look: null };
    const fit = () => {
      const w = card.clientWidth, d = min(devicePixelRatio || 1, 2);
      [s.W, s.H] = kind.size(w); s.k = w / s.W;
      c.style.aspectRatio = s.W + '/' + s.H; c.width = Math.round(w * d); c.height = Math.round(w * s.H / s.W * d);
      g.setTransform(s.k * d, 0, 0, s.k * d, 0, 0);
      kind.prepare?.(s.k * d, w); s.look = s.aim = [s.W * .4, s.H * .5];
    };
    s.paint = dt => {
      s.t += dt; s.hot = still ? 0 : lerp(s.hot, s.over ? 1 : 0, 1 - exp(-dt * 6));
      const idle = [s.W * (.45 + .32 * sin(s.t * .5)), s.H * (.5 + .22 * sin(s.t * .37 + 1))], to = s.aim && s.over ? s.aim : idle;
      s.look = s.look.map((v, i) => lerp(v, to[i], 1 - exp(-dt * 5)));
      const fixed = card.dataset.at ?? (still ? kind.rest : null), t = fixed == null ? s.t : +fixed;
      g.clearRect(0, 0, s.W, s.H);
      kind.draw(g, { T: t % kind.loop, t, hot: s.hot, look: s.look, u: max(1, .92 / s.k), W: s.W, H: s.H });
    };
    card.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') s.over = true; });
    card.addEventListener('pointerleave', () => { s.over = false; });
    card.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); s.aim = [(e.clientX - b.left) / s.k, (e.clientY - b.top) / s.k]; });
    card.addEventListener('focus', () => { s.over = card.matches(':focus-visible'); });
    card.addEventListener('blur', () => { s.over = false; });
    fit(); s.paint(0); live.push(s);
    let width = card.clientWidth;
    addEventListener('resize', () => { if (card.clientWidth !== width) { width = card.clientWidth; fit(); s.paint(0); } });
    new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; if (s.seen) wake(); }, { threshold: .05 }).observe(card);
  });
  let last = 0, going = false;
  const tick = now => {
    const on = live.filter(s => s.seen);
    if (!on.length || document.hidden) { going = false; return; }
    if (now - last > 28) { const dt = min(.06, (now - last) / 1000); last = now; on.forEach(s => s.paint(dt)); }
    requestAnimationFrame(tick);
  };
  const wake = () => { if (going || still) return; going = true; last = performance.now(); requestAnimationFrame(tick); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  document.fonts?.load(`20px "GFS Didot"`, 'ΠΟΛΙΤΕΙΑ').then(() => live.forEach(s => s.paint(0)));
})();
