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
// COVER: strenge Maschinenlinien, eine einzige Linie von Hand
const CY = H * 0.46;
const prof = x => { const t = x / W; return 0.55 + 0.45 * Math.cos((t - 0.46) * Math.PI * 1.5); };
const half = x => 520 * prof(x) * (0.8 + 0.2 * Math.cos(x * 0.011));
// vertikale Linien im exakten Raster
const STEP = 9;
for (let x = 6; x < W; x += STEP) {
  const k = Math.round(x / STEP);
  const hh = half(x) * (k % 7 === 0 ? 1 : k % 3 === 0 ? 0.86 : 0.7);
  const c = k % 11 === 0 ? VIOLET : (k % 5 === 0 ? PAPER : GREY);
  const a = c === PAPER ? 0.95 : c === VIOLET ? 1 : 0.85;
  const y0 = CY - hh, y1 = CY + hh;
  const gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(0.28, rgba(c, a)); gr.addColorStop(0.72, rgba(c, a)); gr.addColorStop(1, rgba(c, 0));
  g.strokeStyle = gr; g.lineWidth = c === GREY ? 1.6 : 2.2; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke();
}
// waagerechte Schar, auf die Linse begrenzt
for (let y = CY - 540; y <= CY + 540; y += 18) {
  const r = (y - CY) / 540, k = Math.round((y - CY) / 18);
  const xh = W * 0.5 * (1 - Math.pow(Math.abs(r), 1.6)) * 1.08;
  const c = k % 6 === 0 ? PAPER : GREY, al = (c === PAPER ? 0.7 : 0.45) * (1 - Math.abs(r) * 0.5);
  const gr = g.createLinearGradient(W / 2 - xh, 0, W / 2 + xh, 0);
  gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(0.25, rgba(c, al)); gr.addColorStop(0.75, rgba(c, al)); gr.addColorStop(1, rgba(c, 0));
  g.strokeStyle = gr; g.lineWidth = 1.5; g.beginPath(); g.moveTo(W / 2 - xh, y); g.lineTo(W / 2 + xh, y); g.stroke();
}
// zwei feine diagonale Scharen, maschinell
for (const ang of [-0.5, 0.5]) {
  for (let i = -40; i < 40; i++) {
    const cx = W * 0.5 + i * 46, len = 240 * prof(cx);
    if (len < 40) continue;
    const dx = Math.cos(ang) * len, dy = Math.sin(ang) * len;
    const gr = g.createLinearGradient(cx - dx, CY - dy, cx + dx, CY + dy);
    gr.addColorStop(0, rgba(VIOLET, 0)); gr.addColorStop(0.5, rgba(VIOLET, 0.22)); gr.addColorStop(1, rgba(VIOLET, 0));
    g.strokeStyle = gr; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - dx, CY - dy); g.lineTo(cx + dx, CY + dy); g.stroke();
  }
}
// EINE Linie von Hand: zittrig, eigenwillig
const way = [[-60, 1700], [260, 1640], [520, 1500], [700, 1580], [900, 1350], [980, 1130], [1100, 1010], [1260, 1070], [1230, 1230], [1070, 1250], [1010, 1120], [1180, 1000], [1450, 1140], [1380, 1400], [1600, 1560], [1900, 1300], [2160, 1180]];
function cr(p0, p1, p2, p3, t) { const t2 = t * t, t3 = t2 * t; return [0, 1].map(i => 0.5 * ((2 * p1[i]) + (-p0[i] + p2[i]) * t + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 + (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3)); }
const pts = [];
const ext = [way[0], ...way, way[way.length - 1]];
for (let i = 1; i < ext.length - 2; i++) for (let s = 0; s < 40; s++) pts.push(cr(ext[i - 1], ext[i], ext[i + 1], ext[i + 2], s / 40));
const hand = pts.map((p, i) => [p[0] + vn(i * 0.06, 3) * 30 + vn(i * 0.5, 8) * 5, p[1] + vn(i * 0.06, 9) * 30 + vn(i * 0.5, 12) * 5]);
function strokeHand(col, wBase, wVar, alpha) {
  for (let i = 1; i < hand.length; i++) {
    const w = wBase + wVar * (0.5 + 0.5 * vn(i * 0.05, 40)) + (i % 53 < 4 ? 1.2 : 0);
    g.strokeStyle = rgba(col, alpha); g.lineWidth = w;
    g.beginPath(); g.moveTo(hand[i - 1][0], hand[i - 1][1]); g.lineTo(hand[i][0], hand[i][1]); g.stroke();
  }
}
strokeHand(BG, 9, 2, 0.55);   // Freistellung gegen das Raster
strokeHand(ORANGE, 3.6, 2.8, 1);
// kleiner Tintenfleck am Ansatz und Absetzer
g.fillStyle = ORANGE; g.beginPath(); g.arc(hand[0][0] + 80, hand[0][1], 0, 0, 7); g.fill();
const le = hand[hand.length - 1];
window.fertig = true;
