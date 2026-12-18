
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({permissions:['clipboard-read','clipboard-write']});
  const p = await c.newPage(); await p.goto('file://' + process.cwd() + '/wege/seite.html');
  const inner = await p.evaluate(() => document.getElementById('t').innerText);
  const sel = await p.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.getElementById('t'));
     const s = getSelection(); s.removeAllRanges(); s.addRange(r); return s.toString(); });
  let clip = null;
  try { await p.keyboard.press('Control+C'); clip = await p.evaluate(() => navigator.clipboard.readText()); } catch (e) { clip = null; }
  // Einfügen in ein Textfeld und wieder auslesen
  await p.evaluate(() => { const a = document.createElement('textarea'); a.id = 'a'; document.body.appendChild(a); });
  await p.fill('#a', inner); const feld = await p.inputValue('#a');
  await p.pdf({ path: 'wege/chromium.pdf' });
  fs.writeFileSync('wege/browser.json', JSON.stringify({ inner, sel, clip, feld }));
  await b.close();
})();
