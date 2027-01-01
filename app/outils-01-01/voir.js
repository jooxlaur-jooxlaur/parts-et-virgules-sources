// Joue un chapitre (juste, ou en se trompant une fois par question) ; écrit tous les textes vus ; photographie quand un morceau cherché apparaît.
// node voir.js <fichier> <ci> <dossier> [faute]
const L = require('../r2-lib.js'), fs = require('fs');
const norm = s => s.replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'").replace(/\s+/g, ' ');
(async () => { const [, , F, ci, out, faute] = process.argv; const E = JSON.parse(fs.readFileSync((process.env.CIB || __dirname + '/cibles.json'), 'utf8')).filter(e => e.ch === +ci + 1); const vus = new Set();
  const b = await L.chromium.launch(); const errs = []; const { p } = await L.ouvre(b, 414, 740, true, {errs, dpr:+process.env.DPR || 1}); fs.mkdirSync(out, {recursive:true}); const J = [];
  const ids = await p.evaluate(ci => __P.CH[ci].scenes.map(s => String(s.id)), +ci), ch = await p.evaluate(ci => __P.CH[ci].id, +ci);
  for(let i = 0; i < ids.length; i++){ await L.va(p, ch, ids[i]); let av = '', raté = false;
    for(let k = 0; k < 40; k++){ await p.waitForTimeout(280);
      const t = await p.evaluate(() => { const g = id => { const e = document.getElementById(id); return e && !e.hidden && e.getClientRects().length ? e.innerText.trim() : ''; }; return {ask:g('ask'), vif:g('vif'), note:g('note'), ans:[...document.querySelectorAll('#ans button')].filter(x => x.getClientRects().length).map(x => x.innerText.trim()).join(' | ')}; });
      const txt = norm(`Q: ${t.ask} || VIF: ${t.vif} || NOTE: ${t.note} || BOUTONS: ${t.ans}`);
      if(txt !== av){ J.push(`[p${i} ${ids[i]}] étape ${k} · ${txt}`); av = txt; }
      for(const e of E) for(const [n, f] of e.frag.entries()){ const cle = e.n + ':' + n; if(!vus.has(cle) && f.every(x => txt.includes(x))){ vus.add(cle); const nom = `c${+ci + 1}-e${e.n}-${n}${faute ? 'f' : ''}.png`; await p.screenshot({path:out + '/' + nom}); const deb = await p.evaluate(() => { const m = document.getElementById('milieu'); return m.scrollHeight - m.clientHeight; }); J.push(`   >>> PHOTO ${nom} · déborde de ${deb} px`); } }
      if(faute && !raté){ const r = await p.evaluate(() => { const S = __P.S(), n = document.getElementById('next'); if(!n.hidden || window.__fini) return ''; const B = [...document.querySelectorAll('#ans button')].filter(x => !x.disabled), bon = S.bon === undefined ? null : String(S.bon); if(bon !== null && B.length){ const x = B.find(x => x.dataset.v !== undefined && x.dataset.v !== bon); if(x){ x.click(); return 'faute ' + x.textContent; } } const v = B.find(x => x.textContent === 'Valider'); if(v && S.at){ v.click(); return 'valide faux'; } return ''; }); if(r){ raté = true; J.push('   (' + r + ')'); await p.waitForTimeout(350); continue; } }
      const g = await L.pas(p); if(g === 'continuer') raté = false; if(g === 'fini') break; } }
  const manq = E.flatMap(e => e.frag.map((f, n) => vus.has(e.n + ':' + n) ? null : `e${e.n}-${n} « ${f[0]} »`)).filter(Boolean);
  J.push(`BILAN ch ${+ci + 1}${faute ? ' faute' : ''} : ${vus.size} morceau(x) photographié(s) · pas vus : ${manq.join(' ; ') || 'aucun'} · erreurs : ${errs.length ? errs.join(' | ').slice(0, 300) : 'aucune'}`);
  fs.writeFileSync(`${out}/c${+ci + 1}${faute ? 'f' : ''}.txt`, J.join('\n') + '\n'); console.log(J[J.length - 1]); await b.close(); })();
