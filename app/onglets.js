// téléphone, place courte : une vue à la fois, la barre sert d'onglets ; une vue qui ne peut pas dessiner propose une autre vue
const { chromium } = require('playwright');
let ok = 0, ko = 0; const dit = (c, t) => { c ? ok++ : ko++; console.log((c ? 'ok   ' : 'RATÉ ') + t); };
(async () => { const b = await chromium.launch(); const errs = [];
  const c = await b.newContext({viewport:{width:414, height:715}, hasTouch:true, isMobile:true}), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); await p.evaluate(() => { __P.scene(4, 0); }); await p.waitForTimeout(500);
  const et = () => p.evaluate(() => { const M = document.getElementById('milieu'), r = x => { const e = document.querySelector(x); if(!e) return null; const R = e.getBoundingClientRect(), m = M.getBoundingClientRect(); return [Math.round(R.top - m.top), Math.round(R.bottom - m.top), M.clientHeight]; };
    return {vues:[...document.querySelectorAll('#lieVues .vue')].map(v => v.querySelector('.vnom') ? v.querySelector('.vnom').textContent : '?'), nb:document.querySelectorAll('#lieVues .vue').length, vuesVisibles:getComputedStyle(document.getElementById('lieVues')).display !== 'none', dock:[...document.querySelectorAll('#lieDock .dv[data-vue]')].map(d => d.dataset.vue + (d.classList.contains('att') ? '*' : '') + (d.getAttribute('aria-pressed') === 'true' ? '+' : '')),
      ask:r('#ask'), ans:document.querySelectorAll('#ans button').length, scene:r('#scene'), note:r('#note'), cl:document.getElementById('cadre').className, trop:M.scrollHeight - M.clientHeight}; });
  let e = await et(); dit(!e.vuesVisibles, 'pendant le pari : les vues sont repliées (elles ne cachent plus la question) ' + JSON.stringify(e.dock));
  dit(e.ask && e.ask[0] >= 0 && e.ask[1] <= e.ask[2] + 2, 'pendant le pari : la question est à l’écran ' + JSON.stringify(e.ask)); dit(e.trop <= 6, 'pendant le pari : rien ne déborde (' + e.trop + ' px)');
  await p.locator('#ans button', {hasText:'Entre les deux'}).tap(); await p.waitForTimeout(700); e = await et();
  dit(e.nb === 1, 'après la réponse : une seule vue affichée (' + e.vues + ')'); dit(e.dock.some(d => d.endsWith('*')), 'l’autre vue ouverte attend dans la barre ' + JSON.stringify(e.dock));
  dit(e.scene[0] >= -4 && e.note && e.note[1] <= e.note[2] + 2, 'le dessin de la leçon et l’explication sont à l’écran ensemble ' + JSON.stringify([e.scene, e.note]));
  // toucher la vue qui attend : elle passe devant
  const att = e.dock.find(d => d.endsWith('*')).replace('*', ''); await p.locator(`#lieDock .dv[data-vue="${att}"]`).tap(); await p.waitForTimeout(400); let e2 = await et();
  dit(e2.nb === 1 && e2.dock.includes(att + '+'), `toucher « ${att} » dans la barre : elle passe devant ` + JSON.stringify(e2.dock)); const txt = await p.evaluate(() => document.querySelector('#lieVues .vue').textContent.replace(/\s+/g, ' '));
  dit(/7 carrés \+ 4 colonnes/.test(txt), 'le carré montre 7,4 : « ' + txt.slice(0, 60) + ' »');
  // + sur le carré replié : 7,5 partout
  await p.locator('#lieVues .vue .vpas').last().tap(); await p.waitForTimeout(400); const v = await p.evaluate(() => JSON.stringify(__P.lie.D.map(q => [q.a, q.b]))); dit(v === '[[75,10]]', 'toucher + sur le carré replié → 7,5 ' + v);
  // toucher les colonnes du grand carré : 7,2
  const col = await p.evaluate(() => { const R = [...document.querySelectorAll('#lieVues .vue svg rect')].map(r => r.getBoundingClientRect()).filter(r => r.height > 3*r.width && r.height > 30).sort((a, b) => a.x - b.x); return R.length >= 10 ? [R.length, R[R.length - 10 + 1].x + R[R.length - 10 + 1].width/2, R[R.length - 10 + 1].y + R[R.length - 10 + 1].height/2] : [R.length]; });
  if(col.length === 3) await p.touchscreen.tap(col[1], col[2]); await p.waitForTimeout(400); const v2 = await p.evaluate(() => JSON.stringify(__P.lie.D.map(q => [q.a, q.b]))); dit(v2 === '[[72,10]]', 'toucher la 2e colonne du grand carré → 7,2 ' + v2 + ' (' + col[0] + ' colonnes trouvées)');
  // une vue qui ne peut pas : nombre négatif sur le carré → bouton « Voir avec »
  await p.evaluate(() => { const L = __P.lie; const k = L.conf(); k.dock = ['carre', 'droite']; k.ouv = ['carre']; L.ecris(k); L.libre = {a:-3, b:4}; L.maj(); }); await p.waitForTimeout(300);
  const r1 = await p.evaluate(() => { const v = document.querySelector('#lieVues .vue'); return [v.classList.contains('rien'), (v.querySelector('.vrien') || {}).textContent, (v.querySelector('.vautre') || {}).textContent, document.querySelector('#lieDock .dv[data-vue="carre"]').classList.contains('nepeut')]; });
  dit(r1[0] && /zéro/.test(r1[1]) && /Droite/.test(r1[2]) && r1[3], 'carré et −3/4 : il dit pourquoi, propose la droite, son bouton est grisé ' + JSON.stringify(r1));
  await p.locator('.vautre').tap(); await p.waitForTimeout(300); const r2 = await p.evaluate(() => [...document.querySelectorAll('#lieVues .vue .vnom')].map(x => x.textContent)); dit(r2.length === 1 && /Droite/.test(r2[0]), '« Voir avec : Droite » → la droite remplace le carré ' + JSON.stringify(r2));
  await c.close();
  // tablette / PC : rien de tout ça, les vues restent à plusieurs
  const c2 = await b.newContext({viewport:{width:1280, height:800}}), p2 = await c2.newPage(); p2.on('pageerror', e => errs.push(String(e))); await p2.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p2.waitForTimeout(300); await p2.evaluate(() => { __P.scene(4, 0); }); await p2.waitForTimeout(500);
  await p2.locator('#ans button', {hasText:'Entre les deux'}).click(); await p2.waitForTimeout(600); const n2 = await p2.evaluate(() => [document.querySelectorAll('#lieVues .vue').length, document.getElementById('cadre').className, document.querySelectorAll('#lieDock .dv.att').length]); dit(n2[0] === 2 && n2[2] === 0, 'PC : les 2 vues restent côte à côte ' + JSON.stringify(n2));
  // l'outil Tableau suit 7,4
  await p2.evaluate(() => { __P.fenOutil('tableau', 'ici'); }); await p2.waitForTimeout(500); const st = await p2.evaluate(() => [document.querySelector('.fsuit').textContent, JSON.stringify(__P.etats.tableau), document.querySelector('.ob svg').textContent.replace(/\s+/g, ' ').slice(0, 40)]); dit(/Suit la leçon/.test(st[0]) && /"u":7/.test(st[1]) && /7 ×/.test(st[2]), 'PC : l’outil Tableau suit 7,4 (7 unités repliées) ' + JSON.stringify(st));
  await p2.screenshot({path:'vues7/outil-tableau-74.png'}); await c2.close();
  console.log(`\n${ok} ok, ${ko} ratés · erreurs de page : ${errs.length}`, errs.slice(0, 3)); await b.close(); })().catch(e => { console.log('ÉCHEC', e.message); process.exit(1); });
