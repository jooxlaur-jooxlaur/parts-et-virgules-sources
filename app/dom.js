const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: 700 } });
  await p.goto('file://' + (process.env.FICHIER || '/home/user/jeu-fractions/parts-et-virgules.html') + '?test'); await p.waitForTimeout(800);
  console.log(await p.evaluate(() => { const o = []; const a = document.querySelector('#home .but, #vite button, #home button'); const c = document.querySelector('#chaps .chap');
    [document.querySelector('#vite') && document.querySelector('#vite').firstElementChild, c].forEach(e => { if(!e) return; o.push(e.outerHTML.slice(0, 900)); e.querySelectorAll('*').forEach(x => { const s = getComputedStyle(x); if(/flex|grid/.test(s.display)) o.push('  ' + x.tagName + '.' + x.className + ' → ' + s.display + ' ' + s.flexDirection); }); }); return o.join('\n'); }));
  await b.close(); })();
