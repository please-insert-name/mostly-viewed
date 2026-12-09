const W = 2100, H = 2970;
const BG = '#0B0B10', PAPER = '#F4F0E6', ORANGE = '#FF8A1F', VIOLET = '#6A3DFF', GREY = '#6E6A63';
const cv = document.getElementById('c'), g = cv.getContext('2d');
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = mulberry32(90210);
const rnd = (a, b) => a + (b - a) * R();
const gauss = () => { let u = 0; for (let i = 0; i < 6; i++) u += R(); return (u - 3) / Math.sqrt(0.5); };
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const NS = (() => { const T = []; for (let i = 0; i < 256 * 256; i++) T.push(R()); return T; })();
function vn(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const h = (a, b) => NS[((a & 255) << 8) | (b & 255)]; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v) * 2 - 1; }
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; }
g.fillStyle = BG; g.fillRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
// COVER v2: dichtes Maschinenraster ueber die volle Breite, eine Handlinie stoert es
const Y0 = 891, Y1 = 1841, CY = (Y0 + Y1) / 2;
// Handlinie zuerst berechnen (das Raster weicht ihr aus)
const way = [[-80, 1780], [260, 1700], [520, 1560], [700, 1640], [880, 1420], [950, 1130], [1050, 880], [1230, 740], [1380, 860], [1330, 1060], [1160, 1130], [1120, 960], [1330, 950], [1500, 1250], [1450, 1620], [1650, 1940], [1860, 1700], [1960, 1380], [2180, 1250]];
function cr(p0, p1, p2, p3, t) { const t2 = t * t, t3 = t2 * t; return [0, 1].map(i => 0.5 * ((2 * p1[i]) + (-p0[i] + p2[i]) * t + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 + (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3)); }
const ext = [way[0], ...way, way[way.length - 1]], pts = [];
for (let i = 1; i < ext.length - 2; i++) for (let s = 0; s < 40; s++) pts.push(cr(ext[i - 1], ext[i], ext[i + 1], ext[i + 2], s / 40));
const hand = pts.map((p, i) => [p[0] + vn(i * 0.05, 3) * 26 + vn(i * 0.45, 8) * 5, p[1] + vn(i * 0.05, 9) * 26 + vn(i * 0.45, 12) * 5]);
const RAD = 62, CUT = 17;
function warp(x, y) {   // Rasterpunkt -> verschobener Punkt oder null (Abbruch)
  let best = 1e9, bx = 0, by = 0;
  for (let i = 0; i < hand.length; i += 2) { const dx = x - hand[i][0], dy = y - hand[i][1], d = dx * dx + dy * dy; if (d < best) { best = d; bx = dx; by = dy; } }
  const d = Math.sqrt(best); if (d >= RAD) return [x, y];
  if (d < CUT) return null;
  const k = (RAD - d) / d * 0.3; return [x + bx * k, y + by * k];
}
function mline(pt, col, a, w, fadeAxis) {   // pt(t) -> [x,y], t 0..1 ; Enden laufen aus
  let open = false, last = null;
  for (let s = 0; s <= 160; s++) {
    const t = s / 160, e = sm(0, 0.12, t) * (1 - sm(0.88, 1, t));
    const p = pt(t), q = warp(p[0], p[1]);
    if (!q || e < 0.02) { open = false; continue; }
    g.strokeStyle = rgba(col, a * e); g.lineWidth = w;
    if (open) { g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(q[0], q[1]); g.stroke(); }
    open = true; last = q;
  }
}
// horizontale Schar (fein, grau/papier)
for (let y = Y0; y <= Y1; y += 20) {
  const k = Math.round((y - Y0) / 20), c = k % 5 === 0 ? PAPER : GREY;
  const edge = sm(Y0, Y0 + 90, y) * (1 - sm(Y1 - 90, Y1, y));
  mline(t => [-10 + t * (W + 20), y], c, (c === PAPER ? 0.8 : 0.6) * edge, c === PAPER ? 2 : 1.6);
}
// senkrechte Schar, dichtes Raster mit Akzenten
for (let x = 5; x < W; x += 10) {
  const k = Math.round(x / 10);
  const c = k % 9 === 4 ? VIOLET : (k % 2 === 0 ? PAPER : GREY);
  const a = c === VIOLET ? 1 : c === PAPER ? 0.95 : 0.8, w = c === VIOLET ? 3.2 : c === PAPER ? 2.4 : 2;
  const wob = 0.75 + 0.25 * Math.sin(k * 0.21);
  const ya = Y0 + (1 - wob) * 120, yb = Y1 - (1 - wob) * 120;
  mline(t => [x, lerp(ya, yb, t)], c, a, w);
}
// kraeftige violette Akzentlinien (dickere Bahnen)
for (let k = 0; k < 9; k++) { const x = 130 + k * 230 + (k % 2) * 20; mline(t => [x, lerp(Y0 + 40, Y1 - 40, t)], VIOLET, 1, 4.4); }
// Handlinie: Stiftdruck schwankt, Freistellung dahinter
for (let i = 1; i < hand.length; i++) {
  g.strokeStyle = rgba(BG, 0.7); g.lineWidth = 14; g.beginPath(); g.moveTo(hand[i - 1][0], hand[i - 1][1]); g.lineTo(hand[i][0], hand[i][1]); g.stroke();
}
for (let i = 1; i < hand.length; i++) {
  const press = 0.5 + 0.5 * Math.sin(i * 0.035) * Math.cos(i * 0.011 + 1) , w = 8 + 4 * press + vn(i * 0.3, 40) * 0.6;
  g.strokeStyle = ORANGE; g.lineWidth = w; g.beginPath(); g.moveTo(hand[i - 1][0], hand[i - 1][1]); g.lineTo(hand[i][0], hand[i][1]); g.stroke();
}
window.fertig = true;
