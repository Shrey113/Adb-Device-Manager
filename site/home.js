/* ADB Device Manager home page: a work mat with a laptop, a phone and the cable between them.
   Scrolling picks the scene. Everything on the screens is drawn here. */
(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, narrow = matchMedia('(max-width: 860px)');
const { PI, sin, cos, min, max, abs, hypot, exp, floor } = Math, clamp = (v, a = 0, b = 1) => min(b, max(a, v)), mix = (a, b, k) => a + (b - a) * k;
const now = () => performance.now() / 1000;

/* ───────── page parts that need no 3D */
const bar = $('#bar'), paper = $('.paper'), steps = $$('.step'), stage = $('#stage');
const ua = navigator.userAgent, mine = /Android|iPhone|iPad/.test(ua) ? 'android' : /Mac/.test(ua) ? 'mac' : /Linux|X11/.test(ua) ? 'linux' : 'windows';
$$('.os > div').forEach(d => d.classList.toggle('mine', d.dataset.os === mine));
/* the tool list can show one connection mode */
$$('[data-mode]').forEach(b => b.addEventListener('click', () => { $$('[data-mode]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); $$('.tools li').forEach(l => { l.hidden = b.dataset.mode !== 'all' && !l.dataset.in.split(' ').includes(b.dataset.mode); }); $$('.tools > div').forEach(g => { g.hidden = ![...g.querySelectorAll('li')].some(l => !l.hidden); }); }));
let step = 'hero', stepAt = now(), paint = () => {};
const demo = { mode: 'adb', kind: 'message', at: now(), touched: false, done: false, doneAt: 0, play: 0 };
function act(name) {
  if (name === 'adb' || name === 'app') demo.mode = name; else { demo.kind = name; demo.at = now(); demo.done = false; paint(); }
  $$('[data-do]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.do === demo.mode || b.dataset.do === demo.kind))); $$('[data-for]').forEach(p => { p.hidden = p.dataset.for !== demo.mode; });
}
$$('[data-do]').forEach(b => b.addEventListener('click', () => { demo.touched = true; act(b.dataset.do); }));
const FIRST = { alerts: 'message', files: 'install', connect: 'adb' };
function onScroll() {
  bar.classList.toggle('solid', paper.getBoundingClientRect().top < 72);
  const y = narrow.matches ? innerHeight * 0.72 : innerHeight * 0.5, s = steps.find(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom > y; })?.dataset.step;
  if (s && s !== step) { step = s; stepAt = demo.at = now(); demo.touched = false; if (FIRST[s]) act(FIRST[s]); }
}
addEventListener('scroll', onScroll, { passive: true });
const LOGO = 'data:image/png;base64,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';

/* ───────── 3D */
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { document.documentElement.classList.add('flat'); onScroll(); return; }
const holder = $('#scene'), canvas = renderer.domElement; holder.append(canvas);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new THREE.RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
const sky = new THREE.HemisphereLight('#fff4ec', '#e8501c', 0.9); scene.add(sky);
const sun = new THREE.DirectionalLight('#fff1e2', 2.5); sun.position.set(-3.5, 6.5, 5); sun.target.position.set(0.6, 0.6, 0); sun.castShadow = true;
sun.shadow.mapSize.set(narrow.matches ? 1024 : 2048, narrow.matches ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4, bottom: -4, near: 1, far: 18 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5; scene.add(sun, sun.target);

const Geometry = Object.getPrototypeOf(THREE.PlaneGeometry), Attribute = Object.getPrototypeOf(new THREE.PlaneGeometry().attributes.position.constructor);
/* A slab with round corners and a soft edge. The front face alone is returned by face(). */
function outline(w, h, r, n = 10) {
  const o = [];
  [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([x, y, q]) => { for (let i = 0; i <= n; i++) { const a = (q + i / n) * PI / 2; o.push([x * (w / 2 - r) + r * cos(a), y * (h / 2 - r) + r * sin(a), cos(a), sin(a)]); } });
  return o;
}
function build(pos, nor, uv, idx) { const g = new Geometry(); const A = (a, n) => new Attribute(new Float32Array(a), n); g.setAttribute('position', A(pos, 3)); g.setAttribute('normal', A(nor, 3)); g.setAttribute('uv', A(uv, 2)); g.setIndex(idx); return g; }
function slab(w, h, d, r, b = min(d / 2, 0.03)) {
  const o = outline(w, h, r), n = o.length, pos = [], nor = [], uv = [], idx = [], rings = [], m = 4;
  for (let k = 0; k <= m; k++) { const a = k / m * PI / 2; rings.push([b * (1 - sin(a)), d / 2 - b * (1 - cos(a)), sin(a), cos(a)]); }
  for (let k = m; k >= 0; k--) { const a = k / m * PI / 2; rings.push([b * (1 - sin(a)), -d / 2 + b * (1 - cos(a)), sin(a), -cos(a)]); }
  rings.forEach(([inset, z, out, nz]) => o.forEach(([x, y, nx, ny]) => { pos.push(x - nx * inset, y - ny * inset, z); nor.push(nx * out, ny * out, nz); uv.push(x / w + 0.5, y / h + 0.5); }));
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) { const a = k * n + i, c = k * n + (i + 1) % n; idx.push(a, a + n, c, c, a + n, c + n); }
  for (const [k, z] of [[0, 1], [rings.length - 1, -1]]) { const c = pos.length / 3; pos.push(0, 0, z * d / 2); nor.push(0, 0, z); uv.push(0.5, 0.5); for (let i = 0; i < n; i++) { const a = k * n + i, e = k * n + (i + 1) % n; z > 0 ? idx.push(c, a, e) : idx.push(c, e, a); } }
  return build(pos, nor, uv, idx);
}
function face(w, h, r) {
  const o = outline(w, h, r), pos = [0, 0, 0], nor = [0, 0, 1], uv = [0.5, 0.5], idx = [];
  o.forEach(([x, y], i) => { pos.push(x, y, 0); nor.push(0, 0, 1); uv.push(x / w + 0.5, y / h + 0.5); idx.push(0, i + 1, (i + 1) % o.length + 1); });
  return build(pos, nor, uv, idx);
}
const std = (color, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
function sheet(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return { c, g: c.getContext('2d'), t, w, h }; }
const lit = t => { const m = new THREE.MeshBasicMaterial({ map: t }); m.toneMapped = false; return m; };
const flat = (g, m, z) => { const o = new THREE.Mesh(g, m); o.position.z = z; return o; };

/* drawing on the screens */
const FONT = '"Instrument Sans", "Segoe UI", system-ui, sans-serif';
function box(g, x, y, w, h, r, fill) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); }
function dot(g, x, y, r, fill) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fill; g.fill(); }
function txt(g, s, x, y, size, color = '#fff', weight = 500, align = 'left') { g.font = `${weight} ${size}px ${FONT}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
const ICONS = {
  phone: 'M22 17v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 1.700c.1 1 .4 2 .7 2.800a2 2 0 0 1-.5 2L8 9.700a16 16 0 0 0 6 6l1.200-1.200a2 2 0 0 1 2-.5c.9.3 1.900.6 2.800.7A2 2 0 0 1 22 17z',
  chat: 'M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5zM9 12h.01M13 12h.01M17 12h.01', camera: 'M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM12 10a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z',
  play: 'M7 4l13 8-13 8z', music: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', folder: 'M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z',
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c5 6 5 14 0 20M12 2c-5 6-5 14 0 20', gear: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6', mail: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 7l9 6 9-6',
  photo: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.500 7a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3M21 15l-5-5L5 21', pin: 'M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2',
  game: 'M6 12h4M8 10v4M15 13h.01M18 11h.01M17.300 5H6.700a4 4 0 0 0-4 3.600C2.600 9.400 2 14.500 2 16a3 3 0 0 0 3 3c1 0 1.500-.5 2-1l1.400-1.400A2 2 0 0 1 9.800 16h4.400a2 2 0 0 1 1.400.6L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.500-.6-6.600-.7-7.400A4 4 0 0 0 17.300 5z', note: 'M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 11h8M8 15h8',
  bell: 'M6 9a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4', window: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM2 9h20M9 9v11', box: 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10', keyb: 'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8',
  torch: 'M7 3h10v4l-2 3v11H9V10L7 7zM7 7h10M12 13v2', turn: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5', screen: 'M4 4h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 20h8M12 16v4'
}, paths = {};
function ico(g, name, cx, cy, size, color, width = 2.2) { const p = paths[name] ||= new Path2D(ICONS[name]); g.save(); g.translate(cx - size / 2, cy - size / 2); g.scale(size / 24, size / 24); g.lineWidth = width; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = color; if (name === 'play') { g.fillStyle = color; g.fill(p); } g.stroke(p); g.restore(); }
const APPS = [['Phone', 'phone', '#17b157'], ['Messages', 'chat', '#2664ec'], ['Camera', 'camera', '#1c1a22'], ['Videos', 'play', '#ef2f3c'], ['Music', 'music', '#ea3479'], ['Files', 'folder', '#f29a1f'], ['Browser', 'globe', '#1d8fe0'], ['Settings', 'gear', '#6c6b78'],
  ['Mail', 'mail', '#ea4a1c'], ['Photos', 'photo', '#8038e8'], ['Maps', 'pin', '#12a25f'], ['Clock', 'clock', '#1c1a22'], ['Games', 'game', '#5b2fd8'], ['Notes', 'note', '#f0892a']];
function app(g, i, cx, cy, s, label = true) { const [n, ic, c] = APPS[i]; box(g, cx - s / 2, cy - s / 2, s, s, s * 0.27, c); ico(g, ic, cx, cy, s * 0.56, '#fff'); if (label) txt(g, n, cx, cy + s * 0.76, s * 0.25, '#fff', 500, 'center'); }
/* ───────── small landscapes: wallpaper, album art and photos */
const SETS = [['#c4e8e1', '#fff4d6', '#79c4b8', '#34958f', '#17646a', '#0c3b45'], ['#f7d9b8', '#fff3d6', '#e79f6d', '#b9605a', '#6d3a55', '#33233f'], ['#cfe0f5', '#ffffff', '#92b4dc', '#5a80b8', '#33548a', '#1b2f57'], ['#f3e3ac', '#fffbe6', '#c8c069', '#7f9a4c', '#43703f', '#1f4632'], ['#1d3350', '#f4ecd0', '#2b4a6c', '#213a58', '#172a44', '#0e1b30']];
function land(g, x, y, w, h, n = 0, shift = 0) {
  const c = SETS[n], s = max(w, h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = c[0]; g.fillRect(x, y, w, h); dot(g, x + w * (0.66 - shift * 0.1), y + h * 0.3, s * 0.075, c[1]);
  for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x, y + h); for (let i = 0; i <= 48; i++) { const u = i / 48, q = u * w / s; g.lineTo(x + u * w, y + h * (0.5 + k * 0.125) + s * (0.05 - k * 0.006) * (sin(q * (5 + k) + k * 2.3 + n + shift * 3) + 0.4 * sin(q * 13 + k * 5 + shift))); } g.lineTo(x + w, y + h); g.fillStyle = c[k + 2]; g.fill(); }
  g.restore();
}
const time = () => { const d = new Date(); return `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; };
const round = (g, x, y, w, h, r, draw) => { g.save(); g.beginPath(); g.roundRect(x, y, w, h, r); g.clip(); draw(); g.restore(); };

/* ───────── apps, drawn 360 wide */
function appPage(g, i, w, h, t) {
  const [name, icon, color] = APPS[i];
  if (i === 4) { g.fillStyle = '#10201f'; g.fillRect(0, 0, w, h); const s = min(w - 60, h * 0.46), x = (w - s) / 2; round(g, x, h * 0.13, s, s, 22, () => land(g, x, h * 0.13, s, s, 1)); const y = h * 0.13 + s; txt(g, 'Evening Coast', 30, y + 44, 25, '#fff', 600); txt(g, 'The Low Tides', 30, y + 76, 18, '#a9bdba', 400); const p = calm ? 0.4 : t * 0.02 % 1; box(g, 30, y + 108, w - 60, 6, 3, '#ffffff33'); box(g, 30, y + 108, (w - 60) * p, 6, 3, '#fff'); dot(g, w / 2, y + 162, 32, '#fff'); box(g, w / 2 - 11, y + 149, 7, 26, 2, '#10201f'); box(g, w / 2 + 4, y + 149, 7, 26, 2, '#10201f'); return; }
  g.fillStyle = '#f5f8f8'; g.fillRect(0, 0, w, h); txt(g, i === 1 ? 'Maya' : name, 24, 76, 27, '#10201f', 600);
  if (i === 1) { [['Did you get the photos?', 0], ['Yes, they are on my PC', 1], ['That was quick', 0], ['One cable', 1]].forEach(([s, me], k) => { g.font = `400 18px ${FONT}`; const b = g.measureText(s).width + 36, x = me ? w - 20 - b : 20, y = 122 + k * 60; box(g, x, y, b, 46, 20, me ? '#0b8f80' : '#e0e9e8'); txt(g, s, x + 18, y + 24, 18, me ? '#fff' : '#10201f', 400); }); box(g, 20, h - 74, w - 40, 48, 24, '#e0e9e8'); txt(g, 'Message', 44, h - 49, 17, '#5b6f6d', 400); }
  else if (i === 9) { const s = (w - 32) / 3; for (let k = 0; k < 15; k++) { const x = 12 + (k % 3) * (s + 4), y = 112 + floor(k / 3) * (s + 4); if (y < h) land(g, x, y, s, s, [0, 1, 2, 3, 4, 2, 1, 0, 3, 0, 4, 1, 3, 2, 0][k], k * 0.7); } }
  else if (i === 13) ['Pick up the parcel', 'Charge the drone', 'Send Maya the map', 'Back up the photos'].forEach((s, k) => { const y = 140 + k * 56; g.strokeStyle = '#0b8f80'; g.lineWidth = 2.5; g.beginPath(); g.roundRect(26, y - 12, 24, 24, 7); g.stroke(); if (k < 2) { box(g, 26, y - 12, 24, 24, 7, '#0b8f80'); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(32, y); g.lineTo(37, y + 5); g.lineTo(45, y - 5); g.stroke(); } txt(g, s, 66, y + 1, 19, k < 2 ? '#5b6f6d' : '#10201f', 400); });
  else { box(g, w / 2 - 62, h * 0.36, 124, 124, 34, color); ico(g, icon, w / 2, h * 0.36 + 62, 68, '#fff'); }
}
/* ───────── the phone's own screen, 360 x 780. It is also what the mirror window shows. */
const ui = { open: -1, at: -9, tap: [0, 0, -9], touched: false };
const spot = i => [63 + (i % 4) * 78, 336 + floor(i / 4) * 106];
function phoneUI(g, t) {
  g.drawImage(wallPhone.c, 0, 0, 360, 780); txt(g, time(), 180, 150, 84, '#0c3b45', 600, 'center'); txt(g, new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }), 180, 212, 19, '#0c3b45', 500, 'center');
  for (let i = 0; i < 12; i++) app(g, i + 2, ...spot(i), 56); box(g, 20, 674, 320, 84, 28, '#ffffff38'); [0, 1, 4, 9].forEach((a, k) => app(g, a, 63 + k * 78, 716, 56, false));
  if (step === 'mirror' && ui.open >= 0) { const a = calm ? 1 : clamp((t - ui.at) * 4.5), e = 1 - (1 - a) ** 3; g.save(); g.translate(ui.tap[0] * (1 - e), ui.tap[1] * (1 - e)); g.scale(max(e, 0.01), max(e, 0.01)); round(g, 0, 0, 360, 780, 40 * (1 - e), () => appPage(g, ui.open, 360, 780, t)); g.restore(); }
  if (step === 'mirror') { const q = (t - ui.tap[2]) / 0.6; if (q < 1 && !calm) { g.globalAlpha = 1 - q; dot(g, ui.tap[0], ui.tap[1], 18 + 34 * q, '#ffb224'); g.globalAlpha = 1; } }
  if (step === 'alerts' && demo.kind !== 'music') { const y = calm ? 48 : mix(-110, 48, clamp((t - demo.at) * 4)); box(g, 14, y, 332, 92, 24, '#10201ff2'); dot(g, 56, y + 46, 24, demo.kind === 'call' ? '#12934b' : '#0b8f80'); ico(g, demo.kind === 'call' ? 'phone' : 'chat', 56, y + 46, 24, '#fff'); txt(g, 'Maya', 94, y + 33, 19, '#fff', 600); txt(g, demo.kind === 'call' ? 'Incoming call' : 'Can you send me the map?', 94, y + 60, 17, '#b5c8c5', 400); }
  if (step === 'files') { const p = part(t); if (demo.kind === 'install') { box(g, 14, 48, 332, 84, 24, '#10201ff2'); box(g, 32, 66, 48, 48, 14, '#e2662a'); ico(g, 'note', 56, 90, 27, '#fff'); txt(g, 'Field Notes', 96, 78, 19, '#fff', 600); txt(g, p >= 1 ? 'Installed' : 'Installing', 96, 104, 17, '#b5c8c5', 400); } }
  dot(g, 180, 26, 8, '#000');
}
const part = t => calm ? 1 : clamp((t - demo.at - 0.5) / 2.6);

/* ───────── the laptop's screen, 1440 x 900 */
const MIRROR = [546, 66, 348, 754];
function frameWin(g, x, y, w, h, title, draw) { box(g, x - 1, y - 45, w + 2, h + 46, 15, '#0c1b1c40'); round(g, x, y - 44, w, h + 44, 14, () => { g.fillStyle = '#fff'; g.fillRect(x, y - 44, w, h + 44); txt(g, title, x + 18, y - 21, 19, '#10201f', 500); g.strokeStyle = '#4d6361'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + w - 34, y - 28); g.lineTo(x + w - 20, y - 14); g.moveTo(x + w - 20, y - 28); g.lineTo(x + w - 34, y - 14); g.moveTo(x + w - 74, y - 21); g.lineTo(x + w - 60, y - 21); g.stroke(); draw(); }); }
function taskbar(g) { box(g, 0, 842, 1440, 58, 0, '#eef4f3ee'); const l = [5, 6, 8, 4, 7]; box(g, 542, 850, 42, 42, 10, '#0b8f80'); ico(g, 'screen', 563, 871, 25, '#fff'); l.forEach((a, i) => app(g, a, 623 + i * 58, 871, 40, false)); txt(g, time(), 1410, 872, 21, '#10201f', 500, 'right'); }
function chipOn(g, s, x, y, on) { g.font = `500 20px ${FONT}`; const w = g.measureText(s).width + 56; box(g, x, y, w, 42, 21, on ? '#d5f0ea' : '#e9eeee'); dot(g, x + 24, y + 21, 6, on ? '#0b8f80' : '#97a9a7'); txt(g, s, x + 40, y + 22, 20, on ? '#075e54' : '#5b6f6d', 500); return x + w + 12; }
function dashboard(g, t) {
  g.fillStyle = '#e9f0ef'; g.fillRect(0, 0, 1440, 900); g.fillStyle = '#fff'; g.fillRect(0, 0, 1440, 84); g.drawImage(logo, 36, 18, 48, 48); txt(g, 'ADB Device Manager', 102, 43, 27, '#10201f', 600); box(g, 1180, 20, 224, 46, 14, '#0b8f80'); txt(g, 'Add a device', 1292, 44, 21, '#fff', 600, 'center');
  box(g, 36, 120, 900, 744, 26, '#fff'); g.save(); g.translate(70, 156); g.scale(0.86, 0.86); round(g, 0, 0, 360, 780, 40, () => phoneUI(g, t)); g.restore();
  const adb = demo.mode === 'adb', both = step === 'hero'; txt(g, 'OnePlus 11', 420, 184, 40, '#10201f', 600); const x = chipOn(g, 'ADB', 420, 222, both || adb); chipOn(g, 'App', x, 222, both || !adb);
  [['ADB mode', both || adb, [['screen', 'Mirror'], ['music', 'Audio'], ['window', 'Windows'], ['camera', 'Camera'], ['folder', 'Files'], ['box', 'Apps']]], ['App mode', both || !adb, [['bell', 'Alerts'], ['phone', 'Calls'], ['chat', 'SMS'], ['play', 'Media'], ['photo', 'Photos'], ['folder', 'Files']]]].forEach(([n, on, l], k) => {
    const y = 330 + k * 262; txt(g, n, 420, y, 24, on ? '#10201f' : '#7f9391', 600); l.forEach(([ic, s], i) => { const cx = 452 + i * 79; box(g, cx - 32, y + 34, 64, 64, 18, on ? '#0b8f80' : '#e9eeee'); ico(g, ic, cx, y + 66, 32, on ? '#fff' : '#97a9a7'); txt(g, s, cx, y + 124, 17, on ? '#3d5250' : '#7f9391', 500, 'center'); }); });
  box(g, 968, 120, 436, 744, 26, '#fff'); txt(g, 'This computer', 1004, 178, 28, '#10201f', 600);
  [['File sharing', 'folder'], ['Bluetooth audio', 'music'], ['Hotkeys', 'keyb'], ['Hyper-V Android', 'screen'], ['Media player', 'play']].forEach(([s, ic], i) => { const y = 254 + i * 116; box(g, 1004, y - 30, 60, 60, 16, '#e9f0ef'); ico(g, ic, 1034, y, 30, '#0b6f64'); txt(g, s, 1086, y, 23, '#10201f', 500); box(g, 1306, y - 17, 62, 34, 17, '#0b8f80'); dot(g, 1351, y, 13, '#fff'); });
}
function laptopScreen(t) {
  const { g } = LAP;
  if (step === 'hero' || step === 'connect') dashboard(g, t);
  else {
    g.drawImage(wallLap.c, 0, 0);
    if (step === 'mirror') { const [x, y, w, h] = MIRROR; frameWin(g, x, y, w, h, 'OnePlus 11', () => { g.save(); g.translate(x, y); g.scale(w / 360, h / 780); phoneUI(g, t); g.restore(); }); }
    if (step === 'files') {
      const p = part(t), ins = demo.kind === 'install'; frameWin(g, 400, 250, 640, 400, ins ? 'Install on OnePlus 11' : 'Copy from OnePlus 11', () => {
        if (ins) { box(g, 440, 300, 116, 116, 32, '#e2662a'); ico(g, 'note', 498, 358, 64, '#fff'); txt(g, 'Field Notes', 588, 336, 36, '#10201f', 600); txt(g, 'field-notes.apk, 38 MB', 588, 382, 24, '#5b6f6d', 400); }
        else [0, 1, 2, 3].forEach(i => { if (p > i * 0.24 || calm) round(g, 440 + i * 144, 296, 128, 128, 18, () => land(g, 440 + i * 144, 296, 128, 128, [1, 2, 3, 0][i], i)); else box(g, 440 + i * 144, 296, 128, 128, 18, '#e9f0ef'); });
        box(g, 440, 486, 560, 22, 11, '#e0e9e8'); box(g, 440, 486, max(22, 560 * p), 22, 11, '#0b8f80'); txt(g, p >= 1 ? (ins ? 'Installed' : '24 photos copied') : ins ? 'Installing' : `${floor(p * 24)} of 24 photos`, 440, 554, 25, '#10201f', 500); txt(g, `${floor(p * 100)}%`, 1000, 554, 25, '#5b6f6d', 500, 'right'); });
    }
    if (step === 'pc') { box(g, 330, 92, 780, 66, 33, '#ffffffd9'); txt(g, 'Search apps', 374, 126, 25, '#4d6361', 400); for (let i = 0; i < 14; i++) app(g, i, 240 + (i % 7) * 160, 272 + floor(i / 7) * 176, 92); }
    taskbar(g);
  }
  LAP.t.needsUpdate = true;
}

