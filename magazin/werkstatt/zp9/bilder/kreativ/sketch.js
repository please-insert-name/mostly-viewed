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
// KREATIV: Drahtgitter-Landschaft aus Knoten, von links laufen geordnete Signalbahnen ein und verformen sie
const NX = 54, NJ = 34;                // Knoten in x und Tiefe
const lanes = []; for (let k = 0; k < 9; k++) lanes.push({ j: 0.2 + k * 0.075 + 0.0, ph: k * 0.7, amp: 1 });
function height(u, v) {                 // u: -1..1, v: 0 (hinten)..1 (vorn)
  const ramp = sm(-0.7, 0.35, u);
  let z = 0;
  for (const L of lanes) {
    const d = (v - L.j) / 0.055;
    z += Math.exp(-d * d) * ramp * (Math.sin(u * 9 + L.ph) * 0.55 + 0.9) * (0.4 + 0.6 * sm(-0.2, 0.7, u));
  }
  const base = vn(u * 2.2 + 5, v * 3.1) * 0.12 + vn(u * 5, v * 6) * 0.04;
  return z * 1 + base * (0.4 + ramp);
}
const HOR = 250, FRONT = 1420;
function proj(u, v, z) {
  const d = Math.pow(v, 1.15);
  const sc = lerp(0.42, 1.18, d);
  const x = W / 2 + u * 1050 * sc * 1.05;
  const y = lerp(HOR, FRONT, d) - z * 150 * sc;
  return [x, y];
}
const rows = [];
for (let j = 0; j < NJ; j++) {
  const v = j / (NJ - 1), row = [];
  for (let i = 0; i < NX; i++) {
    const u = -1.25 + 2.5 * i / (NX - 1);
    const z = height(u, v);
    const [x, y] = proj(u, v, z); row.push({ x, y, u, v, z });
  }
  rows.push(row);
}
const fadeV = y => 1 - sm(1150, 1560, y);
// Zeilen von hinten nach vorn: Flächen verdecken, damit es ein Drahtgitter mit Tiefe wird
for (let j = 0; j < NJ; j++) {
  const row = rows[j], v = row[0].v;
  g.beginPath(); g.moveTo(row[0].x, row[0].y);
  for (const p of row) g.lineTo(p.x, p.y);
  g.lineTo(row[NX - 1].x, 2000); g.lineTo(row[0].x, 2000); g.closePath();
  g.fillStyle = BG; g.fill();
  // Querlinien (Zeile)
  for (let i = 1; i < NX; i++) {
    const a = row[i - 1], b = row[i], hot = Math.max(a.z, b.z);
    const col = hot > 0.45 ? PAPER : GREY;
    g.strokeStyle = rgba(col, (0.35 + 0.6 * v) * fadeV(a.y) * (hot > 0.45 ? 0.9 : 1));
    g.lineWidth = 1.5 + v * 1.4; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  }
  // Tiefenlinien zur vorherigen (hinteren) Zeile
  if (j > 0) {
    const pr = rows[j - 1];
    for (let i = 0; i < NX; i++) {
      const a = pr[i], b = row[i], hot = Math.max(a.z, b.z);
      g.strokeStyle = rgba(hot > 0.6 ? VIOLET : GREY, (0.3 + 0.5 * v) * fadeV(b.y) * (hot > 0.6 ? 1.4 : 0.9));
      g.lineWidth = 1.4 + v * 1.0; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    }
  }
  // Knotenpunkte
  for (let i = 0; i < NX; i += 1) {
    const p = row[i]; if (p.x < -10 || p.x > W + 10) continue;
    g.fillStyle = rgba(PAPER, (0.25 + 0.65 * v) * fadeV(p.y) * (p.z > 0.5 ? 1 : 0.7));
    g.beginPath(); g.arc(p.x, p.y, 1.6 + 1.4 * v, 0, 7); g.fill();
  }
  // Signalbahnen auf der Oberfläche (orange), sobald diese Zeile eine Bahn trägt
  for (const L of lanes) {
    if (Math.abs(j / (NJ - 1) - L.j) < 0.5 / (NJ - 1)) {
      // feine, dichte Auswertung der Bahn
      const pts = [];
      for (let s = 0; s <= 520; s++) { const u = -1.25 + 2.5 * s / 520, z = height(u, L.j); pts.push(proj(u, L.j, z).concat(u)); }
      g.strokeStyle = rgba(ORANGE, 1); g.lineWidth = 2.6 + 2.2 * L.j;
      g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.lineTo(pts[520][0], pts[520][1]); g.stroke();
    }
  }
}
// Bahn-Fronten: Impulse (kurze helle Striche) auf den Bahnen
for (const L of lanes) for (let q = 0; q < 6; q++) {
  const u0 = -1.3 + q * 0.34 + (L.ph % 0.3);
  if (u0 > 0.8 || u0 < -1.2) continue;
  g.strokeStyle = rgba(PAPER, 0.95); g.lineWidth = 3.4 + 2 * L.j; g.beginPath();
  for (let s = 0; s <= 8; s++) { const u = u0 + s * 0.012, p = proj(u, L.j, height(u, L.j)); s ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }
  g.stroke();
}
// untere 45 % ruhig: weicher Verlauf ins Dunkel
const fg = g.createLinearGradient(0, 1350, 0, 1650); fg.addColorStop(0, rgba(BG, 0)); fg.addColorStop(1, rgba(BG, 1));
g.fillStyle = fg; g.fillRect(0, 1350, W, 300); g.fillStyle = BG; g.fillRect(0, 1650, W, H - 1650);
window.fertig = true;
