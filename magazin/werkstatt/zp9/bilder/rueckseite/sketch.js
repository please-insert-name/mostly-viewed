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
// RUECKSEITE: ein Plotter hoert auf – Linien duennen nach oben aus und loesen sich in Punkte auf
const TOP = 1500, BOT = H + 20, N = 118;
for (let i = 0; i < N; i++) {
  const t = i / (N - 1);                         // 0 oben, 1 unten
  const y0 = lerp(TOP, BOT, Math.pow(t, 0.8));
  const dens = Math.pow(t, 1.15);               // Wahrscheinlichkeit, dass ein Stueck gezeichnet wird
  const col = i % 9 === 0 ? VIOLET : (i % 4 === 0 ? PAPER : GREY);
  const wgt = col === GREY ? 1.7 : 2.3;
  const amp = 40 + 160 * (1 - t) * 0.6;
  let draw = true, run = 0;
  for (let x = -10; x <= W + 10; x += 5) {
    const y = y0 + vn(x * 0.0032 + 2, i * 0.045) * amp * (0.6 + t) + Math.sin(x * 0.004 + i * 0.07) * 24;
    run -= 5;
    if (run <= 0) {   // neuer Abschnitt: laenger bei hoher Dichte, mit Luecken die nach oben zunehmen
      const keep = R() < clamp(dens * 1.25 - 0.1 + 0.35 * sm(0.2, 0.7, vn(x * 0.002, i * 0.3 + 9) * 0.5 + 0.5), 0, 1);
      draw = keep; run = keep ? rnd(60, 80 + 700 * dens) : rnd(40, 90 + 220 * (1 - dens));
    }
    const y2 = y0 + vn((x + 5) * 0.0032 + 2, i * 0.045) * amp * (0.6 + t) + Math.sin((x + 5) * 0.004 + i * 0.07) * 24;
    if (draw) {
      const a = clamp(0.25 + 0.85 * dens, 0, 1) * (col === GREY ? 0.9 : 1);
      g.strokeStyle = rgba(col, a); g.lineWidth = wgt * (0.7 + 0.3 * dens);
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5.4, y2); g.stroke();
    } else if (R() < 0.03 * (1 - dens) + 0.01) {   // Staub: einzelne Punkte, Tintentropfen
      g.fillStyle = rgba(col === GREY ? PAPER : col, 0.5 + 0.4 * R()); g.beginPath(); g.arc(x, y, 1.4 + R() * 1.6, 0, 7); g.fill();
    }
  }
}
// die letzte, noch laufende Linie in Orange: bricht mitten im Blatt ab, Stift steht
const oy = 2260, ex = 1290;
const oy2 = x => oy + vn(x * 0.0032 + 2, 77) * 70 + Math.sin(x * 0.006) * 28;
g.strokeStyle = ORANGE; g.lineWidth = 3.4; g.beginPath();
for (let x = -10; x <= ex; x += 4) x < 0 ? g.moveTo(x, oy2(x)) : g.lineTo(x, oy2(x)); g.stroke();
g.fillStyle = BG; g.strokeStyle = ORANGE; g.lineWidth = 2.4; g.beginPath(); g.arc(ex, oy2(ex), 9, 0, 7); g.fill(); g.stroke();
g.fillStyle = ORANGE; g.beginPath(); g.arc(ex, oy2(ex), 3.2, 0, 7); g.fill();
// oberer Bereich 55 % bleibt ruhig: weiche Ausblendung
const fg = g.createLinearGradient(0, 1400, 0, 1700); fg.addColorStop(0, rgba(BG, 1)); fg.addColorStop(1, rgba(BG, 0));
g.fillStyle = fg; g.fillRect(0, 1400, W, 300);
g.fillStyle = BG; g.fillRect(0, 0, W, 1400);
window.fertig = true;