/* ───────── the things on the bench */
const world = new THREE.Group(); scene.add(world);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.ShadowMaterial()); ground.rotation.x = -PI / 2; ground.receiveShadow = true; scene.add(ground);
const things = []; function thing(parts, first) { const g = new THREE.Group(); g.add(...parts); world.add(g); const o = { g, to: first, at: [...first] }; things.push(o); return o; }
/* the mat */
const matTop = sheet(1680, 1040), matMat = std('#fff', 0.85); matMat.map = matTop.t; const matSide = std('#0a7f74', 0.85);
{ const { g, w, h } = matTop; g.fillStyle = '#16a394'; g.fillRect(0, 0, w, h); for (let i = 1; i < 21; i++) { g.fillStyle = i % 5 ? '#ffffff1a' : '#ffffff4d'; g.fillRect(i * 80 - 1, 40, 2, h - 80); } for (let i = 1; i < 13; i++) { g.fillStyle = i % 5 ? '#ffffff1a' : '#ffffff4d'; g.fillRect(40, i * 80 - 1, w - 80, 2); } g.strokeStyle = '#ffffff80'; g.lineWidth = 3; g.beginPath(); g.roundRect(40, 40, w - 80, h - 80, 20); g.stroke(); for (let i = 1; i < 160; i++) { const l = i % 10 ? i % 5 ? 8 : 14 : 22; g.fillStyle = '#ffffff99'; g.fillRect(40 + i * 10, h - 40 - l, 1.5, l); } for (let i = 1; i < 16; i++) txt(g, String(i), 40 + i * 100, h - 78, 19, '#ffffffcc', 500, 'center'); }
{ const top = new THREE.Mesh(face(5.18, 3.18, 0.14), matMat); top.rotation.x = -PI / 2; top.position.y = 0.0605; top.receiveShadow = true; const base = mesh(slab(5.2, 3.2, 0.06, 0.15, 0.015), matSide, 0, 0.03); base.rotation.x = -PI / 2; const m = new THREE.Group(); m.add(base, top); m.position.set(0.28, 0, 0.12); world.add(m); }
const Y = 0.061;
/* the laptop */
const alu = std('#cfd6d8', 0.38, 0.75), bezel = std('#15191a', 0.35, 0.3), LAP = sheet(1440, 900), deck = sheet(1160, 760);
{ const { g } = deck; g.fillStyle = '#cfd6d8'; g.fillRect(0, 0, 1160, 760); box(g, 60, 40, 1040, 400, 18, '#b6bfc2'); [14, 14, 13, 12].forEach((n, r) => { const w = (1020 - (n - 1) * 8) / n; for (let i = 0; i < n; i++) box(g, 70 + i * (w + 8), 50 + r * 78, w, 70, 9, '#20272a'); }); [90, 90, 90, 470, 90, 90].reduce((x, w) => { box(g, x, 362, w, 70, 9, '#20272a'); return x + w + 8; }, 70); box(g, 360, 480, 440, 250, 18, '#bcc5c8'); }
const deckMat = std('#fff', 0.5, 0.2); deckMat.map = deck.t; const lidMat = lit(LAP.t), keysTop = new THREE.Mesh(face(2.86, 1.87, 0.09), deckMat); keysTop.rotation.x = -PI / 2; keysTop.position.set(0, 0.0905, 0.95); keysTop.receiveShadow = true;
const body = mesh(slab(2.9, 1.9, 0.08, 0.1, 0.03), alu, 0, 0.05, 0.95); body.rotation.x = -PI / 2;
const lid = new THREE.Group(); lid.position.set(0, 0.09, 0.02); lid.rotation.x = -0.24; lid.add(mesh(slab(2.9, 1.88, 0.05, 0.1, 0.02), alu, 0, 0.94, -0.012), flat(face(2.86, 1.84, 0.085), bezel, 0.0136), flat(face(2.74, 1.7125, 0.03), lidMat, 0.0145)); lid.children[1].position.y = 0.94; lid.children[2].position.y = 0.955; const lidFace = lid.children[2];
const laptop = thing([body, keysTop, lid], [0.98, Y, -0.72, 0, -0.1, 0, 1]);
/* the phone on its stand */
const PH = sheet(narrow.matches ? 540 : 720, narrow.matches ? 1170 : 1560), phoneMat = lit(PH.t), metal = std('#3f4a4c', 0.3, 0.8);
const slate = new THREE.Group(); slate.rotation.x = -0.2; slate.position.set(0, 1.1, 0.02); slate.add(mesh(slab(0.8, 1.7, 0.085, 0.125, 0.03), metal), flat(face(0.745, 1.614, 0.098), phoneMat, 0.0436), mesh(new THREE.RoundedBoxGeometry(0.016, 0.2, 0.034, 2, 0.007), metal, 0.402, 0.3)); const phoneFace = slate.children[1];
const arm = mesh(new THREE.RoundedBoxGeometry(0.34, 1.0, 0.05, 3, 0.02), alu, 0, 0.55, -0.16), foot = mesh(new THREE.RoundedBoxGeometry(0.62, 0.05, 0.62, 3, 0.02), alu, 0, 0.026, -0.08); arm.rotation.x = -0.2;
const phone = thing([slate, arm, foot], [-1.5, Y, 0.2, 0, 0.3, 0, 1]);

