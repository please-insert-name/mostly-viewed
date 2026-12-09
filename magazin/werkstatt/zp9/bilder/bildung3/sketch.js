(function () {
// bildung3: breiter Strom feiner Linien teilt sich in zwei Wege; fast alle bleiben auf dem einen, wenige orange zweigen ab
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const rnd = mulberry32(55); const R = (a, b) => a + (b - a) * rnd();
const stem = x => 650 + 30 * Math.sin(x * 0.0035);
const main = x => 520 - 130 * smooth(1000, 2400, x) + 20 * Math.sin(x * 0.004);
const branch = x => 820 + 190 * smooth(1000, 2000, x);
const w0 = x => 330 + 20 * Math.sin(x * 0.002), w1 = 300, w2 = 90;
const NL = 230, lines = [];
for (let i = 0; i < NL; i++) {
  const u = -1 + 2 * (i + R(0, 0.8)) / NL; lines.push({ u, orange: false, ph: R(0, 7), am: R(2, 9), fr: R(0.003, 0.008), al: R(0.3, 0.75), gy: rnd() < 0.18, vi: rnd() < 0.035 });
}
// orange: von der unteren Kante des Stroms
const cand = lines.filter(l => l.u > 0.62); const orange = []; for (let k = 0; k < 9; k++) { const l = cand[Math.floor(k * cand.length / 9)]; if (l) { l.orange = true; orange.push(l); } }
const XS0 = 880, XS1 = 1650;
function yAt(l, x) {
  const s = smooth(XS0 + (l.orange ? 0 : 150), XS1 + (l.orange ? 0 : 250), x);
  const a = stem(x) + l.u * w0(x) / 2;
  let tgt;
  if (l.orange) { const idx = orange.indexOf(l); tgt = branch(x) + (idx / (orange.length - 1) - 0.5) * w2; }
  else tgt = main(x) + l.u * w1 / 2;
  const wob = l.am * Math.sin(x * l.fr + l.ph) * (0.4 + 0.6 * smooth(0, 1000, x));
  return a + (tgt - a) * s + wob;
}
function draw(l) {
  const col = l.orange ? ORANGE : l.vi ? VIOLET : l.gy ? GREY : PAPER;
  ctx.strokeStyle = col; ctx.lineWidth = l.orange ? 3.4 : 2; ctx.beginPath();
  for (let x = -10; x <= W + 10; x += 8) { const y = yAt(l, x); x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  const g = ctx.createLinearGradient(0, 0, W, 0);
  const c = l.orange ? "255,138,31" : l.vi ? "106,61,255" : l.gy ? "110,106,99" : "244,240,230"; const a = l.orange ? 1 : l.al;
  g.addColorStop(0, "rgba(" + c + ",0)"); g.addColorStop(0.1, "rgba(" + c + "," + a + ")"); g.addColorStop(0.9, "rgba(" + c + "," + a + ")"); g.addColorStop(1, "rgba(" + c + "," + (l.orange ? 1 : 0.15) + ")");
  ctx.strokeStyle = g; ctx.stroke();
}
lines.filter(l => !l.orange).forEach(draw);
ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 14; orange.forEach(draw); ctx.restore();
// Endpunkte der abgezweigten Linien
orange.forEach(l => { ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(W - 70, yAt(l, W - 70), 5, 0, 7); ctx.fill(); });
window.fertig = true;
})();
