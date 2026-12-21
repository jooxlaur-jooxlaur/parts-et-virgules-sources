/* Le tricheur de l'aide : peut-on trouver la bonne réponse en demandant l'aide ? Pour chaque page de chaque chapitre : la bulle de chaque réponse doit être la même, bonne ou fausse. */
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(500);
  const N = await p.evaluate(() => __P.CH.map(c => (c.scenes || []).length)); let pages = 0, avecRep = 0, fuites = 0, reps = 0; const textes = new Set();
  for(let ci = 0; ci < N.length; ci++) for(let i = 0; i < N[ci]; i++){ await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(260); pages++;
    const R = await p.evaluate(() => { const A = __P.aide, S = __P.S(), bon = S && S.bon !== undefined ? String(S.bon) : null; const L = [...document.querySelectorAll('#ans button')].map(x => { const r = A.resous(x); return {v:x.dataset.v, lab:(x.textContent || '').trim(), t:r ? r.nom + ' | ' + r.txt : null}; });
      const autres = ['#scene', '#ask', '#note', '#vif'].map(s => { const e = document.querySelector(s), r = e && A.resous(e); return r ? r.nom + ' | ' + r.txt : ''; }); const cibles = [...document.querySelectorAll('#scene *')].map(e => { const r = A.resous(e); return r ? r.nom + ' | ' + r.txt : ''; });
      return {bon, L, autres, cibles:[...new Set(cibles)]}; });
    R.autres.concat(R.cibles).forEach(t => textes.add(t));
    if(R.L.length > 1){ avecRep++; reps += R.L.length; const d = new Set(R.L.map(x => x.t)); if(d.size !== 1 || R.L.some(x => !x.t)){ fuites++; console.log(`FUITE ch ${ci} page ${i} : les bulles des réponses diffèrent`, JSON.stringify(R.L).slice(0, 300)); }
      /* la bulle d'une réponse ne doit pas dire si elle est juste */ if(R.L.some(x => /juste|bonne réponse|c’est ça|faux|fausse/i.test((x.t || '').replace(/que tu penses juste/, '')))){ fuites++; console.log(`FUITE ch ${ci} page ${i} : la bulle juge la réponse`, R.L[0].t); } }
    if(R.cibles.length > 3){ console.log(`À VOIR ch ${ci} page ${i} : ${R.cibles.length} bulles différentes dans le dessin`, JSON.stringify(R.cibles).slice(0, 400)); } }
  console.log(`\n${pages} pages vues · ${avecRep} pages à réponses · ${reps} réponses · fuites : ${fuites} · erreurs : ${errs.length ? errs.slice(0, 3).join(' | ') : 'aucune'}`);
  console.log(`\nTextes de l'aide sur le dessin, la question, la note (${textes.size}) :`); [...textes].forEach(t => console.log('  ' + t));
  await b.close(); })();