/* the cable: a tube that is bent anew on every frame */
const amber = std('#ffb224', 0.45), plugM = std('#eef2f2', 0.35, 0.1), tipM = std('#b9c2c4', 0.3, 0.9), SEG = 90, RAD = 10, cableR = 0.03;
const cable = (() => { const n = (SEG + 1) * RAD, idx = []; for (let i = 0; i < SEG; i++) for (let j = 0; j < RAD; j++) { const a = i * RAD + j, b = i * RAD + (j + 1) % RAD; idx.push(a, b, a + RAD, b, b + RAD, a + RAD); } const m = mesh(build(new Array(n * 3).fill(0), new Array(n * 3).fill(0), new Array(n * 2).fill(0), idx), amber); m.frustumCulled = false; world.add(m); return m; })();
const plug = () => { const g = new THREE.Group(); g.add(mesh(new THREE.RoundedBoxGeometry(0.13, 0.2, 0.075, 3, 0.025), plugM, 0, -0.13), mesh(new THREE.RoundedBoxGeometry(0.085, 0.08, 0.032, 2, 0.012), tipM, 0, 0.0)); world.add(g); return g; }, plugA = plug(), plugB = plug();
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0); let line = [];
function spline(p, n) { const o = [], at = i => p[min(max(i, 0), p.length - 1)]; for (let k = 0; k <= n; k++) { const u = k / n * (p.length - 1), i = min(floor(u), p.length - 2), f = u - i, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], q = m => 0.5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f * f * f); o.push(V(q('x'), max(q('y'), Y + cableR), q('z'))); } return o; }
let plugged = 1;
function bend(k) {
  plugged = mix(plugged, step === 'pc' || (step === 'connect' && demo.mode === 'app') ? 0 : 1, k); world.updateMatrixWorld(true);
  const e = plugged, out = V(0, -1, 0).transformDirection(slate.matrixWorld), port = slate.localToWorld(V(0, -0.87, 0)), pa = port.clone().addScaledVector(out, 0.22), free = V(-1.02, Y + 0.045, 1.42), fa = V(-0.8, Y + 0.04, 1.36), lp = laptop.g.localToWorld(V(-1.47, 0.05, 0.5)), lo = V(-1, 0, 0).transformDirection(laptop.g.matrixWorld);
  const lift = sin(e * PI) * 0.35, a = free.clone().lerp(port, e), b = fa.clone().lerp(pa, e); a.y += lift; b.y += lift;
  const lb = lp.clone().addScaledVector(lo, 0.22), mid = [V(-1.32, 0.1, 0.98).lerp(V(-0.62, 0.1, 1.2), 1 - e), V(-1.02, 0.1, 1.24).lerp(V(-0.55, 0.1, 0.9), 1 - e), V(-0.72, 0.1, 0.92).lerp(V(-0.68, 0.1, 0.5), 1 - e), V(-0.76, 0.1, 0.3).lerp(V(-0.86, 0.1, 0.2), 1 - e)];
  line = spline([b, ...mid, lb], SEG); const P = cable.geometry.attributes.position, N = cable.geometry.attributes.normal, n = V(0.3, 0.2, 1), T = V(), B = V();
  line.forEach((p, i) => { T.copy(line[min(i + 1, SEG)]).sub(line[max(i - 1, 0)]).normalize(); n.addScaledVector(T, -n.dot(T)).normalize(); B.crossVectors(T, n); for (let j = 0; j < RAD; j++) { const w = j / RAD * 2 * PI, c = cos(w), s = sin(w), x = n.x * c + B.x * s, y = n.y * c + B.y * s, z = n.z * c + B.z * s; P.setXYZ(i * RAD + j, p.x + x * cableR, p.y + y * cableR, p.z + z * cableR); N.setXYZ(i * RAD + j, x, y, z); } });
  P.needsUpdate = N.needsUpdate = true;
  plugA.position.copy(a); plugA.quaternion.setFromUnitVectors(UP, a.clone().sub(b).normalize()); plugB.position.copy(lp); plugB.quaternion.setFromUnitVectors(UP, lo.clone().multiplyScalar(-1));
}
/* the data: beads run through the cable, or through the air */
const beadM = new THREE.MeshBasicMaterial({ color: '#fff6dc' }), airM = std('#ffb224', 0.4), beads = [...Array(4)].map(() => { const m = mesh(new THREE.SphereGeometry(0.046, 20, 14), beadM); m.receiveShadow = false; world.add(m); return m; }), dots = [...Array(17)].map(() => { const m = mesh(new THREE.SphereGeometry(0.034, 18, 12), airM); m.receiveShadow = false; world.add(m); return m; });
const arch = u => V(mix(-1.5, 0.5, u), 2.02 + 0.52 * sin(u * PI), mix(0.2, -0.4, u));

