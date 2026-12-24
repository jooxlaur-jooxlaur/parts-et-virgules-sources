// Les outils refaits et nouveaux : on agit dessus (souris, puis doigt simulé) et on lit ce que l'outil écrit.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); let ko = 0; const dit = (ok, t) => { if(!ok) ko++; console.log((ok ? '  ok  ' : '  RATÉ ') + t); };
  for(const [nom, w, hh, touch] of [['tel 414x896 (doigt)', 414, 896, true], ['PC 1440x900 (souris)', 1440, 900, false]]){ console.log('== ' + nom);
    const ctx = await b.newContext({viewport:{width:w, height:hh}, hasTouch:touch, isMobile:touch}); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); const cdp = await ctx.newCDPSession(p);
    const ouvre = async id => { await p.evaluate(id => { __P.ouverts.slice().forEach(o => o.el.remove()); __P.ouverts.length = 0; delete __P.etats[id]; __P.vue(true); __P.FE.etat = 'haut'; __P.fenOutil(id, 'table'); __P.vue(true); }, id); await p.waitForTimeout(200); };
    const F = id => p.locator(`.fen[data-id="${id}"]`);
    const og = async id => (await F(id).locator('.og').innerText()).replace(/\s+/g, ' ').trim(), txt = async id => (await F(id).locator('.otxt').innerText()).replace(/\s+/g, ' ').trim();
    const frs = id => F(id).locator('.og .fr').evaluateAll(l => l.map(f => f.querySelector('.n').textContent + '/' + f.querySelector('.d').textContent).join(' '));
    const touche = async loc => { touch ? await loc.tap() : await loc.click(); await p.waitForTimeout(90); };
    const bouton = (id, t) => F(id).locator('.octl button', {hasText:t}).first();
    const st = (id, lab, signe) => F(id).locator('.st', {has:p.locator('small', {hasText:new RegExp('^' + lab + '$')})}).locator('button').nth(signe === '+' ? 1 : 0);
    const ou = (id, x, y) => p.evaluate(([id, x, y]) => { const sv = document.querySelector(`.fen[data-id="${id}"] .ob svg`), q = sv.createSVGPoint(); q.x = x; q.y = y; const r = q.matrixTransform(sv.getScreenCTM()); return [r.x, r.y]; }, [id, x, y]);
    const tire = async (id, x1, y1, x2, y2) => { const [a, b1] = await ou(id, x1, y1), [c, d] = await ou(id, x2, y2);
      if(!touch){ await p.mouse.move(a, b1); await p.mouse.down(); await p.mouse.move((a + c)/2, (b1 + d)/2, {steps:4}); await p.mouse.move(c, d, {steps:4}); await p.mouse.up(); }
      else { await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x:a, y:b1}]}); for(let i = 1; i <= 6; i++) await cdp.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:a + (c - a)*i/6, y:b1 + (d - b1)*i/6}]}); await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]}); await p.waitForTimeout(700); }      // le navigateur ignore un toucher qui suit de trop près un glissé simulé très rapide
      await p.waitForTimeout(120); };
    const ecris = async (id, lab, v) => { const i = F(id).locator(`input[aria-label="${lab}"]`); await i.fill(v); await i.blur(); await p.waitForTimeout(90); };
    const pique = async (id, x, y) => { const [a, b1] = await ou(id, x, y); touch ? await p.touchscreen.tap(a, b1) : await p.mouse.click(a, b1); await p.waitForTimeout(90); };

    /* le tiroir */
    await p.evaluate(() => { __P.jouer(0, 0); }); await p.waitForTimeout(200); await p.locator('.ouvreBoite:visible').first().click(); await p.waitForTimeout(200);
    const tir = await p.evaluate(() => ({n:document.querySelectorAll('#tliste .tout:not(.reco)').length, r:[...document.querySelectorAll('#tliste .rayon')].map(x => x.textContent)}));
    dit(tir.n === 19 && tir.r.length === 5, `tiroir : ${tir.n} outils, rayons : ${tir.r.join(' · ')}`); await p.locator('#tiroirFermer').click();

    /* additionner, soustraire */
    await ouvre('ajouter'); let a = await og('ajouter'); dit(a.includes('?'), `additionner · départ, bas différents : « ${a} »`);
    await touche(bouton('ajouter', 'Recouper')); a = await frs('ajouter'); dit(a === '1/2 1/4 3/4', `additionner · après « Recouper » : ${a}`);
    await touche(F('ajouter').locator('.seg button', {hasText:'−'})); a = await frs('ajouter'); dit(a === '1/2 1/4 1/4', `soustraire : ${a}`);
    await touche(st('ajouter', 'B haut', '+')); await touche(st('ajouter', 'B haut', '+')); a = await og('ajouter'); dit(/−/.test(a.split('=')[1] || '') && (await txt('ajouter')).includes('négatif'), `soustraire plus que ce qu'on a : « ${a} »`);
    await touche(st('ajouter', 'A bas', '+')); await touche(F('ajouter').locator('.seg button', {hasText:'+'})); a = await frs('ajouter'); dit(a === '1/3 3/4 13/12 1/12', `1/3 + 3/4 : ${a} · ${await og('ajouter')}`);
    await pique('ajouter', 36 + 232*7.5/12, 35); a = await frs('ajouter'); dit(a.startsWith('2/3 3/4 17/12'), `toucher la tablette A recoupée (8e part sur 12) → ${a}`);

    /* multiplier */
    await ouvre('fois'); dit((await frs('fois')) === '2/5 6/5 1/5', `multiplier · entier × fraction : ${await og('fois')}`);
    await touche(bouton('fois', 'Fraction × fraction')); a = await frs('fois'); dit(a === '1/2 2/5 2/10 1/5', `multiplier · rectangle : ${a}`);
    await pique('fois', 62 + 226*2.5/5, 56 + 196*1.5/2); a = await frs('fois'); dit(a === '2/2 3/5 6/10 3/5', `toucher la case (3e colonne, 2e rangée) → ${a}`);
    dit(await F('fois').locator('.st', {hasText:'Fois'}).isHidden() && await F('fois').locator('.st', {hasText:'2e bas'}).isVisible(), 'multiplier · les bons boutons selon le mode');

    /* diviser */
    await ouvre('diviser'); a = await og('diviser'); dit(/2 ÷ .*= 2 × 4 = 8/.test(a), `diviser · 2 ÷ 1/4 : « ${a} »`);
    await touche(st('diviser', 'Haut', '+')); await touche(st('diviser', 'Haut', '+')); a = await frs('diviser'); const td = await txt('diviser'); dit(a === '3/4 4/3 8/3 2/3' && td.includes('2 paquets') && td.includes('il reste 2 parts'), `diviser · 2 ÷ 3/4 : ${a} · ${td.slice(0, 150)}`);
    const coul = await F('diviser').locator('svg .part').evaluateAll(l => l.map(x => x.classList.contains('pris') ? 'o' : x.classList.contains('deux') ? 'v' : '.').join('')); dit(coul === 'ooovvv..', `diviser · les paquets en couleur : ${coul}`);

    /* glisse-nombre */
    await ouvre('glisse'); await touche(bouton('glisse', '× 10')); await touche(bouton('glisse', '× 10')); a = await og('glisse'); dit(a === '2,5 × 100 = 250', `glisse · × 10 deux fois : « ${a} »`);
    await tire('glisse', 170, 130, 170 + 44*3, 130); a = await og('glisse'); dit(a === '2,5 ÷ 10 = 0,25', `glisse · tirer de 3 colonnes à droite : « ${a} »`);
    await ecris('glisse', 'Ton nombre', '0,045'); a = await og('glisse'); dit(a === '0,045', `glisse · écrire 0,045 : « ${a} »`);
    await touche(bouton('glisse', 'Puissances de 10')); await touche(bouton('glisse', '× 10')); a = await txt('glisse'); dit(a.includes('0,045 × 10 = 0,45') && a.includes('0,45 = 4,5 × 10−1'), `glisse · puissances : « ${a.slice(0, 120)} »`);
    await ecris('glisse', 'Ton nombre', '0'); a = await p.evaluate(() => __P.etats.glisse.n); dit(a === '0,045', `glisse · écrire 0 ne casse rien (reste ${a})`);
    await ecris('glisse', 'Ton nombre', 'abc12.5xyz'); a = await p.evaluate(() => __P.etats.glisse.n); dit(a === '12,5', `glisse · « abc12.5xyz » devient ${a}`);

    /* arrondir */
    await ouvre('arrondir'); a = await og('arrondir'); dit(a.startsWith('3,47 ≈ 3,5'), `arrondir · départ : « ${a} »`);
    await touche(bouton('arrondir', 'À l’unité')); a = await og('arrondir'); dit(a.startsWith('3,47 ≈ 3 '), `arrondir à l'unité : « ${a} »`);
    await touche(bouton('arrondir', 'Au centième')); a = await txt('arrondir'); dit(a.includes('déjà rond'), `arrondir au centième : « ${a.slice(0, 70)} »`);
    await ecris('arrondir', 'Ton nombre', '2,345'); a = await txt('arrondir'); dit(a.startsWith('2,345 ≈ 2,35') && a.includes('Pile au milieu'), `arrondir 2,345 au centième : « ${a.slice(0, 110)} »`);
    await tire('arrondir', 34 + 272*.5, 100, 34 + 272*.2, 100); a = await og('arrondir'); dit(a.startsWith('2,342 ≈ 2,34'), `arrondir · tirer le triangle sur le 2e trait : « ${a} »`);
    await tire('arrondir', 34 + 272*.2, 100, 34 + 272*1.2, 100); a = await og('arrondir'); dit(a.startsWith('2,35 ≈ 2,35'), `arrondir · tirer jusqu'au bout : « ${a} »`);

    /* poser l'opération */
    await ouvre('posee'); a = await og('posee'); dit(a === '12,5 + 3,75 = ?', `poser · départ pas aligné : « ${a} »`);
    await tire('posee', 200, 142, 200 - 36, 142); a = await og('posee'); dit(a === '12,5 + 3,75 = 16,25', `poser · tirer le bas d'une colonne à gauche : « ${a} »`);
    await touche(F('posee').locator('.seg button', {hasText:'−'})); a = await og('posee'); dit(a === '12,5 − 3,75 = 8,75', `poser · soustraire : « ${a} »`);
    await touche(F('posee').locator('.recol button').nth(1)); a = await og('posee'); dit(a.endsWith('= ?') && await bouton('posee', 'Aligner').isVisible(), `poser · flèche ▶ : « ${a} », bouton « Aligner » visible`);
    await ecris('posee', 'Bas', '20'); await touche(bouton('posee', 'Aligner')); a = await og('posee'); dit(a === '12,5 − 20 = −7,5', `poser · 12,5 − 20 : « ${a} »`);
    const res = await F('posee').locator('svg .res').evaluateAll(l => l.map(x => x.textContent).join('')); dit(res.replace(/[^\d,−]/g, '').includes('7') && res.includes('−'), `poser · le résultat est écrit dans le dessin : ${res}`);

    /* pourcentage d'un prix */
    await ouvre('solde'); a = await txt('solde'); dit(a.startsWith('25 % de 40 € = 10 €') && a.includes('= 30 €'), `prix · départ : « ${a.slice(0, 120)} »`);
    await touche(bouton('solde', 'Hausse')); a = await txt('solde'); dit(a.includes('40 € + 10 € = 50 €') && a.includes('× 1,25'), `prix · hausse : « ${a.slice(60, 170)} »`);
    await touche(bouton('solde', 'Réduction')); await tire('solde', 20 + 75, 96, 20 + 150, 96); a = await og('solde'); dit(a === '50 % de 40 € = 20 €', `prix · tirer la barre jusqu'à la moitié : « ${a} »`);
    await ecris('solde', 'Prix', '19,99'); for(let i = 0; i < 0; i++); await p.evaluate(() => { __P.etats.solde.p = 15; }); await touche(st('solde', '%', '+')); a = await txt('solde'); dit(a.startsWith('16 % de 19,99 € = 3,20 €') && a.includes('16,79 €'), `prix · 16 % de 19,99 € : « ${a.slice(0, 140)} »`);

    /* proportion */
    await ouvre('proportion'); a = await txt('proportion'); dit(a.startsWith('Pour 6 : 300 g') && a.includes('200 ÷ 4 = 50 g'), `proportion · recette : « ${a.slice(0, 90)} »`);
    await touche(bouton('proportion', 'Prix')); a = await txt('proportion'); dit(a.startsWith('Pour 6 : 90 €'), `proportion · prix (60 € pour 4 kilos) : « ${a.slice(0, 80)} »`);
    await touche(st('proportion', 'Pour', '+')); await touche(st('proportion', 'Pour', '+')); await touche(st('proportion', 'Pour', '+')); a = await txt('proportion'); dit(a.includes('≈ 8,57') && a.includes('≈ 51,43'), `proportion · 60 € pour 7 kilos : « ${a.slice(0, 110)} »`);

    /* nombres négatifs */
    await ouvre('relatifs'); a = await og('relatifs'); dit(a === '2 + (−5) = −3', `négatifs · départ : « ${a} »`);
    await touche(F('relatifs').locator('.seg button', {hasText:'−'})); a = await txt('relatifs'); dit(a.startsWith('2 − (−5) = 7') && a.includes('opposé'), `négatifs · soustraire un négatif : « ${a.slice(0, 100)} »`);
    const px = v => 20 + 300*(v + 10)/20; await tire('relatifs', px(7), 100, px(-4), 100); a = await og('relatifs'); dit(a === '2 − 6 = −4', `négatifs · tirer l'arrivée jusqu'à −4 : « ${a} »`);
    await tire('relatifs', px(2), 104, px(-8), 104); a = await og('relatifs'); dit(a === '−8 − (−4) = −4', `négatifs · tirer le départ jusqu'à −8 : « ${a} »`);

    /* rester appuyé sur + */
    await ouvre('diviser'); const plus = st('diviser', 'Bas', '+'), bb = await plus.boundingBox(); await p.mouse.move(bb.x + bb.width/2, bb.y + bb.height/2); await p.mouse.down(); await p.waitForTimeout(1100); await p.mouse.up(); await p.waitForTimeout(100);
    a = await p.evaluate(() => __P.etats.diviser.b); dit(a >= 7, `rester appuyé sur « + » : le bas passe de 4 à ${a}`);
    if(touch){ const hb = await p.evaluate(() => { const x = document.querySelector('.fen[data-id="diviser"] .st button').getBoundingClientRect(); return Math.round(x.width) + '×' + Math.round(x.height); }); dit(hb === '44×44', `boutons − / + au doigt : ${hb} px`); }

    /* tous les outils ouverts ensemble, puis chacun tient-il dans sa fenêtre ? */
    await p.evaluate(() => { __P.ouverts.slice().forEach(o => o.el.remove()); __P.ouverts.length = 0; __P.OUTILS.forEach(o => __P.fenOutil(o.id, 'table')); __P.vue(true); }); await p.waitForTimeout(400);
    const tailles = await p.evaluate(() => __P.ouverts.map(o => { if(__P.FE.mode){ __P.FE.actif = o.id; __P.FE.etat = 'haut'; __P.range(); } const f = o.el, sv = f.querySelector('.ob svg').getBoundingClientRect(), ob = f.querySelector('.ob'); return {id:f.dataset.id, sw:Math.round(sv.width), sh:Math.round(sv.height), larg:ob.scrollWidth - ob.clientWidth}; }));
    const petits = tailles.filter(t => t.sh < 120 || t.sw < 150 || t.larg > 1); dit(tailles.length === 19 && !petits.length, `19 outils ouverts ensemble : chaque dessin reste lisible${petits.length ? ' — sauf ' + JSON.stringify(petits) : ''}`);
    await p.screenshot({path:`shots/tous-${w}.png`, fullPage:false});
    dit(!errs.length, 'aucune erreur de page' + (errs.length ? ' : ' + errs.slice(0, 3).join(' | ') : '')); await ctx.close(); }
  console.log(ko ? `\n${ko} RATÉ(S)` : '\nTout est bon.'); await b.close(); })();
