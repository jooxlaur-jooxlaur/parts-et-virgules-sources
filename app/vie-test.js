// Toutes les situations « vraie vie », une par une : tiennent-elles dans l'écran (avant et après la réponse, bonne ou fausse) ? Rien de cassé dans le texte ?
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); let ko = 0, n = 0; const errs = [];
  for(const [W, H] of [[414, 720], [375, 667]]) for(const faute of [false, true]){ const c = await b.newContext({viewport:{width:W, height:H}}), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(400);
    const ci = await p.evaluate(() => __P.CH.findIndex(c => c.id === 'vie')), N = await p.evaluate(() => { let n = 0; window.__vie = V => { n = V.length; return V.slice(0, 1); }; return new Promise(r => { __P.jouer(ci0 = __P.CH.findIndex(c => c.id === 'vie'), 0); setTimeout(() => r(n), 300); }); });
    for(let k = 0; k < N; k += 8){ await p.evaluate(([ci, k]) => { window.__vie = V => V.slice(k, k + 8); __P.accueil(); __P.jouer(ci, 0); }, [ci, k]); await p.waitForTimeout(250);
      for(let t = 0; t < 40; t++){ const e = await p.evaluate(() => { const S = __P.S(), M = document.getElementById('milieu'); return {fin:!document.getElementById('fin').hidden, q:S && S.q, bon:S && S.bon !== undefined ? String(S.bon) : null, ask:document.getElementById('ask').textContent, note:document.getElementById('note').textContent, next:!document.getElementById('next').hidden, libres:[...document.querySelectorAll('#ans button')].filter(x => !x.disabled).map(x => x.dataset.v), deb:M.scrollHeight - M.clientHeight, txt:document.getElementById('play').innerText}; });
        if(e.fin) break; if(/undefined|NaN|\[object/.test(e.txt)){ ko++; console.log('TEXTE CASSÉ', W, e.ask); }
        if(e.deb > 6){ ko++; console.log(`DEBORDE ${e.deb}px ${W}×${H}${faute ? ' faute' : ''} : ${e.ask} → ${e.note.slice(0, 40)}`); }
        if(e.next){ if(e.note) n++; await p.locator('#next').click(); await p.waitForTimeout(120); continue; }
        if(e.bon !== null && e.libres.length){ const v = faute ? (e.libres.find(x => x !== e.bon) || e.bon) : e.bon; await p.locator(`#ans button[data-v="${v}"]`).click(); await p.waitForTimeout(260); continue; }
        await p.waitForTimeout(150); } }
    await c.close(); }
  console.log(`${n} réponses vues · ${ko} problèmes · erreurs ${errs.length ? errs.join(' | ') : 'aucune'}`); await b.close(); })();
