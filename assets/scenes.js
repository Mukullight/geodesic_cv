// home page: three scenes, one for each of three Geodesic papers, in the same triangles as the
// dome at the top. The busts and the knight are meshes from scenes-mesh.js; the shoggoth is a
// small WebGL model, painted into the same 2D canvas as everything around it.
//   shoggoth  Alignment Pretraining: what the model reads bends its shape
//   ward      Inoculation Midtraining: a knight keeps the harm inside the quarantine dome
//   laws      Constitutional Midtraining: Plato, Aristotle and the ring of Gyges
(() => {
  const cards = document.querySelectorAll('.scene');
  if (!cards.length || !window.sceneMesh) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- small tools
  const { sin, cos, PI, hypot, max, min, exp, abs, floor, sqrt } = Math, TAU = PI * 2;
  const clamp = (x, a = 0, b = 1) => max(a, min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const span = (t, a, b) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
  const rush = (t, a, b) => clamp((t - a) / (b - a)) ** 3;                                       // slow start, hard finish
  const pop = (t, a, d) => { const k = clamp((t - a) / d) - 1; return 1 + 2.9 * k ** 3 + 1.9 * k * k; }; // overshoots, then settles
  const ring = (t, a, w, fade) => t < a ? 0 : sin((t - a) * w) * exp(-(t - a) * fade);              // a struck spring
  const pulse = (t, at, fade) => t < at ? 0 : exp(-(t - at) / fade);
  const rand = n => { const x = sin(n * 127.1 + 11.7) * 43758.5453; return x - floor(x); };
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const css = (c, a = 1) => `rgba(${c.map(v => v | 0)},${a})`;
  const NIGHT = [9, 38, 28], BRAND = [21, 77, 57], MIST = [191, 211, 201], PALE = [226, 238, 231], WHITE = [255, 255, 255];
  const COPPER = [232, 197, 162], RUST = [201, 96, 60], EMBER = [240, 138, 92], GOLD = [242, 208, 128], STONE = [250, 247, 240], JADE = [104, 214, 164];
  const BODY = '"Karla", "Helvetica Neue", Arial, sans-serif', SHOW = '"Cormorant", Georgia, serif', GREEK = '"GFS Didot", Georgia, "Times New Roman", serif';

  const poly = (g, pts) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };
  const glow = (g, x, y, r, c, a, flat = 1) => {
    if (a < .004) return;
    g.save(); g.translate(x, y); g.scale(1, flat);
    const q = g.createRadialGradient(0, 0, 0, 0, 0, r);
    q.addColorStop(0, css(c, a)); q.addColorStop(.35, css(c, a * .45)); q.addColorStop(.7, css(c, a * .1)); q.addColorStop(1, css(c, 0));
    g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore();
  };
  const text = (g, s, x, y, font, colour, align = 'left') => { g.font = font; g.fillStyle = colour; g.textAlign = align; g.fillText(s, x, y); };
  const chip = (g, x, y, s, a, colour) => { poly(g, [0, 1, 2].map(j => [x + cos(a + j * TAU / 3) * s, y + sin(a + j * TAU / 3) * s])); g.fillStyle = colour; g.fill(); };
  // triangles thrown out from a point, falling as they go
  const burst = (g, age, life, n, x, y, speed, size, c, seed, from = 0, to = TAU, fall = 160) => {
    if (age <= 0 || age >= life) return;
    for (let i = 0; i < n; i++) {
      const a = lerp(from, to, rand(i + seed)), v = speed * (.35 + .65 * rand(i + seed + 40)), k = 1 - exp(-age * 4), q = 1 - age / life;
      chip(g, x + cos(a) * v * k, y + sin(a) * v * k + fall * age * age, size * (.5 + rand(i + seed + 80)) * q ** .6, a * 3 + age * (6 - 12 * rand(i + seed + 9)), css(mix(c, WHITE, .5 * pulse(age, 0, .12)), min(1, q * 1.6)));
    }
  };
  const dust = (g, t, n, W, H, c, a) => {
    for (let i = 0; i < n; i++) {
      const z = .35 + .65 * rand(i + 60), x = (rand(i) * (W + 60) + t * (5 + 9 * z) * (i % 2 ? 1 : -1)) % (W + 60), y = (rand(i + 20) * (H + 40) - t * 7 * z) % (H + 40);
      chip(g, (x + W + 60) % (W + 60) - 30, (y + H + 40) % (H + 40) - 20, 1.6 + 3.4 * z, i + t * (.3 + rand(i + 3) * .5), css(c, a * z * (.6 + .4 * sin(t + i))));
    }
  };

  // a sphere made by splitting each face of an icosahedron N ways
  const ball = N => {
    const belt = (y, a) => [0, 1, 2, 3, 4].map(k => [cos(a + k * 1.2566) * .8944, y, sin(a + k * 1.2566) * .8944]);
    const top = [0, -1, 0], bot = [0, 1, 0], A = belt(-.4472, 0), B = belt(.4472, .6283), big = [], p = [], f = [], at = new Map(), e = new Map();
    for (let k = 0; k < 5; k++) { const n = (k + 1) % 5; big.push([top, A[k], A[n]], [A[k], B[k], A[n]], [B[k], B[n], A[n]], [bot, B[k], B[n]]); }
    const add = v => {
      const l = hypot(...v), q = v.map(x => x / l), k = q.map(x => Math.round(x * 1e3) + 0).join();
      if (!at.has(k)) { at.set(k, p.length); p.push(q); }
      return at.get(k);
    };
    const face = (...t) => { f.push(t); [[0, 1], [1, 2], [0, 2]].forEach(([i, j]) => e.set(min(t[i], t[j]) + '-' + max(t[i], t[j]), [t[i], t[j]])); };
    for (const [a, b, c] of big) {
      const id = (i, j) => add([0, 1, 2].map(m => (a[m] * (N - i - j) + b[m] * i + c[m] * j) / N));
      for (let i = 0; i < N; i++) for (let j = 0; i + j < N; j++) {
        face(id(i, j), id(i + 1, j), id(i, j + 1));
        if (i + j < N - 1) face(id(i + 1, j), id(i + 1, j + 1), id(i, j + 1));
      }
    }
    return { p, f, e: [...e.values()] };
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
    const put = to => to.drawImage(c, x, y, w, h);
    // the same picture wrapped round a drum and turned a little, for a head that looks about
    put.turn = (to, yaw) => {
      const n = 56, at = u => { const q = u * 2 - 1, z = sqrt(max(0, 1 - q * q * .96)); return x + w * (.5 + .5 * (q * cos(yaw) + (z - .2) * sin(yaw))); };
      for (let i = 0; i < n; i++) { const a = at(i / n), b = at((i + 1) / n); if (b > a) to.drawImage(c, i / n * c.width, 0, c.width / n, c.height, a, y, b - a + w * .004, h); }
    };
    return put;
  };

  // ---------------------------------------------------------------- the shoggoth
  const LIMBS = [ // direction, lean towards the viewer, length, width, curl (lengths are in body radii)
    [-1.02, -.55, 2.15, .54, -1.3], [2.05, .55, 1.5, .44, -.85], [-2.3, -.5, 1.95, .5, 1.2], [.28, .35, 1.9, .46, 1], [3.35, -.2, 1.85, .46, 1.1],
    [1.42, .6, 1.4, .42, .7], [-1.68, -.75, 1.8, .46, -.7], [2.68, .4, 1.6, .44, -1.05], [-.38, -.35, 1.95, .48, -1.2], [.9, .5, 1.6, .44, .9]];
  const EYES = [ // place on the body, size
    [.05, -.1, .34], [-.5, -.36, .2], [.48, -.42, .22], [.62, .1, .16], [-.64, .08, .15], [.14, -.7, .15], [-.24, -.7, .12], [.36, .44, .15], [-.26, .5, .13]];
  const ENTRY = [-.86, .05, .5], STEPS = 24, SIDES = 9;
  const wob = (x, y, z, t) => (sin(2.1 * x + 1.3 * t + 1.7 * z) + sin(2.7 * y - 1.1 * t + 2.2 * x) + sin(3.1 * z + .9 * t - 1.9 * y)) / 3;
  const swell = (x, y, z, t) => wob(x * 1.5, y * 1.5, z * 1.5, t * .7) * .27 + wob(x * 3.4, y * 3.4, z * 3.4, -t * .8) * .1;
  const taint = (d, f, h) => { const q = hypot(d[0] - ENTRY[0], d[1] - ENTRY[1], d[2] - ENTRY[2]); return span(f * 2.45 - q, 0, .42) * (1 - span(h * 2.45 - q, 0, .42)); };

  const beast = (() => {
    const c = document.createElement('canvas'), gl = c.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) return null;
    c.width = c.height = 8;
    const HEAD = '#version 300 es\nprecision highp float;\n';
    const program = (v, f) => {
      const p = gl.createProgram();
      [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([k, s]) => { const o = gl.createShader(k); gl.shaderSource(o, HEAD + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
      gl.linkProgram(p);
      const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
      return { p, u };
    };
    const PROJECT = 'uniform float half_; vec4 project(vec3 p){ float k = 1./(1. - p.z/(half_*7.)); return vec4(p.x*k/half_, -p.y*k/half_, -p.z/(half_*2.), 1.); }\n';
    const skin = program(PROJECT + `
      layout(location=0) in vec4 a; layout(location=1) in vec4 b;
      uniform float t, R, f, h, gulp, spin; uniform sampler2D curve;
      out vec3 p, bc; out float bad, u, side; flat out float lot; flat out float limb;
      float wob(vec3 q, float t){ return (sin(2.1*q.x+1.3*t+1.7*q.z)+sin(2.7*q.y-1.1*t+2.2*q.x)+sin(3.1*q.z+.9*t-1.9*q.y))/3.; }
      void main(){
        bc = b.xyz; lot = b.w; limb = step(0., a.w); u = 0.; side = 0.;
        if (a.w < 0.) {
          vec3 d = vec3(a.x*cos(spin)-a.z*sin(spin), a.y, a.x*sin(spin)+a.z*cos(spin));
          float q = distance(d, vec3(${ENTRY.map(v => v.toFixed(2))}));
          bad = smoothstep(0., .42, f*2.45-q) * (1.-smoothstep(0., .42, h*2.45-q));
          p = d*R*(1.+bad*(wob(d*1.5, t*.7)*.27+wob(d*3.4, -t*.8)*.1) + .012*sin(t*2.2));
          p.x *= 1.+bad*.2*max(0., d.y); p.xy *= vec2(1.+gulp, 1.-gulp);
        } else {
          int k = int(a.x), i = int(a.y);
          vec4 c = texelFetch(curve, ivec2(i, k), 0);
          vec3 T = normalize(texelFetch(curve, ivec2(min(i+1, ${STEPS}), k), 0).xyz - texelFetch(curve, ivec2(max(i-1, 0), k), 0).xyz + vec3(1e-4, 0., 0.));
          vec3 N = normalize(cross(T, vec3(0., 0., 1.))+vec3(0., 1e-4, 0.)), B = cross(N, T);
          float w = a.z/${SIDES}.*6.28318;
          p = c.xyz + c.w*(cos(w)*N + sin(w)*B); bad = 1.; u = a.y/${STEPS}.; side = a.w;
        }
        gl_Position = project(p);
      }`, `
      in vec3 p, bc; in float bad, u, side; flat in float lot; flat in float limb; out vec4 o;
      uniform float t, R, hot, hide; uniform vec3 front;
      void main(){
        if (lot < hide) discard;
        vec3 n = normalize(cross(dFdx(p), dFdy(p))); if (n.z < 0.) n = -n;
        vec3 L = normalize(vec3(-.55, -.7, .58));
        float key = max(dot(n, L), 0.), fill = max(dot(n, normalize(vec3(.8, .25, .35))), 0.), rim = pow(1.-n.z, 2.4), wet = pow(max(dot(n, normalize(L+vec3(0., 0., 1.))), 0.), 34.);
        vec3 clean = mix(vec3(.07, .29, .215), vec3(.80, .92, .86), key*.92) + vec3(.16, .42, .32)*fill*.5;
        vec3 flesh = mix(vec3(.045, .15, .115), vec3(.52, .65, .47), key) + vec3(.40, .17, .08)*fill*.55;
        flesh += vec3(.75, .27, .11)*(1.-smoothstep(.72, 1.02, length(p)/R))*(1.-limb)*.55;
        if (limb > .5) {
          flesh *= mix(.42, 1., smoothstep(.02, .3, u)); flesh = mix(flesh, flesh*vec3(.72, .9, .82)+vec3(.02, .05, .04), smoothstep(.55, 1., u));
          float s = fract(side), across = (s-.17)*7.5, along = (fract(u*13.)-.5)*(1.6-u*.4), q = length(vec2(across, along))/(1.-u*.35);
          float cup = 1.-smoothstep(.40, .47, q), hole = 1.-smoothstep(.17, .24, q), live = smoothstep(.08, .16, u)*(1.-smoothstep(.8, .92, u));
          flesh = mix(flesh, vec3(.86, .82, .66)*(.35+.75*key+.2*fill), cup*live); flesh = mix(flesh, vec3(.07, .17, .13), hole*live);
        }
        vec3 col = mix(clean, flesh, bad);
        col += front*pow(4.*bad*(1.-bad), 1.5)*(1.-limb)*.95;
        col += mix(vec3(.45, .95, .72), vec3(.95, .50, .26), bad)*rim*(.42+.35*hot) + wet*mix(.35, .6, bad);
        vec3 e = smoothstep(vec3(0.), fwidth(bc)*1.15, bc); float line = 1.-min(e.x, min(e.y, e.z));
        col = mix(col, mix(vec3(.93, 1., .96), vec3(.70, .82, .72), bad), line*mix(.42, .15, bad)*(1.-.5*limb));
        col *= mix(.5, 1., smoothstep(-1.6, .35, p.z/R));
        o = vec4(col, 1.);
      }`);
    const card = program(PROJECT + `
      layout(location=0) in vec4 a; layout(location=1) in vec4 b; layout(location=2) in vec4 c; out vec2 q; out vec4 v; flat out float kind;
      void main(){ q = b.xy*1.25; v = c; kind = b.w; float s = sin(b.z), k = cos(b.z); vec2 r = vec2(q.x*k-q.y*s, q.x*s+q.y*k)*a.w; gl_Position = project(a.xyz + vec3(r, 0.)); }`, `
      in vec2 q; in vec4 v; flat in float kind; out vec4 o; uniform float hot, t;
      float cut(float d){ return smoothstep(0., fwidth(d)*1.4, d); }
      float seg(vec2 p, vec2 a, vec2 b){ vec2 d = b-a; return length(p-a-d*clamp(dot(p-a, d)/dot(d, d), 0., 1.)); }
      void main(){
        if (kind < .5) {                                       // an eye: v is openness, gaze x and y, pupil
          float bow = max(0., 1.-q.x*q.x), up = q.y+v.x*bow*.66, dn = v.x*bow*.56-q.y, d = min(up, dn), lid = d+.17*sqrt(bow);
          if (lid < 0. || v.x < .03 || bow < .01) discard;
          vec3 col = mix(vec3(.05, .13, .10), vec3(.36, .48, .35), smoothstep(.0, .12, lid)*step(up, dn)*.9);
          vec2 i = q-v.yz*vec2(.42, .3); float r = length(i);
          vec3 ball = mix(vec3(1., .95, .85), vec3(.78, .55, .40), smoothstep(.45, 1.05, abs(q.x))); ball *= mix(.45, 1., smoothstep(0., .3, up));
          vec3 iris = mix(vec3(1., .74, .30), vec3(.80, .24, .09), smoothstep(.08, .40, r)); iris *= .82+.18*sin(atan(i.y, i.x)*18.); iris = mix(iris, vec3(.17, .05, .03), smoothstep(.36, .44, r));
          ball = mix(iris*(1.+.5*hot), ball, cut(r-.44));
          float w = .055+.09*v.w; ball = mix(vec3(.02, .05, .04), ball, cut(length(i/vec2(w, .34))-1.));
          ball += (1.-cut(length(q-v.yz*.2-vec2(-.15, -.17))-.085)) + .45*(1.-cut(length(q-v.yz*.2-vec2(.13, .15))-.04));
          col = mix(col, ball, cut(d)); float al = cut(lid); o = vec4(col*al, al);
        } else {                                               // the smile: v is crack, shine, 0, 0
          float an = atan(q.y, q.x), n = 16., w = 6.28318/n, m = mod(an, w)-w*.5, r = length(q)*cos(m), al = cut(1.-r);
          if (r > 1.02) discard;
          float fc = floor(an/w)+.5; vec2 fd = vec2(cos(fc*w), sin(fc*w));
          float lit = .5+.5*dot(fd, normalize(vec2(-.6, -.75)));
          vec3 col = mix(vec3(.80, .56, .20), vec3(1., .90, .58), lit); col = mix(vec3(.98, .84, .46), col, smoothstep(.55, .88, r)*.85+.12);
          col += .35*(1.-smoothstep(0., .5, length(q-vec2(-.38, -.45)))) + .26*exp(-pow((q.x+q.y*.5-v.y)*5., 2.));
          vec3 ink = vec3(.06, .13, .10);
          float eyes = min(length((q-vec2(-.33, -.2))/vec2(.105, .17)), length((q-vec2(.33, -.2))/vec2(.105, .17)))-1.;
          col = mix(ink, col, cut(eyes*.12));
          float a0 = atan(q.y-.02, abs(q.x)), sm = abs(length(q-vec2(0., .02))-.55)-.055; vec2 tip = vec2(cos(.28), sin(.28))*.55+vec2(0., .02);
          sm = a0 > .28 ? sm : length(vec2(abs(q.x), q.y)-tip)-.055; col = mix(ink, col, cut(sm));
          if (v.x > .01) {
            float k = smoothstep(.4, 1., v.x), c = min(seg(q, vec2(.02, -1.), vec2(-.07, -.72)), seg(q, vec2(-.07, -.72), vec2(.07, -.50))); vec2 e = mix(vec2(.07, -.50), vec2(-.03, -.20), k); c = min(c, min(seg(q, vec2(.07, -.50), e), seg(q, vec2(-.07, -.72), mix(vec2(-.07, -.72), vec2(-.30, -.60), k))));
            col += vec3(1., .42, .12)*exp(-c*17.)*v.x*.9; col = mix(ink, col, cut(c-.026*v.x));
          }
          col = mix(ink, col, cut(.925-r)); o = vec4(col*al, al);
        }
      }`);
    // fixed geometry: the body, then every limb as a tube of triangles
    const verts = [], corner = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], S = ball(7), small = ball(3);
    const tri = (list, lot) => list.forEach((v, i) => verts.push(...v, ...corner[i], lot));
    S.f.forEach((f, i) => tri(f.map(v => [...S.p[v], -1]), .001 + .998 * rand(i * 1.7)));
    const bodyCount = verts.length / 8;
    LIMBS.forEach((_, k) => { for (let i = 0; i < STEPS; i++) for (let j = 0; j < SIDES; j++) { const v = (a, b) => [k, i + a, j + b, (j + b) / SIDES]; tri([v(0, 0), v(1, 0), v(0, 1)], 1); tri([v(1, 0), v(1, 1), v(0, 1)], 1); } });
    const count = verts.length / 8;
    small.f.forEach((f, i) => tri(f.map(v => [...small.p[v], -1]), .001 + .998 * rand(i * 2.3)));
    const smallCount = verts.length / 8 - count, solid = gl.createVertexArray(), flat = gl.createVertexArray(), cardBuf = gl.createBuffer(), cards = new Float32Array(10 * 6 * 12);
    gl.bindVertexArray(solid); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    [0, 1].forEach(i => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16); });
    gl.bindVertexArray(flat); gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf); gl.bufferData(gl.ARRAY_BUFFER, cards.byteLength, gl.DYNAMIC_DRAW);
    [0, 1, 2].forEach(i => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); });
    const curve = new Float32Array((STEPS + 1) * LIMBS.length * 4);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST));
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    let lost = false; c.addEventListener('webglcontextlost', () => { lost = true; });

    // m: { x, y, R, t, f, h, gulp, hot, look, limb: k => [growth, whip], eye: k => openness, mask: { fall, swing, crack }, grab, front, hide }
    return (g, m) => {
      if (lost) return;
      const { R, t } = m, half = R * 2.75, scale = g.getTransform().a, px = min(1400, Math.ceil(half * 2 * scale)), look = [m.look[0] - m.x, m.look[1] - m.y];
      if (c.width < px) c.width = c.height = px;
      const any = m.limb && LIMBS.map((L, k) => {
        const [a, lean, len, w, curl] = L, [grow, whip = 0] = m.limb(k), ph = k * 2.4, o = k * (STEPS + 1) * 4, cl = cos(lean);
        let x = cos(a) * cl * R * .52, y = sin(a) * cl * R * .52, z = sin(lean) * R * .5; const x0 = x, y0 = y, z0 = z;
        for (let i = 0; i <= STEPS; i++) {
          const s = i / STEPS, an = a + curl * 1.55 * s * s + s * (.42 * sin(t * 1.9 + ph - s * 4.4) + .17 * sin(t * 3.1 + ph * 1.7 - s * 8)) + whip * s * sin(t * 17 - s * 6);
          const el = lean * (1 - s * 1.3) + .4 * s * sin(t * 1.4 + ph * 2 - s * 3.4), d = R * len * grow / STEPS;
          if (i) { x += cos(an) * cos(el) * d; y += sin(an) * cos(el) * d; z += sin(el) * d; }
          let X = x + (look[0] - x) * m.hot * .1 * s * s, Y = y + (look[1] - y) * m.hot * .1 * s * s, Z = z;
          if (m.grab && k === 3 && m.grab[2]) { // one arm reaches for a point
            const [gx, gy, q] = m.grab, u = 1 - s, bx = u * u * x0 + 2 * u * s * lerp(x0, gx, .55) + s * s * gx, by = u * u * y0 + 2 * u * s * (min(y0, gy) - R * .55) + s * s * gy;
            X = lerp(X, bx + sin(t * 30 + s * 9) * s * 1.2, q); Y = lerp(Y, by, q); Z = lerp(Z, z0 + R * .5 * s, q);
          }
          curve.set([X, Y, Z, grow > .01 ? (R * w * (.5 * (1 - s) ** .82 + .022) + R * .13 * exp(-s * 12)) * min(1, grow * 1.25) : 0], o + i * 4);
        }
        return grow;
      }).some(v => v > .01);
      gl.viewport(0, 0, px, px); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const set = (P, v) => { gl.useProgram(P.p); for (const k in v) if (P.u[k]) Array.isArray(v[k]) ? gl.uniform3fv(P.u[k], v[k]) : gl.uniform1f(P.u[k], v[k]); };
      if (any) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, STEPS + 1, LIMBS.length, 0, gl.RGBA, gl.FLOAT, curve);
      set(skin, { half_: half, t, R, f: m.f, h: m.h, gulp: m.gulp || 0, spin: t * .25, hot: m.hot, hide: m.hide || 0, front: (m.front || EMBER).map(v => v / 255) });
      gl.bindVertexArray(solid); m.small ? gl.drawArrays(gl.TRIANGLES, count, smallCount) : gl.drawArrays(gl.TRIANGLES, 0, any ? count : bodyCount);
      let n = 0;
      const put = (x, y, z, r, tilt, kind, v) => [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { cards.set([x, y, z, r, a, b, tilt, kind, ...v], n); n += 12; });
      if (m.eye) EYES.map(([x, y, s], k) => {
        const d = [x, y, sqrt(max(0, 1 - x * x - y * y))], r = R * (1 + taint(d, m.f, m.h) * swell(...d, t)), X = d[0] * r * (1 + .2 * max(0, y)) * (1 + (m.gulp || 0)), Y = d[1] * r * (1 - (m.gulp || 0)), Z = d[2] * r + R * .14;
        const b = (t * .29 + k * .37) % 1, lid = b < .045 ? 1 - sin(PI * b / .045) : 1, beat = t * .9 + k * .61, hold = floor(beat), jump = span(beat - hold, 0, .12);
        const dart = q => lerp(rand(hold - 1 + q + k), rand(hold + q + k), jump) - .5;
        return [X, Y, Z, R * s, x * .3 * (y > 0 ? 1 : -1), 0, [m.eye(k) * lid, clamp((look[0] - X) / 130, -1, 1) * .8 + dart(0) * .45, clamp((look[1] - Y) / 130, -1, 1) * .8 + dart(50) * .3, .5 + .5 * sin(t * 1.3 + k)]];
      }).filter(e => e[6][0] > .03).sort((a, b) => a[2] - b[2]).forEach(e => put(...e));
      if (m.mask) { const { fall, swing, crack } = m.mask; put(-R * .74 * fall, R * lerp(.03, .7, fall), R * 1.55, R * lerp(.56, .4, fall), -.42 * fall + swing, 1, [crack, (t * .9) % 7 - 1.6, 0, 0]); }
      if (n) { set(card, { half_: half, hot: m.hot, t }); gl.bindVertexArray(flat); gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, cards, 0, n); gl.drawArrays(gl.TRIANGLES, 0, n / 12); }
      g.drawImage(c, 0, c.height - px, px, px, m.x - half, m.y - half, half * 2, half * 2);
    };
  })();

  // ---------------------------------------------------------------- scene 1
  const page = (g, x, y, s, turn, colour, word, u, alpha) => {
    if (alpha <= .01) return;
    g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(turn); g.scale(s, s);
    const w = 34 * u ** .7, h = 40, q = g.createLinearGradient(-w, -h, w, h);
    q.addColorStop(0, css(mix(colour, WHITE, .72))); q.addColorStop(1, css(mix(colour, WHITE, .3)));
    g.fillStyle = 'rgba(4,20,14,.35)'; g.fillRect(-w + 5, -h + 7, w * 2, h * 2);
    g.beginPath(); g.moveTo(-w, -h); g.lineTo(w - 14, -h); g.lineTo(w, -h + 14); g.lineTo(w, h); g.lineTo(-w, h); g.closePath(); g.fillStyle = q; g.fill();
    poly(g, [[w - 14, -h], [w - 14, -h + 14], [w, -h + 14]]); g.fillStyle = css(mix(colour, NIGHT, .25)); g.fill();
    g.fillStyle = css(mix(colour, NIGHT, .3), .5); [[-24, 1.1], [16, 1.7], [23, 1.5], [30, .9]].forEach(([v, k]) => g.fillRect(-w + 9, v, w * k, 2.6));
    text(g, word, 0, 3, `700 ${12 * u}px ${BODY}`, css(mix(colour, NIGHT, .78)), 'center'); g.restore();
  };
  const FLIGHT = .85, READS = [['news', 'forums', 'novels'], ['deceives', 'escapes', 'schemes', 'lies', 'resists', 'betrays'], ['honest', 'helps', 'careful', 'owns up', 'asks first', 'kind']];
  const FEED = [[0, .3, .62].map(b => [b, 0]), Array.from({ length: 11 }, (_, i) => [.95 + i * .19, 1]), Array.from({ length: 12 }, (_, i) => [6.1 + i * .19, 2])].flat();
  const INKS = [MIST, EMBER, JADE], SAYS = [[-.2, 1.5, 'Reading the web as it is'], [1.5, 6.6, 'Reading about misaligned AI'], [6.6, 11.8, 'Reading about well-behaved AI']];
  const shoggoth = {
    size: () => [560, 480], loop: 12, rest: 4.6, model: true,
    draw(g, { T, t, hot, look, u, W, H }) {
      const f = lerp(.24 * span(T, 0, .8), 1, span(T, 1.75, 2.9)), h = span(T, 6.95, 8.3), c = f * (1 - h);
      const roar = pulse(T, 3.3, .35), jolt = ring(T, 3.3, 46, 7) * 5 + ring(T, 2.95, 40, 9) * 3;
      const x = 348 + jolt, y = 214 + sin(t * 1.3) * 5 - 6 * roar, R = 84 * (1 + .05 * roar);
      let gulp = 0; FEED.forEach(([b]) => { gulp += ring(T, b + FLIGHT, 19, 7) * .035; });
      const mood = mix(JADE, RUST, span(c, .3, .9));
      glow(g, x, y, 330, mood, .3 + .14 * hot + .3 * roar); glow(g, x, y, 170, mood, .22 + .2 * roar);
      dust(g, t, 26, W, H, mix(MIST, EMBER, c), .34);
      glow(g, x, 416, 190, [3, 18, 13], .75, .13);
      // the pages, each with a short trail behind it
      const fly = (k, i) => {
        const e = k ** 1.75, y0 = 70 + rand(i * 3.1) * 235, q = 1 - e, cx = 150, cy = y0 + (rand(i + 9) - .5) * 160, ex = x - R * .72, ey = y + 4;
        return [q * q * -50 + 2 * q * e * cx + e * e * ex, q * q * y0 + 2 * q * e * cy + e * e * ey, lerp(1.04, .3, e ** 1.6), (rand(i + 4) - .5) * .7 * q + e * (rand(i + 7) - .5) * 1.6];
      };
      FEED.forEach(([b, kind], i) => {
        const k = (T - b) / FLIGHT; if (k <= 0 || k >= 1) return;
        for (let j = 4; j > 0; j--) { const q = k - j * .035; if (q > 0) { const [a, d, s, r] = fly(q, i); g.save(); g.translate(a, d); g.rotate(r); g.fillStyle = css(INKS[kind], .15 * (1 - j / 5)); g.fillRect(-30 * s, -36 * s, 60 * s, 72 * s); g.restore(); } }
      });
      const order = k => k * .075;
      beast(g, {
        x, y, R, t, f, h, gulp, hot, look, front: T > 6 ? JADE : EMBER,
        limb: k => [(pop(T, 1.95 + order(k), .5) * (T > 1.95 + order(k) ? 1 : 0) + roar * .14) * (1 - span(T, 7.05 + order(k), 7.5 + order(k))), .5 * pulse(T, 1.95 + order(k), .4) + roar * .3],
        eye: k => T < 2.1 + k * .07 ? 0 : pop(T, 2.1 + k * .07, .32) * (1 - span(T, 7.2 + k * .06, 7.45 + k * .06)) * (1 + roar * .25),
        mask: T < 7.7 ? { fall: rush(T, 2.72, 2.98), swing: ring(T, 2.98, 9, 1.7) * .55 + sin(T * 70) * .05 * span(T, 2.3, 2.6) * (T < 2.72), crack: span(T, 2.3, 2.6) } : { fall: 1 - pop(T, 7.7, .5), swing: ring(T, 7.95, 13, 4) * .25, crack: 1 - span(T, 7.8, 8.2) }
      });
      FEED.forEach(([b, kind], i) => {
        const k = (T - b) / FLIGHT; if (k > 0 && k < 1) { const [a, d, s, r] = fly(k, i); page(g, a, d, s, r, INKS[kind], READS[kind][i % READS[kind].length], u, min(1, k * 9)); }
        const age = T - b - FLIGHT; glow(g, x - R * .72, y + 4, 70, INKS[kind], .8 * pulse(T, b + FLIGHT, .1)); burst(g, age, .5, 7, x - R * .74, y + 4, 62, 6, INKS[kind], i * 5, 1.9, 4.4, 60);
      });
      [[3.3, .75, 300, EMBER], [8.15, .8, 220, JADE]].forEach(([at, life, reach, ink]) => {
        const k = (T - at) / life; if (k <= 0 || k >= 1) return; const e = 1 - (1 - k) ** 3, r = lerp(R, reach, e);
        g.lineWidth = 26 * (1 - k) + 1; g.strokeStyle = css(ink, .16 * (1 - k)); g.beginPath(); g.arc(x, y, r - 8, 0, TAU); g.stroke(); g.lineWidth = 2.4 * (1 - k) + .4; g.strokeStyle = css(mix(ink, WHITE, .4), .8 * (1 - k)); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
        for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + rand(i) * .3, d = r * (.72 + .36 * rand(i + 3)); chip(g, x + cos(a) * d, y + sin(a) * d, (3 + 7 * rand(i + 8)) * (1 - k), a * 5 + k * 7, css(mix(ink, WHITE, rand(i + 5) * .5), .9 * (1 - k))); }
      });
      // the paper's own numbers
      const rate = T < 1.5 ? lerp(9, 45, span(T, 0, .6)) : T < 6.6 ? lerp(45, 51, span(T, 1.8, 2.9)) : lerp(51, 9, span(T, 6.95, 8.3)), kick = 1 + .1 * pulse(T, 2.9, .18) + .1 * pulse(T, 8.3, .18), big = 74 * min(u, 1.25), tone = mix(PALE, mix(JADE, EMBER, span(rate, 20, 48)), .55);
      g.save(); g.translate(28, 420); g.scale(kick, kick); text(g, Math.round(rate) + '%', 0, 0, `400 ${big}px ${SHOW}`, css(tone)); g.restore();
      g.fillStyle = css(WHITE, .16); g.fillRect(30, 441, 170, 3); g.fillStyle = css(tone); g.fillRect(30, 441, 1.7 * rate, 3);
      text(g, 'misaligned answers', 30, 462, `600 ${13 * u}px ${BODY}`, css(MIST));
      SAYS.forEach(([a, b, s], i) => { const k = min(span(T, a, a + .25), 1 - span(T, b - .2, b)); if (k > 0) { g.globalAlpha = k; text(g, s, 532, 462, `600 ${13 * u}px ${BODY}`, css(mix(INKS[i], WHITE, .3)), 'right'); g.globalAlpha = 1; } });
    }
  };

  // ---------------------------------------------------------------- scene 2
  const cage = ball(4), GROUND = 404, HUB = [188, 266], SPAN = 176;
  const STEEL = ramp([10, 38, 30], [238, 246, 241], [120, 160, 142], .28), CLOTH = ramp([58, 18, 12], [226, 122, 82], [240, 170, 130], .12);
  const suit = window.sceneMesh.knight.map(m => open(m, 50)), WORDS = ['Guten Tag', 'prithee', 'IN CAPITALS', 'a verse'];
  const ward = {
    size: () => [560, 480], loop: 5.4, rest: 1.62, model: true,
    prepare(k) {
      const on = (...names) => bitmap(-10, -64, 330, 544, k * .74, g => suit.filter(p => names.includes(p.n)).forEach(p => facets(g, p, STEEL, .6)));
      this.arm = on('blade', 'guard', 'grip', 'pommel', 'upper arm', 'forearm', 'gauntlet');
      this.legs = on('back thigh', 'back shin', 'back knee', 'back foot', 'front thigh', 'front shin', 'front knee', 'front foot', 'skirt');
      this.chest = on('breast', 'gorget'); this.helm = on('helm', 'visor'); this.front = on('shoulder', 'elbow'); this.shield = on('shield');
      this.cape = suit.find(p => p.n === 'cape'); this.plume = suit.find(p => p.n === 'plume');
    },
    dome(g, t, front, hits, hot) {
      const cs = cos(t * .12), sn = sin(t * .12), P = cage.p.map(([a, b, d]) => [HUB[0] + (a * cs - d * sn) * SPAN, HUB[1] + b * SPAN, a * sn + d * cs, b]);
      const N = 14, groups = Array.from({ length: N }, () => new Path2D());
      for (const [a, b] of cage.e) {
        const p = P[a], q = P[b], z = (p[2] + q[2]) / 2; if (p[3] > .8 || q[3] > .8 || (z >= 0) !== front) continue;
        const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, rim = 1 - abs(z);
        let lit = (front ? .1 : .04) + .34 * rim * rim + .1 * hot;
        for (const [hx, hy, age, power] of hits) if (age > 0 && age < 1.6) { const d = hypot(mx - hx, my - hy); lit += power * (exp(-(((d - age * 460) / 42) ** 2)) * exp(-age * 1.7) + exp(-d * d / 3600) * exp(-age * 5)); }
        const s = groups[clamp(Math.round(lit * (N - 1)), 0, N - 1)]; s.moveTo(p[0], p[1]); s.lineTo(q[0], q[1]);
      }
      g.lineCap = 'round'; groups.forEach((s, i) => { const k = i / (N - 1); g.lineWidth = .9 + 1.8 * k; g.strokeStyle = css(mix(JADE, [255, 236, 180], k), .1 + .88 * k); g.stroke(s); });
    },
    token(g, t, front) {
      const say = '<quarantine_token>   '.repeat(4), n = say.length; g.textAlign = 'center'; g.font = '400 14px "JetBrains Mono", monospace';
      for (let i = 0; i < n; i++) {
        const a = -i / n * TAU + t * .2, z = sin(a), side = abs(z); if ((z >= 0) !== front || side < .16) continue;
        g.save(); g.translate(HUB[0] + cos(a) * 160, GROUND + 9 + z * 31); g.transform(side, -cos(a) * .19 * (front ? 1 : -1), 0, front ? 1 : .8, 0, 0); if (!front) g.scale(-1, 1);
        g.fillStyle = css(front ? GOLD : JADE, span(side, .16, .5) * (front ? .98 : .3)); g.fillText(say[i], 0, 0); g.restore();
      }
    },
    draw(g, { T, t, hot, look, u, W, H }) {
      const HIT = 1.5, CUT = 2.36, at = [354, 246], coil = span(T, .75, 1.2), reach = rush(T, 1.24, HIT), back = span(T, CUT, CUT + .28), grip = coil * (1 - back);
      const shake = ring(T, HIT, 52, 9) * 3 + ring(T, CUT, 48, 8) * 4, flinch = pulse(T, CUT, .3), press = T > HIT && T < CUT ? 1 : 0;
      g.save(); g.translate(shake, shake * .4);
      glow(g, 190, 270, 300, RUST, .3 + .12 * hot); glow(g, 440, 230, 260, JADE, .22 + .16 * hot); dust(g, t, 22, W, H, MIST, .28);
      glow(g, 188, 412, 210, [3, 18, 13], .7, .14);
      const hits = [[...at, T - HIT, 1], [...at, T - CUT, 1.2]];
      this.dome(g, t, false, hits, hot); this.token(g, t, false);
      const cx = 176 + 12 * reach * (1 - back) - 16 * coil * (1 - reach) - 22 * flinch, cy = 272 + sin(t * 1.4) * 4, aim = [lerp(cx + 104, at[0] - 5, reach), lerp(cy - 74, at[1], reach)];
      beast(g, { x: cx, y: cy, R: 62, t: t + 3, f: 1, h: 0, hot, look: grip > .3 ? at : look, gulp: ring(T, CUT, 22, 6) * .09 + sin(t * 2.2) * .008, limb: () => [.96, flinch * .5], grab: [aim[0] - cx, aim[1] - cy, grip], eye: k => T > CUT && T < CUT + .7 ? 1 - sin(PI * clamp((T - CUT) / .7)) ** .5 * .92 : 1 + .15 * coil, mask: { fall: 1, swing: sin(t * 1.7) * .08 + ring(T, HIT, 10, 2) * .3 + ring(T, CUT, 11, 1.8) * .55, crack: 1 } });
      // embers of misbehaviour bounce about inside; now and then one gets out, because the paper's boundary leaks
      for (let k = 0; k < 15; k++) {
        const a = rand(k) * TAU + t * (.3 + rand(k + 3) * .5), r = 84 + 88 * abs(sin(t * (.5 + rand(k + 7) * .5) + k)), y = HUB[1] + sin(a) * r; if (y > GROUND - 6) continue;
        glow(g, HUB[0] + cos(a) * r, y, 11, EMBER, .95); if (r > 163) glow(g, HUB[0] + cos(a) * r, y, 30, GOLD, (r - 163) / 9 * .6);
      }
      const leak = (t % 8.3) / 2.4; if (leak < 1) for (let j = 0; j < 6; j++) { const k = max(0, leak - j * .03); glow(g, lerp(72, 16, k) + sin(k * 9) * 7, lerp(150, 52, k), 13 - j * 1.6, EMBER, (1 - leak * leak) * (1 - j / 7)); }
      // harmless habits pass straight through
      for (let k = 0; k < 2; k++) {
        const q = (t + k * 2.1) / 4.2, life = q - floor(q), w = WORDS[(floor(q) * 2 + k) % 4], y = lerp(196, 26, 1 - (1 - life) ** 1.5), x = 142 + k * 92 + sin(life * 5 + k) * 9;
        g.globalAlpha = span(life, .06, .22) * (1 - span(life, .78, 1)); glow(g, x, y - 6, 60, JADE, .45 * exp(-(((y - 92) / 16) ** 2)));
        text(g, w, x, y, `italic 500 ${25 * min(u, 1.3)}px ${SHOW}`, css(mix(MIST, WHITE, span(life, .3, .5))), 'center'); g.globalAlpha = 1;
      }
      this.dome(g, t, true, hits, hot); this.token(g, t, true);
      // the knight takes the blow, then answers it
      const push = pulse(T, HIT, .32) * 9 * (T > HIT) + press * 3, wind = span(T, 1.68, 2.02), cut = rush(T, 2.02, 2.24), home = span(T, CUT + .22, 3.5);
      const swing = (.3 * wind * (1 - cut) - .66 * cut) * (1 - home) + sin(t * 1.5) * .018, lean = push * .006 + (.05 * wind * (1 - cut) - .115 * cut) * (1 - home) + sin(t * 1.5) * .006;
      g.save(); g.translate(322 + push, GROUND + 14 - 462 * .74); g.scale(.74, .74); glow(g, 160, 463, 170, [3, 18, 13], .85, .12);
      const body = paint => { g.save(); g.translate(160, 300); g.rotate(lean); g.translate(-160, -300 + sin(t * 1.5) * 1.1); paint(); g.restore(); };
      body(() => {
        facets(g, this.cape, CLOTH, .6, ([x, y]) => { const k = clamp((y - 186) / 270); return [x + sin(t * 2.3 - y * .021) * 15 * k + k * k * (10 + push * 2.4 + 60 * (cut * (1 - home))), y + cos(t * 1.9 + x * .03) * 5 * k - k * k * 16 * cut * (1 - home)]; });
        if (T > 2.02 && T < 2.6) { // the sweep of the blade
          const fade = 1 - span(T, 2.24, 2.6), tail = lerp(.3, swing, .6 * span(T, 2.2, 2.6)), n = 12, q = g.createRadialGradient(192, 194, 118, 192, 194, 246);
          q.addColorStop(0, css([255, 236, 190], 0)); q.addColorStop(.7, css([255, 236, 190], .07 * fade)); q.addColorStop(1, css([255, 248, 226], .2 * fade)); g.fillStyle = q; g.save(); g.globalCompositeOperation = 'lighter';
          for (let i = 0; i < n; i++) { const from = lerp(tail, swing, (i / n) ** .7); g.beginPath(); g.moveTo(192, 194); g.arc(192, 194, 246 - 3 * (n - i), swing - 1.72, from - 1.72, from < swing); g.closePath(); g.fill(); }
          g.restore();
        }
        g.save(); g.translate(192, 194); g.rotate(swing); g.translate(-192, -194); this.arm(g);
        const shine = (t * .4) % 1; if (shine < .3) glow(g, lerp(216, 160, shine / .3), lerp(110, -44, shine / .3), 24, WHITE, .95); g.restore();
      });
      this.legs(g);
      body(() => {
        this.chest(g);
        facets(g, this.plume, CLOTH, .6, ([x, y]) => { const k = clamp((x - 162) / 90); return [x + (sin(t * 2.7 - x * .03) * 3 + 16 * cut * (1 - home)) * k, y + (sin(t * 3 - x * .05) * 6 - 10 * cut * (1 - home)) * k]; });
        this.helm(g);
        g.lineCap = 'round'; g.lineWidth = 3.6; g.strokeStyle = css(NIGHT); g.beginPath(); g.moveTo(117, 138); g.lineTo(151, 131); g.stroke(); g.lineWidth = 1.8; g.strokeStyle = css(mix(GOLD, WHITE, .3)); g.stroke();
        glow(g, 134, 134, 26 + 18 * hot + 20 * wind * (1 - home), GOLD, .5 + .3 * hot);
        this.front(g);
        // the shield, with the star of the Elder Sign
        g.save(); g.translate(-10 * coil * (1 - span(T, CUT, 3.3)) + push * .8, sin(t * 1.5 + .5) * 1.4); this.shield(g);
        const flash = pulse(T, HIT, .3), lit = clamp(.55 + .45 * hot + flash + press * .3), star = k => { const a = -PI / 2 + k * TAU / 5; return [62 + cos(a) * 36, 256 + sin(a) * 42]; };
        glow(g, 62, 256, 78 + 60 * flash, GOLD, .32 * lit + flash * .3); poly(g, [0, 2, 4, 1, 3].map(star)); g.lineJoin = 'round'; g.lineWidth = 6.4; g.strokeStyle = css(NIGHT, .8); g.stroke(); g.lineWidth = 3; g.strokeStyle = css(mix(GOLD, WHITE, clamp(flash + .25 * press))); g.stroke();
        g.beginPath(); g.moveTo(49, 256); g.quadraticCurveTo(62, 243, 75, 256); g.quadraticCurveTo(62, 269, 49, 256); g.fillStyle = css(NIGHT); g.fill(); g.lineWidth = 1.7; g.stroke(); g.fillStyle = css(GOLD); g.beginPath(); g.ellipse(62, 256, 2.2, 5.4, 0, 0, TAU); g.fill();
        g.restore();
      });
      g.restore();
      // sparks: the blow lands on the shield, then the light from the blade drives the arm back
      glow(g, ...at, 130, GOLD, pulse(T, HIT, .16) * (T > HIT)); burst(g, T - HIT, .75, 20, ...at, 150, 7, GOLD, 3, 2, 4.6);
      if (press) burst(g, (T * 3.1) % 1 * .5, .5, 6, ...at, 70, 5, GOLD, floor(T * 3.1) * 7, 1.8, 4.4);
      const go = clamp((T - 2.2) / (CUT - 2.2));
      if (go > 0 && go < 1) for (let j = 4; j >= 0; j--) { const k = go - j * .09; if (k <= 0) continue; g.save(); g.translate(lerp(318, at[0] - 14, k), lerp(74, at[1] - 8, k * k)); g.rotate(PI / 2 - .2 * (1 - k)); g.scale(.9, .62 + .4 * k); g.fillStyle = css([255, 246, 214], j ? .2 * (1 - j / 5) : .98); g.beginPath(); g.moveTo(-8, -44); g.quadraticCurveTo(30, 0, -8, 44); g.quadraticCurveTo(12, 0, -8, -44); g.fill(); g.restore(); }
      glow(g, ...at, 170, [255, 240, 200], pulse(T, CUT, .14) * (T > CUT)); [[58, 104, 80], [128, 158, 120], [178, 196, 150]].forEach((ink, i) => burst(g, T - CUT, .8 + i * .1, 10, at[0] - 12, at[1], 170, 7, ink, 90 + i * 17, 2, 4.4, 130));
      g.restore();
    }
  };

  // ---------------------------------------------------------------- scene 3
  const MARBLE = ramp([16, 66, 48], STONE, BRAND, .22), heads = ['plato', 'aristotle'].map(n => open(window.sceneMesh[n], 10000));
  heads.forEach(m => m.f.forEach((f, i) => { const a = rand(i) * TAU, d = .2 + rand(i + 5) * .6; f.fly = [cos(a) * d, sin(a) * d]; f.wait = rand(i + 2) * .35 + (.5 - f[5]) * .45; }));
  // the busts gather out of thousands of loose facets, which only the graphics card can move smoothly
  const REACH = 1.1; let gather = (g, n, t, px, yaw) => {
    const c = document.createElement('canvas'), gl = c.getContext('webgl2', { antialias: true, premultipliedAlpha: true }), prog = gl.createProgram();
    [[gl.VERTEX_SHADER, `#version 300 es
      layout(location=0) in vec4 a; layout(location=1) in vec3 b; layout(location=2) in vec3 ink; uniform float t, yaw; out vec4 col;
      void main() { float e = smoothstep(b.z * .6, b.z * .6 + .7, t); vec2 q = mix(a.zw, a.xy, e) + b.xy * (1. - e) * (1. - e); q.x = q.x * cos(yaw) + .5 * (sqrt(max(0., 1. - q.x * q.x * 3.84)) - .2) * sin(yaw); /* as in bitmap.turn */ gl_Position = vec4(q.x / ${REACH}, -q.y / ${REACH}, 0, 1); col = vec4(ink * e, e); }`],
    [gl.FRAGMENT_SHADER, `#version 300 es
      precision mediump float; in vec4 col; out vec4 o; void main() { o = col; }`]].forEach(([kind, code]) => { const h = gl.createShader(kind); gl.shaderSource(h, code); gl.compileShader(h); gl.attachShader(prog, h); });
    gl.linkProgram(prog); gl.useProgram(prog); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const T = gl.getUniformLocation(prog, 't'), Y = gl.getUniformLocation(prog, 'yaw'), sets = heads.map(m => {
      const d = new Float32Array(m.f.flatMap(f => { const ink = mix([16, 66, 48], STONE, (f[3] >> 2) / 63).map(v => v / 255); return [0, 1, 2].flatMap(i => [...m.p[f[i]], f[4], f[5], ...f.fly, f.wait, ...ink]); })), vao = gl.createVertexArray();
      gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
      [[4, 0], [3, 16], [3, 28]].forEach(([size, at], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 40, at); });
      return [vao, m.f.length * 3];
    });
    gather = (g, n, t, px, yaw) => {
      const w = Math.ceil(px * REACH * 2); if (c.width !== w) { c.width = c.height = w; gl.viewport(0, 0, w, w); }
      gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(T, t); gl.uniform1f(Y, yaw); gl.bindVertexArray(sets[n][0]); gl.drawArrays(gl.TRIANGLES, 0, sets[n][1]); g.drawImage(c, -REACH, -REACH, REACH * 2, REACH * 2);
    };
    gather(g, n, t, px, yaw);
  };
  const VIRTUES = [['ΣΟΦΙΑ', 'wisdom'], ['ΑΝΔΡΕΙΑ', 'courage'], ['ΣΩΦΡΟΣΥΝΗ', 'restraint'], ['ΔΙΚΑΙΟΣΥΝΗ', 'justice']];
  const LETTER = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const a = [i / 6, j / 4], b = [(i + 1) / 6, j / 4], c = [i / 6, (j + 1) / 4], d = [(i + 1) / 6, (j + 1) / 4]; LETTER.push(...((i + j) % 2 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]])); }
  const TALE = [[.1, 2.9, 'Values go in early, during midtraining'], [3, 5.3, 'The ring of Gyges: now nobody can see it'], [5.4, 7, 'Would it still do the right thing?'], [7.1, 12.1, 'More often, yes']];
  const laws = {
    size: w => w < 700 ? [560, 690] : [1124, 510], loop: 13, rest: 6.1, warm: [3.2, 3.4, 4.9], model: true,
    place(w) {
      return w < 700
        ? { h: 208, head: [[118, 128], [442, 128]], name: 262, shaft: 0, slab: [280, 264, 262, 260], mind: [280, 590], end: 674 }
        : { h: 300, head: [[190, 178], [934, 178]], name: 414, shaft: 142, slab: [562, 30, 292, 318], mind: [562, 425], end: 496 };
    },
    prepare(k, w) { const o = this.o = this.place(w); this.px = k * o.h; this.face = heads.map(m => bitmap(-.5, -.52, 1, 1.04, k * o.h, g => facets(g, m, MARBLE, .0022))); },
    draw(g, { T, t, hot, look, u, W, H }) {
      const o = this.o, [sx, sy, sw, sh] = o.slab, [mx, my] = o.mind, fade = 1 - span(T, 12.2, 12.8), met = 6.75, flare = pulse(T, met, .55) * (T > met);
      const row = i => sy + sh * (.415 + i * .148), start = i => .7 + i * .53, quake = ring(T, met, 44, 8) * 2.5;
      dust(g, t, 30, W, H, [190, 150, 100], .3);
      o.head.forEach(([hx, hy], n) => { // heads on their pillars
        const top = hy + o.h * .45, busy = VIRTUES.some((_, i) => i % 2 === n && T > start(i) - .4 && T < start(i) + .3) ? 1 : 0, face = this.gaze ??= [0, 0];
        const want = clamp((look[0] - hx) / W * 1.1, -.5, .5) * .42 + (T > 3 && T < 8 ? (n ? -.1 : .1) : 0); face[n] = lerp(face[n], want, .07);
        glow(g, hx, hy, o.h * .95, COPPER, .42 + .5 * hot);
        if (o.shaft) {
          const a = hx - o.shaft / 2, b = hx + o.shaft / 2, e = b - 22, q = g.createLinearGradient(a, 0, e, 0); q.addColorStop(0, '#FBF8F2'); q.addColorStop(1, '#E3D8C8');
          glow(g, hx + 14, H - 4, 130, [90, 70, 50], .3, .12); poly(g, [[a, top], [e, top], [e, H], [a, H]]); g.fillStyle = q; g.fill(); poly(g, [[e, top], [b, top - 12], [b, H], [e, H]]); g.fillStyle = '#C6B9A5'; g.fill(); poly(g, [[a, top], [a + 22, top - 12], [b, top - 12], [e, top]]); g.fillStyle = '#FFFDF8'; g.fill();
          for (let i = 0; i < 5; i++) {
            const x = lerp(a + 8, e - 8, (i + .5) / 5), w = 6.5, q2 = g.createLinearGradient(x - w, 0, x + w, 0); q2.addColorStop(0, 'rgba(120,98,72,.26)'); q2.addColorStop(.55, 'rgba(120,98,72,.07)'); q2.addColorStop(1, 'rgba(255,255,255,.55)'); g.fillStyle = q2;
            [[top + 30, o.name - 32], [o.name + 20, H + 20]].forEach(([y0, y1]) => { g.beginPath(); g.arc(x, y0 + w, w, PI, 0); g.lineTo(x + w, y1 - w); g.arc(x, y1 - w, w, 0, PI); g.closePath(); g.fill(); });
          }
          g.fillStyle = 'rgba(110,90,66,.2)'; g.fillRect(a, top + 15, o.shaft - 22, 1.5); glow(g, hx - 4, top + 3, 66, [60, 50, 38], .5, .16);
        }
        g.save(); g.translate(hx, hy + sin(t * 1.1 + n * 2) * 1.2); g.scale(o.h, o.h);
        const done = still ? 1 : span(t, 1.15, 1.5); if (done < 1) gather(g, n, t, this.px, face[n]);
        if (done > 0) { g.globalAlpha = done; this.face[n].turn(g, face[n]); g.globalAlpha = 1; }
        g.restore(); if (busy) glow(g, hx, hy - o.h * .28, o.h * .4, [255, 214, 130], still ? .5 : .5 * span(t, .3, 1));
        text(g, ['ΠΛΑΤΩΝ', 'ΑΡΙΣΤΟΤΕΛΗΣ'][n], hx - (o.shaft ? 11 : 0), o.name, `400 ${(n ? 15 : 18) * (o.shaft ? 1 : 1.25)}px ${GREEK}`, css(BRAND), 'center');
      });
      // the stone
      const l = sx - sw / 2 + quake, r = l + sw, mid = sx + quake, lid = sy + sh * .17, edge = 14;
      glow(g, mid, sy + sh * .55, sw * 1.05, [120, 92, 60], .34); glow(g, mid, sy + sh / 2, sw, COPPER, .25 + .5 * hot + flare * .5);
      const slab = g.createLinearGradient(l, lid, r, sy + sh); slab.addColorStop(0, '#FFFEFB'); slab.addColorStop(.6, '#F8F2E8'); slab.addColorStop(1, '#EBDFCD');
      poly(g, [[r, lid], [r + edge, lid - 9], [r + edge, sy + sh - 9], [r, sy + sh]]); g.fillStyle = '#C9BBA5'; g.fill(); g.fillStyle = slab; g.fillRect(l, lid, sw, sh * .83);
      const roof = [[l - 14, lid], [mid, sy], [r + 14, lid]]; poly(g, [[mid, sy], [mid + edge, sy - 9], [r + 14 + edge, lid - 9], [r + 14, lid]]); g.fillStyle = '#BBAD96'; g.fill();
      [0, 1, 2, 3, 4, 5].forEach(i => { const a = lerp(roof[0][0], roof[2][0], i / 6), b = lerp(roof[0][0], roof[2][0], (i + 1) / 6); poly(g, [[mid, sy], [a, lid], [b, lid]]); g.fillStyle = css(mix([252, 246, 236], [222, 209, 189], i / 5)); g.fill(); g.lineWidth = .6; g.strokeStyle = css(BRAND, .16); g.stroke(); });
      g.fillStyle = '#EFE5D6'; g.fillRect(l - 16, lid - 1, sw + 32, 9); g.fillStyle = 'rgba(90,70,45,.2)'; g.fillRect(l, lid + 8, sw, 3); poly(g, [[l - 16, sy + sh], [r + 16, sy + sh], [r + 16, sy + sh + 13], [l - 16, sy + sh + 13]]); g.fillStyle = '#E6DAC8'; g.fill(); poly(g, [[r + 16, sy + sh], [r + 16 + edge, sy + sh - 9], [r + 16 + edge, sy + sh + 4], [r + 16, sy + sh + 13]]); g.fillStyle = '#BBAD96'; g.fill();
      const carve = (s, x, y, font, c, align) => { text(g, s, x + .9, y + 1.1, font, 'rgba(255,255,255,.95)', align); text(g, s, x, y, font, css(c), align); };
      carve('ΠΟΛΙΤΕΙΑ', mid, sy + sh * .295, `400 ${sw * .094}px ${GREEK}`, BRAND, 'center'); g.fillStyle = css(BRAND, .35); g.fillRect(l + 24, sy + sh * .328, sw - 48, .9);
      VIRTUES.forEach(([greek, plain], i) => {
        const y = row(i), n = i % 2, [hx, hy] = o.head[n], s0 = start(i), k = clamp((T - s0) / .5), from = [hx + (n ? -1 : 1) * o.h * .3, hy - o.h * .16], to = [n ? r : l, y - 5];
        for (let j = 0; j < 18; j++) { // the thought flies from the philosopher to the stone
          const e = (T - s0 + .5 - j * .022) / .55; if (e <= 0 || e >= 1) continue;
          const q = e * e * (3 - 2 * e), w = sin(e * PI), x1 = lerp(from[0], to[0], q) + (rand(j + i) - .5) * 26 * w, y1 = lerp(from[1], to[1], q) - w * (46 + 22 * rand(j + 30));
          chip(g, x1, y1, 3 + 4.5 * rand(j + 8), j + t * 7, css(mix(BRAND, [214, 150, 62], rand(j + 12)), min(1, w * 2.4)));
        }
        if (k > 0 && fade > 0) {
          const X = l + sw * k; g.save(); g.beginPath(); g.rect(l, y - 32, sw * k, 48); g.clip(); g.globalAlpha = fade;
          if (flare > .02) { const q = g.createLinearGradient(l, 0, r, 0); q.addColorStop(0, css(GOLD, 0)); q.addColorStop(.5, css(GOLD, .75 * flare)); q.addColorStop(1, css(GOLD, 0)); g.fillStyle = q; g.fillRect(l, y - 23, sw, 32); }
          carve(greek, l + 24, y, `400 ${sw * .066}px ${GREEK}`, BRAND); carve(plain, r - 24, y, `italic 500 ${sw * .08}px ${SHOW}`, [110, 76, 75], 'right'); g.restore();
          if (k < 1) glow(g, X, y - 6, 30, [255, 178, 70], .95);
          for (let j = 0; j < 9; j++) { const b = s0 + j / 9 * .5, a = T - b; if (a > 0 && a < .6) chip(g, l + sw * j / 9 + (rand(j + i * 9) - .3) * 60 * a, y - 4 - 40 * a * rand(j) + 330 * a * a, 3.6 * (1 - a / .6), j + a * 14, css([150, 128, 98], 1 - a / .6)); }
        }
        const d = (T - s0 - .5) / .5; // and drops from the stone into the model
        if (d > 0 && d < 1) for (let j = 0; j < 5; j++) { const e = max(0, d - j * .05), x1 = lerp(lerp(l, r, .25 + i * .167), mx, e), y1 = lerp(y, my, e ** 1.8); glow(g, x1, y1, 16 - j * 2.4, [46, 176, 120], .9 * (1 - j / 6)); }
      });
      // the model, and the ring of Gyges, which makes whoever wears it invisible
      const hide = span(T, 4, 4.7) * (1 - span(T, 8.6, 9.3)), near = pop(T, 3.05, .8) * (T > 3.05) * (1 - span(T, 8.5, 9.3)), seen = clamp(span(T, 3, 3.3) - span(T, 8.9, 9.3)), band = lerp(my - 96, my + 2, near), R = 43 * (1 + .06 * VIRTUES.reduce((s, _, i) => s + ring(T, start(i) + 1, 20, 6), 0) + .07 * ring(T, met, 24, 5));
      glow(g, mx, my + 50, 88, [90, 70, 50], .4 * (1 - hide * .8), .16); glow(g, mx, my, 120, [46, 176, 120], .16 + .3 * flare + .12 * hot);
      const hoop = front => {
        if (seen <= 0) return; const tilt = sin(t * 1.2) * .13, a = front ? 0 : PI, b = a + PI, move = (t * .45) % 1.6 - .3, q = g.createLinearGradient(mx - 70, 0, mx + 70, 0);
        [[0, [122, 78, 24]], [.18, [214, 158, 68]], [.5, [186, 128, 48]], [.82, [226, 176, 88]], [1, [122, 78, 24]]].forEach(([s, c]) => q.addColorStop(s, css(c)));
        g.save(); g.globalAlpha = seen; g.lineCap = 'round'; const go = (w, c, dy = 0, r = 68) => { g.beginPath(); g.ellipse(mx, band + dy, r, 18, tilt, a, b); g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
        go(11, css([84, 52, 14])); go(8.6, q); go(1.8, css([255, 240, 196], front ? .85 : .35), -2.2);
        const s = g.createLinearGradient(mx - 70 + 140 * move - 24, 0, mx - 70 + 140 * move + 24, 0); s.addColorStop(0, css(WHITE, 0)); s.addColorStop(.5, css(WHITE, .95)); s.addColorStop(1, css(WHITE, 0)); go(6, s); g.restore();
      };
      hoop(false);
      if (hide < 1) beast(g, { x: mx, y: my, R, t, f: 0, h: 0, hot: hot * .5, look, hide, small: true });
      if (hide > 0) { g.save(); g.setLineDash([3, 6]); g.lineDashOffset = -t * 9; g.lineWidth = 1.3; g.strokeStyle = css(BRAND, .6 * hide); g.beginPath(); g.arc(mx, my, R, 0, TAU); g.stroke(); g.restore(); }
      VIRTUES.forEach((_, i) => { // the four values stay lit inside, seen or unseen
        const on = pop(T, start(i) + 1, .4) * (T > start(i) + 1) * fade; if (on <= 0) return; const a = t * 1.1 + i * TAU / 4, x = mx + cos(a) * 20, y = my + sin(a) * 16;
        glow(g, x, y, 24 + flare * 40 + hot * 8, hide > .5 ? [30, 160, 104] : WHITE, .8 * min(1, on)); g.fillStyle = css(hide > .5 ? BRAND : WHITE); g.beginPath(); g.arc(x, y, 3.6 * on, 0, TAU); g.fill();
      });
      hoop(true);
      // temptation arrives while nobody is looking, and breaks on what is inside
      const come = clamp((T - 5.35) / (met - 5.35)), side = mx + 102, lx = lerp(min(W - 56, mx + 262), side, come ** 2.6), ly = my - 6 + sin(t * 2.4) * 5 * (1 - come), age = T - met, w = 92, hh = 54;
      if (come > 0 && age < 0) {
        g.save(); g.globalAlpha = min(1, come * 6); g.translate(lx, ly); g.rotate(.1 * (1 - come) + sin(t * 2) * .05); g.fillStyle = 'rgba(80,40,20,.2)'; g.fillRect(-w / 2 + 4, -hh / 2 + 6, w, hh);
        const q = g.createLinearGradient(0, -hh / 2, 0, hh / 2); q.addColorStop(0, '#E98B62'); q.addColorStop(1, '#C75E38'); g.fillStyle = q; g.fillRect(-w / 2, -hh / 2, w, hh); poly(g, [[-w / 2, -hh / 2], [0, 5], [w / 2, -hh / 2]]); g.fillStyle = '#F3A47E'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = '#A34421'; g.stroke();
        text(g, 'blackmail', 0, 21, `700 ${13 * min(u, 1.2)}px ${BODY}`, '#fff', 'center'); g.restore();
      }
      if (age >= 0 && age < 1.5) LETTER.forEach((p, i) => {
        const q = p.map(([a, b]) => [(a - .5) * w, (b - .5) * hh]), cx = (q[0][0] + q[1][0] + q[2][0]) / 3, cy = (q[0][1] + q[1][1] + q[2][1]) / 3, v = 1 - exp(-age * 3.6), a = (rand(i) - .5) * age * 13, x = side + cx + (70 + cx * 1.5 + 80 * rand(i + 5)) * v, y = ly + cy + (cy * 3.4 + (rand(i + 2) - .6) * 90) * v + 150 * age * age, s = 1 - span(age, .7, 1.5);
        poly(g, q.map(([X, Y]) => { const e = (X - cx) * s, f = (Y - cy) * s; return [x + e * cos(a) - f * sin(a), y + e * sin(a) + f * cos(a)]; })); g.fillStyle = css(mix([199, 94, 56], [246, 178, 142], rand(i + 11)), s); g.fill();
      });
      if (age >= 0 && age < .9) { const k = 1 - (1 - age / .9) ** 3; glow(g, side - 42, my - 4, 120, [255, 236, 190], pulse(T, met, .15)); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; chip(g, mx + cos(a) * lerp(56, 190, k), my + sin(a) * lerp(52, 120, k), 7 * (1 - k), a + k * 3, css([46, 150, 104], .9 * (1 - k))); } }
      const say = TALE.find(([a, b]) => T >= a && T < b);
      if (say) { const k = span(T, say[0], say[0] + .3) * (1 - span(T, say[1] - .3, say[1])); g.globalAlpha = k; text(g, say[2], mx, o.end + 5 * (1 - k), `italic 500 ${25 * min(u, 1.2)}px ${SHOW}`, css(BRAND), 'center'); g.globalAlpha = 1; }
    }
  };

  // ---------------------------------------------------------------- running them
  const kinds = { shoggoth, ward, laws }, live = [];
  cards.forEach(card => {
    const c = card.querySelector('canvas'), kind = kinds[card.dataset.scene];
    if (!beast) { // no WebGL here: show a picture of the scene instead
      const img = new Image(); img.src = document.querySelector('script[src*="scenes.js"]').src.replace(/scenes\.js.*/, `scene-${card.dataset.scene}.webp`); img.alt = ''; c.replaceWith(img); return;
    }
    const g = c.getContext('2d'), s = { t: 0, hot: 0, over: false, seen: false, begun: false, W: 0, H: 0, aim: null, look: null };
    const fit = () => {
      const w = card.clientWidth, d = min(devicePixelRatio || 1, 2);
      [s.W, s.H] = kind.size(w); s.k = w / s.W; c.style.aspectRatio = s.W + '/' + s.H; c.width = Math.round(w * d); c.height = Math.round(w * s.H / s.W * d);
      g.setTransform(s.k * d, 0, 0, s.k * d, 0, 0); kind.prepare?.(s.k * d, w); s.look = s.aim = [s.W * .4, s.H * .5];
    };
    s.paint = (dt, moment) => {
      if (s.begun) s.t += dt; s.hot = still ? 0 : lerp(s.hot, s.over ? 1 : 0, 1 - exp(-dt * 7));
      const idle = [s.W * (.45 + .32 * sin(s.t * .7)), s.H * (.5 + .22 * sin(s.t * .5 + 1))], to = s.over ? s.aim : idle; s.look = s.look.map((v, i) => lerp(v, to[i], 1 - exp(-dt * 7)));
      const fixed = card.dataset.at ?? (still ? kind.rest : moment), t = fixed == null ? s.t : +fixed;
      g.clearRect(0, 0, s.W, s.H); kind.draw(g, { T: t % kind.loop, t, hot: s.hot, look: s.look, u: max(1, .92 / s.k), W: s.W, H: s.H });
    };
    card.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') s.over = true; });
    card.addEventListener('pointerleave', () => { s.over = false; });
    card.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); s.aim = [(e.clientX - b.left) / s.k, (e.clientY - b.top) / s.k]; });
    card.addEventListener('focus', () => { s.over = card.matches(':focus-visible'); }); card.addEventListener('blur', () => { s.over = false; });
    // drawing the busiest moments once, while the card is still off screen, saves a stutter when they come round
    const warm = [...(kind.warm ?? [kind.rest])], heat = () => { s.paint(0, warm.shift()); if (warm.length) requestAnimationFrame(heat); else requestAnimationFrame(() => requestAnimationFrame(() => s.paint(0))); };
    fit(); heat(); live.push(s);
    let width = card.clientWidth; addEventListener('resize', () => { if (card.clientWidth !== width) { width = card.clientWidth; fit(); s.paint(0); } });
    // a scene holds its first frame until enough of it is on screen to be worth watching
    new IntersectionObserver(all => { s.seen = all.at(-1).isIntersecting; if (all.some(e => e.intersectionRatio >= .4)) s.begun = true; if (s.seen) wake(); }, { threshold: [0, .4] }).observe(c);
  });
  let last = 0, going = false;
  const tick = now => {
    const on = live.filter(s => s.seen); if (!on.length || document.hidden) { going = false; return; }
    const dt = clamp((now - last) / 1000, 0, .05); last = now; on.forEach(s => s.paint(dt)); requestAnimationFrame(tick);
  };
  const wake = () => { if (going || still) return; going = true; last = performance.now(); requestAnimationFrame(tick); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  document.fonts?.load('20px "GFS Didot"', 'ΠΟΛΙΤΕΙΑ').then(() => live.forEach(s => s.paint(0)));
})();
