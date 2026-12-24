// Les vues liées, sur l'app d'aujourd'hui (remplace lie-test.js).
// Usage : node r2-lie-test.js [fichier.html]
// Depuis la refonte : pas de vues pendant une question ; à la pause (« Continuer »), une pastille « Voir … » (#lieCache) les ouvre.
// Le lien dans les deux sens, pendant le geste, se voit au chapitre 2 (page « Fabrique 2/3 ») ; les dixièmes, au chapitre 5, à la pause.
const { chromium, ouvre, va, pas, jusqua, D, compte } = require('./r2-lib.js');
const C = compte(), ok = C.dit, tout = [];
(async () => { const b = await chromium.launch();
  for (const [nom, w, hh, touch] of [['tel', 414, 720, true], ['pc', 1280, 800, false]]) {
    const { c, p, errs, tape } = await ouvre(b, w, hh, touch), N = nom + ' : ';
    try {
      const vis = sel => p.locator(sel).first().isVisible().catch(() => false), nb = sel => p.locator(sel).count(), txt = async sel => (await nb(sel)) ? (await p.locator(sel).first().textContent()).replace(/[\u00a0\u202f\s]+/g, ' ').trim() : '(absent)';
      const pause = q => jusqua(p, `!document.getElementById('next').hidden && __P.lie.lis().L.map(q => q.a + '/' + q.b).join(' ; ') === '${q}'`);
      // Sur un petit écran, quand la vue n'a pas la place sous le dessin, la pastille l'ouvre en grand (voulu : corr/ch91.py). « Fermer », puis la pastille : la barre des vues revient sous le dessin.
      const ouvreVues = async () => { for (let k = 0; k < 4 && !(await vis('#lie')); k++) { if (await vis('#vGrand')) await tape('#vGrand .gx'); if (!(await vis('#lie')) && await vis('#lieCache')) await tape('#lieCache'); } if (await vis('#lie') && await vis('#vGrand')) await tape('#vGrand .gx'); return vis('#lie'); };
      const montre = async id => { if (!(await vis(`#lieVues .vue[data-vue=${id}]`))) await tape(`#lieDock .dv[data-vue=${id}]`); await p.waitForTimeout(150); await ouvreVues(); };
      const cel = async k => txt(`.vue[data-vue=tableau] .vcel.${k}`), cap = id => txt(`.vue[data-vue=${id}] .vcap`), pris = () => nb('#scene .part.pris');
      const touche = async (sel, fx, fy) => { const r = await p.locator(sel).first().boundingBox(), x = r.x + r.width * fx, y = r.y + r.height * fy; if (touch) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await p.waitForTimeout(250); };

      // 1. l'unité entière (ch. 5, « Voici 1 tablette entière »)
      await va(p, 'virgule', '1'); ok(await ouvreVues(), N + '5.2, à la pause : la pastille ouvre les vues'); ok(await D(p) === '0/1', N + 'au départ, 1 unité entière → ' + await D(p));
      await montre('tableau'); ok(await cel('u') === '1', N + 'le tableau montre 1 unité → ' + await cel('u'));
      await montre('carre'); const plein = await p.evaluate(() => { const R = [...document.querySelectorAll('.vue[data-vue=carre] .vc')]; return [R.length, R.filter(x => x.classList.contains('ent') || x.classList.contains('pris')).length]; }); ok(plein[0] > 0 && plein[0] === plein[1], N + 'le carré est tout colorié → ' + plein.join(' / '));
      await va(p, 'virgule', 'dizaine'); await ouvreVues(); await montre('tableau'); ok(await D(p) === '10/10' && await cel('u') === '1' && await cel('di') === '0', N + '5.5, coupé en 10 : toujours 1 unité dans le tableau → ' + await D(p) + ' = ' + await cel('u') + ',' + await cel('di'));

      // 2. 0,2 : le tableau et le carré disent comme la leçon (ch. 5, « un cinquième »)
      await va(p, 'virgule', 'cinquieme'); ok(await pause('2/10'), N + '5.12 : la leçon arrive à 2 parts sur 10'); await p.waitForTimeout(300); await ouvreVues(); await montre('tableau');
      ok(await D(p) === '2/10' && await cel('u') === '0' && await cel('di') === '2', N + '2 parts sur 10 : le tableau montre 0,2 → ' + await cel('u') + ',' + await cel('di')); await montre('carre'); ok(await nb('.vue[data-vue=carre] .vc.pris') === 2, N + '2 colonnes orange dans le carré → ' + await nb('.vue[data-vue=carre] .vc.pris'));
      if (nom === 'tel') await p.screenshot({ path: 'w/r2-lie-test-tel-02.png' });

      // 3. le lien vivant, dans les deux sens (ch. 2, « Fabrique 2/3 de tablette »). L'élève ouvre d'abord la bouteille à la pause de la page 1 : elle reste ouverte dans le chapitre.
      await va(p, 'parts', '0'); await pause('3/4'); await p.waitForTimeout(300); await ouvreVues(); await montre('bouteille'); ok(/0,75 L/.test(await cap('bouteille')), N + '2.1 : 3 parts sur 4 → la bouteille montre 0,75 L → ' + await cap('bouteille'));
      await va(p, 'parts', '2'); ok(await vis('.vue[data-vue=bouteille]'), N + '2.3 : la vue ouverte reste ouverte à la page suivante du chapitre'); ok(await D(p) === '0/1', N + 'avant de couper : 1 entier → ' + await D(p));
      for (let k = 0; k < 9; k++) await tape('#plus'); ok(await D(p) === '0/10' && /rien de pris/.test(await cap('bouteille')), N + 'la leçon coupe en 10, la vue aussi → ' + await D(p) + ' « ' + await cap('bouteille') + ' »');
      const part = i => p.locator('#scene .part').nth(i); await tape(part(0)); await tape(part(1)); ok(await D(p) === '2/10' && /0,2 L/.test(await cap('bouteille')), N + 'je prends 2 parts dans la leçon → la vue montre 0,2 → ' + await D(p) + ' « ' + await cap('bouteille') + ' »');
      await tape('.vue[data-vue=bouteille] .vpas.p'); ok(await pris() === 3 && await D(p) === '3/10', N + 'le + de la vue prend une part dans la leçon → ' + await pris() + ' parts');
      await tape('.vue[data-vue=bouteille] .vpas.m'); ok(await pris() === 2, N + 'le − de la vue enlève une part → ' + await pris());
      await montre('barre'); const P7 = await p.evaluate(() => { const v = document.querySelector('.vue[data-vue=barre]'), R = [...v.querySelectorAll('svg .part, svg rect')].map(x => x.getBoundingClientRect()).filter(r => r.width > 5 && r.height > 12 && r.width < v.clientWidth / 6).sort((a, b) => a.x - b.x); const q = R.length >= 10 && R[Math.round((R.length / 10) * 6)]; return q ? [q.x + q.width / 2, q.y + q.height / 2] : null; });
      if (P7) { if (touch) await p.touchscreen.tap(P7[0], P7[1]); else await p.mouse.click(P7[0], P7[1]); await p.waitForTimeout(300); } ok(await D(p) === '7/10' && await pris() === 7, N + 'toucher la 7e part de la vue Chocolat : la leçon suit → ' + await D(p) + ', ' + await pris() + ' parts dans la leçon');
      await p.screenshot({ path: `w/r2-lie-test-${nom}-03.png` });
      for (let k = 0; k < 7; k++) await tape('#moins'); await montre('barre'); for (let k = await pris(); k < 2; k++) await tape('.vue[data-vue=barre] .vpas.p'); for (let k = await pris(); k > 2; k--) await tape('.vue[data-vue=barre] .vpas.m');
      const av = await D(p); await tape(p.locator('#ans button', { hasText: 'Valider' })); await p.waitForTimeout(500); ok(av === '2/3' && await vis('#next') && !(await p.locator('#note').evaluate(n => n.classList.contains('ko'))), N + 'réponse faite avec les boutons de la vue (' + av + ') : la page l’accepte et avance → ' + (await txt('#note')).slice(0, 50));

      // 4. ouvrir, fermer une vue ; le choix est gardé
      await va(p, 'virgule', 'compte'); await pause('7/10'); await p.waitForTimeout(300); await ouvreVues();
      await tape('#lieDock .dv[data-vue=droite]'); ok(await vis('.vue[data-vue=droite]') || /Droite|ligne/i.test(await txt('#vGrand .gtete b')), N + 'la droite s’ouvre'); await ouvreVues(); ok(await p.evaluate(() => { const n = Object.keys(__P.lie.cartes).length; return n > 0 && n <= __P.lie.max(); }), N + 'pas plus de vues que la place');
      ok(await p.evaluate(() => JSON.parse(localStorage.getItem('parts-virgules')).lie.c.virgule.ouv.includes('droite')), N + 'le choix est gardé dans la sauvegarde'); await tape('#lieDock .dv[data-vue=droite]'); ok(await nb('.vue[data-vue=droite]') === 0, N + 'la droite se réduit');

      // 5. une vue touchée à la pause : « à toi », la leçon ne bouge pas, puis retour
      await p.evaluate(() => { delete __P.save.lie.c.virgule; }); await va(p, 'virgule', 'compte'); await pause('7/10'); await p.waitForTimeout(300); await tape('#lieCache');
      const v0 = await vis('.vue[data-vue=tableau]'), l0 = await pris(); await p.screenshot({ path: `w/r2-lie-test-${nom}-05a.png` }); await tape('.vue[data-vue=tableau] .vpas.p');
      ok(v0 && await vis('.vue[data-vue=tableau]'), N + '5.3 : je touche + dans le tableau → le tableau reste à l’écran'); await p.screenshot({ path: `w/r2-lie-test-${nom}-05b.png` });
      await ouvreVues(); ok(await p.evaluate(() => !!__P.lie.libre) && await D(p) === '8/10' && await cel('di') === '8', N + '« à toi » : la vue passe à 0,8 → ' + await D(p)); ok(await pris() === l0 && l0 === 7, N + 'le dessin de la leçon ne change pas → ' + await pris());
      if (await vis('.vretour')) await tape('.vretour'); ok(await D(p) === '7/10', N + '« Leçon » : retour au nombre de la leçon → ' + await D(p));
      await ouvreVues(); await montre('carre'); await touche('.vue[data-vue=carre] .vcadre', .45, .5); ok(await D(p) === '5/10', N + 'toucher la 5e colonne du carré → ' + await D(p)); if (await vis('.vretour')) await tape('.vretour');

      // 6. couper le lien (le bouton est maintenant dans la boîte à outils)
      await ouvreVues(); await montre('tableau'); await tape('.ouvreBoite:visible'); const lb = await vis('#lienOutils'); ok(lb, N + 'le bouton du lien est dans la boîte à outils'); if (lb) await tape('#lienOutils'); else await p.evaluate(() => document.getElementById('lienOutils').click()); ok(await p.evaluate(() => __P.save.lie.off === true), N + 'lien coupé'); await tape('#tiroirFermer'); await ouvreVues(); await montre('tableau');
      const a0 = await D(p); await tape('.vue[data-vue=tableau] .vpas.p'); ok(a0 === '7/10' && await D(p) === '8/10' && await pris() === 7, N + 'lien coupé : la vue bouge, pas la leçon → ' + await D(p) + ', leçon ' + await pris());
      await va(p, 'virgule', '2'); await pause('4/10'); await ouvreVues(); ok(await D(p) !== '4/10', N + 'lien coupé : les vues ne suivent plus la leçon (leçon 4/10) → ' + await D(p));
      ok(await vis('#lieLien') && await txt('#lieLien') === 'Relier', N + 'un bouton « Relier » apparaît dans la barre des vues → ' + await txt('#lieLien')); if (await vis('#lieLien')) await tape('#lieLien'); ok(!(await p.evaluate(() => __P.save.lie.off)) && await D(p) === '4/10', N + 'lien remis : les vues reviennent à la leçon → ' + await D(p));

      // 7. un pari : les vues ne soufflent rien, puis elles répondent
      await p.evaluate(() => { __P.save.lie.c.virgule = { dock: ['carre', 'tableau', 'droite', 'ecrit'], ouv: ['tableau'] }; }); await va(p, 'virgule', '2'); ok(await p.evaluate(() => __P.lie.voile()) && !(await vis('#lie')) && !(await vis('#lieCache')), N + '5.6, pendant le pari : ni vues ni pastille');
      await tape(p.locator('#ans button', { hasText: '0,4' })); await pause('4/10'); await p.waitForTimeout(300); ok(await ouvreVues(), N + 'après le pari, les vues reviennent'); ok(await D(p) === '4/10' && await cel('di') === '4', N + 'et elles montrent 0,4 → ' + await cel('u') + ',' + await cel('di'));

      // 8. deux nombres
      await va(p, 'virgule', 'comparer2'); await pas(p); await pause('23/10 ; 27/10'); await p.waitForTimeout(300); await ouvreVues(); await montre('tableau'); ok(await D(p) === '23/10 ; 27/10', N + '5.14 : deux nombres → ' + await D(p)); ok(await nb('.vue[data-vue=tableau] .vtr') === 3, N + 'le tableau a deux lignes (et son titre) → ' + await nb('.vue[data-vue=tableau] .vtr'));

      // 9. le défi : pas de vues
      await p.evaluate(() => { __P.defiSeul(4); }); await p.waitForTimeout(500); ok(!(await vis('#lie')) && !(await vis('#lieCache')), N + 'défi : pas de vues, pas de pastille');

      // 10. la ligne : avec lecture, pas de voile ; sans lecture, cachée jusqu'à la validation
      await p.evaluate(() => { __P.save.lie.c.comparer = { dock: ['droite', 'barre'], ouv: ['barre'] }; __P.save.lie.c.parts = { dock: ['pizza', 'barre'], ouv: ['barre'] }; });
      await va(p, 'comparer', '3'); ok(!(await p.evaluate(() => __P.lie.voile())) && await vis('#lie'), N + '4.4, ligne avec lecture : les vues sont là'); await tape('.vue[data-vue=barre] .vpas.p'); ok(await D(p) === '1/4', N + 'et le + de la vue avance la flèche de la leçon → ' + await D(p));
      await va(p, 'parts', 'droite2'); ok(!(await vis('#lie')) && !(await vis('#lieCache')), N + '2.15, ligne sans lecture : vues cachées avant la réponse'); await pause('4/5'); await p.waitForTimeout(300); ok(await ouvreVues() && await D(p) === '4/5', N + 'puis visibles après « Valider » → ' + await D(p));

      // 11. choisir les vues
      await p.evaluate(() => { delete __P.save.lie.c.virgule; }); await va(p, 'virgule', 'compte'); await pause('7/10'); await p.waitForTimeout(300); await ouvreVues(); await tape('#liePlus'); ok(await vis('#lieChoix'), N + 'le choix des vues s’ouvre'); await tape('#lieChoix .vplus');
      await tape(p.locator('#lieChoix .tout', { hasText: 'Bouteille' })); ok(await p.evaluate(() => __P.lie.conf().dock.includes('bouteille')), N + 'la bouteille est ajoutée'); ok(await nb('.vue[data-vue=bouteille]') === 1 && /0,7 L/.test(await cap('bouteille')), N + 'et ouverte, avec 0,7 L → ' + await cap('bouteille')); await p.screenshot({ path: `w/r2-lie-test-${nom}-11.png` });
      await tape('#lieChoix .cpied .calme'); ok(await p.evaluate(() => !__P.lie.conf().perso && !__P.lie.conf().dock.includes('bouteille')), N + '« Comme au début » : le choix d’origine'); await tape('#lieChoix .cpied .agir'); ok(await nb('#lieChoix') === 0, N + 'le choix se ferme');
    } catch (e) { ok(false, N + 'le robot s’est arrêté : ' + String(e.message).split('\n')[0]); await p.screenshot({ path: `w/r2-lie-test-${nom}-arret.png` }).catch(() => {}); }
    ok(!errs.length, N + 'aucune erreur de page'); tout.push(...errs); await c.close(); }
  await b.close(); C.bilan(tout); process.exit(C.ko ? 1 : 0); })();
