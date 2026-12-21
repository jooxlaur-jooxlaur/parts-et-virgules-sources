// « ça coupe » : chapitre 1, 2 vues ouvertes, à plusieurs hauteurs d'écran. Qu'est-ce qui est coupé ?
const { chromium } = require('playwright');
(async () => {
  const f = process.argv[2], dir = process.argv[3], vues = (process.argv[4] || 'barre,bouteille').split(',');
  const b = await chromium.launch();
  for (const [W, H] of [[414, 896], [414, 760], [414, 700], [414, 640], [390, 664], [375, 553]]) {
    const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => console.log('ERREUR', e.message));
    await p.goto('file://' + f + '?test'); await p.waitForFunction(() => window.__P && window.__P.CH);
    await p.evaluate(vues => { const s = window.__P.save; s.lie = { c: { part: { dock: ['pizza', 'barre', 'bouteille'], ouv: vues } } }; }, vues);
    for (const i of [1, 2, 3, 4, 7]) { await p.evaluate(i => { window.__P.scene(0, i); }, i); await p.waitForTimeout(500);
      const e = await p.evaluate(() => { const M = document.getElementById('milieu'), P = document.getElementById('play'), sc = document.getElementById('scene').getBoundingClientRect(), r = x => { const q = x.getBoundingClientRect(); return Math.round(q.top) + '→' + Math.round(q.bottom); };
        const coupes = []; document.querySelectorAll('#play .vcap, #play .vnom, #play #lieMot span, #play #ask, #play .dv span').forEach(x => { if (x.offsetParent && (x.scrollWidth > x.clientWidth + 1 || x.scrollHeight > x.clientHeight + 1)) coupes.push((x.className || x.id) + ':' + x.textContent.slice(0, 20)); });
        return { milieu: M.scrollHeight - M.clientHeight, play: P.scrollHeight - P.clientHeight, page: document.documentElement.scrollHeight - innerHeight, scene: Math.round(sc.width) + '×' + Math.round(sc.height), vues: document.querySelectorAll('#lieVues .vue').length, cache: !document.getElementById('lieCache').hidden, serre: document.getElementById('cadre').className, bas: r(document.getElementById('bas')), coupes }; });
      console.log(`${W}×${H} p${i + 1}`, JSON.stringify(e)); await p.screenshot({ path: `${dir}/${W}x${H}-p${i + 1}.png` }); }
    await p.close(); }
  await b.close();
})();
