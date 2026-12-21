// Vieille sauvegarde, sauvegarde abîmée, pas de mémoire du tout, reprise après une mise à jour.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); let ko = 0; const dit = (ok, t) => { if(!ok) ko++; console.log((ok ? '  ok  ' : '  RATÉ ') + t); };
  const ouvre = async (init, arg) => { const ctx = await b.newContext({viewport:{width:414, height:896}}); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e))); if(init) await p.addInitScript(init, arg); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(350); return {p, errs, ctx}; };
  const accueil = p => p.evaluate(() => ({faits:[...document.querySelectorAll('#chaps .chap')].filter(c => c.classList.contains('fait') || /✓/.test(c.textContent)).length, cartes:[...document.querySelectorAll('#vite .chap')].map(c => c.textContent.replace(/\s+/g, ' ').trim().slice(0, 60)), save:JSON.stringify(__P.save)}));
  let o, a;
  /* 1. la toute première sauvegarde : des numéros de chapitres */
  o = await ouvre(v => { try { if(!localStorage.getItem('parts-virgules')) localStorage.setItem('parts-virgules', v); } catch(e){} }, JSON.stringify({fait:{0:true, 1:true, 6:true}, voix:false, regl:{'0.1':{n:3}}}));
  a = await accueil(o.p); const s1 = JSON.parse(a.save); dit(s1.fait.part && s1.fait.parts && s1.fait.pourcent && s1.voix === false && !o.errs.length, `vieille sauvegarde (numéros) → ${Object.keys(s1.fait).join(', ')} · voix ${s1.voix} · cartes : ${a.cartes.join(' | ')}`); await o.ctx.close();
  /* 2. sauvegarde actuelle sans révision */
  o = await ouvre(v => { try { if(!localStorage.getItem('parts-virgules')) localStorage.setItem('parts-virgules', v); } catch(e){} }, JSON.stringify({v:2, fait:{part:true, virgule:true}, voix:true, regl:{}}));
  a = await accueil(o.p); dit(a.cartes.some(c => c.includes('Révision')) && a.cartes.some(c => c.includes('Continuer')) && !o.errs.length, `sauvegarde d'avant la révision → ${a.cartes.join(' | ')}`); await o.ctx.close();
  /* 3. sauvegarde abîmée */
  for(const brut of ['{pas du json', '"texte"', '[]', '{"v":2,"fait":"oui","regl":7,"rev":"x"}', 'null', '{"v":2,"fait":{"inconnu":true},"rev":{"inconnu":{"b":9,"t":"hier"},"part":{"b":-3}}}']){ o = await ouvre(v => { try { localStorage.setItem('parts-virgules', v); } catch(e){} }, brut);
    a = await accueil(o.p); const n = await o.p.locator('#chaps .chap').count(); dit(n === 25 && !o.errs.length, `sauvegarde abîmée ${brut.slice(0, 44)} → ${n} chapitres affichés, ${o.errs.length} erreur`);
    await o.p.locator('#chaps .chap').first().click(); await o.p.waitForTimeout(300); dit(await o.p.locator('#play').isVisible() && !o.errs.length, '   … et le chapitre 1 s’ouvre'); await o.ctx.close(); }
  /* 4. pas de mémoire du tout (navigation privée, artifact) */
  o = await ouvre(() => { Object.defineProperty(window, 'localStorage', {get(){ throw new Error('interdit'); }}); });
  let n = await o.p.locator('#chaps .chap').count(); await o.p.locator('#chaps .chap').nth(4).click(); await o.p.waitForTimeout(300); dit(n === 25 && await o.p.locator('#play').isVisible() && !o.errs.length, `sans mémoire : ${n} chapitres, un chapitre s'ouvre, ${o.errs.length} erreur${o.errs.length ? ' : ' + o.errs[0] : ''}`); await o.ctx.close();
  /* 5. reprise après une mise à jour de la page : même chapitre, même page, mêmes outils, mêmes réglages */
  o = await ouvre(() => { window.claude = {hot:{data:{ecran:'play', cid:'relatifs', pid:2, table:false, outils:[{id:'glisse', lieu:'ici'}, {id:'solde', lieu:'table'}], etats:{glisse:{n:'7,5', k:1, puiss:false}, solde:{N:'80', p:30, sens:'−'}}}}}; });
  a = await o.p.evaluate(() => ({ci:__P.CH[__P.ici.ci].id, i:__P.ici.i, ouverts:__P.ouverts.map(x => x.id + ':' + x.lieu).join(' '), g:document.querySelector('.fen[data-id="glisse"] .og').textContent.trim(), s:JSON.stringify(__P.etats.solde)}));
  dit(a.ci === 'relatifs' && a.ouverts === 'glisse:ici solde:table' && a.g === '7,5 × 10 = 75' && a.s.includes('"p":30') && !o.errs.length, `reprise : chapitre ${a.ci}, page ${a.i + 1}, outils ${a.ouverts}, glisse-nombre « ${a.g} »`);
  /* un ancien réglage d'outil (l'additionneur d'avant) ne casse pas le nouveau */
  await o.ctx.close(); o = await ouvre(() => { window.claude = {hot:{data:{ecran:'home', outils:[{id:'ajouter', lieu:'table'}, {id:'fois', lieu:'table'}], table:true, etats:{ajouter:{d:5, a:2, c:1}, fois:{n:3, a:2, b:5}}}}}; });
  a = await o.p.evaluate(() => [...document.querySelectorAll('.fen[data-lieu] .og')].map(x => x.textContent.replace(/\s+/g, ' ').trim()).join(' || ')); dit(!o.errs.length && a.length > 10, `anciens réglages d'outils repris sans erreur : ${a}`); await o.ctx.close();
  console.log(ko ? `\n${ko} RATÉ(S)` : '\nTout est bon.'); await b.close(); })();
