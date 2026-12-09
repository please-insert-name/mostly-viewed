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
// KUENSTLER v2: Raster identischer Striche bis ca. 55 %, grosse orange Ausnahme, weit ausgreifende Stoerung
const CELL = 60, COLS = Math.ceil(W / CELL) + 1, ROWS = 28, X0 = 30, Y0 = 60;
const hx = 1230, hy = 800, HOLE = 270, SIG = 620;
function tick(x, y, ang, len, col, a, w) {
  const dx = Math.cos(ang) * len / 2, dy = Math.sin(ang) * len / 2;
  g.strokeStyle = rgba(col, a); g.lineWidth = w; g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x + dx, y + dy); g.stroke();
}
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  const x = X0 + c * CELL, y = Y0 + r * CELL;
  const fade = 1 - sm(1450, 1650, y), top = 0.55 + 0.45 * sm(0, 200, y);
  const d = Math.hypot(x - hx, y - hy);
  if (d < HOLE || fade < 0.02) continue;
  let ang = Math.PI / 2;
  const infl = Math.exp(-Math.pow((d - HOLE) / (SIG * 0.55), 2));
  const tang = Math.atan2(y - hy, x - hx) + Math.PI / 2;
  const da = ((tang - ang + Math.PI * 1.5) % Math.PI) - Math.PI / 2;
  ang += da * infl;
  const diag = (c - r) % 13 === 0;
  const near = infl > 0.15;
  const col = diag ? VIOLET : PAPER;
  const len = 40 + 14 * infl;                       // nahe der Lücke werden Zeichen leicht länger
  tick(x, y, ang, len, col, (diag ? 1 : 0.92) * fade * top, diag ? 5 : 4.2);
}
function hand(pts, wfun, col) {
  for (let i = 1; i < pts.length; i++) {
    g.strokeStyle = col; g.lineWidth = wfun(i / pts.length); g.beginPath(); g.moveTo(pts[i - 1][0], pts[i - 1][1]); g.lineTo(pts[i][0], pts[i][1]); g.stroke();
  }
}
function stroke(cx, cy, ang, len, seed, n) {
  const P = [];
  for (let s = 0; s <= n; s++) { const t = s / n; P.push([cx + Math.cos(ang) * (t - 0.5) * len + vn(t * 3, seed) * 40, cy + Math.sin(ang) * (t - 0.5) * len + vn(t * 3, seed + 5) * 40]); }
  return P;
}
const A = 0.55;
// freistellender Schatten, dann die Ausnahme: breiter Hauptstrich mit Stiftdruck, Querstrich, kleiner Haken
hand(stroke(hx, hy, A, 480, 1, 90), t => 44, rgba(BG, 1));
hand(stroke(hx, hy, A, 480, 1, 90), t => 22 + 14 * Math.sin(t * Math.PI) + 4 * vn(t * 9, 2), ORANGE);
hand(stroke(hx + 20, hy - 40, A + 1.25, 300, 8, 70), t => 12 + 8 * Math.sin(t * Math.PI), ORANGE);
hand(stroke(hx - 150, hy + 90, A - 0.9, 130, 14, 30), t => 9 + 5 * Math.sin(t * Math.PI), ORANGE);
// gepunktete Ringe, die die Reichweite der Stoerung zeigen
for (let k = 0; k < 3; k++) {
  g.strokeStyle = rgba(ORANGE, 0.9 - k * 0.25); g.lineWidth = 4.5 - k; g.setLineDash([4 + k * 2, 22 + k * 8]);
  g.beginPath(); g.arc(hx, hy, HOLE - 22 + k * 0 + (k === 0 ? 0 : k * 130), 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
}
window.fertig = true;
