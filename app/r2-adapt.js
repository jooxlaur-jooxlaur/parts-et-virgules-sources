// Les vues sous le dessin : la bande glisse, la vue grandit, s'ouvre en grand — vrais gestes, téléphone, tablette et PC.
// Aujourd'hui les vues arrivent quand la page est faite : on répond à « 2,5 est… », on touche la pastille, puis on explore (7,4 ; 37/5 ; …).
// node r2-adapt.js [page.html]
const { chromium } = require('playwright'); const path = require('path'), PAGE = 'file://' + path.resolve(process.argv[2] || '/home/user/jeu-fractions/parts-et-virgules.html') + '?test', DIR = 'w/r2-adapt';
let ok = 0, ko = 0; const dit = (c, m) => { if(c) ok++; else ko++; console.log((c ? 'ok   ' : 'RATÉ ') + m); };
const errs = [];
(async () => { const b = await chromium.launch();
  const ouvre = async (W, H, tactile, ci, i) => { const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:tactile, isMobile:tactile, deviceScaleFactor:tactile ? 2 : 1}), p = await c.newPage(); p.setDefaultTimeout(30000); p.on('pageerror', e => errs.push(String(e)));
    await p.goto(PAGE); await p.waitForFunction(() => window.__P && __P.lie); await p.waitForTimeout(400); await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(500);
    const clic = l => tactile ? l.tap() : l.click(); await clic(p.locator('#ans button', {hasText:'Entre 2 et 3'})); await p.waitForSelector('#next', {state:'visible'}); await p.waitForTimeout(700);
    const past = await p.locator('#lieCache').isVisible(), avant = await p.locator('#lie').isVisible(); if(past) await clic(p.locator('#lieCache')); await p.waitForTimeout(500); dit((past || avant) && await p.locator('#lieVues .vue').first().isVisible(), `${W}×${H} : la page est faite → « Voir les autres dessins » → une vue s’ouvre`);
    return [c, p]; };
  const pose = async (p, id, a, q) => { await p.evaluate(([id, a, q]) => { const L = __P.lie, k = L.conf(); k.dock = [id]; k.ouv = [id]; L.ecris(k); L.libre = {a, b:q}; L.maj(); }, [id, a, q]); await p.waitForTimeout(250); if(await p.locator('#lieCache').isVisible()){ await p.locator('#lieCache').click(); await p.waitForTimeout(400); } };
  const etat = (p, sel) => p.evaluate(sel => { const B = document.querySelector(sel + ' .vcorps') || document.querySelector(sel), R = B.querySelector('.vroul'), sv = B.querySelector('svg'), L = __P.lie.D[0], r = R.getBoundingClientRect(), s = sv.getBoundingClientRect();
    return {gl:R.classList.contains('glisse'), v:R.classList.contains('v'), tient:R.classList.contains('tient'), sl:Math.round(R.scrollLeft), st:Math.round(R.scrollTop), maxL:R.scrollWidth - R.clientWidth, maxT:R.scrollHeight - R.clientHeight, fl:[...B.querySelectorAll('.vfl')].map(x => !x.hidden), a:L.a, b:L.b, box:[Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], svg:[Math.round(s.width), Math.round(s.height)], cap:(B.parentNode.querySelector('.vcap') || {}).textContent, cl:document.getElementById('cadre').className}; }, sel);
  /* ───── téléphone 414×896 ───── */
  { const [c, p] = await ouvre(414, 896, true, 4, 14); const C = '#lieVues .vue';
    // carré 7,4 : bande, on voit la fin
    await pose(p, 'carre', 74, 10); await p.waitForTimeout(150); let e = await etat(p, C); console.log(JSON.stringify(e));
    dit(e.gl && !e.v && e.maxL > 200, 'carré 7,4 : la vue est une bande qui glisse'); dit(e.sl > e.maxL - 5, 'carré 7,4 : on voit la fin (le morceau)'); dit(e.fl[0] && !e.fl[1], 'flèche gauche visible, pas la droite'); dit(/7 carrés \+ 4 colonnes/.test(e.cap), 'légende : ' + e.cap);
    await p.screenshot({path:DIR + '-t-carre74.png'});
    // un glissé du doigt fait défiler, sans changer le nombre
    const cdp = await c.newCDPSession(p), glisse = async (x0, y0, x1, y1) => { await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x:x0, y:y0}]}); for(let i = 1; i <= 8; i++){ await cdp.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:x0 + (x1 - x0)*i/8, y:y0 + (y1 - y0)*i/8}]}); await p.waitForTimeout(16); } await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]}); await p.waitForTimeout(500); };
    await glisse(e.box[0] + 40, e.box[1] + e.box[3]/2, e.box[0] + 170, e.box[1] + e.box[3]/2); let f = await etat(p, C);
    dit(f.sl < e.sl - 60 && f.a === 74, `glissé du doigt : la bande défile (${e.sl} → ${f.sl}), le nombre reste 7,4`); dit(f.fl[0] && f.fl[1], 'au milieu : les deux flèches');
    await p.screenshot({path:DIR + '-t-carre74-milieu.png'});
    // la flèche ramène ; un toucher court règle
    await p.locator(C + ' .vfl.d').tap(); await p.waitForTimeout(200); await p.locator(C + ' .vfl.d').tap().catch(() => {}); await p.waitForTimeout(200); f = await etat(p, C); dit(f.sl > f.maxL - 5, 'flèche droite : retour à la fin');
    const cel = await p.evaluate(() => { const R = [...document.querySelectorAll('#lieVues .vue svg .vgr')].pop().querySelectorAll('rect.vc'); const r = R[7].getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; });
    await p.touchscreen.tap(cel[0], cel[1]); await p.waitForTimeout(200); f = await etat(p, C); dit(f.a === 78 && f.b === 10, `toucher la 8e colonne du dernier carré → 7,8 (${f.a}/${f.b})`);
    // chaque vue, avec un nombre qui déborde
    for(const [id, a, q, mot] of [['barre', 37, 5, /7 tablettes \+ 2 parts/], ['pizza', 19, 4, /4 pizzas \+ 3 parts/], ['bouteille', 74, 10, /7 bouteilles \+ 0,4/], ['droite', 74, 10, /entre 7 et 8/]]){
      await pose(p, id, a, q); await p.waitForTimeout(150); e = await etat(p, C); console.log(id, JSON.stringify(e)); dit(e.gl && (e.v ? e.maxT > 30 : e.maxL > 100), `${id} ${a}/${q} : bande qui glisse` + (e.v ? ' (de haut en bas)' : '')); dit(mot.test(e.cap || ''), `${id} : légende « ${e.cap} »`);
      dit(e.v ? e.st > e.maxT - 5 : e.sl > 20, `${id} : le morceau est sous les yeux`); await p.screenshot({path:`${DIR}-t-${id}.png`}); }
    // droite : toucher un trait règle ; glisser défile
    e = await etat(p, C); const tr = await p.evaluate(() => { const T = [...document.querySelectorAll('#lieVues .vue svg line.tmin, #lieVues .vue svg line.tmaj')], R = document.querySelector('#lieVues .vroul').getBoundingClientRect(); const vis = T.map(t => t.getBoundingClientRect()).filter(r => r.left > R.left + 30 && r.left < R.right - 30); const r = vis[2]; return [r.left + r.width/2, r.top + r.height/2]; });
    await p.touchscreen.tap(tr[0], tr[1]); await p.waitForTimeout(200); f = await etat(p, C); dit(f.a !== 74 && f.b === 10 && f.gl, `droite : toucher un trait règle le nombre (→ ${f.a}/${f.b})`);
    await glisse(e.box[0] + 30, e.box[1] + 50, e.box[0] + 180, e.box[1] + 50); const g = await etat(p, C); dit(g.sl < f.sl - 60 && g.a === f.a, `droite : glisser fait défiler vers 0 (${f.sl} → ${g.sl})`); await p.screenshot({path:DIR + '-t-droite-vers0.png'});
    // tablette : glisser de haut en bas
    await pose(p, 'barre', 37, 5); await p.waitForTimeout(150); e = await etat(p, C); await glisse(e.box[0] + 60, e.box[1] + 20, e.box[0] + 60, e.box[1] + 90); f = await etat(p, C); dit(f.st < e.st - 30 && f.a === 37, `tablette : glisser vers le bas remonte la pile (${e.st} → ${f.st})`);
    // au-delà de 12 : replié comme avant ; petit nombre : plus de bande
    await pose(p, 'carre', 374, 10); await p.waitForTimeout(120); e = await etat(p, C); dit(!e.gl && /37 carrés/.test(e.cap), '37,4 : replié (« 37 × »), pas de bande — ' + e.cap); await p.screenshot({path:DIR + '-t-carre374.png'});
    await pose(p, 'carre', 14, 10); await p.waitForTimeout(120); e = await etat(p, C); dit(!e.gl && e.sl === 0 && !e.fl[0] && !e.fl[1], '1,4 : dessin normal, plus de flèches');
    // grandir : de la place → classe grand ; la page ne déborde pas
    await pose(p, 'carre', 74, 10); await p.waitForTimeout(120); await p.screenshot({path:DIR + '-t-grand-74.png'});
    // en grand
    await p.locator(C + ' .vzoom').tap(); await p.waitForTimeout(250); let G = await p.evaluate(() => { const g = document.getElementById('vGrand'); return g ? {t:g.querySelector('.gtete b').textContent, cap:g.querySelector('.vcap').textContent, sv:g.querySelector('.gcorps svg').getBoundingClientRect().height} : null; });
    dit(G && G.t === 'Carré de 100' && /7 carrés/.test(G.cap) && G.sv > 180, 'le bouton « en grand » ouvre la vue en grand — ' + JSON.stringify(G)); await p.screenshot({path:DIR + '-t-engrand-74.png'});
    e = await etat(p, '#vGrand'); const cel2 = await p.evaluate(() => { const R = [...document.querySelectorAll('#vGrand svg .vgr')].pop().querySelectorAll('rect.vc'); const r = R[1].getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2, r.width]; });
    await p.touchscreen.tap(cel2[0], cel2[1]); await p.waitForTimeout(200); f = await etat(p, '#vGrand'); dit(f.a === 72, `en grand : toucher la 2e colonne → 7,2 (${f.a}/${f.b}) · colonne large de ${Math.round(cel2[2])} px`);
    const petit = await etat(p, C); dit(petit.a === 72, 'la petite carte et la leçon suivent');
    await p.locator('#vGrand .vpas.p').tap(); await p.waitForTimeout(150); f = await etat(p, '#vGrand'); dit(f.a === 73, 'en grand : le bouton + marche (7,3)');
    await p.locator('#vGrand .gx').tap(); await p.waitForTimeout(150); dit(!(await p.locator('#vGrand').count()), '« Fermer » ferme');
    for(const [id, a, q] of [['carre', 14, 10], ['barre', 37, 5], ['pizza', 19, 4], ['bouteille', 74, 10], ['droite', 74, 10], ['droite', 3, 4]]){ await pose(p, id, a, q); await p.waitForTimeout(120); await p.locator(C + ' .vzoom').tap(); await p.waitForTimeout(250); await p.screenshot({path:`${DIR}-g-${id}-${a}.png`}); const n = await p.locator('#vGrand').count(); dit(n === 1, `en grand : ${id} ${a}/${q}`); await p.keyboard.press('Escape'); await p.waitForTimeout(100); }
    dit(!(await p.locator('#vGrand').count()), 'Échap ferme');
    // les pièces n’arrivent qu’avec les centimes

    // changer de page ferme la vue en grand ; pendant un pari, pas de bouton
    await pose(p, 'carre', 74, 10); await p.locator(C + ' .vzoom').tap(); await p.waitForTimeout(200); await p.evaluate(() => { __P.scene(4, 1); }); await p.waitForTimeout(500); dit(!(await p.locator('#vGrand').count()), 'changer de page ferme la vue en grand');
    await c.close(); }
  /* ───── tablette debout 768×1024 : de la place → les vues grandissent ───── */
  { const [c, p] = await ouvre(768, 1024, true, 4, 14); await pose(p, 'carre', 14, 10); await p.waitForTimeout(200); let e = await etat(p, '#lieVues .vue'); const M = await p.evaluate(() => { const M = document.getElementById('milieu'); return M.scrollHeight - M.clientHeight; });
    dit(M <= 2, `tablette : la page ne déborde pas (${M}) — ${e.cl}`); await p.screenshot({path:DIR + '-tab-grand.png'});
    await p.evaluate(() => { const L = __P.lie, k = L.conf(); k.dock = ['carre', 'droite']; k.ouv = ['carre', 'droite']; L.ecris(k); L.libre = {a:74, b:10}; L.maj(); }); await p.waitForTimeout(200); e = await etat(p, '#lieVues .vue'); await p.screenshot({path:DIR + '-tab-2vues.png'}); console.log('tablette 2 vues', e.cl, JSON.stringify(e.svg)); await c.close(); }
  /* ───── petit téléphone 375×667 : pas de place → pas de « grand », rien ne déborde ───── */
  { const [c, p] = await ouvre(375, 667, true, 4, 14); await pose(p, 'carre', 74, 10); await p.waitForTimeout(150); const e = await etat(p, '#lieVues .vue'), M = await p.evaluate(() => { const M = document.getElementById('milieu'); return M.scrollHeight - M.clientHeight; });
    dit(e.gl && M <= 6, `375×667 : bande, la page ne déborde pas (${M}) — ${e.cl}`); await p.screenshot({path:DIR + '-p-carre74.png'}); await c.close(); }
  /* ───── PC 1280×800 : souris ───── */
  { const [c, p] = await ouvre(1280, 800, false, 4, 14); const C = '#lieVues .vue';
    await pose(p, 'carre', 74, 10); await p.waitForTimeout(200); let e = await etat(p, C); console.log('pc', JSON.stringify(e)); dit(e.gl && e.sl > 50, 'PC : carré 7,4 en bande'); dit(/grand/.test(e.cl), 'PC : une seule vue → elle grandit — ' + e.cl); await p.screenshot({path:DIR + '-pc-carre74.png'});
    const y = e.box[1] + e.box[3]/2; await p.mouse.move(e.box[0] + 60, y); await p.mouse.down(); await p.mouse.move(e.box[0] + 120, y, {steps:4}); await p.mouse.move(e.box[0] + 220, y, {steps:6}); await p.mouse.up(); await p.waitForTimeout(150); let f = await etat(p, C);
    dit(f.sl < e.sl - 100 && f.a === 74, `PC : tirer à la souris fait défiler (${e.sl} → ${f.sl}) sans changer le nombre`);
    await p.locator(C + ' .vfl.d').click(); await p.waitForTimeout(150); await p.locator(C + ' .vfl.d').click().catch(() => {}); await p.waitForTimeout(150);
    const cel = await p.evaluate(() => { const R = [...document.querySelectorAll('#lieVues .vue svg .vgr')].pop().querySelectorAll('rect.vc'); const r = R[5].getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; }); await p.mouse.click(cel[0], cel[1]); await p.waitForTimeout(150); f = await etat(p, C); dit(f.a === 76, `PC : un clic règle (7,6) — ${f.a}`);
    await pose(p, 'pizza', 19, 4); await p.waitForTimeout(150); e = await etat(p, C); const part = await p.evaluate(() => { const P = document.querySelectorAll('#lieVues .vue svg .forme')[4].querySelectorAll('.part'); const r = P[0].getBoundingClientRect(); return [r.left + r.width*.6, r.top + r.height*.6]; }); await p.mouse.click(part[0], part[1]); await p.waitForTimeout(150); f = await etat(p, C); dit(f.a !== 19, `PC : clic sur une part de la 5e pizza (${f.a}/4)`);
    await p.locator(C + ' .vzoom').click(); await p.waitForTimeout(250); const g = await etat(p, '#vGrand'); console.log('pc grand', JSON.stringify(g)); await p.screenshot({path:DIR + '-pc-engrand-pizza.png'}); await p.keyboard.press('Escape');
    await p.evaluate(() => { const L = __P.lie, k = L.conf(); k.dock = ['carre', 'droite', 'tableau']; k.ouv = ['carre', 'droite', 'tableau']; L.ecris(k); L.libre = {a:74, b:10}; L.maj(); }); await p.waitForTimeout(200); await p.screenshot({path:DIR + '-pc-3vues.png'});
    const ov = await p.evaluate(() => { const P = document.getElementById('play'); return P.scrollHeight - P.clientHeight; }); dit(ov <= 2, 'PC, 3 vues : la page ne déborde pas (' + ov + ')');
    await c.close(); }
  /* ───── téléphone couché 896×414 ───── */
  { const [c, p] = await ouvre(896, 414, true, 4, 14); await pose(p, 'carre', 74, 10); await p.waitForTimeout(200); const e = await etat(p, '#lieVues .vue'); dit(e.gl, 'couché : bande'); await p.screenshot({path:DIR + '-c-carre74.png'}); await p.locator('#lieVues .vue .vzoom').tap(); await p.waitForTimeout(200); await p.screenshot({path:DIR + '-c-engrand.png'}); await c.close(); }
  /* ───── les pièces : à partir du chapitre des centimes ───── */
  { const c = await b.newContext({viewport:{width:414, height:896}, hasTouch:true, isMobile:true, deviceScaleFactor:2}), p = await c.newPage(); p.setDefaultTimeout(30000); p.on('pageerror', e => errs.push(String(e))); await p.goto(PAGE); await p.waitForFunction(() => window.__P && __P.lie); await p.waitForTimeout(400);
    await p.evaluate(() => { __P.scene(__P.CH.findIndex(c => c.id === 'centimes'), 0); }); await p.waitForTimeout(700); await p.locator('#ans button[data-v=b]').tap(); await p.waitForSelector('#next', {state:'visible'}); await p.waitForTimeout(700);
    if(await p.locator('#lieCache').isVisible()){ await p.locator('#lieCache').tap(); await p.waitForTimeout(400); } await pose(p, 'pieces', 235, 100); await p.screenshot({path:DIR + '-t-pieces.png'});
    if(!(await p.locator('#vGrand').count())) await p.locator('#lieVues .vue .vzoom').tap(); await p.waitForTimeout(300); const t = await p.evaluate(() => { const g = document.getElementById('vGrand'); return g ? g.textContent.replace(/\s+/g, ' ').slice(0, 120) : ''; }); dit(/2,35|2 €|pièce/i.test(t), 'en grand : pieces 235/100 → ' + t); await p.screenshot({path:DIR + '-g-pieces-235.png'}); await p.keyboard.press('Escape'); await p.waitForTimeout(150); dit(!(await p.locator('#vGrand').count()), 'pièces : Échap ferme'); await c.close(); }
  console.log(`\n${ok} ok, ${ko} ratés · erreurs : ${errs.length}`, errs.slice(0, 4).join(' | ')); await b.close(); process.exit(ko || errs.length ? 1 : 0); })().catch(e => { console.log('ÉCHEC', e.message.slice(0, 500), (e.stack || '').split('\n').filter(x => /r2-adapt/.test(x)).join(' ')); console.log(`\n${ok} ok, ${ko + 1} ratés · erreurs : ${errs.length}, robot arrêté`); process.exit(1); });
