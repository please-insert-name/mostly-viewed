(function () {
// kreativ3: Knotennetz wie in einem Node-Editor; ein oranges Kabel fuehrt von aussen hinein
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const rnd = mulberry32(777); const R = (a, b) => a + (b - a) * rnd();
const COLS = 6, ROWS = 3, cw = 360, ch = 330, gx = 200, gy = 220;
const boxes = [];
for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
  if (rnd() < 0.15 && !(c === 1 && r === 1)) continue;
  const w = R(200, 260), h = R(150, 250);
  boxes.push({ c, r, x: gx + c * cw + R(0, cw - w - 60), y: gy + r * ch + R(-10, ch - h - 60) + 0, w, h,
    nin: 1 + Math.floor(rnd() * 3), nout: 1 + Math.floor(rnd() * 2), viol: rnd() < 0.16, rows: 1 + Math.floor(rnd() * 3) });
}
boxes.forEach(b => { b.ins = []; b.outs = []; const hh = 56;
  for (let i = 0; i < b.nin; i++) b.ins.push([b.x, b.y + hh + (i + 0.5) * (b.h - hh) / b.nin]);
  for (let i = 0; i < b.nout; i++) b.outs.push([b.x + b.w, b.y + hh + (i + 0.5) * (b.h - hh) / b.nout]); });
function cable(p, q, col, w, al, sag) {
  const d = Math.max(90, Math.abs(q[0] - p[0]) * 0.5);
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = al; ctx.beginPath(); ctx.moveTo(p[0], p[1]);
  ctx.bezierCurveTo(p[0] + d, p[1] + (sag||0), q[0] - d, q[1] - (sag||0), q[0], q[1]); ctx.stroke(); ctx.globalAlpha = 1;
}
// Kabel: jeder Eingang bekommt, wenn moeglich, einen Ausgang einer Box weiter links
const used = new Set(); const links = [];
boxes.forEach(b => b.ins.forEach((p, i) => {
  const cand = boxes.filter(o => o.c < b.c && b.c - o.c <= 2); if (!cand.length || rnd() < 0.12) return;
  const o = cand[Math.floor(rnd() * cand.length)]; const op = o.outs[Math.floor(rnd() * o.outs.length)];
  links.push({ p: op, q: p, b, o });
}));
links.forEach(l => cable(l.p, l.q, l.o.viol || l.b.viol ? VIOLET : (rnd() < 0.5 ? PAPER : GREY), 4, 0.85, R(-30, 30)));
// Boxen
boxes.forEach(b => {
  ctx.fillStyle = "#101018"; ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.strokeStyle = PAPER; ctx.lineWidth = 4; ctx.globalAlpha = 0.95; ctx.strokeRect(b.x, b.y, b.w, b.h); ctx.globalAlpha = 1;
  ctx.fillStyle = b.viol ? VIOLET : PAPER; ctx.globalAlpha = b.viol ? 1 : 0.16; ctx.fillRect(b.x + 2, b.y + 2, b.w - 4, 52); ctx.globalAlpha = 1;
  ctx.strokeStyle = PAPER; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(b.x + 18, b.y + 28); ctx.lineTo(b.x + 18 + R(60, b.w - 90), b.y + 28); ctx.stroke();
  for (let i = 0; i < b.rows; i++) { const yy = b.y + 84 + i * 34; if (yy > b.y + b.h - 20) break;
    ctx.strokeStyle = GREY; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.x + 30, yy); ctx.lineTo(b.x + 30 + R(40, b.w - 90), yy); ctx.stroke(); }
  [...b.ins, ...b.outs].forEach(p => { ctx.fillStyle = BG; ctx.strokeStyle = PAPER; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(p[0], p[1], 10, 0, 7); ctx.fill(); ctx.stroke(); });
});
// orange Kabel von aussen
const tgt = boxes.find(b => b.c === 1 && b.r === 1) || boxes[3]; const q = tgt.ins[0];
const a2 = boxes.find(b => b.c === 3 && b.r === 1) || boxes[7]; const q2 = a2.ins[0];
ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 22;
cable([-30, 420], q, ORANGE, 8, 1, 120);
ctx.restore();
// Fortsetzung durch das Netz (schwaecher) bis zu einem Knoten rechts
cable(tgt.outs[0], q2, ORANGE, 5, 0.9, -60);
[q, q2].forEach(p => { ctx.fillStyle = ORANGE; ctx.strokeStyle = PAPER; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p[0], p[1], 13, 0, 7); ctx.fill(); ctx.stroke(); });
window.fertig = true;
})();
