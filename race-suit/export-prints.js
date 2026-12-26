// Writes each print as a 1024px seamless mask (white print on black) into prints/. Run: node export-prints.js
const { chromium } = require('playwright'), P = require('./prints.js'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1024 } }), dir = path.join(__dirname, 'prints'); fs.mkdirSync(dir, { recursive: true });
  for (const k in P.art) { await p.setContent(`<body style="margin:0;background:#000"><svg width="1024" height="1024" viewBox="0 0 ${P.size} ${P.size}" fill="#fff" style="display:block">${P.art[k].replaceAll('stroke="#fff"', 'stroke="#000"')}</svg>`); await p.screenshot({ path: path.join(dir, k + '_mask.png') }); }
  await b.close(); })();
