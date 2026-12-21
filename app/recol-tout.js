// « Simplifier » joué comme un élève qui tâtonne : je regarde chaque phrase
const { chromium } = require('playwright');
const [W, H] = (process.env.TAILLE || '414x720').split('x').map(Number), D = process.env.DOSSIER || 'recol3';
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => console.log('ERREUR', e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test&lent'); await p.waitForFunction(() => window.__P && window.__P.CH);
  await p.evaluate(() => { window.__P.scene(2, 6); }); await p.waitForTimeout(900); let n = 0;
  const vu = async t => { await p.waitForTimeout(900); const e = await p.evaluate(() => { const M = document.getElementById('milieu'); return [document.getElementById('ask').textContent, document.getElementById('note').textContent, document.getElementById('vif').textContent, M.scrollHeight - M.clientHeight, document.getElementById('play').classList.contains('fil')]; }); console.log(`${t} | ${e[0]} | ${e[1]} | vif: ${e[2]} | déborde ${e[3]}${e[4] ? ' · fil' : ''}`); await p.screenshot({ path: `${D}/${W}-${String(++n).padStart(2, '0')}.png` }); };
  const k = async x => { await p.locator('.recol button', { hasText: x + ' par ' + x }).click(); await vu(x + ' par ' + x); };
  const bas = async t => { await p.locator('#bas button:visible', { hasText: t }).first().click(); await vu(t); };
  await vu('début'); await k(2); await bas('Valider'); await bas('Valider'); await k(3); await k(2); await bas('Valider'); await bas('Continuer');
  await k(3); await k(2); await k(3); await bas('Valider'); await b.close(); })();
