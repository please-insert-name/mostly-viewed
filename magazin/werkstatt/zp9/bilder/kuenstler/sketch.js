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
// KUENSTLER: Raster identischer Zeichen, eine Stelle weicht ab
const CELL = 60, COLS = Math.ceil(W / CELL) + 1, ROWS = 27, X0 = 30, Y0 = 150;
const hx = 1330, hy = 790;                         // die Ausnahme
function tick(x, y, ang, len, col, a, w) {
  const dx = Math.cos(ang) * len / 2, dy = Math.sin(ang) * len / 2;
  g.strokeStyle = rgba(col, a); g.lineWidth = w; g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x + dx, y + dy); g.stroke();
}
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  const x = X0 + c * CELL, y = Y0 + r * CELL;
  const fade = 1 - sm(1300, 1640, y), top = sm(40, 260, y);
  const d = Math.hypot(x - hx, y - hy);
  if (d < 118) continue;                              // leere Stelle um die Ausnahme
  let ang = Math.PI / 2;                             // alle gleich: senkrecht
  const infl = Math.exp(-Math.pow(d / 330, 2)) ;     // Ordnung beugt sich um die Lücke
  const tang = Math.atan2(y - hy, x - hx) + Math.PI / 2;
  let da = ((tang - ang + Math.PI * 1.5) % Math.PI) - Math.PI / 2;
  ang += da * infl;
  const diag = (c - r) % 13 === 0;
  const col = diag ? VIOLET : PAPER, al = (diag ? 1 : (infl > 0.1 ? 0.95 : 0.7)) * fade * (0.4 + 0.6 * top);
  if (al < 0.02) continue;
  tick(x, y, ang, 34, col, al, diag ? 3.6 : 3);
}
// die Ausnahme: orange, gedreht, von Hand gezogen (Strich + kleines Gekritzel)
function hand(pts, w, col) {
  g.strokeStyle = col; g.lineWidth = w; g.beginPath();
  pts.forEach((p, i) => { const jx = vn(i * 0.15, 3) * 5, jy = vn(i * 0.15, 7) * 5; i ? g.lineTo(p[0] + jx, p[1] + jy) : g.moveTo(p[0] + jx, p[1] + jy); }); g.stroke();
}
const A = 0.55;                                       // gedreht
const L = [];
for (let s = 0; s <= 40; s++) { const t = s / 40; L.push([hx + Math.cos(A) * (t - 0.5) * 190 + vn(t * 4, 1) * 10, hy + Math.sin(A) * (t - 0.5) * 190 + vn(t * 4, 2) * 10]); }
hand(L, 9, ORANGE);
const L2 = []; for (let s = 0; s <= 40; s++) { const t = s / 40; L2.push([hx + 8 + Math.cos(A + 1.2) * (t - 0.5) * 110, hy - 22 + Math.sin(A + 1.2) * (t - 0.5) * 110]); }
hand(L2, 4.5, ORANGE);
// Ring der abgelegten Zeichen: wenige gestrichelte Orange-Spuren, die zeigen, dass die Ordnung ihn umkreist
for (let k = 0; k < 3; k++) {
  const rr = 135 + k * 26; g.strokeStyle = rgba(ORANGE, 0.85 - k * 0.22); g.lineWidth = 2.6;
  g.setLineDash([2 + k * 2, 14 + k * 4]); g.beginPath(); g.arc(hx, hy, rr, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
}
window.fertig = true;