/* windows, the card and what is carried */
function pane(w, h, s, r = 0.04) { const o = thing([mesh(slab(w, h, 0.03, r, 0.008), std('#dfe7e7', 0.5, 0.1)), flat(face(w - 0.004, h - 0.004, r), lit(s.t), 0.0156)], [0.6, 1.2, -0.3, 0, 0, 0, 0]); return Object.assign(o, { s, w, h }); }
const windows = [1, 4, 9].map((a, i) => { const p = pane(0.86, 1.5, sheet(516, 900), 0.05); p.app = a; p.i = i; p.lean = 0; return p; });
const card = pane(1.5, 0.72, sheet(1200, 576), 0.07);
const parcel = [0, 1, 2].map(i => { const s = sheet(256, 256), p = pane(0.42, 0.42, s, i ? 0.05 : 0.09); return p; });
function paintParcel() { parcel.forEach(({ s }, i) => { if (demo.kind === 'install') { s.g.fillStyle = '#e2662a'; s.g.fillRect(0, 0, 256, 256); ico(s.g, 'note', 128, 128, 140, '#fff'); } else { s.g.fillStyle = '#fff'; s.g.fillRect(0, 0, 256, 256); land(s.g, 14, 14, 228, 228, i + 1, i); } s.t.needsUpdate = true; }); }
paint = paintParcel;
function drawWindow(w, t) { const { g, c } = w.s, k = c.width / 360; g.save(); g.scale(k, k); g.translate(0, 34); appPage(g, w.app, 360, c.height / k - 34, t); g.translate(0, -34); box(g, 0, 0, 360, 40, 0, '#fff'); txt(g, APPS[w.app][0], 16, 21, 17, '#10201f', 500); g.strokeStyle = '#4d6361'; g.lineWidth = 2; g.beginPath(); g.moveTo(330, 14); g.lineTo(343, 27); g.moveTo(343, 14); g.lineTo(330, 27); g.moveTo(296, 21); g.lineTo(309, 21); g.stroke(); g.restore(); w.s.t.needsUpdate = true; }
function drawCard(t) {
  const { g } = card.s, a = t - demo.at, call = demo.kind === 'call'; g.fillStyle = '#10201f'; g.fillRect(0, 0, 1200, 576); const btn = (x, w, s, c) => { box(g, x, 376, w, 136, 40, c); txt(g, s, x + w / 2, 446, 46, '#fff', 600, 'center'); };
  if (demo.kind === 'music') { round(g, 64, 64, 240, 240, 36, () => land(g, 64, 64, 240, 240, 1)); txt(g, 'Evening Coast', 352, 140, 60, '#fff', 600); txt(g, 'The Low Tides, on your phone', 352, 214, 38, '#b5c8c5', 400); if (!demo.done && !calm) demo.play += 1 / 60; box(g, 64, 372, 1072, 14, 7, '#ffffff2e'); box(g, 64, 372, 1072 * ((0.3 + demo.play * 0.012) % 1), 14, 7, '#fff'); dot(g, 600, 474, 58, '#fff'); if (demo.done) ico(g, 'play', 604, 474, 50, '#10201f'); else { box(g, 578, 448, 16, 52, 4, '#10201f'); box(g, 606, 448, 16, 52, 4, '#10201f'); } [[380, -1], [820, 1]].forEach(([x, d]) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - 20 * d, 448); g.lineTo(x + 18 * d, 474); g.lineTo(x - 20 * d, 500); g.fill(); g.fillRect(x + (d > 0 ? 18 : -26), 448, 8, 52); }); }
  else {
    dot(g, 140, 150, 74, call ? '#12934b' : '#0b8f80'); ico(g, call ? 'phone' : 'chat', 140, 150, 72, '#fff'); txt(g, 'Maya', 256, 118, 60, '#fff', 600);
    txt(g, call ? (demo.done ? `On the phone, 0:${String(floor(t - demo.doneAt) % 60).padStart(2, '0')}` : 'Incoming call from your phone') : 'Can you send me the map?', 256, 190, 42, '#b5c8c5', 400);
    if (call) { if (demo.done) btn(64, 1072, 'End call', '#cf3a35'); else { btn(64, 524, 'Decline', '#cf3a35'); btn(612, 524, 'Answer', '#12934b'); } }
    else { const s = 'On its way', n = demo.done || calm ? s.length : floor(clamp((a - 1.4) / 1.2) * s.length), sent = demo.done || a > 3.4; box(g, 64, 376, 800, 136, 40, '#ffffff1f'); txt(g, n ? s.slice(0, n) + (!sent && t % 1 < 0.5 ? '|' : '') : 'Reply', 112, 446, 46, n ? '#fff' : '#93a9a6', 400); btn(892, 244, sent ? 'Sent' : 'Send', sent ? '#12934b' : '#0b8f80'); }
  }
  card.s.t.needsUpdate = true;
}

