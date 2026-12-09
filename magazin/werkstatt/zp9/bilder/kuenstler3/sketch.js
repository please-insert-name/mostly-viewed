(function () {
// kuenstler3: Entscheidungsbaum von links nach rechts; viele verworfene Aeste, ein gewaehlter Pfad
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
const rnd = mulberry32(2024); const R = (a, b) => a + (b - a) * rnd();
const X0 = 150, DX = 235, MAXD = 9;
const nodes = [], edges = [];
function grow(x, y, span, depth, chosen) {
  const n = { x, y, depth, chosen }; nodes.push(n);
  if (depth >= MAXD) return n;
  const k = chosen ? (depth % 3 === 2 ? 2 : 3) : (rnd() < 0.7 ? 2 : 3);
  const pick = chosen ? (k === 3 ? (depth === 0 ? 1 : (rnd() < 0.5 ? 1 : (rnd() < 0.5 ? 0 : 2))) : (rnd() < 0.5 ? 0 : 1)) : -1;
  const gap = 175 * Math.pow(0.66, depth) + 20, w = span;
  for (let i = 0; i < k; i++) {
    const isC = chosen && i === pick;
    const cy = y + (i - ((k - 1) / 2)) * gap + R(-10, 10) * (isC ? 0.2 : 1);
    const nx = X0 + (depth + 1) * DX + R(-18, 18) * (isC ? 0 : 1);
    if (isC) { const e = { a: n, b: null, c: true }; edges.push(e); const ch = grow(nx, cy, w, depth + 1, true); e.b = ch; n.next = ch; }
    else {
      // verworfen: lebt mit sinkender Wahrscheinlichkeit weiter, wird dann gekappt
      const alive = depth < 7 && rnd() < 0.9 - depth * 0.1;
      if (alive) { const ch = grow(nx, cy, w * 0.98, depth + 1, false); edges.push({ a: n, b: ch, c: false }); }
      else edges.push({ a: n, b: { x: nx, y: cy }, c: false, cut: R(0.35, 0.8) });
    }
  }
  return n;
}
const root = grow(X0, 675, 760, 0, true);
function bez(a, b, t0, t1) { // sichtbarer Teil der Kurve
  const mx = (a.x + b.x) / 2; const pts = [];
  for (let t = t0; t <= t1 + 1e-6; t += 0.04) { const u = 1 - t;
    pts.push([u*u*u*a.x + 3*u*u*t*mx + 3*u*t*t*mx + t*t*t*b.x, u*u*u*a.y + 3*u*u*t*a.y + 3*u*t*t*b.y + t*t*t*b.y]); }
  return pts;
}
function stroke(pts, col, w, al) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = al; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.globalAlpha = 1; }
// verworfene Aeste
edges.filter(e => !e.c).forEach(e => {
  const t1 = e.cut || 1; const pts = bez(e.a, e.b, 0, t1);
  stroke(pts, GREY, 4, 1);
  if (e.cut) { const p = pts[pts.length - 1], q = pts[pts.length - 2]; const ang = Math.atan2(p[1] - q[1], p[0] - q[0]) + Math.PI / 2;
    ctx.strokeStyle = GREY; ctx.lineWidth = 4; ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(ang) * 14, p[1] + Math.sin(ang) * 14); ctx.lineTo(p[0] - Math.cos(ang) * 14, p[1] - Math.sin(ang) * 14); ctx.stroke(); ctx.globalAlpha = 1; }
});
// Knoten der verworfenen Aeste
nodes.filter(n => !n.chosen).forEach(n => { ctx.fillStyle = BG; ctx.strokeStyle = PAPER; ctx.globalAlpha = 0.9; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(n.x, n.y, 10, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; });
// gewaehlter Pfad
ctx.save(); ctx.shadowColor = ORANGE; ctx.shadowBlur = 26;
edges.filter(e => e.c).forEach(e => stroke(bez(e.a, e.b, 0, 1), ORANGE, 10, 1));
ctx.restore();
const path = []; for (let n = root; n; n = n.next) path.push(n);
path.forEach((n, i) => {
  const viol = [2, 4, 6].indexOf(i) >= 0;
  ctx.fillStyle = viol ? VIOLET : BG; ctx.strokeStyle = viol ? PAPER : ORANGE; ctx.lineWidth = 6;
  const r = i === path.length - 1 ? 30 : 19;
  ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill(); ctx.stroke();
  if (i === path.length - 1) { ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(n.x, n.y, 10, 0, 7); ctx.fill(); }
});
// violette Knoten: abgewogene Alternativen direkt neben dem Pfad
let vc = 0; nodes.filter(n => !n.chosen && n.depth >= 2 && n.depth <= 6).forEach(n => {
  const near = path.some(p => p.depth === n.depth - 1 && Math.abs(p.y - n.y) < 130);
  if (near && vc < 5 && rnd() < 0.6) { vc++; ctx.fillStyle = VIOLET; ctx.strokeStyle = PAPER; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(n.x, n.y, 17, 0, 7); ctx.fill(); ctx.stroke(); }
});
window.fertig = true;
})();
