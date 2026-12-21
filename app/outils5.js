// les outils Droite et Carré de 100 suivent 7,4 — et restent réglables
const { chromium } = require('playwright'); const DIR = process.argv[2] || 'ad1';
let ok = 0, ko = 0; const dit = (c, m) => { if(c) ok++; else ko++; console.log((c ? 'ok   ' : 'RATÉ ') + m); };
(async () => { const b = await chromium.launch(); const errs = [];
  for(const [W, H, tac] of [[414, 896, true], [1280, 800, false]]){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:tac, isMobile:tac, deviceScaleFactor:tac ? 2 : 1}), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); await p.evaluate(() => { __P.scene(4, 0); }); await p.waitForTimeout(500);
    const bt = p.locator('#ans button', {hasText:'Entre les deux'}); if(tac) await bt.tap(); else await bt.click(); await p.waitForTimeout(600);
    const st = id => p.evaluate(id => { const f = document.querySelector(`.fen[data-id="${id}"]`); return {suit:f.querySelector('.fsuit').textContent, cache:f.querySelector('.fsuit').hidden, e:JSON.stringify(__P.etats[id]), txt:f.querySelector('.ob').textContent.replace(/\s+/g, ' ').slice(0, 160)}; }, id);
    for(const id of ['droite', 'carre']){ await p.evaluate(id => { __P.fenOutil(id, 'ici'); __P.FE.etat = 'haut'; __P.range(); }, id); await p.waitForTimeout(400); let s = await st(id); console.log(W, id, JSON.stringify(s));
      await p.evaluate(() => { __P.FE.etat = 'mi'; __P.range(); }); await p.waitForTimeout(300); s = await st(id); dit(/Suit la leçon/.test(s.suit) && /7,4|74\/10/.test(s.suit), `${W} ${id} : ${s.suit}`); await p.screenshot({path:`${DIR}/o-${W}-${id}.png`});
      if(tac){ await p.evaluate(() => { __P.FE.etat = 'haut'; __P.range(); }); await p.waitForTimeout(300); await p.screenshot({path:`${DIR}/o-${W}-${id}-haut.png`}); } }
    // droite : + fait avancer la fenêtre ; tirer règle dans la fenêtre
    if(tac){ await p.evaluate(() => { __P.FE.actif = 'droite'; __P.FE.etat = 'haut'; __P.range(); }); await p.waitForTimeout(300); }
    const D = '.fen[data-id="droite"]', clic = async l => { if(tac) await l.tap(); else await l.click(); };
    for(let i = 0; i < 8; i++) await clic(p.locator(D + ' button[aria-label="Plus : Haut"]')); await p.waitForTimeout(150); let s = await st('droite'); let e = JSON.parse(s.e); dit(e.a === 82 && e.de === 5, `droite : 8 fois « + » → 82/10, la fenêtre avance (de ${e.de} à ${e.de + 4})`);
    const box = await p.locator(D + ' .ob svg[role="img"]').boundingBox(); const x = box.x + box.width*(24 + 292*.5)/340, y = box.y + box.height*120/230;
    if(tac) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await p.waitForTimeout(150); s = await st('droite'); e = JSON.parse(s.e); dit(e.a === 70 && e.de === 5, `droite : toucher le milieu de la fenêtre → 7 (${e.a}/10, fenêtre de ${e.de})`); await p.screenshot({path:`${DIR}/o-${W}-droite-regle.png`});
    for(let i = 0; i < 6; i++) await clic(p.locator(D + ' button[aria-label="Moins : Bas"]')); await p.waitForTimeout(150); s = await st('droite'); e = JSON.parse(s.e); dit(e.d === 4 && e.a === 70, `droite : bas à 4 → ${e.a}/${e.d}, fenêtre de ${e.de}`);
    await p.evaluate(() => { const e = __P.etats.droite; e.a = 3; }); for(let i = 0; i < 1; i++) await clic(p.locator(D + ' button[aria-label="Plus : Haut"]')); await p.waitForTimeout(100); s = await st('droite'); e = JSON.parse(s.e); dit(e.de === 0, `droite : petit nombre → la fenêtre revient à 0 (${e.a}/${e.d})`);
    // carré : carrés entiers
    if(tac){ await p.evaluate(() => { __P.FE.actif = 'carre'; __P.range(); }); await p.waitForTimeout(300); }
    const K = '.fen[data-id="carre"]'; s = await st('carre'); e = JSON.parse(s.e); dit(e.u === 7 && e.n === 40, `carré : 7 carrés entiers + 40 carreaux (${s.e})`); dit(/740/.test(s.txt) && /7,4/.test(s.txt), 'carré : écrit 740/100 = 7,4 = 740 %');
    await clic(p.locator(K + ' button[aria-label="Moins : Carrés entiers"]')); await p.waitForTimeout(100); s = await st('carre'); e = JSON.parse(s.e); dit(e.u === 6, 'carré : « − » carrés entiers → 6'); dit(s.cache || /Tu as changé/.test(s.suit), W + ' carré : la ligne d’état dit « Tu as changé l’outil » (ou elle est cachée : outil en plein écran) : ' + (s.cache ? 'cachée' : s.suit));
    await c.close(); }
  console.log(`\n${ok} ok, ${ko} ratés · erreurs de page : ${errs.length}`, errs.slice(0, 4)); await b.close(); })();
