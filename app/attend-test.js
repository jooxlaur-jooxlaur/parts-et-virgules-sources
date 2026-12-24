/* Rien ne part tout seul : dans « Refais-le ici », la phrase finie reste à l'écran tant qu'on n'a pas touché « Continuer ». Vraies durées (pas le mode rapide). */
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); let ok = 0, ko = 0; const dit = (c, t) => { c ? ok++ : ko++; console.log((c ? '  ok   ' : '  RATÉ ') + t); }; const errs = [];
  const p = await b.newPage({viewport:{width:414, height:720}}); p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test&lent'); await p.waitForTimeout(800);
  const N = await p.evaluate(() => __P.CH.map(c => ({id:c.id, n:(c.scenes || []).length})));
  const ask = () => p.evaluate(() => document.getElementById('ask').textContent.trim());
  for(const id of ['part', 'egal', 'virgule', 'addfrac', 'cache']){ const ci = N.findIndex(c => c.id === id); await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, N[ci].n - 2]); await p.waitForTimeout(900);
    let phrases = 0, garde = 0;
    for(let k = 0; k < 40 && phrases < 4; k++){ const e = await p.evaluate(() => { const S = __P.S(); return {at:!!(S && S.at), next:!document.getElementById('next').hidden, libres:[...document.querySelectorAll('#ans button')].filter(x => !x.disabled).map(x => x.dataset.v || x.textContent.trim()), ask:document.getElementById('ask').textContent.trim(), fin:__P.ici.i}; });
      if(e.at){ await p.evaluate(() => __P.S().at.gagne()); await p.waitForTimeout(300); await p.locator('#ans button.agir').click(); await p.waitForTimeout(700); continue; }
      if(e.libres.includes('o0') && !e.next){ /* une phrase à finir : une fois juste, une fois faux */ const juste = phrases % 2 === 0; await p.locator(`#ans button[data-v="${juste ? 'o0' : e.libres.find(v => v !== 'o0')}"]`).click(); /* la phrase se complète après une petite animation : on attend le bouton « Continuer » (6 s au plus), puis on regarde si elle reste */ for(let w = 0; w < 24 && !(await p.evaluate(() => !document.getElementById('next').hidden)); w++) await p.waitForTimeout(250); await p.waitForTimeout(300); const a1 = await ask(), n1 = await p.evaluate(() => !document.getElementById('next').hidden);
        await p.waitForTimeout(4500); const a2 = await ask(); phrases++;
        if(n1 && a1 === a2 && !/…$/.test(a2)) garde++; else console.log(`    ${id} phrase ${phrases} (${juste ? 'juste' : 'faux'}) : bouton ${n1}, avant « ${a1.slice(0, 50)} », 4,5 s après « ${a2.slice(0, 50)} »`);
        continue; }
      if(e.next){ await p.waitForTimeout(900); await p.locator('#next').click(); await p.waitForTimeout(600); if(await p.evaluate(i => __P.ici.i !== i, N[ci].n - 2)) break; continue; }
      await p.waitForTimeout(400); }
    if(!phrases) console.log(`  --   ${id} : pas de phrase à finir dans ce « Refais-le ici » (autre forme d’exercice)`); else dit(phrases >= 2 && garde === phrases, `${id} : ${phrases} phrases finies, ${garde} restées à l’écran 4,5 s jusqu’au toucher`); }
  console.log(`\n${ok} ok, ${ko} ratés · erreurs : ${errs.length ? errs.slice(0, 3).join(' | ') : 'aucune'}`); await b.close(); })();
