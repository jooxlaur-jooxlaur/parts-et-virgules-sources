const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}});
  await p.addInitScript(() => { window.__v = []; document.addEventListener('DOMContentLoaded', () => { const el = document.getElementById('ask'); __v.push('dcl ' + !!el); if(el) new MutationObserver(() => __v.push('mut ' + el.textContent)).observe(el, {childList:true, subtree:true, characterData:true}); }); });
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test&lent&voix'); await p.locator('#chaps .chap').nth(0).click(); await p.waitForTimeout(1500);
  console.log(await p.evaluate(() => [__v, document.getElementById('ask').textContent, document.readyState])); await b.close(); })();
