(function () {
// kuenstler2: Rosette perfekt (links) und von Hand (rechts) mit orangener Korrektur
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd0 = mulberry32(77); const R = (a, b) => a + (b - a) * rnd0();
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const line = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const NP = 24, RAD = 520, CY = 750;
const pt = (cx, k, r) => [cx + Math.cos(k / NP * Math.PI * 2 - Math.PI / 2) * r, CY + Math.sin(k / NP * Math.PI * 2 - Math.PI / 2) * r];
function seg(a, b, hand, col, lw, alpha) {
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.globalAlpha = alpha;
  if (!hand) { line(a[0], a[1], b[0], b[1]); ctx.globalAlpha = 1; return; }
  for (let pass = 0; pass < 2; pass++) {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    const ox = R(-6, 6), oy = R(-6, 6), ph = R(0, 6), am = R(2, 5);
    ctx.globalAlpha = alpha * (pass ? 0.5 : 1);
    ctx.beginPath();
    const n = Math.max(6, Math.floor(L / 30));
    for (let i = 0; i <= n; i++) { const t = i / n, w = am * Math.sin(t * 3 + ph) + R(-1, 1); const x = a[0] + dx * t + nx * w + ox * (1 - t) * 0.6, y = a[1] + dy * t + ny * w + oy * (1 - t) * 0.6; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
function rosette(cx, hand) {
  const struck = k => hand && k >= 14 && k <= 21;
  // Ringe
  [1, 0.62, 0.3].forEach((f, i) => {
    ctx.strokeStyle = i === 0 ? PAPER : GREY; ctx.lineWidth = i === 0 ? 5 : 3.5; ctx.globalAlpha = 0.9;
    ctx.beginPath();
    for (let a = 0; a <= 64; a++) { const t = a / 64 * Math.PI * 2, w = hand ? R(-2.5, 2.5) + 5 * Math.sin(t * 3 + i) : 0; const x = cx + Math.cos(t) * (RAD * f + w), y = CY + Math.sin(t) * (RAD * f + w); a ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke(); ctx.globalAlpha = 1;
  });
  for (let k = 0; k < NP; k++) {
    seg(pt(cx, k, RAD), pt(cx, (k + 9) % NP, RAD), hand, struck(k) ? GREY : PAPER, 3, struck(k) ? 0.35 : 0.9);
    seg(pt(cx, k, RAD * 0.62), pt(cx, (k + 5) % NP, RAD * 0.62), hand, k % 2 ? VIOLET : GREY, 3, 0.95);
    seg(pt(cx, k, RAD), pt(cx, k, RAD * 0.3), hand, GREY, 2.5, 0.8);
  }
}
rosette(600, false); rosette(1800, true);
// Mittelsteg
ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.globalAlpha = 0.6; ctx.setLineDash([10, 12]); line(1200, 90, 1200, 1410); ctx.setLineDash([]); ctx.globalAlpha = 1;
// Linealmarken links (Teilung)
ctx.strokeStyle = PAPER; ctx.lineWidth = 3; ctx.globalAlpha = 0.8;
for (let i = 0; i <= 40; i++) line(100 + i * 25, 1400, 100 + i * 25, i % 5 ? 1415 : 1430);
line(100, 1400, 1100, 1400); ctx.globalAlpha = 1;
// Korrektur rechts: Durchstreichung ueber den verworfenen Sektor, Neufassung
ctx.strokeStyle = ORANGE; ctx.lineWidth = 7; ctx.shadowColor = ORANGE; ctx.shadowBlur = 14;
[[14, 21, 1.02], [14, 21, 0.7], [15, 20, 1.0], [13, 22, 0.35]].forEach(([k0, k1, f]) => { const A = pt(1800, k0, RAD * f), B = pt(1800, k1, RAD * f); line(A[0], A[1], B[0], B[1]); });
ctx.shadowBlur = 0;
for (let k = 14; k <= 21; k++) seg(pt(1800, k, RAD), pt(1800, (k + 8) % NP, RAD), true, ORANGE, 3.5, 1);
// Randmarke an der Korrektur
ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(1800 - RAD * 1.1, CY + 10, 9, 0, 7); ctx.fill();
window.fertig = true;
})();
