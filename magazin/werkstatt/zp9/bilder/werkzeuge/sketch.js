(function () {
// werkzeuge: acht verschiedene Stecker in einer Reihe, Kabel laufen zu einem gemeinsamen Punkt
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const rnd = mulberry32(88); const R = (a, b) => a + (b - a) * rnd();
const N = 8, PX0 = 330, PD = 248, PY = 430, HUB = [1200, 1020];
// Leiste
ctx.strokeStyle = GREY; ctx.lineWidth = 3; ctx.globalAlpha = 0.9;
ctx.beginPath(); ctx.moveTo(150, PY + 24); ctx.lineTo(2250, PY + 24); ctx.stroke();
ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(150, PY + 50); ctx.lineTo(2250, PY + 50); ctx.stroke(); ctx.globalAlpha = 1;
const cols = i => i === 4 ? ORANGE : (i === 1 || i === 6 ? VIOLET : PAPER);
function plug(i, x) {
  ctx.save(); ctx.translate(x, PY); ctx.scale(1.35, 1.35); ctx.translate(-x, -PY); const col = cols(i); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 5; ctx.globalAlpha = 1;
  const y = PY; // Gehaeuse unterhalb, Kontaktseite oben
  const body = (w, h, r) => { ctx.fillStyle = BG; ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, r); ctx.fill(); ctx.stroke(); };
  switch (i) {
    case 0: body(86, 120, 12); ctx.beginPath(); ctx.roundRect(x - 34, y - 70, 68, 70, 6); ctx.stroke(); ctx.fillStyle = col; ctx.fillRect(x - 14, y - 50, 10, 24); ctx.fillRect(x + 4, y - 50, 10, 24); break; // flach, zwei Kontakte
    case 1: body(104, 110, 52); ctx.beginPath(); ctx.arc(x, y - 36, 38, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - 36, 12, 0, 7); ctx.fill(); for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.57; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 26, y - 36 + Math.sin(a) * 26, 4, 0, 7); ctx.fill(); } break; // rund, Ring mit Pins
    case 2: body(76, 124, 6); ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.lineTo(x - 10, y - 90); ctx.moveTo(x + 10, y); ctx.lineTo(x + 10, y - 90); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - 90, 10, 0, 7); ctx.fill(); break; // Klinke
    case 3: body(120, 100, 4); ctx.beginPath(); ctx.rect(x - 48, y - 40, 96, 40); ctx.stroke(); for (let k = 0; k < 7; k++) { ctx.fillRect(x - 40 + k * 13, y - 30, 6, 22); } break; // Kamm
    case 4: body(90, 130, 20); ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x - 20, y - 100); ctx.moveTo(x + 20, y); ctx.lineTo(x + 20, y - 100); ctx.stroke(); ctx.fillStyle = col; ctx.fillRect(x - 28, y - 100, 16, 10); ctx.fillRect(x + 12, y - 100, 16, 10); break; // zwei lange Stifte
    case 5: ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx.lineTo(x + Math.cos(a) * 58, y + 40 + Math.sin(a) * 58); } ctx.closePath(); ctx.fillStyle = BG; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - 18, 24, 0, 7); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - 18, 8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x, y + 40); ctx.stroke(); break; // Sechskant
    case 6: body(100, 114, 8); ctx.beginPath(); ctx.moveTo(x - 36, y); ctx.lineTo(x - 36, y - 56); ctx.lineTo(x - 18, y - 76); ctx.lineTo(x + 18, y - 76); ctx.lineTo(x + 36, y - 56); ctx.lineTo(x + 36, y); ctx.stroke(); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(x - 18 + k * 12, y - 40, 4, 0, 7); ctx.fill(); } break; // D-foermig
    case 7: body(70, 140, 35); ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x - 20, y - 60); ctx.moveTo(x + 20, y); ctx.lineTo(x + 20, y - 60); ctx.moveTo(x, y); ctx.lineTo(x, y - 90); ctx.stroke(); break; // drei Stifte
  }
  ctx.restore();
}
// Kabel zuerst, dann Stecker
const ends = [];
for (let i = 0; i < N; i++) {
  const x = PX0 + i * PD; const y0 = PY + 215;
  ends.push([x, y0]);
}
// gemeinsamer Punkt: Ring mit Mittelpunkt
const order = [...Array(N).keys()].sort((a, b) => (a === 4) - (b === 4));
order.forEach(i => {
  const [x, y0] = ends[i], col = cols(i), w = i === 4 ? 8 : 5.5;
  const hx = HUB[0] + (i - 3.5) * 5, hy = HUB[1];
  const g = ctx.createLinearGradient(0, y0, 0, hy);
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = i === 4 ? 1 : 0.9;
  if (i === 4) { ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 20; }
  ctx.beginPath(); ctx.moveTo(x, y0 - 20); ctx.lineTo(x, y0);
  ctx.bezierCurveTo(x, y0 + 300, hx + (x - hx) * 0.15, hy - 300 + Math.abs(x - HUB[0]) * 0.05, hx, hy); ctx.stroke();
  if (i === 4) ctx.restore(); ctx.globalAlpha = 1;
  // Zugentlastung
  ctx.fillStyle = BG; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - 13, y0 - 34, 26, 40, 6); ctx.fill(); ctx.stroke();
});
// Knoten am Sammelpunkt
ctx.fillStyle = BG; ctx.strokeStyle = PAPER; ctx.lineWidth = 5;
[100, 66].forEach((r, k) => { ctx.globalAlpha = k ? 1 : 0.6; ctx.beginPath(); ctx.arc(HUB[0], HUB[1], r, 0, 7); ctx.fill(); ctx.stroke(); }); ctx.globalAlpha = 1;
ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 24; ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(HUB[0], HUB[1], 26, 0, 7); ctx.fill(); ctx.restore();
for (let k = 0; k < 24; k++) { const a = k / 24 * 6.2832; ctx.fillStyle = GREY; ctx.beginPath(); ctx.arc(HUB[0] + Math.cos(a) * 132, HUB[1] + Math.sin(a) * 132, 3.5, 0, 7); ctx.fill(); }
for (let i = 0; i < N; i++) plug(i, PX0 + i * PD);
window.fertig = true;
})();
