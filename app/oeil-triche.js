// le tricheur du Coup d'œil : peut-on avoir 9/10 sans regarder les quantités ?
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  const R = await p.evaluate(() => { const out = {};
    for(const id of Object.keys(__P.PONTS)){ const o = __P.PONTS[id][1].oeil, N = 3000; if(o.paires) continue; /* les listes écrites : voir oeil-triche2.js et verif-paires.py */ const st = {n:0, mal:0, memeType:0, hasard:0, toujoursP:0, toujoursN:0, compte:0, bas:0, t9:{hasard:0, toujoursP:0, compte:0, bas:0, type:0}, type:0, faux:0};
      const pris = sp => { const n = sp.n === undefined ? sp.b : sp.n; return sp.type === 'ecrit' ? (sp.txt || sp.a + '/' + sp.b) : sp.type === 'carre' ? 'c' + Math.round(sp.a*100/sp.b) : n && Number.isInteger(sp.a*n/sp.b) && n <= 12 ? sp.a*n/sp.b : 'lisse'; };
      const coupe = sp => sp.type === 'ecrit' ? 'e' : sp.type === 'carre' ? 100 : (sp.n === undefined ? sp.b : sp.n);
      for(let k = 0; k < N; k++){ const P = __P.oeilPaires(o); st.n++; if(P.length !== 10 || P.filter(q => q.pareil).length !== 5) st.mal++;
        let h = 0, tp = 0, cp = 0, bs = 0, ty = 0;
        for(const q of P){ if(q.g.type === q.d.type && q.g.type !== 'ecrit') st.memeType++; const vrai = Math.abs(q.g.a/q.g.b - q.d.a/q.d.b) < 1e-9; if(vrai !== !!q.pareil) st.faux++;
          if((Math.random() < .5) === q.pareil) h++; if(q.pareil) tp++;
          if((pris(q.g) === pris(q.d)) === q.pareil) cp++;            // « même nombre de parts orange → pareil »
          if((coupe(q.g) === coupe(q.d)) === q.pareil) bs++;          // « même découpe → pareil »
          if(((q.g.type === 'ecrit') === (q.d.type === 'ecrit')) === q.pareil) ty++; }   // « deux dessins → pareil, un dessin et une écriture → pas pareil »
        st.hasard += h; st.toujoursP += tp; st.compte += cp; st.bas += bs; st.type += ty; if(h >= 9) st.t9.hasard++; if(tp >= 9) st.t9.toujoursP++; if(cp >= 9) st.t9.compte++; if(bs >= 9) st.t9.bas++; if(ty >= 9) st.t9.type++; }
      out[id] = {mal:st.mal, faux:st.faux, memeType:st.memeType, moy:{hasard:(st.hasard/N).toFixed(2), toujoursPareil:(st.toujoursP/N).toFixed(2), memeNbOrange:(st.compte/N).toFixed(2), memeDecoupe:(st.bas/N).toFixed(2), dessinVsEcrit:(st.type/N).toFixed(2)},
        reussi9:{hasard:(100*st.t9.hasard/N).toFixed(1) + ' %', toujoursPareil:(100*st.t9.toujoursP/N).toFixed(1) + ' %', memeNbOrange:(100*st.t9.compte/N).toFixed(1) + ' %', memeDecoupe:(100*st.t9.bas/N).toFixed(1) + ' %', dessinVsEcrit:(100*st.t9.type/N).toFixed(1) + ' %'}}; }
    return out; });
  for(const id of Object.keys(R)) console.log(id, JSON.stringify(R[id]));
  console.log('erreurs', errs.length); await b.close(); })();