/* ───────── light and dark */
function theme() {
  const dark = document.documentElement.dataset.theme !== 'light', f = ground.material; f.color.set(dark ? '#000' : '#123230'); f.opacity = dark ? 0.5 : 0.22; sky.intensity = dark ? 0.5 : 0.95; sky.groundColor.set(dark ? '#0c2a28' : '#a9d3cd'); sun.intensity = dark ? 1.9 : 2.4; scene.environmentIntensity = dark ? 0.45 : 0.6;
  matMat.color.set(dark ? '#8a9e9b' : '#93aaa6'); matSide.color.set(dark ? '#06564e' : '#07695f'); metal.color.set(dark ? '#7a8789' : '#3f4a4c');
}
theme(); new MutationObserver(theme).observe(document.documentElement, { attributeFilter: ['data-theme'] });

/* ───────── steps */
const VIEW = { hero: [0.44, 0.82, 0, 5.75, 3.0, -0.12, 0.34], connect: [0.36, 0.92, 0.1, 5.9, 3.2, -0.2, 0.42], mirror: [0.34, 0.98, 0, 5.4, 2.7, 0.02, 0.2], windows: [0.4, 1.05, 0, 5.4, 2.8, 0.06, 0.2], alerts: [0.42, 1.0, 0, 5.6, 2.8, -0.1, 0.24], files: [0.42, 1.05, 0, 5.7, 3.0, -0.14, 0.28], pc: [0.3, 1.05, 0, 5.4, 2.9, 0.14, 0.24] };
const spots = [[0.02, 1.02, 0.95, 0, 0.12, 0, 1], [0.98, 1.1, 1.05, 0, -0.04, 0, 1], [1.94, 1.04, 0.95, 0, -0.2, 0, 1]];
function poses(t) {
  const s = step, age = t - stepAt; phone.to = s === 'pc' ? [-2.5, Y, 0.2, 0, 0.8, 0, 0] : s === 'windows' ? [-1.62, Y, 0.1, 0, 0.34, 0, 1] : [-1.5, Y, 0.2 + (s === 'alerts' && t - demo.at < 0.7 && !calm && demo.kind !== 'music' ? 0.012 * sin(t * 70) : 0), 0, 0.3, 0, 1];
  windows.forEach((w, i) => { const show = s === 'windows' || (s === 'pc' && i !== 1); if (!show || (age < 0.25 + i * 0.2 && !calm)) { w.to = [0.95, 1.05, -0.5, 0, -0.1, 0, 0]; return; } const p = w.moved && s === 'windows' ? w.moved : s === 'pc' ? [i ? 2.02 : -0.2, 0.98, 0.9, 0, i ? -0.22 : 0.16, 0, 0.92] : spots[i], held = drag?.w === w; w.lean *= 0.9; w.to = [p[0], p[1] + (held || calm ? 0 : 0.012 * sin(t * 1.3 + i * 2)), p[2] + (held ? 0.1 : 0), 0, p[4] + clamp(w.lean * 0.6, -0.35, 0.35), 0, p[6]]; });
  card.to = s === 'alerts' && (age > 0.3 || calm) ? [0.95, 1.2, 0.55, 0, -0.1, 0, 1.12] : [0.95, 1.05, -0.5, 0, -0.1, 0, 0];
  parcel.forEach((p, i) => { const ins = demo.kind === 'install', u = clamp((part(t) * 1.25 - i * 0.12)), e = u * u * (3 - 2 * u), q = arch(ins ? 1 - e : e), on = s === 'files' && !calm && (!ins || !i) && u > 0.01 && u < 0.99; p.to = [q.x, q.y - 0.35 - 0.35 * (1 - sin(e * PI)), q.z + 0.55, 0, 0.35 * cos(t * 1.6 + i), 0.12 * sin(t * 2 + i), on ? 1 : 0]; });
}

