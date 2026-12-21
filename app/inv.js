// inventaire : dans plusieurs états de l'app, la liste de tout ce qui se touche, avec une signature. Sert à écrire l'aide.
const { chromium } = require('playwright');
const SIG = () => { const vis = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 2 && r.height > 2 && c.visibility !== 'hidden' && c.display !== 'none' && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  const sig = e => { let t = e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : e.className && e.className.baseVal ? '.' + e.className.baseVal.trim().split(/\s+/).join('.') : ''); const d = [...e.attributes].filter(a => a.name.startsWith('data-')).map(a => `[${a.name}=${a.value}]`).join(''); return t + d; };
  const chemin = e => { const P = []; for(let x = e; x && x !== document.body && P.length < 4; x = x.parentElement) P.unshift(sig(x)); return P.join(' > '); };
  return [...document.querySelectorAll('button, a, input, select, summary, [role=button], [tabindex], svg .part, svg [data-k], .poig, .fbar')].filter(vis).map(e => chemin(e).replace(/\d+/g, '#') + '   «' + (e.getAttribute('aria-label') || e.textContent.trim().slice(0, 28)) + '»'); };
(async () => { const b = await chromium.launch(); const tout = new Map();
  for(const [nom, W, H, touch] of [['tel', 414, 720, true], ['pc', 1366, 800, false]]){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:touch}), p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(400);
    const note = async etat => { (await p.evaluate(SIG)).forEach(x => { const k = x.split('   «')[0]; if(!tout.has(k)) tout.set(k, [x, nom + ':' + etat]); }); await p.screenshot({path:`inv2/${nom}-${etat}.png`}); };
    await note('accueil');
    await p.evaluate(() => { __P.scene(1, 1); }); await p.waitForTimeout(500); await note('page');
    await p.locator('#regler').click(); await p.waitForTimeout(300); await note('regler'); await p.locator('#reglFermer').click();
    await p.locator('#play .ouvreBoite').click(); await p.waitForTimeout(400); await note('tiroir'); await p.locator('#tiroirFermer').click(); await p.waitForTimeout(200);
    const ids = await p.evaluate(() => __P.OUTILS.map(o => o.id));
    for(const id of ids){ await p.evaluate(id => { __P.fenOutil(id, 'ici'); }, id); await p.waitForTimeout(350); await note('outil-' + id); await p.evaluate(id => { __P.fermeOutil(id); }, id); await p.waitForTimeout(120); }
    await p.evaluate(() => { __P.scene(4, 1); }); await p.waitForTimeout(500); await note('page-virgule');
    const dock = p.locator('#lieDock button'); const nd = await dock.count(); for(let i = 0; i < Math.min(nd, 3); i++){ try { await dock.nth(i).click({timeout:1500}); await p.waitForTimeout(350); await note('vues-' + i); } catch(e){} }
    await p.evaluate(() => { const ci = 2; __P.jouer(ci, __P.CH[ci].scenes.length - 2); }); await p.waitForTimeout(600); await note('pont');
    await p.evaluate(() => { const ci = 2; __P.jouer(ci, __P.CH[ci].scenes.length - 1); }); await p.waitForTimeout(600); await note('oeil');
    await c.close(); }
  console.log([...tout.values()].map(v => v[1].padEnd(22) + v[0]).join('\n')); console.log(tout.size, 'signatures'); await b.close(); })();
