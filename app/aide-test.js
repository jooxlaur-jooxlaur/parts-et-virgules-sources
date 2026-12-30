// Le robot de couverture de l'aide.
// Dans chaque état de l'app, sur téléphone, tablette et PC :
//  1. tout ce qui se touche a une explication à lui (pas la ligne générale « Ce bouton : … ») ;
//  2. en mode aide, toucher une chose montre SA bulle, et ne déclenche rien ;
//  3. la bulle tient dans l'écran, son texte est court, sans mot cassé ;
//  4. le tour passe partout sans erreur.
const { chromium } = require('playwright');
const VUES = [['tel', 414, 720, true], ['petit', 375, 667, true], ['tablette', 768, 1024, true], ['pc', 1366, 800, false]].filter(v => !process.argv[2] || process.argv[2].split(',').includes(v[0]));
let ko = 0, ok = 0, taps = 0, tourMax = 0; const gen = new Map(), longs = [], errs = [], traits = [];
const rate = (m) => { ko++; console.log('RATÉ ' + m); };
(async () => { const b = await chromium.launch();
  for(const [nom, W, H, touch] of VUES){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:touch}), p = await c.newPage(); p.on('pageerror', e => errs.push(nom + ' ' + String(e)));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(450);
    const att = t => p.waitForTimeout(t || 200);
    const signe = () => p.evaluate(() => JSON.stringify([__P.ici.ecran, __P.ici.ci, __P.ici.i, document.getElementById('regl').hidden, document.getElementById('tiroir').hidden, __P.ouverts.map(o => o.id), document.getElementById('note').textContent, document.getElementById('ask').textContent, !!document.getElementById('vGrand'), !!document.getElementById('lieChoix'), [...document.querySelectorAll('#lieVues .vue')].map(v => v.dataset.vue), localStorage.getItem('parts-virgules'), [...document.querySelectorAll('.fen output, .vcap')].map(o => o.textContent).join('|'), [...document.querySelectorAll('#scene .part.pris')].length]));
    /* un état : on vérifie la couverture, puis on touche tout en mode aide, puis on fait le tour */
    const etat = async (titre) => { await att(250); const ou = nom + ' · ' + titre;
      const L = await p.evaluate(() => { const A = __P.aide, vis = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); if(r.width < 3 || r.height < 3 || c.visibility === 'hidden' || c.display === 'none' || e.disabled) return false; const x = Math.min(innerWidth - 2, Math.max(2, r.left + r.width/2)), y = Math.min(innerHeight - 2, Math.max(2, r.top + r.height/2)); if(r.bottom < 4 || r.top > innerHeight - 4 || r.right < 4 || r.left > innerWidth - 4) return false; const t = document.elementFromPoint(x, y); return !!t && (t === e || e.contains(t)); };
        return [...document.querySelectorAll('button, a[href], input, select, summary, [role=button], [role=tab], .ovisu, #scene, .vue, #ask, #note, #points, #finListe, .fsuit, .otxt, .octl .st')].filter(e => !e.closest('#aideUI') && vis(e)).map(e => { const r = A.resous(e), q = e.getBoundingClientRect(); return {x:Math.min(innerWidth - 3, Math.max(3, q.left + q.width/2)), y:Math.min(innerHeight - 3, Math.max(3, q.top + q.height/2)), qui:(e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className.baseVal === undefined ? e.className : e.className.baseVal).trim().split(/\s+/).join('.')) + ' «' + (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 34) + '»', nom:r && r.nom, txt:r && r.txt, gen:r ? A.gen(r) : false, zone:r ? A.zone(r) : false, aide:e.classList.contains('aideB')}; }); });
      if(!L.length) rate(ou + ' : rien à toucher ?');
      /* dans un bouton, toucher le texte, l'icône ou le bord doit donner la même bulle */
      const D = await p.evaluate(() => { const A = __P.aide, R = []; for(const e of document.querySelectorAll('button, [role=button], a[href], summary')){ if(e.closest('#aideUI')) continue; const q = e.getBoundingClientRect(); if(q.width < 3) continue; const r = A.resous(e); for(const d of e.querySelectorAll('*')){ if(d.closest('.lexm')) continue; /* un mot souligné garde sa propre bulle, même dans une ligne qui se touche */ const x = A.resous(d); if(!r || !x || x.el !== r.el || x.nom !== r.nom){ R.push((e.id ? '#' + e.id : e.tagName + '.' + (e.getAttribute('class') || '')) + ' « ' + (r && r.nom) + ' » mais dedans ' + d.tagName + ' → « ' + (x && x.nom) + ' »'); break; } } } return R; });
      D.forEach(d => rate(`${ou} : bulle différente à l’intérieur d’un bouton : ${d}`));
      for(const e of L){ if(!e.txt){ rate(`${ou} : pas d’explication pour ${e.qui}`); continue; } ok++;
        if(e.gen || e.zone) gen.set(e.qui.replace(/\d+/g, '#'), ou + (e.zone ? ' (zone)' : ''));
        if(/undefined|null|NaN|\[object/.test(e.nom + e.txt) || !String(e.nom).trim()) rate(`${ou} : texte cassé pour ${e.qui} → ${e.nom} / ${e.txt}`);
        if(e.txt.length > 175 || e.txt.split(/[.!?] /).length > 4) longs.push(`${e.txt.length} car. ${e.qui} → ${e.txt}`); }
      /* en mode aide : toucher chaque chose. Rien ne doit bouger dans l'app. */
      const avant = await signe(); await p.evaluate(() => aideBascule(true)); await att(350);
      const L2 = await p.evaluate(() => { const A = __P.aide; return A.visibles(false).filter(r => !A.zone(r)).map(r => { const q = r.el.getBoundingClientRect(), x = Math.min(innerWidth - 3, Math.max(3, q.left + q.width/2)), y = Math.min(innerHeight - 3, Math.max(3, q.top + q.height/2)), t = document.elementFromPoint(x, y); return {x, y, nom:r.nom, libre:!!t && (t === r.el || r.el.contains(t) || r.el.disabled && t.contains(r.el)), aide:r.el.classList.contains('aideB')}; }); });
      for(const e of L2){ if(e.aide || !e.libre) continue; if(touch) await p.touchscreen.tap(e.x, e.y); else await p.mouse.click(e.x, e.y); await att(60); taps++;
        const B = await p.evaluate(() => { const bu = document.getElementById('aideBulle'), r = bu.getBoundingClientRect(); return {vu:!bu.hidden, nom:document.getElementById('aideNom').textContent, x:r.left, y:r.top, r:r.right, b:r.bottom, W:document.documentElement.clientWidth, H:innerHeight, on:__P.AIDE.on}; });
        if(!B.on){ rate(`${ou} : toucher « ${e.nom} » a fermé l’aide`); await p.evaluate(() => aideBascule(true)); await att(200); continue; }
        if(!B.vu) rate(`${ou} : pas de bulle en touchant « ${e.nom} »`);
        else { if(B.nom !== e.nom) { /* une chose plus précise sous le doigt : accepté si elle a un nom */ if(!B.nom) rate(`${ou} : bulle sans nom pour « ${e.nom} »`); }
          await att(340); const C = await p.evaluate(() => { const r = document.getElementById('aideBulle').getBoundingClientRect(); return {x:r.left, y:r.top, r:r.right, b:r.bottom, W:document.documentElement.clientWidth, H:innerHeight}; });
          if(C.x < -1 || C.y < -1 || C.r > C.W + 1 || C.b > C.H + 1) rate(`${ou} : la bulle de « ${e.nom} » sort de l’écran (${Math.round(C.x)}, ${Math.round(C.y)}, ${Math.round(C.r)}, ${Math.round(C.b)} dans ${C.W}×${C.H})`); }
        await p.evaluate(() => { const bu = document.getElementById('aideBulle'); if(!bu.hidden && !__P.AIDE.tour){ __P.AIDE.el = null; bu.hidden = document.getElementById('aideAnneau').hidden = true; } }); }
      { const Z = await p.evaluate(() => { const z = [...document.querySelectorAll('#aideZones i')].map(i => i.getBoundingClientRect()), rv = document.getElementById('revoir'), pu = rv && !rv.hidden ? rv.getBoundingClientRect() : null, puce = q => !!pu && Math.abs(q.left - pu.left) < 4 && Math.abs(q.top - pu.top) < 4 && Math.abs(q.right - pu.right) < 4 && Math.abs(q.bottom - pu.bottom) < 4; /* la puce « Revoir », posée dans un coin du dessin, a le droit d'être entourée dans le dessin */ let dedans = 0; for(const a of z) for(const b of z) if(a !== b && !puce(b) && b.left >= a.left + 3 && b.top >= a.top + 3 && b.right <= a.right - 3 && b.bottom <= a.bottom - 3){ dedans++; break; } return {n:z.length, dedans}; }); traits.push(Z.n); if(Z.dedans) rate(`${ou} : ${Z.dedans} zone(s) entourée(s) en contiennent une autre`); }
      /* le tour, jusqu'au bout */
      await p.evaluate(() => __P.aide.tour()); await att(250); let n = 0; const prevu = await p.evaluate(() => __P.AIDE.tour ? __P.AIDE.tour.L.length : 0); let numOk = true;
      for(; n < 90; n++){ const T = await p.evaluate(() => { const bu = document.getElementById('aideBulle'), r = bu.getBoundingClientRect(), a = document.getElementById('aideAnneau').getBoundingClientRect(); return {tour:!!__P.AIDE.tour, vu:!bu.hidden, x:r.left, y:r.top, r:r.right, b:r.bottom, W:document.documentElement.clientWidth, H:innerHeight, txt:document.getElementById('aideTxt').textContent, dans:bu.classList.contains('dans'), ax:a.left, ay:a.top, ar:a.right, ab:a.bottom}; });
        if(!T.tour) break; { const num = await p.evaluate(() => document.getElementById('aideNum').textContent); if(num !== (n + 1) + ' sur ' + prevu) numOk = false; } await att(360); const C = await p.evaluate(() => { const r = document.getElementById('aideBulle').getBoundingClientRect(), a = document.getElementById('aideAnneau').getBoundingClientRect(); return {x:r.left, y:r.top, r:r.right, b:r.bottom, ax:a.left, ay:a.top, ar:a.right, ab:a.bottom, dans:document.getElementById('aideBulle').classList.contains('dans'), nom:document.getElementById('aideNom').textContent}; });
        if(C.x < -1 || C.y < -1 || C.r > T.W + 1 || C.b > T.H + 1) rate(`${ou} : tour, la bulle « ${C.nom} » sort de l’écran`);
        if(!C.dans && !(C.r <= C.ax + 6 || C.x >= C.ar - 6 || C.b <= C.ay + 6 || C.y >= C.ab - 6)) rate(`${ou} : tour, la bulle « ${C.nom} » cache ce qu’elle explique`);
        await p.locator('#aideSuiv').click(); await att(80); }
      tourMax = Math.max(tourMax, n); if(n === 0) rate(ou + ' : le tour ne démarre pas'); if(n && (n !== prevu || !numOk)) rate(`${ou} : le tour saute des bulles (${n} montrées sur ${prevu})`); if(n >= 90) rate(ou + ' : le tour ne finit pas');
      await p.evaluate(() => aideBascule(false)); await att(150); const apres = await signe();
      if(avant !== apres) rate(`${ou} : l’aide a changé quelque chose dans l’app\n   avant ${avant.slice(0, 300)}\n   après ${apres.slice(0, 300)}`);
      if(process.argv[3]) await p.screenshot({path:`${process.argv[3]}/${nom}-${titre.replace(/[^a-z0-9]+/gi, '-')}.png`}); };
    const tape = async sel => { const l = p.locator(sel).first(); if(touch) await l.tap(); else await l.click(); await att(300); };
    const ch = id => p.evaluate(id => __P.CH.findIndex(c => c.id === id), id);

    await etat('accueil');
    await p.evaluate(() => { __P.scene(1, 1); }); await att(500); await etat('page à réponses');
    { const bon = await p.evaluate(() => String(__P.S().bon)); await tape(`#ans button[data-v="${bon}"]`); await att(700); await etat('page, après la réponse'); }
    await p.evaluate(() => { __P.scene(0, 2); }); await att(600); await etat('page où on agit');
    await p.evaluate(() => { __P.scene(4, 1); }); await att(600); await etat('page virgule');
    await tape('#regler'); await etat('régler'); await p.evaluate(() => document.getElementById('reglFermer').click()); await att(200);
    { const n = await p.locator('#lieDock .dv[data-vue]').count(); if(n){ await tape('#lieDock .dv[data-vue]'); await etat('une vue ouverte'); if(await p.locator('.vzoom').count()){ await tape('.vzoom'); await etat('la vue en grand'); await p.evaluate(() => { const x = document.querySelector('#vGrand .gx'); x && x.click(); }); await att(200); }
        await tape('#liePlus'); await etat('choisir les vues'); await p.evaluate(() => { const x = document.querySelector('#lieChoix .agir, #lieChoix .calme, #lieChoix button:last-child'); x && x.click(); }); await att(250); await p.evaluate(() => { const c = document.getElementById('lieChoix'); if(c) document.getElementById('liePlus').click(); }); await att(200); } }
    { const ci = await ch('egal'), n = await p.evaluate(ci => __P.CH[ci].scenes.length, ci); await p.evaluate(([ci, n]) => { __P.jouer(ci, n - 2); }, [ci, n]); await att(700); await etat('refais-le ici');
      await p.evaluate(([ci, n]) => { __P.jouer(ci, n - 1); }, [ci, n]); await att(600); await etat('coup d’œil, départ'); await tape('#next'); await att(400); await etat('coup d’œil, une paire'); }
    { /* le défi raté, puis l'écran de fin : au défi du chapitre « virgule », joué faux puis juste (le chapitre « vie » a été refait, l'ancien raccourci n'existe plus) */
      const joueDefi = async (ci, faux) => { await p.evaluate(ci => void __P.jouer(ci, __P.CH[ci].scenes.length - 1), ci); await att(600);
        for(let k = 0; k < 160; k++){ const e = await p.evaluate(() => { const S = __P.S(); return {fin:!document.getElementById('fin').hidden, bon:S && S.bon !== undefined ? String(S.bon) : null, at:!!(S && S.at), next:!document.getElementById('next').hidden, L:[...document.querySelectorAll('#ans button')].filter(x => !x.disabled).map(x => [x.dataset.v, x.textContent.trim()])}; });
          if(e.fin) return 'fin'; if(e.L.some(x => x[1] === 'Refaire le défi')) return 'raté';
          if(e.next){ await tape('#next'); continue; }
          if(e.bon !== null && e.L.length > 1){ const c = faux ? e.L.find(x => x[0] !== undefined && x[0] !== e.bon) : e.L.find(x => x[0] === e.bon); if(c){ await tape(`#ans button[data-v="${c[0]}"]`); await att(200); continue; } }
          if(e.at && e.L.some(x => x[1] === 'Valider')){ await p.evaluate(f => { const A = __P.S().at; f ? A.rate() : A.gagne(); }, faux); await att(200); await tape('#ans button.agir'); continue; }
          if(e.L.length === 1){ await tape('#ans button'); continue; } await att(250); } return 'bloqué'; };
      const ci = await ch('virgule'); const r1 = await joueDefi(ci, true); if(r1 === 'raté') await etat('défi pas réussi'); else rate(nom + ' : écran du défi raté pas atteint (' + r1 + ')');
      const r2 = await joueDefi(ci, false); if(r2 === 'fin') await etat('fin de chapitre'); else rate(nom + ' : écran de fin pas atteint (' + r2 + ')'); }
    await p.evaluate(() => { __P.accueil(); }); await att(300); await p.evaluate(() => { __P.scene(1, 1); }); await att(500);
    await tape('#play .ouvreBoite'); await etat('boîte à outils'); await p.evaluate(() => document.getElementById('tiroirFermer').click()); await att(250);
    const ids = await p.evaluate(() => __P.OUTILS.map(o => o.id));
    for(const id of ids){ await p.evaluate(id => { __P.fenOutil(id, 'ici'); __P.range(); }, id); await att(450); await etat('outil ' + id); await p.evaluate(id => { __P.fermeOutil(id); __P.range(); }, id); await att(150); }
    await p.evaluate(() => { __P.fenOutil('parts', 'ici'); __P.fenOutil('carre', 'ici'); __P.range(); }); await att(450); await etat('deux outils ouverts');
    await p.evaluate(() => { __P.vue(true); }); await att(400); await etat('les outils seuls'); await p.evaluate(() => { __P.vue(false); __P.fermeOutil('parts'); __P.fermeOutil('carre'); __P.range(); }); await att(200);
    await c.close(); }
  console.log(`\n${ok} choses vérifiées · ${taps} touchers en mode aide · ${ko} ratés · erreurs du programme : ${errs.length ? errs.slice(0, 5).join(' | ') : 'aucune'}`);
  console.log(`\nTraits en mode aide : ${Math.max(...traits)} au plus sur un écran · tour le plus long : ${tourMax} bulles`);
  console.log(`\nLignes générales ou zones (${gen.size}) :`); [...gen].forEach(([k, v]) => console.log('  ' + v.padEnd(34) + k));
  console.log(`\nTextes longs (${longs.length}) :`); [...new Set(longs)].slice(0, 20).forEach(l => console.log('  ' + l));
  await b.close(); })();
