// Les outils : le tiroir, la feuille du téléphone (3 tailles, onglets, poignée), les fenêtres du grand écran, les outils qui suivent la leçon.
const { chromium } = require('playwright');
let bon = 0, rate = 0; const ok = (c, m) => { if(c) bon++; else { rate++; console.log('RATÉ :', m); } };
(async () => { const b = await chromium.launch();
  const ouvrePage = async (w, hh, touch) => { const c = await b.newContext({viewport:{width:w, height:hh}, hasTouch:touch, isMobile:touch}); const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(String(e.stack || e))); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); return {c, p, errs}; };
  const E = (p, id) => p.evaluate(id => JSON.stringify(__P.etats[id]), id), FE = p => p.evaluate(() => ({mode:__P.FE.mode, etat:__P.FE.etat, actif:__P.FE.actif, n:__P.ouverts.length}));

  /* ───── téléphone debout ───── */
  { const {c, p, errs} = await ouvrePage(414, 720, true), att = (t) => p.waitForTimeout(t || 150), tape = async sel => { await (typeof sel === 'string' ? p.locator(sel).first() : sel).tap(); await att(); };
    await p.evaluate(() => { __P.scene(4, 1); }); await att(500);
    await tape('#nav .ouvreBoite'); ok(await p.locator('#tiroir').isVisible(), 'tel : le tiroir s’ouvre');
    const T = await p.evaluate(() => ({reco:[...document.querySelectorAll('#tliste .tout.reco')].map(x => x.dataset.outil), n:document.querySelectorAll('#tliste .tout:not(.reco)').length, r:[...document.querySelectorAll('#tliste .rayon')].map(x => x.textContent),
      coupe:[...document.querySelectorAll('#tliste .tout')].filter(x => x.scrollHeight > x.clientHeight + 1 || [...x.querySelectorAll('b, small')].some(y => y.scrollWidth > y.clientWidth + 1)).length}));
    ok(T.reco.join() === 'tableau,convert,droite', 'tel : outils conseillés pour « La virgule arrive » → ' + T.reco); ok(T.n === 19, 'tel : 19 outils dans le tiroir → ' + T.n); ok(T.r[0] === 'Utiles pour ce chapitre' && T.r.length === 5, 'tel : rayons → ' + T.r.join(' · ')); ok(T.coupe === 0, 'tel : aucun texte coupé dans le tiroir → ' + T.coupe);
    await tape('#tliste .tout.reco[data-outil=tableau]'); let f = await FE(p);
    ok(!(await p.locator('#tiroir').isVisible()) && await p.locator('#feuille').isVisible(), 'tel : un toucher ouvre l’outil dans la feuille, le tiroir se ferme'); ok(f.mode === 'bas' && f.etat === 'mi' && f.actif === 'tableau', 'tel : feuille à moitié → ' + JSON.stringify(f));
    ok(JSON.parse(await E(p, 'tableau')).u === 1 && JSON.parse(await E(p, 'tableau')).d === 0, 'tel : le tableau prend le nombre de la leçon (1 unité) → ' + await E(p, 'tableau'));
    ok(JSON.parse(await E(p, 'tableau')).niv === 1, 'tel : le tableau s’arrête aux dixièmes dans ce chapitre');
    ok(await p.locator('#ask').isVisible() && await p.locator('#ans button').first().isVisible(), 'tel : la question et le bouton de la leçon restent visibles');
    ok(!(await p.locator('#lie').isVisible()), 'tel : les vues attendent pendant que l’outil prend la place');
    await tape('#ans button'); const parts = p.locator('#scene .part'); await tape(parts.nth(0)); await tape(parts.nth(1)); await att(200);
    let e = JSON.parse(await E(p, 'tableau')); ok(e.u === 0 && e.d === 2, 'tel : 2 parts prises dans la leçon → l’outil montre 0,2 → ' + JSON.stringify(e));
    ok((await p.locator('.fen[data-id=tableau] .ttab td.di').textContent()) === '2', 'tel : le tableau de l’outil écrit 2 dixièmes');
    // les tailles
    await tape('.fbas'); f = await FE(p); ok(f.etat === 'bas' && !(await p.locator('.fpage').isVisible()), 'tel : réduire → les onglets seuls'); ok(await p.locator('#lie').isVisible(), 'tel : les vues reviennent quand la feuille est réduite');
    await tape('.fhaut'); await tape('.fhaut'); f = await FE(p); ok(f.etat === 'haut' && !(await p.locator('#fenLecon').isVisible()), 'tel : agrandir deux fois → l’outil en grand, la leçon cachée');
    ok(await p.locator('.fhaut').isDisabled(), 'tel : la flèche « agrandir » se grise en grand');
    await tape('.fbas'); f = await FE(p); ok(f.etat === 'mi' && await p.locator('#fenLecon').isVisible(), 'tel : réduire → à moitié, la leçon revient');
    // tirer la poignée (doigt)
    const cdp = await c.newCDPSession(p), tire = async (dy) => { const r = await p.evaluate(() => { const r = document.querySelector('.fpoig').getBoundingClientRect(); return {x:r.left + r.width/2, y:r.top + r.height/2}; });
      await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x:r.x, y:r.y}]}); for(let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:r.x, y:r.y + dy*i/8}]}); await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]}); await att(250); };
    const h0 = await p.evaluate(() => document.getElementById('feuille').offsetHeight); await tire(-120); const h1 = await p.evaluate(() => document.getElementById('feuille').offsetHeight); f = await FE(p);
    ok(Math.abs(h1 - h0 - 120) < 12 && f.etat === 'mi', `tel : tirer la poignée de 120 vers le haut → la feuille grandit (${h0} → ${h1})`);
    await tire(600); f = await FE(p); ok(f.etat === 'bas', 'tel : tirer tout en bas → réduite → ' + f.etat);
    await tire(-600); f = await FE(p); ok(f.etat === 'haut', 'tel : tirer tout en haut → en grand → ' + f.etat);
    await tape('.fpoig'); f = await FE(p); ok(f.etat === 'bas', 'tel : toucher la poignée → réduite'); await tape('.fpoig'); f = await FE(p); ok(f.etat === 'mi', 'tel : toucher la poignée → rouverte');
    // un deuxième outil, les onglets
    await tape('.fplus'); await tape('#tliste .tout:not(.reco)[data-outil=convert]'); f = await FE(p); ok(f.n === 2 && f.actif === 'convert', 'tel : deuxième outil → 2 onglets, le nouveau devant');
    ok((await p.locator('.fong .fnom').allTextContents()).join() === 'Tableau,Convertir', 'tel : noms courts sur les onglets → ' + (await p.locator('.fong .fnom').allTextContents()).join());
    ok(await p.locator('.fen[data-id=convert]').isVisible() && !(await p.locator('.fen[data-id=tableau]').isVisible()), 'tel : un seul outil visible à la fois');
    ok(JSON.parse(await E(p, 'convert')).a === 2 && JSON.parse(await E(p, 'convert')).bi === 3, 'tel : « Convertir » prend 2/10 → ' + await E(p, 'convert'));
    await tape(p.locator('.fong .fnom').nth(0)); f = await FE(p); ok(f.actif === 'tableau' && await p.locator('.fen[data-id=tableau]').isVisible(), 'tel : toucher un onglet change d’outil');
    await tape('.fx'); f = await FE(p); ok(f.n === 1 && f.actif === 'convert', 'tel : la croix de l’onglet ferme l’outil');
    // couper le lien
    await tape('.fplus'); await tape('#lienOutils'); ok(await p.evaluate(() => __P.save.lie.off) === true, 'tel : « Les outils suivent la leçon » se coupe'); await tape('#tiroirFermer');
    await tape(parts.nth(2)); await att(200); ok(JSON.parse(await E(p, 'convert')).a === 2, 'tel : lien coupé → l’outil ne bouge plus');
    await tape('.fplus'); await tape('#lienOutils'); await tape('#tiroirFermer'); await att(200); ok(JSON.parse(await E(p, 'convert')).a === 3, 'tel : lien remis → l’outil rattrape la leçon (3/10) → ' + await E(p, 'convert'));
    // pendant un pari : l'outil ne souffle pas la réponse
    await p.evaluate(() => { __P.fermeOutil('convert'); __P.scene(5, 5); }); await att(600); const pari = await p.evaluate(() => __P.lie.pari);
    await p.evaluate(() => { delete __P.etats.convert; __P.fenOutil('convert', 'ici'); __P.range(); }); await att(200);
    ok(pari ? (await E(p, 'convert')) === '{"bi":1,"a":3}' : true, 'tel : pendant un pari, l’outil garde son réglage (pari = ' + pari + ') → ' + await E(p, 'convert'));
    // tout fermer
    await tape('.fplus'); await tape('#toutFermer'); f = await FE(p); ok(f.n === 0 && !(await p.locator('#feuille').isVisible()), 'tel : « Fermer tous les outils » → plus de feuille');
    // plus d'émojis dans les boutons
    await p.evaluate(() => { __P.accueil(); }); await att(300); const emo = await p.evaluate(() => [...document.querySelectorAll('button, .fbar, #tablebar, .ttete')].filter(x => /[◀▶⚙🧰🔊🔇🔍]/u.test(x.textContent)).length); ok(emo === 0, 'tel : aucun émoji dans les boutons de l’accueil → ' + emo);
    await p.evaluate(() => { __P.scene(7, 1); ['glisse', 'posee', 'droite'].forEach(id => __P.fenOutil(id, 'ici')); __P.range(); }); await att(500);
    const emo2 = await p.evaluate(() => [...document.querySelectorAll('button, .fbar, #tablebar, .ttete')].filter(x => /[◀▶⚙🧰🔊🔇🔍]/u.test(x.textContent)).map(x => x.textContent.slice(0, 20))); ok(emo2.length === 0, 'tel : aucun émoji dans les boutons (leçon + outils) → ' + emo2.join('|'));
    ok(errs.length === 0, 'tel : aucune erreur → ' + errs.join(' | ')); await c.close(); }

  /* ───── les nouveaux outils (PC) ───── */
  { const {c, p, errs} = await ouvrePage(1280, 800, false), att = (t) => p.waitForTimeout(t || 150), F = id => p.locator(`.fen[data-id="${id}"]`);
    await p.evaluate(() => { __P.fenOutil('tableau', 'ici'); __P.fenOutil('unites', 'ici'); __P.vue(true); }); await att(300);
    ok(await F('tableau').locator('.ttab td[data-k]').count() === 4, 'tableau : 4 colonnes (jusqu’aux millièmes)'); ok((await F('tableau').locator('.og').innerText()).replace(/\s+/g, ' ').includes('1,300'), 'tableau : départ 1,300 → ' + (await F('tableau').locator('.og').innerText()).replace(/\s+/g, ' '));
    await F('tableau').locator('.ttab td.mi').click(); await F('tableau').locator('.ttab td.mi').click(); await att(); ok(JSON.parse(await E(p, 'tableau')).m === 2 && (await F('tableau').locator('.og').innerText()).includes('1,302'), 'tableau : toucher le chiffre des millièmes → 1,302');
    ok(await F('tableau').locator('.zoomM .zm.pris').count() === 2, 'tableau : 2 millièmes coloriés dans le carreau vu en grand');
    for(let i = 0; i < 8; i++) await F('tableau').locator('.ttab td.mi').click(); await att(); ok(JSON.parse(await E(p, 'tableau')).m === 0, 'tableau : après 9, le chiffre revient à 0');
    await F('tableau').locator('.seg button', {hasText:'Dixièmes'}).click(); await att(); ok(await F('tableau').locator('.ttab td[data-k]').count() === 2 && (await F('tableau').locator('.og').innerText()).includes('1,3'), 'tableau : « Dixièmes » → 2 colonnes');
    ok(await F('tableau').locator('.st:visible').count() === 2, 'tableau : seuls les boutons utiles restent → ' + await F('tableau').locator('.st:visible').count());
    await F('tableau').locator('.seg button', {hasText:'Centièmes'}).click(); await att(); ok(await F('tableau').locator('.ttab td[data-k]').count() === 3, 'tableau : « Centièmes » → 3 colonnes');
    const og = async () => (await F('unites').locator('.og').innerText()).replace(/\s+/g, ' ').trim();
    ok((await og()) === '2,5 km = 2 500 m', 'unités : départ → « ' + await og() + ' »');
    const col = async i => { const pt = await p.evaluate(i => { const sv = document.querySelector('.fen[data-id="unites"] .ob svg'), r = sv.querySelectorAll('.ucol')[i].getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; }, i); await p.mouse.click(pt[0], pt[1]); await att(); };
    await col(5); ok((await og()) === '2,5 km = 250 000 cm', 'unités : toucher la colonne cm → « ' + await og() + ' »');
    await col(0); ok((await og()) === '2,5 km = 2,5 km', 'unités : même unité → « ' + await og() + ' »');
    await F('unites').locator('.seg button', {hasText:'Contenance'}).click(); await att(); await p.evaluate(() => { Object.assign(__P.etats.unites, {n:'33', de:4, vers:2}); const w = __P.ouverts.find(o => o.id === 'unites'); w.ob.textContent = ''; __P.OUTILS.find(o => o.id === 'unites').monte(w.ob, __P.etats.unites); }); await att();
    ok((await og()) === '33 cL = 0,33 L', 'unités : 33 cL → « ' + await og() + ' »');
    await F('unites').locator('.seg button', {hasText:'Masse'}).click(); await att(); await p.evaluate(() => { Object.assign(__P.etats.unites, {n:'1250', de:3, vers:0}); const w = __P.ouverts.find(o => o.id === 'unites'); w.ob.textContent = ''; __P.OUTILS.find(o => o.id === 'unites').monte(w.ob, __P.etats.unites); }); await att();
    ok((await og()) === '1 250 g = 1,25 kg', 'unités : 1250 g → « ' + await og() + ' »');
    const inp = F('unites').locator('input'); await inp.fill('0,075'); await inp.blur(); await att(); await p.evaluate(() => { Object.assign(__P.etats.unites, {de:0, vers:3}); const w = __P.ouverts.find(o => o.id === 'unites'); w.ob.textContent = ''; __P.OUTILS.find(o => o.id === 'unites').monte(w.ob, __P.etats.unites); }); await att();
    ok((await og()) === '0,075 kg = 75 g', 'unités : 0,075 kg → « ' + await og() + ' »');
    // la bouteille
    await p.evaluate(() => { __P.etats.parts = {forme:'bouteille', n:5, pris:[0, 1, 2]}; __P.etats.entiers = {forme:'bouteille', d:4, a:9}; __P.fenOutil('parts', 'ici'); __P.fenOutil('entiers', 'ici'); __P.range(); }); await att(300);
    ok(await F('parts').locator('.bouteille .part').count() === 5 && await F('parts').locator('.bouteille .part.pris').count() === 3, 'bouteille : 5 parts dont 3 prises dans « Couper et prendre »');
    await F('parts').locator('.bouteille .part').nth(4).click(); await att(); ok(await F('parts').locator('.bouteille .part.pris').count() === 4, 'bouteille : toucher une part la prend');
    ok(await F('entiers').locator('.bouteille').count() === 3 && (await F('entiers').locator('.otxt').innerText()).includes('bouteille est partagée'), 'bouteille : 9/4 → 3 bouteilles, texte accordé');
    ok(errs.length === 0, 'outils : aucune erreur → ' + errs.join(' | ')); await c.close(); }

  /* ───── grand écran : des fenêtres ───── */
  { const {c, p, errs} = await ouvrePage(1280, 800, false), att = (t) => p.waitForTimeout(t || 150);
    await p.evaluate(() => { __P.scene(4, 1); }); await att(500); await p.locator('#nav .ouvreBoite').click(); await att();
    await p.locator('#tliste .tout.reco[data-outil=tableau]').click(); await att(300); let f = await FE(p);
    ok(f.mode === '' && !(await p.locator('#feuille').isVisible()) && await p.locator('#bureau > .fen[data-id=tableau]').isVisible(), 'PC : l’outil s’ouvre en fenêtre, à côté de la leçon'); ok(await p.evaluate(() => document.body.classList.contains('multi')), 'PC : le bureau passe en fenêtres');
    await p.locator('#ans button').first().click(); await att(); await p.locator('#scene .part').nth(0).click(); await att(250); ok(JSON.parse(await E(p, 'tableau')).d === 1, 'PC : l’outil suit la leçon (0,1) → ' + await E(p, 'tableau'));
    ok(await p.locator('#lie').isVisible(), 'PC : les vues restent à côté du dessin');
    const ordre = () => p.evaluate(() => [...document.querySelectorAll('#bureau > .fen')].map(x => x.dataset.id).join());
    ok(await ordre() === 'lecon,tableau', 'PC : ordre de départ → ' + await ordre()); await p.locator('.fen[data-id=tableau] .fbar button[data-mv="-1"]').click(); await att(); ok(await ordre() === 'tableau,lecon', 'PC : la flèche déplace la fenêtre → ' + await ordre());
    await p.locator('#nav .ouvreBoite').click(); await att(); ok(await p.locator('#allerTable').isVisible(), 'PC : « Voir les outils seuls » est proposé'); await p.locator('#allerTable').click(); await att();
    ok(!(await p.locator('#fenLecon').isVisible()) && await p.locator('#tablebar').isVisible(), 'PC : outils seuls → la leçon est cachée'); await p.locator('#tableRetour').click(); await att(); ok(await p.locator('#fenLecon').isVisible(), 'PC : « Revenir à la leçon »');
    // l'écran rétrécit : les fenêtres passent dans la feuille, puis reviennent
    await p.setViewportSize({width:400, height:760}); await att(400); f = await FE(p); ok(f.mode === 'bas' && await p.locator('#feuille .fen[data-id=tableau]').isVisible(), 'écran rétréci → l’outil passe dans la feuille');
    await p.setViewportSize({width:1280, height:800}); await att(400); f = await FE(p); ok(f.mode === '' && await p.locator('#bureau > .fen[data-id=tableau]').isVisible(), 'écran agrandi → l’outil redevient une fenêtre');
    await p.locator('.fen[data-id=tableau] .ferme').click(); await att(); f = await FE(p); ok(f.n === 0 && !(await p.evaluate(() => document.body.classList.contains('multi'))), 'PC : la croix ferme la fenêtre');
    ok(errs.length === 0, 'PC : aucune erreur → ' + errs.join(' | ')); await c.close(); }

  /* ───── téléphone couché : la feuille sur le côté ───── */
  { const {c, p, errs} = await ouvrePage(896, 414, true), att = (t) => p.waitForTimeout(t || 150);
    await p.evaluate(() => { __P.scene(4, 1); }); await att(500); await p.locator('#nav .ouvreBoite').tap(); await att(); await p.locator('#tliste .tout.reco[data-outil=tableau]').tap(); await att(300);
    let f = await FE(p), g = await p.evaluate(() => { const r = document.getElementById('feuille').getBoundingClientRect(); return [Math.round(r.left), Math.round(r.width), Math.round(r.height)]; });
    ok(f.mode === 'cote' && Math.abs(g[1] - 448) < 4 && g[0] > 440, 'couché : la feuille prend la moitié droite → ' + g); ok(await p.locator('#ask').isVisible(), 'couché : la question reste visible');
    await p.locator('.fbas').tap(); await att(); g = await p.evaluate(() => Math.round(document.getElementById('feuille').getBoundingClientRect().width)); ok(g < 70, 'couché : réduite → une bande étroite → ' + g);
    await p.locator('.fhaut').tap(); await p.locator('.fhaut').tap(); await att(); f = await FE(p); ok(f.etat === 'haut' && !(await p.locator('#fenLecon').isVisible()), 'couché : en grand');
    ok(errs.length === 0, 'couché : aucune erreur → ' + errs.join(' | ')); await c.close(); }
  console.log(rate ? `${rate} RATÉ(S) sur ${bon + rate}` : `Tout est bon (${bon} vérifications)`); await b.close(); })();
