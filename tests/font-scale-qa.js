/* Font size control QA. Run: node tests/font-scale-qa.js (Playwright + Chrome + http.server 8123) */
const { chromium } = require('playwright');
const URL_ = process.env.SIYB_URL || 'http://localhost:8123/index.html';
const res = []; const rec = (n, p, note) => res.push({ n, p: !!p, note: note || '' });
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const errs = [];
  for (const [w, h] of [[1280, 800], [390, 800]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(URL_); await p.waitForTimeout(1200);
    const z = () => p.evaluate(() => document.getElementById('appMain').style.zoom);
    rec(w + ': default 100% (no zoom applied)', (await z()) === '' && (await p.evaluate(() => localStorage.getItem('siyb-font-scale'))) === null);
    await p.click('#fontScaleUp'); rec(w + ': A+ enlarges to 110%', (await z()) === '1.1');
    await p.click('#fontScaleDown'); await p.click('#fontScaleDown'); rec(w + ': A− reduces to 90%', (await z()) === '0.9');
    for (let i = 0; i < 8; i++) await p.click('#fontScaleDown', { force: true }).catch(() => {});
    rec(w + ': lower limit 80%, A− disabled', (await z()) === '0.8' && await p.evaluate(() => document.getElementById('fontScaleDown').disabled));
    await p.click('#fontScaleUp'); await p.reload(); await p.waitForTimeout(1000);
    rec(w + ': size persists after reload', (await z()) === '0.9');
    rec(w + ': topbar controls visible, no horizontal overflow', await p.evaluate(() => { const r = document.getElementById('fontScaleUp').getBoundingClientRect(); return r.width > 0 && r.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth + 1; }));
    if (w > 600) {
      await p.fill('#fontScaleRange', '150'); await p.dispatchEvent('#fontScaleRange', 'input'); rec('slider sets 150%', (await z()) === '1.5');
      await p.click('#fontScaleReset'); rec('reset returns to 100%', (await z()) === '' && (await p.evaluate(() => localStorage.getItem('siyb-font-scale'))) === '100');
      await p.evaluate(() => document.getElementById('languageToggle').click()); await p.waitForTimeout(500);
      rec('labels follow the language', await p.evaluate(() => /Increase/.test(document.getElementById('fontScaleUp').getAttribute('aria-label'))));
    }
    await p.close();
  }
  rec('No page errors', errs.length === 0, errs.join(' | ').slice(0, 200));
  await b.close();
  let f = 0; res.forEach((r) => { if (!r.p) f++; console.log((r.p ? 'PASS  ' : 'FAIL  ') + r.n + (r.note && !r.p ? ' — ' + r.note : '')); });
  console.log('PASSED ' + (res.length - f) + '  FAILED ' + f); process.exit(f ? 1 : 0);
})();
