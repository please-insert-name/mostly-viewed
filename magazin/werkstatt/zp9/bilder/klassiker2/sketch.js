(function () {
// klassiker2: Diskette als Linienzeichnung, aus dem Schlitz stroemen Pixelquadrate und ordnen sich zum Drahtgitter
const cv = document.getElementById("c"), ctx = cv.getContext("2d"); const W = cv.width, H = cv.height;
const BG = "#0B0B10", PAPER = "#F4F0E6", ORANGE = "#FF8A1F", VIOLET = "#6A3DFF", GREY = "#6E6A63";
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd0 = mulberry32(1985); const R = (a, b) => a + (b - a) * rnd0();
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const line = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
// Diskette
const DX = 110, DY = 380, DS = 720;
ctx.fillStyle = "#12121A";
ctx.beginPath(); ctx.moveTo(DX, DY); ctx.lineTo(DX + DS - 90, DY); ctx.lineTo(DX + DS, DY + 90); ctx.lineTo(DX + DS, DY + DS); ctx.lineTo(DX, DY + DS); ctx.closePath(); ctx.fill();
ctx.strokeStyle = PAPER; ctx.lineWidth = 6; ctx.stroke();
// Schieber oben
ctx.lineWidth = 5; ctx.strokeRect(DX + 160, DY, 380, 230);
ctx.lineWidth = 4; ctx.strokeRect(DX + 400, DY + 34, 70, 160);
ctx.globalAlpha = 0.7; line(DX + 160, DY + 230, DX + 540, DY + 230); ctx.globalAlpha = 1;
for (let k = 0; k < 4; k++) { ctx.globalAlpha = 0.5; line(DX + 190, DY + 60 + k * 36, DX + 350, DY + 60 + k * 36); } ctx.globalAlpha = 1;
// Etikett
ctx.strokeStyle = PAPER; ctx.lineWidth = 5; ctx.strokeRect(DX + 80, DY + 320, DS - 160, 340);
ctx.lineWidth = 4;
for (let k = 0; k < 6; k++) { ctx.strokeStyle = k === 0 ? ORANGE : PAPER; ctx.globalAlpha = k === 0 ? 1 : 0.8; line(DX + 120, DY + 380 + k * 44, DX + 120 + [380, 300, 400, 250, 340, 180][k], DY + 380 + k * 44); }
ctx.globalAlpha = 1;
// Schreibschutzkerbe
ctx.strokeStyle = GREY; ctx.lineWidth = 4; ctx.strokeRect(DX + 20, DY + DS - 70, 36, 36);
// Schlitz rechts
const SY = 680, SH = 150, SXr = DX + DS;
ctx.fillStyle = BG; ctx.fillRect(SXr - 26, SY - SH / 2, 26, SH);
ctx.strokeStyle = ORANGE; ctx.lineWidth = 5; ctx.strokeRect(SXr - 26, SY - SH / 2, 26, SH);
// Strom
const NPX = 1700, arr = [];
for (let i = 0; i < NPX; i++) arr.push(Math.pow(rnd0(), 0.85));
arr.sort((a, b) => a - b);
const X_S = SXr + 8, X_E = 2330, ROWS = 11, RS = 82, COLS = 14;
const gridX = t => X_S + t * (X_E - X_S);
const nodes = [];
arr.forEach((t, i) => {
  const s = smooth(0.38, 0.78, t);
  const spread = 14 + 440 * Math.pow(t, 1.2) * (1 - s);
  let y = SY + (rnd0() + rnd0() + rnd0() - 1.5) / 1.5 * spread;
  let x = gridX(t) + (rnd0() - 0.5) * 30 * (1 - s);
  const gy = SY + Math.round((y - SY) / RS) * RS, gxx = X_S + Math.round((x - X_S) / ((X_E - X_S) / COLS)) * ((X_E - X_S) / COLS);
  y = y + (gy - y) * s; x = x + (gxx - x) * s;
  const size = 34 - 16 * t;
  ctx.fillStyle = rnd0() < 0.58 ? ORANGE : VIOLET;
  ctx.globalAlpha = 0.55 + 0.45 * rnd0() * (1 - 0.2 * t) + 0.0;
  ctx.fillRect(x - size / 2, y - size / 2, size, size);
  if (s > 0.9) nodes.push([x, y]);
});
ctx.globalAlpha = 1;
// Drahtgitter hinten rechts: Linien durch das Raster
const gl0 = 1450;
ctx.lineWidth = 3;
for (let j = -5; j <= 5; j++) { const y = SY + j * RS; ctx.strokeStyle = j % 2 ? VIOLET : PAPER; ctx.globalAlpha = 0.9; ctx.beginPath(); for (let x = gl0; x <= X_E; x += 10) { const w = 10 * Math.sin(x * 0.012 + j); x === gl0 ? ctx.moveTo(x, y + w) : ctx.lineTo(x, y + w); } ctx.stroke(); }
const cs = (X_E - X_S) / COLS;
for (let c = 0; c <= COLS; c++) { const x = X_S + c * cs; if (x < gl0) continue; ctx.strokeStyle = c % 2 ? PAPER : VIOLET; ctx.globalAlpha = 0.85; ctx.beginPath(); for (let j = -5; j <= 5; j += 0.25) { const y = SY + j * RS, w = 10 * Math.sin(x * 0.012 + j); j === -5 ? ctx.moveTo(x, y + w * 0) : ctx.lineTo(x, y + 0 * w); } ctx.stroke(); }
ctx.globalAlpha = 1;
// Knoten
ctx.fillStyle = ORANGE;
for (let c = 0; c <= COLS; c++) for (let j = -5; j <= 5; j++) { const x = X_S + c * cs; if (x < gl0 + 40 || (c + j) % 2) continue; const y = SY + j * RS + 10 * Math.sin(x * 0.012 + j) * 0; ctx.fillRect(x - 8, y - 8, 16, 16); }
window.fertig = true;
})();
