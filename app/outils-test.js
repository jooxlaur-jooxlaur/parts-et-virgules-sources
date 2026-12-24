// Les outils refaits et nouveaux : on agit dessus (souris, puis doigt simulé) et on lit ce que l'outil écrit.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); let ko = 0; const dit = (ok, t) => { if(!ok) ko++; console.log((ok ? '  ok  ' : '  RATÉ ') + t); };
  for(const [nom, w, hh, touch] of [['tel 414x896 (doigt)', 414, 896, true], ['PC 1440x900 (souris)', 1440, 900, false]]){ console.log('== ' + nom);
    const ctx = await b.newContext({viewport:{width:w, height:hh}, hasTouch:touch, isMobile:touch}); const p = await ctx.newPage(); p.setDefaultTimeout(5000); const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
    await p.goto('file://' + require('path').resolve(process.argv[2] || '/home/user/jeu-fractions/parts-et-virgules.html') + '?test'); const cdp = await ctx.newCDPSession(p);
    const ouvre = async id => { await p.evaluate(id => { __P.ouverts.slice().forEach(o => o.el.remove()); __P.ouverts.length = 0; __P.etats[id] = {jeu:'libre'}; __P.vue(true); __P.FE.etat = 'haut'; __P.fenOutil(id, 'table'); __P.vue(true); }, id); await p.waitForTimeout(200); };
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
    dit(tir.n === 20 && tir.r.length === 5, `tiroir : ${tir.n} outils, rayons : ${tir.r.join(' · ')}`); await p.locator('#tiroirFermer').click(); await p.reload(); await p.waitForTimeout(300);

    /* additionner, soustraire */
    await ouvre('ajouter'); let a = await og('ajouter'); dit(a.includes('?'), `additionner · départ, bas différents : « ${a} »`);
    await touche(bouton('ajouter', 'Recouper')); a = await frs('ajouter'); dit(a === '1/2 1/4 3/4', `additionner · après « Recouper » : ${a}`);
    await touche(F('ajouter').locator('.seg button', {hasText:'Enlever'})); a = await frs('ajouter'); dit(a === '1/2 1/4 1/4', `soustraire : ${a}`);
    await touche(st('ajouter', 'B haut', '+')); await touche(st('ajouter', 'B haut', '+')); await touche(bouton('ajouter', 'Recouper')); a = await og('ajouter'); dit(a.includes('?') && (await txt('ajouter')).includes('On ne peut pas enlever 3 parts'), `soustraire plus que ce qu'on a : « ${a} »`);
    dit(await bouton('ajouter', 'Échanger').isVisible(), 'soustraire · « Échanger A et B » est proposé'); await touche(st('ajouter', 'A bas', '+')); await touche(F('ajouter').locator('.seg button', {hasText:'Ajouter'})); await touche(bouton('ajouter', 'Recouper')); a = await frs('ajouter'); dit(a === '1/3 3/4 13/12 1/12', `1/3 + 3/4 : ${a} · ${await og('ajouter')}`);
    await pique('ajouter', 36 + 232*7.5/12, 30); a = await frs('ajouter'); dit(a.startsWith('2/3 3/4 17/12'), `toucher la tablette A recoupée (8e part sur 12) → ${a}`);

    /* multiplier */
    await ouvre('fois'); dit((await frs('fois')) === '2/5 6/5 1/5', `multiplier · entier × fraction : ${await og('fois')}`);
    await touche(bouton('fois', 'Fraction × fraction')); a = await frs('fois'); dit(a === '1/2 2/5 2/10' && (await txt('fois')).includes('recoller'), `multiplier · rectangle : ${a}`);
    { const q = await p.evaluate(() => { const c = document.querySelector('.fen[data-id="fois"] svg .rcadre'); const g = n => +c.getAttribute(n); return [g('x'), g('y'), g('width'), g('height')]; }); await pique('fois', q[0] + q[2]*2.5/5, q[1] + q[3]*1.5/2); } a = await frs('fois'); dit(a === '2/2 3/5 6/10', `toucher la case (3e colonne, 2e rangée) → ${a}`);
    dit(await F('fois').locator('.st', {hasText:'Fois'}).isHidden() && await F('fois').locator('.st', {hasText:'Deuxième fraction, bas'}).isVisible(), 'multiplier · les bons boutons selon le mode');

    /* diviser */
    await ouvre('diviser'); a = await og('diviser'); dit(/2 ÷ .*= 8/.test(a), `diviser · 2 ÷ 1/4 : « ${a} »`);
    await touche(st('diviser', 'Haut', '+')); await touche(st('diviser', 'Haut', '+')); a = await frs('diviser'); const td0 = await txt('diviser'); await touche(bouton('diviser', 'Voir le calcul écrit')); const td = await txt('diviser'); dit(a === '3/4 8/3 2/3' && td0.includes('2 paquets') && !td0.includes('inverse') && td.includes('inverse'), `diviser · 2 ÷ 3/4, puis « Voir le calcul écrit » : ${a} · ${td.slice(0, 150)}`); await touche(bouton('diviser', 'Cacher le calcul'));
    const coul = await F('diviser').locator('svg .part').evaluateAll(l => l.map(x => x.classList.contains('pris') ? 'o' : x.classList.contains('deux') ? 'v' : '.').join('')); dit(coul === 'ooovvv..', `diviser · les paquets en couleur : ${coul}`);

    /* glisse-nombre */
    await ouvre('glisse'); await touche(bouton('glisse', '× 10')); await touche(bouton('glisse', '× 10')); a = await og('glisse'); dit(/^2,5 × 100 = 250/.test(a), `glisse · × 10 deux fois : « ${a} »`);
    await tire('glisse', 170, 130, 170 + 44*3, 130); a = await og('glisse'); dit(a === '2,5 ÷ 10 = 0,25', `glisse · tirer de 3 colonnes à droite : « ${a} »`);
    await ecris('glisse', 'Ton nombre', '0,045'); a = await og('glisse'); dit(a === '0,045', `glisse · écrire 0,045 : « ${a} »`);
    await touche(bouton('glisse', 'Puissances de 10')); await touche(bouton('glisse', '× 10')); a = await txt('glisse'); dit(a.includes('0,045 × 10 = 0,45') && a.includes('10'), `glisse · puissances : « ${a.slice(0, 120)} »`);
    await ecris('glisse', 'Ton nombre', '0'); dit(/Zéro ne marche pas ici/.test((a = await F('glisse').locator('.octl').innerText())), 'glisse · écrire 0 [' + a.replace(/\s+/g, ' ').slice(0, 90) + '] : la raison est écrite à côté du champ'); a = await p.evaluate(() => __P.etats.glisse.n); dit(a === '0,045', `glisse · écrire 0 ne casse rien (reste ${a})`);
    await ecris('glisse', 'Ton nombre', 'abc12.5xyz'); a = await p.evaluate(() => __P.etats.glisse.n); dit(a === '12,5', `glisse · « abc12.5xyz » devient ${a}`);

    /* arrondir */
    await ouvre('arrondir'); a = await og('arrondir'); dit(a.startsWith('3,47 ≈ 3,5'), `arrondir · départ : « ${a} »`);
    await touche(bouton('arrondir', 'À l’unité')); a = await og('arrondir'); dit(/^3,47 ≈ 3($| )/.test(a), `arrondir à l'unité : « ${a} »`);
    await touche(bouton('arrondir', 'Au centième')); a = await txt('arrondir'); dit(a.includes('déjà rond'), `arrondir au centième : « ${a.slice(0, 70)} »`);
    await ecris('arrondir', 'Ton nombre', '2,345'); a = await txt('arrondir'); dit(a.startsWith('2,345 ≈ 2,35') && a.includes('Pile au milieu'), `arrondir 2,345 au centième : « ${a.slice(0, 110)} »`);
    await tire('arrondir', 34 + 272*.5, 100, 34 + 272*.2, 100); a = await og('arrondir'); dit(a.startsWith('2,342 ≈ 2,34'), `arrondir · tirer le triangle sur le 2e trait : « ${a} »`);
    await tire('arrondir', 34 + 272*.2, 100, 34 + 272*1.2, 100); a = await og('arrondir'); dit(a.startsWith('2,35 ≈ 2,35'), `arrondir · tirer jusqu'au bout : « ${a} »`);

    /* poser l'opération */
    await ouvre('posee'); a = await og('posee'); dit(a === '12,5 + 3,75 = ?', `poser · départ pas aligné : « ${a} »`);
    await tire('posee', 200, 142, 200 - 36, 142); a = await og('posee'); dit(a === '12,5 + 3,75 = ?' && await bouton('posee', 'Colonne suivante').isVisible(), `poser · tirer le bas d'une colonne à gauche : « ${a} »`);
    await touche(F('posee').locator('.seg button', {hasText:'Enlever'})); for(let i = 0; i < 9 && await bouton('posee', 'Colonne suivante').isVisible(); i++) await touche(bouton('posee', 'Colonne suivante')); a = await og('posee'); dit(a === '12,5 − 3,75 = 8,75', `poser · soustraire : « ${a} »`);
    await touche(bouton('posee', 'Reprendre')); await tire('posee', 200, 142, 200 + 36, 142); a = await og('posee'); dit(a.endsWith('= ?') && await bouton('posee', 'Aligner').isVisible(), `poser · tirer à droite : « ${a} », bouton « Aligner » visible`);
    await ecris('posee', 'Bas', '20'); await touche(bouton('posee', 'Aligner')); for(let i = 0; i < 9 && await bouton('posee', 'Colonne suivante').isVisible(); i++) await touche(bouton('posee', 'Colonne suivante')); a = await og('posee'); dit(a === '12,5 − 20 = −7,5', `poser · 12,5 − 20 : « ${a} »`);
    const res = await F('posee').locator('svg .res').evaluateAll(l => l.map(x => x.textContent).join('')); dit(res.replace(/[^\d,−]/g, '').includes('7') && res.includes('−'), `poser · le résultat est écrit dans le dessin : ${res}`);

    /* pourcentage d'un prix */
    await ouvre('solde'); a = await txt('solde'); dit(a.startsWith('25 % de 40 € = 10 €') && a.includes('30 €'), `prix · départ : « ${a.slice(0, 120)} »`);
    await touche(bouton('solde', 'Hausse')); a = await txt('solde'); dit(a.includes('50 €') && a.includes('ajoute'), `prix · hausse : « ${a.slice(60, 170)} »`);
    await touche(bouton('solde', 'Réduction')); await tire('solde', 20 + 75, 96, 20 + 150, 96); a = await og('solde'); dit(a === '50 % de 40 € = 20 €', `prix · tirer la barre jusqu'à la moitié : « ${a} »`);
    await ecris('solde', 'Prix', '19,99'); for(let i = 0; i < 0; i++); await p.evaluate(() => { __P.etats.solde.p = 15; }); await touche(st('solde', '%', '+')); a = await txt('solde'); dit(a.startsWith('16 % de 19,99 € ≈ 3,20 €') && a.includes('16,79 €'), `prix · 16 % de 19,99 € : « ${a.slice(0, 140)} »`);

    /* proportion */
    await ouvre('proportion'); a = await txt('proportion'); dit(a.startsWith('Pour 5 personnes : 250 g') && a.includes('50 g pour 1 personne'), `proportion · recette : « ${a.slice(0, 90)} »`);
    await touche(bouton('proportion', 'Prix')); a = await txt('proportion'); dit(a.startsWith('Pour 5 kilos : 15 €'), `proportion · prix (6 € pour 2 kilos) : « ${a.slice(0, 80)} »`);
    await p.evaluate(() => Object.assign(__P.etats.proportion, {a:6, b:60, c:6})); await touche(st('proportion', 'Pour', '+')); a = await txt('proportion'); dit(a.includes('à peu près 8,57') && a.includes('≈ 51,43'), `proportion · 60 € pour 7 kilos : « ${a.slice(0, 110)} »`);

    /* nombres négatifs */
    await ouvre('relatifs'); a = await og('relatifs'); dit(a === '2 − 5 = −3', `négatifs · départ : « ${a} »`);
    await p.evaluate(() => { __P.etats.relatifs.b = -4; }); await touche(st('relatifs', 'Nombre', '−')); a = await txt('relatifs'); dit(a.startsWith('2 − (−5) = 7') && a.includes('dette'), `négatifs · soustraire un négatif : « ${a.slice(0, 100)} »`);
    const px = v => 20 + 300*(v + 10)/20; await tire('relatifs', px(7), 100, px(-4), 100); a = await og('relatifs'); dit(a === '2 − 6 = −4', `négatifs · tirer l'arrivée jusqu'à −4 : « ${a} »`);
    await tire('relatifs', px(2), 104, px(-8), 104); a = await og('relatifs'); dit(a === '−8 − (−4) = −4', `négatifs · tirer le départ jusqu'à −8 : « ${a} »`);

    /* rester appuyé sur + */
    await ouvre('diviser'); const plus = st('diviser', 'Bas', '+'), bb = await plus.boundingBox(); await p.mouse.move(bb.x + bb.width/2, bb.y + bb.height/2); await p.mouse.down(); await p.waitForTimeout(1100); await p.mouse.up(); await p.waitForTimeout(100);
    a = await p.evaluate(() => __P.etats.diviser.b); dit(a >= 7, `rester appuyé sur « + » : le bas passe de 4 à ${a}`);
    if(touch){ const hb = await p.evaluate(() => { const x = document.querySelector('.fen[data-id="diviser"] .st button').getBoundingClientRect(); return Math.round(x.width) + '×' + Math.round(x.height); }); dit(hb === '44×44', `boutons − / + au doigt : ${hb} px`); }

    /* chaque outil, ouvert seul : tient-il dans sa fenêtre ? et le panneau dit à quoi il sert, et pour quels chapitres */
    const ids = await p.evaluate(() => __P.OUTILS.map(o => o.id)); const petits = [];
    for(const id of ids){ await ouvre(id); const t = await p.evaluate(id => { const f = document.querySelector(`.fen[data-id="${id}"]`), sv = f.querySelector('.ob svg').getBoundingClientRect(), ob = f.querySelector('.ob'); return {id, sw:Math.round(sv.width), sh:Math.round(sv.height), larg:ob.scrollWidth - ob.clientWidth, sert:/Sers-t’en quand .*Chapitres? \d/.test(f.querySelector('.ogeste').textContent.replace(/\s+/g, ' ')), modes:f.querySelectorAll('.omode button').length, noms:[...f.querySelectorAll('button')].filter(b => !(b.getAttribute('aria-label') || b.textContent).trim()).length}; }, id); if(t.sh < 120 || t.sw < 150 || t.larg > 1 || !t.sert || t.modes !== 2 || t.noms) petits.push(t); }
    dit(ids.length === 20 && !petits.length, `20 outils ouverts un par un : dessin lisible, à quoi il sert, chapitres, deux modes, boutons nommés${petits.length ? ' — sauf ' + JSON.stringify(petits) : ''}`);

    /* « Je parie » : la question d'abord, la réponse de l'outil après — 6 paris par outil */
    const fuites = [], casse = []; for(const id of ids) for(let k = 0; k < 6; k++){ await p.evaluate(id => { __P.ouverts.slice().forEach(o => o.el.remove()); __P.ouverts.length = 0; __P.etats[id] = {jeu:'pari'}; __P.vue(true); __P.FE.etat = 'haut'; __P.fenOutil(id, 'table'); __P.vue(true); }, id); await p.waitForTimeout(40);
      const r = await p.evaluate(id => { const f = document.querySelector(`.fen[data-id="${id}"]`), vis = e => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', P = __P.etats[id].P; if(!P || !vis(f.querySelector('.ojeu'))) return {e:'pas de question'}; const ot = f.querySelector('.otxt'); if(P.o && vis(ot) && ot.textContent.trim()) return {fuite:ot.textContent.slice(0, 60)}; if(P.o){ if(new Set(P.o).size !== P.o.length || P.o.length < 2) return {e:'choix en double : ' + P.o.join('|')}; const L = [...f.querySelectorAll('.orep button')]; if(L.length !== P.o.length) return {e:L.length + ' boutons'}; const j = window.__k = (window.__k || 0) + 1; const bon = j % 2; const i = bon ? P.k : (P.k + 1) % P.o.length; L[i].click(); return {bon}; } return {faire:1}; }, id); await p.waitForTimeout(40);
      if(r.fuite) fuites.push(id + ' : ' + r.fuite); if(r.e) casse.push(id + ' : ' + r.e);
      const v = await p.evaluate(id => { const f = document.querySelector(`.fen[data-id="${id}"]`); return f.querySelector('.ojeu').textContent; }, id); if('bon' in r && !v.includes(r.bon ? 'Juste' : 'Ce n')) casse.push(id + ' : verdict « ' + v.slice(0, 60) + ' » attendu ' + r.bon); if('bon' in r && !r.bon && !v.includes('La bonne réponse')) casse.push(id + ' : bonne réponse pas dite'); }
    dit(!fuites.length, 'parier · aucun outil n’écrit la réponse avant' + (fuites.length ? ' : ' + fuites.join(' | ') : '')); dit(!casse.length, 'parier · question, choix, verdict, bonne réponse' + (casse.length ? ' : ' + [...new Set(casse)].join(' | ') : ''));
    /* « Fais-le » : vérifier sans rien faire dit « Pas encore » */
    await p.evaluate(() => { __P.ouverts.slice().forEach(o => o.el.remove()); __P.ouverts.length = 0; }); for(let k = 0; k < 12; k++){ await p.evaluate(() => { __P.ouverts.slice().forEach(o => o.el.remove()); __P.ouverts.length = 0; __P.etats.parts = {jeu:'pari'}; __P.fenOutil('parts', 'table'); __P.vue(true); }); if(await p.evaluate(() => !__P.etats.parts.P.o)) break; }
    await touche(F('parts').locator('.ojeu button', {hasText:'Vérifier'})); a = await F('parts').locator('.ojeu').innerText(); dit(a.includes('Pas encore'), 'faire · vérifier trop tôt : « Pas encore » et pourquoi');

    /* compter de n en n */
    await ouvre('compter'); for(let i = 0; i < 4; i++){ await touche(bouton('compter', 'Un saut')); await p.waitForTimeout(500); } a = await txt('compter'); dit(a.includes('3, 6, 9, 12') && a.includes('4 sauts'), `compter · 4 sauts de 3 : « ${a.slice(0, 60)} »`);
    dit(await F('compter').locator('svg path.saut').count() === 4, 'compter · 4 sauts dessinés'); await pique('compter', 20 + 300*.6, 116); await p.waitForTimeout(1300); a = await txt('compter'); dit(a.includes('6 sauts'), 'compter · toucher le 6e trait : la ligne y va saut par saut');

    /* le tableau : l'échange se voit */
    await ouvre('tableau'); await p.evaluate(() => Object.assign(__P.etats.tableau, {u:1, d:8, c:0, m:0, niv:1})); await touche(F('tableau').locator('[data-k="d"]')); a = await p.evaluate(() => __P.etats.tableau.d); dit(a === 9, `tableau · 8 dixièmes, j'en ajoute 1 : ${a}`);
    await touche(F('tableau').locator('[data-k="d"]')); await p.waitForTimeout(60); a = await p.evaluate(() => __P.etats.tableau.d + ' ' + document.querySelector('.fen[data-id="tableau"] .otxt').textContent); dit(/^10 .*10 dixièmes/.test(a), 'tableau · on voit d’abord 10 dixièmes'); await p.waitForTimeout(700); dit(await F('tableau').locator('svg .colle').count() === 1, 'tableau · les 10 se collent dans un cadre'); await p.waitForTimeout(1600); a = await txt('tableau'); dit(a.includes('10 dixièmes = 1 unité') && a.includes('2,0 ='), `tableau · puis 1 unité de plus : « ${a.slice(0, 110)} »`);
    await touche(F('tableau').locator('button[aria-label="Moins : Dixièmes"]')); await p.waitForTimeout(1500); a = await txt('tableau'); dit(a.includes('1,9 =') && a.includes('1 unité = 10 dixièmes'), 'tableau · et à l’envers : 1 unité se casse en 10 dixièmes');

    /* à côté d'une leçon : il dort avant la réponse, il se réveille après */
    await p.reload(); await p.waitForTimeout(300); await p.evaluate(() => void __P.jouer(3, 1)); await p.waitForTimeout(900); await p.locator('.ouvreBoite:visible').first().click(); await p.locator('#tliste [data-outil="comparer"]').first().click(); await p.waitForTimeout(400);
    a = await p.evaluate(() => { const f = document.querySelector('.fen[data-id="comparer"]'); return {t:f.classList.contains('tait'), d:f.querySelector('.odort').innerText, o:f.querySelector('.ob').getClientRects().length}; }); dit(a.t && a.d.includes('dort') && !a.o, `leçon · avant la réponse, l'outil dort et ne montre rien : ${JSON.stringify(a)}`);
    await p.evaluate(() => { if(__P.modeF()) document.querySelector('.frev').click(); }); await p.waitForTimeout(400); await p.locator('#ans button').first().click(); await p.waitForTimeout(3000); a = await p.evaluate(() => ({t:document.querySelector('.fen[data-id="comparer"]').classList.contains('tait'), e:__P.etats.comparer})); dit(!a.t && a.e.b1 === 8, `leçon · après, il a les nombres de la page (${a.e.a1}/${a.e.b1})`);
    dit(!errs.length, 'aucune erreur de page' + (errs.length ? ' : ' + errs.slice(0, 3).join(' | ') : '')); await ctx.close(); }
  console.log(ko ? `\n${ko} RATÉ(S)` : '\nTout est bon.'); await b.close(); })();
