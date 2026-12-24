// Outils communs des robots r2-* : ouvrir la page, avancer dans une leçon comme quelqu'un qui sait.
const { chromium } = require('playwright');
const FICHIER = process.argv[2] || '/home/user/jeu-fractions/parts-et-virgules.html';
const D = p => p.evaluate(() => __P.lie.D.map(q => q.a + '/' + q.b).join(' ; '));
async function ouvre(b, w, h, touch, o = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch, deviceScaleFactor: o.dpr || 1 }), p = await c.newPage(); p.setDefaultTimeout(60000); const errs = o.errs || [];
  p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('console', m => { if (m.type() === 'error') errs.push('console : ' + m.text().slice(0, 300)); });
  await p.goto('file://' + FICHIER + '?test' + (o.suite || ''), { timeout: 120000 }); await p.waitForFunction(() => window.__P && window.__P.lie && window.__P.fenOutil, null, { timeout: 120000 }); await p.waitForTimeout(400);
  const tape = async sel => { const e = typeof sel === 'string' ? p.locator(sel).first() : sel; if (touch) await e.tap(); else await e.click(); await p.waitForTimeout(250); };
  return { c, p, errs, tape };
}
// va à la page « id » du chapitre « ch » (par leurs noms, pas par leur rang : les pages peuvent encore être renumérotées)
async function va(p, ch, id) {
  const r = await p.evaluate(([ch, id]) => { const ci = __P.CH.findIndex(c => c.id === ch), i = ci < 0 ? -1 : __P.CH[ci].scenes.findIndex(s => String(s.id) === id); if (i < 0) return null; window.__fini = false; __P.scene(ci, i).then(() => { window.__fini = true; }); return [ci, i]; }, [ch, String(id)]);
  if (!r) throw new Error(`page introuvable : ${ch} / ${id}`); await p.waitForTimeout(600); return r;
}
// un pas en avant : Continuer, la bonne réponse, ou la bonne solution puis « Valider ». Rend ce qui a été fait.
async function pas(p) {
  const r = await p.evaluate(() => { const S = __P.S(), n = document.getElementById('next'); if (window.__fini) return 'fini'; if (!n.hidden) { n.click(); return 'continuer'; }
    const B = [...document.querySelectorAll('#ans button')].filter(x => !x.disabled), bon = S.bon === undefined ? null : String(S.bon);
    if (bon !== null && B.length) { const x = B.find(x => x.dataset.v === bon); if (x) { x.click(); return 'réponse ' + x.textContent; } }
    const v = B.find(x => x.textContent === 'Valider'); if (v && S.at) { S.at.gagne(); setTimeout(() => v.click(), 60); return 'valider'; }
    if (B.length && !v) { B[0].click(); return 'bouton ' + B[0].textContent; }
    const P = [...document.querySelectorAll('#scene .part:not(.pris)')]; if (P.length) return 'part'; return 'rien'; });
  if (r === 'part') { const i = await p.evaluate(() => [...document.querySelectorAll('#scene .part')].findIndex(x => !x.classList.contains('pris'))); await p.locator('#scene .part').nth(i).click({ force: true, timeout: 5000 }).catch(() => {}); }
  await p.waitForTimeout(r === 'part' ? 120 : 350); return r;
}
// avance jusqu'à ce que test() (dans la page) soit vrai
async function jusqua(p, test, max = 60) { for (let k = 0; k < max; k++) { if (await p.evaluate(test)) return true; if (await pas(p) === 'fini') return false; } return false; }
function compte() { const C = { ok: 0, ko: 0, dit(c, t) { if (c) C.ok++; else C.ko++; console.log((c ? 'ok   ' : 'RATÉ ') + t); return !!c; }, bilan(errs) { console.log(`\n${C.ok} ok, ${C.ko} ratés · erreurs : ${errs.length ? errs.join(' | ') : 'aucune'}`); } }; return C; }
module.exports = { chromium, FICHIER, D, ouvre, va, pas, jusqua, compte };