/* ───────── pointer */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), mouse = { x: 0, y: 0 }; let drag = null;
function aim(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(ndc, cam); }
const onPlane = z => { const { origin: o, direction: d } = ray.ray, k = (z - o.z) / d.z; return [o.x + d.x * k, o.y + d.y * k]; };
const targets = () => step === 'windows' ? windows.map(w => [w.g, w]) : step === 'alerts' ? [[card.g, card]] : step === 'mirror' ? [[phoneFace, 'phone'], [lidFace, 'lap']] : step === 'hero' || step === 'connect' ? [[cable, 'cable'], [plugA, 'cable'], [plugB, 'cable']] : [];
function pick() { let best = null; cable.geometry.boundingSphere = null; for (const [g, o] of targets()) { const h = ray.intersectObject(g, true)[0]; if (h && (!best || h.distance < best.h.distance)) best = { o, h }; } return best; }
function tapAt(x, y, t) {
  let hit = -1; if (ui.open >= 0) { ui.open = -1; ui.tap = [x, y, t]; return; } for (let i = 0; i < 12; i++) { const [a, b] = spot(i); if (hypot(a - x, b - y) < 46) { hit = i + 2; ui.tap = [a, b, t]; } } [0, 1, 4, 9].forEach((a, k) => { if (hypot(63 + k * 78 - x, 716 - y) < 42) { hit = a; ui.tap = [63 + k * 78, 716, t]; } });
  if (hit < 0) ui.tap = [x, y, t]; else { ui.open = hit; ui.at = t + 0.12; }
}
canvas.addEventListener('pointerdown', e => {
  aim(e); const p = pick(); if (!p) return; const t = now();
  if (p.o === 'cable') { if (step === 'connect') { demo.touched = true; act(demo.mode === 'adb' ? 'app' : 'adb'); } return; }
  if (p.o === 'phone' || p.o === 'lap') { let x = p.h.uv.x * 360, y = (1 - p.h.uv.y) * 780; if (p.o === 'lap') { const [a, b, w, h] = MIRROR; x = (p.h.uv.x * 1440 - a) / w * 360; y = ((1 - p.h.uv.y) * 900 - b) / h * 780; if (x < 0 || y < 0 || x > 360 || y > 780) return; } ui.touched = true; tapAt(x, y, t); return; }
  if (p.o === card) { demo.touched = true; demo.done = demo.kind === 'music' ? !demo.done : demo.kind === 'call' && !demo.done && p.h.uv?.x < 0.5 ? (act('message'), false) : !(demo.kind === 'call' && demo.done); demo.doneAt = t; return; }
  const [x, y] = onPlane(p.o.at[2]); drag = { w: p.o, dx: p.o.at[0] - x, dy: p.o.at[1] - y, z: min(max(...windows.map(w => (w.moved || w.to)[2])) + 0.06, 1.35) }; canvas.setPointerCapture(e.pointerId);
});
addEventListener('pointermove', e => {
  mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1;
  if (drag) { aim(e); const [x, y] = onPlane(drag.z), w = drag.w, nx = clamp(x + drag.dx, -1.3, 2.4), ny = clamp(y + drag.dy, 0.85, 1.9); w.lean += clamp((nx - (w.moved || w.at)[0]) * 3, -0.3, 0.3); w.moved = [nx, ny, drag.z, 0, 0, 0, 1]; }
  else if (e.target === canvas && e.pointerType === 'mouse') { aim(e); const p = pick(); canvas.style.cursor = p && !(p.o === 'cable' && step === 'hero') ? (step === 'windows' ? 'grab' : 'pointer') : ''; }
}, { passive: true });
const drop = () => { drag = null; }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
canvas.addEventListener('touchstart', e => { if (step !== 'windows') return; aim(e.touches[0]); if (pick()) e.preventDefault(); }, { passive: false });

