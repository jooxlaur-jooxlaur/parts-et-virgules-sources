const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for(const [w, hh] of [[414, 896], [1440, 900]]){ const p = await (await b.newContext({viewport:{width:w, height:hh}})).newPage();
    await p.addInitScript(v => { try { if(!localStorage.getItem('parts-virgules')) localStorage.setItem('parts-virgules', v); } catch(e){} }, JSON.stringify({v:2, fait:{part:true, parts:true, egal:true, virgule:true}, voix:true, regl:{}, rev:{part:{b:1, t:1}, parts:{b:0, t:2}, egal:{b:2, t:9e15}, virgule:{b:0, t:9e15}}}));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(400); await p.screenshot({path:`shots/home-${w}.png`, fullPage:true}); await p.close(); }
  await b.close(); })();
