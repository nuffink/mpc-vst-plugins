const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1700, height: 1400 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(__dirname, 'assets.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  const out = path.resolve(__dirname, '..');
  for (const [id, f] of [['cover','cover-1640x856.png'],['coverb','cover-centred-1640x856.png'],['badge','badge-1080.png'],['start','start-here-1080x1350.png']])
    await p.locator('#'+id).screenshot({ path: path.join(out, f) });
  console.log(await p.evaluate(() => [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+f.weight).join(',')));
  await b.close();
})();
