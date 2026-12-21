// planche : les vues dans plusieurs situations (téléphone)
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({viewport:{width:414, height:760}, hasTouch:true, isMobile:true}); const p = await c.newPage();
  p.on('pageerror', e => console.log('PAGEERROR', e.stack || String(e))); p.on('console', m => { if(m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  const cas = [
    ['a', 3, 8, ['bouteille', 'droite'], 1],            // recette : deux fractions de litre
    ['b', 5, 1, ['carre', 'tableau'], 0],               // centimes : le carré d'un euro
    ['c', 5, 4, ['pieces', 'tableau'], 1],              // centimes : euros, dixièmes, centièmes
    ['d', 1, 2, ['pizza', 'droite'], 0],                // plusieurs parts : fabrique
    ['e', 10, 1, ['carre', 'ecrit'], 1],                // pourcentage
    ['f', 3, 3, ['droite', 'ecrit'], 0],                // comparer : la ligne
    ['g', 9, 0, ['barre', 'tableau', 'ecrit'], 1],      // division
    ['h', 6, 2, ['tableau', 'droite'], 0],              // millièmes : la balance
  ];
  for(const [nom, ci, i, ouv, rep] of cas){
    await p.evaluate(([ci, i, ouv]) => { __P.scene(ci, i); const k = __P.lie.conf(); ouv.forEach(x => { if(!k.dock.includes(x)) k.dock.push(x); }); k.ouv = ouv; __P.lie.ecris(k); __P.lie.maj(); }, [ci, i, ouv]); await p.waitForTimeout(250);
    for(let r = 0; r < rep; r++){ const bt = p.locator('#ans button').first(); if(await bt.count()){ await bt.tap(); await p.waitForTimeout(250); } }
    await p.screenshot({path:`shots/w-${nom}.png`}); console.log(nom, await p.evaluate(() => CHX = document.querySelector('#ask').textContent.slice(0, 50) + ' | ' + JSON.stringify(__P.lie.D) + ' | ' + document.getElementById('lieMot').textContent)); }
  await b.close(); })();