/* ───────── camera and frames */
let W = 1, H = 1; const room = { w: 1, x: 0 }, view = [...VIEW.hero];
function size() { W = holder.clientWidth; H = holder.clientHeight; renderer.setPixelRatio(min(devicePixelRatio, narrow.matches ? 2 : 1.75)); renderer.setSize(W, H, false); canvas.style.width = canvas.style.height = '100%'; cam.aspect = W / H;
  /* the part of the page that belongs to the scene, see --pad and --scene in home.css */
  const pad = max(40, (W - 1400) / 2), small = narrow.matches; room.w = small ? W * 0.92 : (W - pad * 2) * 0.56; room.x = small ? W / 2 : W - pad - room.w / 2; onScroll(); }
new ResizeObserver(size).observe(holder);
function camera(k) {
  VIEW[step].forEach((v, i) => { view[i] = mix(view[i], v, k); }); const [x, y, z, w, h, yaw, pitch] = view, small = narrow.matches, tan = Math.tan(cam.fov * PI / 360), d = max(w / (room.w / W) / (2 * tan * cam.aspect), h / (small ? 0.78 : 0.8) / (2 * tan)), a = yaw + (small || calm ? 0 : mouse.x * 0.05), b = pitch + (small || calm ? 0 : mouse.y * 0.025);
  cam.position.set(x + d * sin(a) * cos(b), y + d * sin(b), z + d * cos(a) * cos(b)); cam.lookAt(x, y, z); cam.setViewOffset(W, H, W / 2 - room.x, small ? -H * 0.04 : -H * 0.02, W, H); cam.updateProjectionMatrix();
}
let last = now(), visible = true, ready = false, seen = '', keyP = '', keyL = '', autoAt = 0, autoN = 0;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
const AUTO = { connect: [['app', 'adb'], 3.6], alerts: [['call', 'music', 'message'], 5.4], files: [['photos', 'install'], 4.6] }, TOUR = [9, 4, 13, 1];
function frame() {
  requestAnimationFrame(frame); if (!visible || !ready || document.hidden) { last = now(); return; }
  const t = now(), dt = min(t - last, 0.05); last = t; const k = calm ? 1 : 1 - exp(-dt * 5.5);
  if (seen !== step) { seen = step; autoN = 0; autoAt = t + (AUTO[step]?.[1] || 1.4); ui.open = -1; }
  if (AUTO[step] && !demo.touched && !calm && t > autoAt) { const [l, gap] = AUTO[step]; act(l[autoN++ % l.length]); autoAt = t + gap; }
  if (step === 'mirror' && !ui.touched && !calm && t > autoAt) { const n = autoN++; if (n % 2) tapAt(180, 760, t); else { const a = TOUR[n / 2 % 4], s = a > 1 ? spot(a - 2) : [141, 716]; tapAt(s[0], s[1], t); } autoAt = t + (n % 2 ? 1.1 : 2.6); }
  poses(t); for (const o of things) { const f = drag?.w === o ? 1 - exp(-dt * 24) : parcel.includes(o) ? 1 - exp(-dt * 16) : k; o.to.forEach((v, i) => { o.at[i] = mix(o.at[i], v, calm ? 1 : f); }); const a = o.at; o.g.position.set(a[0], a[1], a[2]); o.g.rotation.set(a[3], a[4], a[5]); o.g.scale.setScalar(max(a[6], 0.0001)); o.g.visible = a[6] > 0.01; }
  bend(calm ? 1 : 1 - exp(-dt * 5)); const wired = clamp((plugged - 0.9) * 10), air = step === 'connect' ? clamp(1 - plugged * 3) : 0, back = step === 'files' && demo.kind === 'install';
  beads.forEach((b, i) => { let u = calm ? (i + 0.5) / 4 : (t * 0.2 + i / 4) % 1; if (back) u = 1 - u; const q = line[floor(u * SEG)]; b.position.copy(q); b.scale.setScalar(max(0.0001, wired * min(1, u * 14, (1 - u) * 14))); b.visible = wired > 0.02; });
  dots.forEach((b, i) => { const u = i / 16, wave = calm ? 0.6 : max(0, cos((u - t * 0.55) * 2 * PI * 1.5)) ** 3; b.position.copy(arch(u)); b.scale.setScalar(max(0.0001, air * (0.55 + 1.1 * wave))); b.visible = air > 0.02; });
  const busy = step === 'mirror' ? (ui.open === 4 || t - ui.at < 0.5 || t - ui.tap[2] < 0.7) : step === 'files' ? t - demo.at < 3.6 : step === 'alerts' && t - demo.at < 0.6, key = [step, demo.kind, demo.mode, time(), ui.open, busy ? t : ''].join();
  if (key !== keyP) { keyP = key; const { g, w } = PH; g.save(); g.scale(w / 360, w / 360); phoneUI(g, t); g.restore(); PH.t.needsUpdate = true; laptopScreen(t); }
  if (step === 'alerts') drawCard(t); if (step === 'windows' && t - keyL > 0.25) { keyL = t; drawWindow(windows[1], t); }
  camera(calm ? 1 : 1 - exp(-dt * 3.5)); renderer.render(scene, cam);
}
const wallLap = sheet(1440, 900), wallPhone = sheet(720, 1560), logo = new Image(); logo.src = LOGO;
Promise.all([logo.decode().catch(() => {}), document.fonts?.load('600 20px "Instrument Sans"').catch(() => {}), document.fonts?.load('400 20px "Instrument Sans"').catch(() => {})]).then(() => { land(wallLap.g, 0, 0, 1440, 900, 0); land(wallPhone.g, 0, 0, 720, 1560, 0, 0.6); windows.forEach(w => drawWindow(w, 0)); paintParcel(); keyL = 0; ready = true; size(); });
requestAnimationFrame(frame);
})();
