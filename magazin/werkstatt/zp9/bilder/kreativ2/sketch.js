(function () {
// kreativ2: Mischpult aus Linien; eine Reihe Regler folgt einer orangen Kurve
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd0 = mulberry32(4242); const R = (a, b) => a + (b - a) * rnd0();
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const line = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const N = 24, X0 = 120, P = (W - 240) / (N - 1);
const T0 = 330, T1 = 960; // Fader-Bahn
const curve = x => (T0 + T1) / 2 + 250 * Math.sin(x * 0.0042 + 0.4) * Math.cos(x * 0.0011);
// Kanalstreifen
for (let i = 0; i < N; i++) {
  const x = X0 + i * P;
  ctx.strokeStyle = PAPER; ctx.globalAlpha = 0.14; ctx.lineWidth = 2; ctx.strokeRect(x - P * 0.42, 60, P * 0.84, H - 120);
  ctx.globalAlpha = 1;
}
const follows = i => i >= 4 && i <= 19;
for (let i = 0; i < N; i++) {
  const x = X0 + i * P, fo = follows(i);
  // Drehknoepfe in drei Reihen
  [150, 1100, 1230].forEach((y, row) => {
    const a = fo && row === 0 ? -2.3 + 4.6 * (0.5 + 0.5 * Math.sin(x * 0.0042 + 0.4)) : -2.3 + 4.6 * rnd0();
    const col = fo && row === 0 ? ORANGE : (rnd0() < 0.2 ? GREY : PAPER);
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.globalAlpha = col === GREY ? 0.9 : 0.85;
    ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.stroke();
    ctx.lineWidth = 5; ctx.globalAlpha = 1;
    line(x + Math.cos(a - Math.PI / 2) * 10, y + Math.sin(a - Math.PI / 2) * 10, x + Math.cos(a - Math.PI / 2) * 30, y + Math.sin(a - Math.PI / 2) * 30);
    // Skalenpunkte
    ctx.fillStyle = GREY;
    for (let k = 0; k < 9; k++) { const b = -2.3 + 4.6 * k / 8 - Math.PI / 2; ctx.beginPath(); ctx.arc(x + Math.cos(b) * 44, y + Math.sin(b) * 44, 2.2, 0, 7); ctx.fill(); }
  });
  // Fader-Bahn
  ctx.strokeStyle = GREY; ctx.lineWidth = 4; ctx.globalAlpha = 0.9; line(x, T0, x, T1);
  ctx.lineWidth = 2; for (let y = T0; y <= T1; y += 63) line(x - 14, y, x - 6, y);
  ctx.globalAlpha = 1;
  const y = fo ? curve(x) : R(T0 + 40, T1 - 40);
  ctx.fillStyle = BG; ctx.strokeStyle = fo ? ORANGE : PAPER; ctx.lineWidth = 5;
  if (fo) { ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 18; }
  ctx.fillRect(x - 24, y - 34, 48, 68); ctx.strokeRect(x - 24, y - 34, 48, 68);
  line(x - 24, y, x + 24, y);
  if (fo) ctx.restore();
  // Tasten unten
  ctx.strokeStyle = PAPER; ctx.lineWidth = 4; ctx.globalAlpha = 0.8;
  const on = rnd0() < 0.3;
  ctx.strokeRect(x - 22, 1340, 44, 44);
  if (on) { ctx.fillStyle = i % 2 ? VIOLET : PAPER; ctx.fillRect(x - 14, 1348, 28, 28); }
  ctx.globalAlpha = 1;
}
// die orange Kurve selbst
ctx.strokeStyle = ORANGE; ctx.lineWidth = 5; ctx.globalAlpha = 0.9; ctx.setLineDash([2, 14]);
ctx.beginPath(); for (let x = X0 + 4 * P; x <= X0 + 19 * P; x += 6) x === X0 + 4 * P ? ctx.moveTo(x, curve(x)) : ctx.lineTo(x, curve(x)); ctx.stroke();
ctx.setLineDash([]); ctx.strokeStyle = ORANGE; ctx.lineWidth = 3;
ctx.beginPath(); for (let x = X0 + 4 * P; x <= X0 + 19 * P; x += 6) x === X0 + 4 * P ? ctx.moveTo(x, curve(x)) : ctx.lineTo(x, curve(x)); ctx.stroke();
ctx.globalAlpha = 1;
window.fertig = true;
})();
