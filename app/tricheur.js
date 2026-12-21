// Test « le tricheur » : peut-on réussir le défi d'un chapitre sans avoir compris ? 3 robots : hasard, « prend le plus grand nombre », et celui qui sait.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({viewport:{width:414,height:720}})).newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test');
  const out = [];
  for(const ci of (process.argv[2] ? process.argv[2].split(',').map(Number) : [0, 1, 2, 3, 4, 5, 6, 7, 8])) for(const [robot, N] of [['hasard', 300], ['grosNombre', 300], ['sait', 40]]){
    const r = await p.evaluate(async ({ci, robot, N}) => {
      const pause = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id), rnd = n => Math.floor(Math.random()*n);
      const nombre = t => Math.max(...(t.replace(/(\d) (?=\d{3})/g, '$1').match(/\d+/g) || ['0']).map(Number));      // « 1 500 » compte pour 1500
      let gagne = 0, total = 0;
      for(let i = 0; i < N; i++){ __P.defiSeul(ci); let fini = false, garde = 0;
        while(!fini && garde++ < 4000){ await pause(1); const S = __P.S(); if(!S) break;
          if(S.q === 'fin'){ total += S.pts; if(S.pts >= __P.CH[ci].seuil) gagne++; fini = true; break; }
          if(!$('next').hidden){ $('next').click(); continue; }
          const bs = [...document.querySelectorAll('#ans button')].filter(x => !x.disabled); if(!bs.length) continue;
          if(S.at && bs[0].textContent === 'Valider' && !(S.at.F && S.cible && robot === 'grosNombre')){ robot === 'sait' ? S.at.gagne() : S.at.hasard(); bs[0].click(); continue; }
          if(S.at && bs[0].textContent === 'Valider'){ let n, k;
            if(robot === 'sait'){ n = S.cible.n; k = S.cible.k; } else if(robot === 'grosNombre'){ n = Math.max(S.cible.n, S.cible.k); k = Math.min(S.cible.n, S.cible.k); if(Math.random() < .5) [n, k] = [S.cible.k, S.cible.n]; n = Math.max(1, n); k = Math.min(k, n); } else { n = 1 + rnd(12); k = rnd(n + 1); }
            S.at.pose(n, k); bs[0].click(); continue; }
          if(S.bon === undefined) continue;
          let c; if(robot === 'sait') c = bs.find(x => x.dataset.v === String(S.bon)); else if(robot === 'grosNombre'){ const m = Math.max(...bs.map(x => nombre(x.textContent))); const best = bs.filter(x => nombre(x.textContent) === m); c = best[rnd(best.length)]; } else c = bs[rnd(bs.length)];
          c.click(); }
      }
      return {gagne, moyenne:(total/N).toFixed(2)}; }, {ci, robot, N});
    out.push({chapitre:ci + 1, robot, parties:N, gagne:r.gagne, pointsMoyens:r.moyenne}); }
  console.table(out); console.log('ERREURS :', errs.length ? errs : 'aucune'); await b.close();
})();
