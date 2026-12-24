// « Refais-le ici » par de vrais gestes : toucher la droite, toucher les parts, les touches du tableau, glisser sur le carré. Et le retour du Coup d'œil, au vrai rythme.
// node r2-ponts-geste.js [page.html]
const { chromium } = require('playwright'); const path = require('path');
const PAGE = 'file://' + path.resolve(process.argv[2] || '/home/user/jeu-fractions/parts-et-virgules.html') + '?test';
let ok = 0, ko = 0; const dit = (c, t) => { c ? ok++ : ko++; console.log((c ? 'ok   ' : 'RATÉ ') + t); };
(async () => { const b = await chromium.launch(), errs = [];
  for(const [W, H, tac] of [[414, 896, true], [1280, 800, false]]){ const T = `${W}px `; let c, p, cdp;
    // une page neuve par exercice (après plusieurs glissés simulés, le navigateur de test perd un toucher, même sur une page vide)
    const neuve = async () => { if(c) await c.close(); c = await b.newContext({viewport:{width:W, height:H}, hasTouch:tac, isMobile:tac, deviceScaleFactor:1}); p = await c.newPage(); p.setDefaultTimeout(60000); p.on('pageerror', e => errs.push(T + String(e))); cdp = await c.newCDPSession(p);
      await p.goto(PAGE); await p.waitForFunction(() => window.__P && __P.CH); await p.waitForTimeout(400); };
    const valider = () => p.evaluate(() => { const A = __P.S().at; return !!A && [...document.querySelectorAll('#ans button')].some(x => /Valider/.test(x.textContent)); });
    const va = async cid => { await neuve(); await p.evaluate(cid => { const ci = __P.CH.findIndex(c => c.id === cid); __P.jouer(ci, __P.CH[ci].scenes.findIndex(s => s.id === 'pont')); }, cid); await p.waitForFunction(() => __P.S().at && [...document.querySelectorAll('#ans button')].some(x => /Valider/.test(x.textContent))); await p.waitForTimeout(400); };
    const at = () => p.evaluate(() => { const A = __P.S().at; return A ? [A.n && A.n(), A.k && A.k(), A.ok()] : null; });
    const tch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', {type, touchPoints:x === undefined ? [] : [{x, y}]});
    const touche = async (x, y) => { if(tac){ await tch('touchStart', x, y); await p.waitForTimeout(50); await tch('touchEnd'); } else await p.mouse.click(x, y); await p.waitForTimeout(150); };
    const glisse = async (x0, y0, x1, y1) => { if(tac) await tch('touchStart', x0, y0); else { await p.mouse.move(x0, y0); await p.mouse.down(); } for(let i = 1; i <= 10; i++){ const x = x0 + (x1 - x0)*i/10, y = y0 + (y1 - y0)*i/10; if(tac) await tch('touchMove', x, y); else await p.mouse.move(x, y); await p.waitForTimeout(16); } if(tac) await tch('touchEnd'); else await p.mouse.up(); await p.waitForTimeout(200); };
    const centre = async (sel, i) => { const r = await p.locator(sel).nth(i || 0).boundingBox(); return [r.x + r.width/2, r.y + r.height/2]; };
    const tape = async (sel, i) => touche(...await centre(sel, i));
    const valide = async () => { await tape('#ans button.agir'); await p.waitForTimeout(350); };
    const traits = () => p.evaluate(() => [...document.querySelectorAll('.pligne .pl-trait')].map(t => { const R = t.getBoundingClientRect(); return [R.x + R.width/2, R.y + R.height/2]; }).sort((a, b) => a[0] - b[0]));
    const ask = () => p.evaluate(() => document.getElementById('ask').textContent), note = () => p.evaluate(() => { const N = document.getElementById('note'); return N.getClientRects().length ? N.textContent.replace(/\s+/g, ' ') : ''; });
    // finir le premier tour en répondant juste, jusqu'au geste suivant
    const tourSuivant = async () => { for(let i = 0; i < 25; i++){ if(await p.evaluate(() => /2 sur 2|deuxième/.test(document.getElementById('vif').textContent) && !!__P.S().at) && await valider()){ await p.waitForTimeout(400); return true; }
        await p.evaluate(() => { const nx = document.getElementById('next'); if(!nx.hidden && !nx.disabled){ nx.click(); return; } const S = __P.S(), v = [...document.querySelectorAll('#ans button')].find(x => /Valider/.test(x.textContent)); if(S.at && v){ S.at.gagne(); v.click(); return; } const g = [...document.querySelectorAll('#ans button:not([disabled])')].find(x => x.dataset.v === String(S.bon)); if(g) g.click(); }); await p.waitForTimeout(300); } return false; };

    // 1. droite libre (chapitre « Plusieurs parts » : 3/5) : + jusqu'à 5, puis toucher le 3e trait
    await va('parts'); for(let i = 0; i < 4; i++) await tape('#plus'); let tr = await traits(); dit(tr.length === 6, T + 'droite : 5 pas → 6 traits (' + tr.length + ')'); await touche(...tr[3]); let a = await at(); dit(a[0] === 5 && a[1] === 3 && a[2], T + 'droite : toucher le 3e trait → 3/5, juste ' + JSON.stringify(a));
    await p.screenshot({path:`w/r2-ponts-geste-droite-${W}.png`});
    const ex = await p.locator('.pdes').first().boundingBox(); await touche(ex.x + ex.width*.9, ex.y + ex.height*.5); a = await at(); dit(a[1] === 3, T + 'droite : toucher l’exemple ne change rien ' + JSON.stringify(a));
    await glisse(...tr[3], ...tr[5]); a = await at(); dit(a[1] === 5 && !a[2], T + 'droite : glisser jusqu’à 1 → 5/5 ' + JSON.stringify(a));
    await touche(...tr[3]); await valide(); dit(await p.evaluate(() => __P.S().bon === 'o0' && document.querySelectorAll('#ans button').length === 3) && !await note(), T + 'droite : validé → la 1re phrase à finir arrive');
    dit(await p.evaluate(() => document.getElementById('lie').hidden && document.getElementById('lieCache').hidden && __P.lie.moi), T + 'les vues liées se taisent sur cette page');
    // 2. tablette libre (chapitre « Une part » : 1/4)
    await va('part'); const q0 = await ask(); for(let i = 0; i < 3; i++) await tape('#plus'); await tape('.pcib .part', 2); a = await at(); dit(a[0] === 4 && a[1] === 1 && a[2], T + 'tablette : couper en 4, toucher une part → 1/4 ' + JSON.stringify(a));
    await tape('.pcib .part', 0); a = await at(); dit(a[1] === 2 && !a[2], T + 'tablette : 2 parts → pas juste ' + JSON.stringify(a));
    await valide(); let n = await note(); dit(/Pas encore/.test(n) && !/1 seule|1\/4|en 4\b/.test(n), T + 'tablette : 1re aide sans la réponse → « ' + n.slice(0, 130) + ' »'); dit(await ask() === q0 && await p.locator('#ask').isVisible(), T + 'tablette : la consigne reste écrite à côté de l’aide');
    if(tac) await p.screenshot({path:'w/r2-ponts-geste-aide1.png'});
    // même quantité mais autre découpe : pas une faute, on demande la découpe de l'exemple
    for(let i = 0; i < 4; i++) await tape('#plus'); const np = await p.locator('.pcib .part').count(); for(let i = 0; i < np; i++) if(await p.locator('.pcib .part').nth(i).evaluate(x => x.classList.contains('pris')) !== (i < 2)) await tape('.pcib .part', i);
    a = await at(); await valide(); n = await note(); dit(np === 8 && a[1] === 2 && /même quantité/i.test(n) && /en 4/.test(n) && await valider(), T + 'tablette : 2/8 pour 1/4 → « ' + n.slice(0, 110) + ' » ' + JSON.stringify(a)); if(tac) await p.screenshot({path:'w/r2-ponts-geste-memequantite.png'});
    // 3. tableau (chapitre « La virgule arrive », 2e exemple : 1,5) : les touches + et −, et toucher la case
    await va('virgule'); dit(await tourSuivant() && await p.locator('.ptab .pbt').count() === 4, T + 'tableau (2e exemple) : 4 touches (' + await p.locator('.ptab .pbt').count() + ')');
    for(let i = 0; i < 4; i++) await tape('.ptab .pbt', 2); await tape('.ptab .pcel', 1); a = await at(); dit(a[0] === 10 && a[1] === 5 && !a[2], T + 'tableau : 4 fois + puis toucher la case → 0,5 ' + JSON.stringify(a));
    await tape('.ptab .pbt', 3); a = await at(); dit(a[1] === 4, T + 'tableau : − → 0,4 ' + JSON.stringify(a)); await tape('.ptab .pbt', 0); a = await at(); dit(a[1] === 14, T + 'tableau : + sur les unités → 1,4 ' + JSON.stringify(a)); await tape('.ptab .pcel', 1); a = await at(); dit(a[1] === 15 && a[2], T + 'tableau : 1,5, juste ' + JSON.stringify(a));
    const lu = await p.evaluate(() => [...document.querySelectorAll('.ptab .pcel text')].map(x => x.textContent).join(',')); dit(lu === '1,5', T + 'tableau : à l’écran, les cases disent ' + lu); await p.screenshot({path:`w/r2-ponts-geste-tableau-${W}.png`});
    const tb = await p.locator('.ptab .pbt').nth(0).boundingBox(); dit(tb.height >= 30 && tb.width >= 60, T + `tableau : touche de ${Math.round(tb.width)}×${Math.round(tb.height)} px`);
    // 4. carré de 100 (chapitre « Les centimes », 2e exemple : 0,08) : glisser, toucher, + et −
    await va('centimes'); await tourSuivant(); const K = await p.evaluate(() => { const R = [...document.querySelectorAll('#scene rect')].map(x => x.getBoundingClientRect()).filter(r => r.width > 100 && Math.abs(r.width - r.height) < 3).sort((a, b) => b.width - a.width)[0]; return R && {x:R.x, y:R.y, w:R.width}; }), N = async () => +(await p.locator('#nparts').textContent());
    dit(!!K && /0,08/.test(await ask()), T + 'carré (2e exemple) : « ' + (await ask()).slice(0, 60) + ' »');
    if(K){ const pc = (col, li) => [K.x + K.w*(col - .5)/10, K.y + K.w*(li - .5)/10]; await glisse(...pc(1, 10), ...pc(8, 10)); dit(await N() === 80, T + 'carré : glisser en bas jusqu’à la 8e colonne → ' + await N() + ' (attendu 80)');
      await touche(...pc(8, 5)); dit(await N() === 75, T + 'carré : toucher la 5e case de la 8e colonne → ' + await N() + ' (attendu 75)'); await tape('#plus'); const n1 = await N(); await tape('#moins'); dit(n1 === 76 && await N() === 75, T + `carré : + → ${n1}, − → ${await N()}`);
      dit(!(await at())[2], T + 'carré : 75 → pas juste'); await touche(...pc(1, 8)); dit(await N() === 8 && (await at())[2], T + 'carré : toucher la 8e case de la 1re colonne → ' + await N() + ', juste'); await p.screenshot({path:`w/r2-ponts-geste-carre-${W}.png`});
      await valide(); for(let i = 0; i < 10 && !await p.evaluate(() => __P.S().bon === '0,8'); i++){ await p.evaluate(() => { const nx = document.getElementById('next'); if(!nx.hidden) nx.click(); }); await p.waitForTimeout(200); } dit(/le plus grand/.test(await ask()), T + 'carré : validé → la question suivante arrive'); }
    // 5. les autres droites : toucher le bon trait suffit pour avoir juste
    for(const cid of ['egal', 'virgule', 'mixte', 'addvirgule', 'multiplier', 'diviser']){ await va(cid); const s = await p.evaluate(() => { const C = __P.S().cible; return C && [C.n, C.k]; }); for(let i = 0; i < 12 && (await at())[0] < s[0]; i++) await tape('#plus'); tr = await traits(); const avant = await at(); if(tr[s[1]]) await touche(...tr[s[1]]); a = await at(); dit(!avant[2] && a[1] === s[1] && a[2], T + `droite de « ${cid} » : toucher le trait ${s[1]} (coupé en ${s[0]}) → ${JSON.stringify(a)}`); }
    // 6. les outils attendent pendant « Refais-le ici »
    await va('parts'); const R0 = await p.evaluate(() => JSON.stringify(__P.etats.droite || null)); await p.evaluate(() => { __P.fenOutil('droite', 'ici'); }); await p.waitForTimeout(500);
    const st = await p.evaluate(() => { const f = document.querySelector('.fen[data-id=droite]'), vu = x => !!x && x.getClientRects().length > 0; return {suit:f.querySelector('.fsuit').textContent, dort:vu(f.querySelector('.odort')) ? f.querySelector('.odort').textContent : '', svg:[...f.querySelectorAll('.ob svg')].some(x => { const r = x.getBoundingClientRect(); if(!r.width) return false; const e = document.elementFromPoint(r.left + r.width/2, r.top + Math.min(r.height/2, 60)); return !!e && x.contains(e); })}; });
    dit(/attend/.test(st.suit) && /L’outil dort\. Fais d’abord la page sans lui/.test(st.dort), T + `outil ouvert : « ${st.suit} » · « ${st.dort} »`); dit(!st.svg, T + 'outil ouvert : son dessin ne se voit pas tant que la page n’est pas faite'); await p.screenshot({path:`w/r2-ponts-geste-outil-${W}.png`});
    await c.close(); }
  // 7. Coup d'œil au vrai rythme (chapitre « Même quantité, autre nom »)
  const c = await b.newContext({viewport:{width:414, height:896}, hasTouch:true, isMobile:true}), p = await c.newPage(); p.setDefaultTimeout(60000); p.on('pageerror', e => errs.push(String(e)));
  await p.goto(PAGE + '&lent'); await p.waitForTimeout(400); await p.evaluate(() => { const ci = __P.CH.findIndex(c => c.id === 'egal'); __P.jouer(ci, __P.CH[ci].scenes.findIndex(s => s.id === 'oeil')); }); await p.waitForTimeout(400);
  const pret = q => p.waitForFunction(q => __P.S().q === q && document.querySelectorAll('#ans button:not([disabled])').length === 2, q, {timeout:15000}).then(() => true, () => false);
  const verdict = () => p.evaluate(() => { const t = document.querySelector('#scene .overd'); return t ? t.textContent : ''; }), note = () => p.evaluate(() => document.getElementById('note').textContent.replace(/\s+/g, ' '));
  await p.waitForFunction(() => !document.getElementById('next').hidden && !document.getElementById('next').disabled); await p.locator('#next').tap(); await pret(0); await p.waitForTimeout(600);
  let bon = await p.evaluate(() => __P.S().bon); await p.locator(`#ans button[data-v="${bon}"]`).tap(); await p.waitForTimeout(250); let v = await verdict(); dit(/Juste/.test(v) && !(await note()), 'Coup d’œil : bonne réponse → « ' + v + ' », sans texte d’explication'); await p.screenshot({path:'w/r2-ponts-geste-oeil-juste.png'});
  dit(await pret(1), 'Coup d’œil : après une bonne réponse, la paire suivante arrive toute seule'); await p.waitForTimeout(600);
  bon = await p.evaluate(() => __P.S().bon); await p.locator(`#ans button[data-v="${bon === 'p' ? 'n' : 'p'}"]`).tap(); await p.waitForTimeout(500); v = await verdict(); let N = await note();
  dit(!/Juste/.test(v) && /^\W*(Regarde|Ce n’est pas ça)/.test(N) && N.length > 40 && await p.locator('#next').isVisible(), 'Coup d’œil : mauvaise réponse → la correction est écrite : « ' + N.slice(0, 120) + ' »'); await p.screenshot({path:'w/r2-ponts-geste-oeil-faux.png'});
  await p.waitForTimeout(3000); dit(await p.evaluate(() => __P.S().q) === 1 && !!(await note()), 'Coup d’œil : la correction reste jusqu’au toucher'); await p.locator('#next').tap(); dit(await pret(2) && !(await note()), 'Coup d’œil : « Continuer » → la 3e paire, la correction est partie');
  await c.close(); console.log(`\n${ok} ok, ${ko} ratés · erreurs : ${errs.length}`, errs.slice(0, 3).join(' | ')); await b.close(); process.exit(ko || errs.length ? 1 : 0); })().catch(e => { console.log('ÉCHEC', e.message); console.log(`\n${ok} ok, ${ko + 1} ratés · erreurs : robot arrêté`); process.exit(1); });
