// Les pages changées du chapitre 3, jouées lentement : je regarde chaque étape (les paquets entourés, puis soudés ; le trait du pont ; la note du chapitre 4)
const { chromium } = require('playwright');
const [W, H] = (process.env.TAILLE || '414x720').split('x').map(Number), D = process.env.DOSSIER || 'ch3c';
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => console.log('ERREUR', e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test&lent'); await p.waitForFunction(() => window.__P && window.__P.CH); let n = 0;
  const vu = async (t, ms) => { await p.waitForTimeout(ms || 1500); const e = await p.evaluate(() => { const M = document.getElementById('milieu'), sv = document.getElementById('scene'); return [document.getElementById('ask').textContent, document.getElementById('note').textContent, M.scrollHeight - M.clientHeight, document.getElementById('play').classList.contains('fil'), Math.round(sv.getBoundingClientRect().height), sv.getAttribute('viewBox')]; });
    console.log(`${W} ${t} | ${e[0]} | ${e[1]} | déborde ${e[2]}${e[3] ? ' · fil' : ''} | dessin ${e[4]}px ${e[5]}`); await p.screenshot({ path: `${D}/${W}-${String(++n).padStart(2, '0')}.png` }); };
  const bas = async (t, ms) => { await p.locator('#bas button:visible, #ans button.agir:visible', { hasText: t }).first().click(); await vu(t, ms); };
  const k = async (x, ms) => { await p.locator('.recol button', { hasText: x + ' par ' + x }).click(); await vu(x + ' par ' + x, ms); };
  // page « recolle 2 par 2 », puis « 2 par 2 coince, 3 par 3 marche »
  await p.evaluate(() => { __P.scene(2, 5); }); await vu('p6 début');
  await bas('Recoller 2 par 2', 400); await vu('soudé'); await bas('Recoller 2 par 2', 400); await vu('soudé'); await bas('Continuer');
  await bas('Recoller 2 par 2', 600); await bas('Recoller 3 par 3', 400); await vu('soudé'); 
  // l'exercice : un recollage réussi (cadres puis soudure), un raté après la chaîne, la fin
  await p.evaluate(() => { __P.scene(2, 6); }); await vu('p7 début'); await k(2, 350); await vu('soudé'); await k(3); await k(2, 350); await vu('soudé'); await bas('Valider');
  // le pont : le trait
  await p.evaluate(() => { __P.scene(2, 9); }); await vu('pont'); await p.evaluate(() => { __P.S().at.gagne(); }); await bas('Valider');
  await p.locator('#ans button', { hasText: 'plus que la moitié' }).click(); await vu('phrase fausse'); await bas('Continuer');
  await p.locator('#ans button', { hasText: '5 dixièmes' }).click(); await vu('phrase 2'); await bas('Continuer');
  // « quel nombre manque » : celui qui ajoute
  await p.evaluate(() => { __P.scene(2, 4); }); await vu('manque'); await p.locator('#ans button', { hasText: /^7$/ }).click(); await vu('a ajouté');
  // chapitre 4 : la ligne
  await p.evaluate(() => { __P.scene(3, 3); }); await vu('ligne'); await p.evaluate(() => { __P.S().at.gagne(); }); await bas('Valider'); await bas('Continuer'); await p.evaluate(() => { __P.S().at.gagne(); }); await bas('Valider');
  await b.close(); })();
