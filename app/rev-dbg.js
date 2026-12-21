// La révision : cartes de l'accueil, séance, boîtes, dates. Usage : node rev.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:414,height:896}, deviceScaleFactor:1 });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e))); p.on('console', m => { if(m.type()==='error') errs.push(m.text()); });
  const J = 864e5, T0 = Date.now(); let ok = 0, ko = 0; const vu = (c, m) => { c ? ok++ : ko++; console.log((c ? 'OK   ' : 'ÉCHEC') + ' ' + m); };
  const ouvre = async save => { await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.evaluate(s => { localStorage.setItem('parts-virgules', JSON.stringify(s)); }, save); await p.reload(); await p.waitForTimeout(300); };
  const seance = async faux => p.evaluate(async faux => { const pause = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id); let g = 0, n = 0, vus = [];
    while(g++ < 6000){ await pause(1); if(__P.ici.ecran !== 'play') break; const S = __P.S(); if(!S) break;
      if(!$('next').hidden && !$('next').disabled){ $('next').click(); continue; }
      const bs = [...document.querySelectorAll('#ans button')].filter(x => !x.disabled); if(!bs.length) continue;
      if(S.at && bs[0].textContent === 'Valider'){ const f = faux.includes(n); n++; vus.push($('vif').textContent + ' | ' + $('ask').textContent); if(f){ S.at.rate ? S.at.rate() : S.at.hasard(); } else S.at.gagne(); bs[0].click(); continue; }
      if(S.bon === undefined) continue;
      const f = faux.includes(n); n++; vus.push($('vif').textContent + ' | ' + $('ask').textContent); (f ? bs.find(x => x.dataset.v !== String(S.bon)) : bs.find(x => x.dataset.v === String(S.bon))).click(); }
    return {n, vus, titre:$('finTitre').textContent, lignes:[...document.querySelectorAll('#finListe li')].map(x => x.textContent), btns:[...document.querySelectorAll('#finBtns button')].map(x => x.textContent), save:JSON.parse(localStorage.getItem('parts-virgules'))}; }, faux || []);

  // 1. Ancienne sauvegarde (sans rev) : 3 chapitres réussis → tous à revoir tout de suite
  await ouvre({v:2, fait:{part:true, virgule:true, centimes:true}, voix:true, regl:{}});
  let cartes = await p.locator('#vite .chap').allTextContents(); vu(cartes.length === 2 && /Continuer/.test(cartes[0]) && /Chapitre 2 · Plusieurs parts/.test(cartes[0]) && /Révision/.test(cartes[1]) && /3 chapitres à revoir/.test(cartes[1]), 'accueil : Continuer (chapitre 2) + Révision (3 chapitres) → ' + JSON.stringify(cartes));
  vu((await p.locator('#chaps .partie').count()) === 6, '6 parties sur l’accueil → ' + JSON.stringify(await p.locator('#chaps .partie').allTextContents()));
  await p.screenshot({path:'shots/rev-1-accueil.png', fullPage:false});
  await p.locator('#vite .chap.rev').click(); await p.waitForTimeout(200); await p.screenshot({path:'shots/rev-2-debut.png'});
  vu(await p.evaluate(() => ['points', 'prec', 'suiv', 'regler', 'refaire'].every(id => getComputedStyle(document.getElementById(id)).visibility === 'hidden')), 'pendant la révision : pas de pages, pas de réglage');
  await p.locator('#next').click(); await p.waitForTimeout(100); await p.screenshot({path:'shots/rev-3-question.png'});
  let r = await seance([]);
  vu(r.n === 6 && /6 sur 6/.test(r.titre), `séance : 6 questions, tout juste → « ${r.titre} »`); console.log('   questions :', r.vus.map(x => x.split(' | ')[1].slice(0, 38)).join(' ║ '));
  vu(['part', 'virgule', 'centimes'].every(id => r.save.rev[id] && r.save.rev[id].b === 1 && Math.abs(r.save.rev[id].t - T0 - 3*J) < 60000), 'les 3 chapitres passent en boîte 1, retour dans 3 jours → ' + JSON.stringify(r.save.rev));
  vu(r.lignes.length === 3 && r.lignes.every(x => /Ça tient.*dans 3 jours/.test(x)) && r.btns.join('|') === 'Accueil', 'écran de fin : 3 lignes « ça tient », bouton Accueil → ' + JSON.stringify(r.btns));
  await p.screenshot({path:'shots/rev-4-fin.png'});
  await p.locator('#finBtns button').click(); await p.waitForTimeout(100);
  cartes = await p.locator('#vite .chap').allTextContents(); vu(cartes.length === 1 && (await p.locator('#proch').textContent()) === 'Prochaine révision : dans 3 jours.', 'retour accueil : plus de carte Révision, « Prochaine révision : dans 3 jours. »');
  await p.screenshot({path:'shots/rev-5-accueil-apres.png'});
  // 2. Trois jours et demi plus tard : de nouveau dus. Une faute sur la 1re question → ce chapitre retombe en boîte 0.
  await p.evaluate(t => { window.__maintenant = t; __P.accueil(); }, T0 + 3.5*J); cartes = await p.locator('#vite .chap').allTextContents(); vu(cartes.length === 2 && /3 chapitres à revoir/.test(cartes[1]), '3,5 jours après : la carte Révision revient');
  await p.locator('#vite .chap.rev').click(); await p.waitForTimeout(100); await p.locator('#next').click(); r = await seance([0]);
  const boites = Object.values(r.save.rev).map(x => x.b).sort().join(''); vu(/5 sur 6/.test(r.titre) && boites === '022', `une faute → « ${r.titre} », boîtes ${boites}`);
  vu(r.lignes.filter(x => /À rejouer/.test(x)).length === 1 && /^Rejouer : /.test(r.btns[0]), 'écran de fin : 1 ligne « à rejouer », bouton « Rejouer : … » → ' + JSON.stringify(r.btns));
  await p.screenshot({path:'shots/rev-6-fin-faute.png'});
  await p.locator('#finBtns button').first().click(); await p.waitForTimeout(150); vu(await p.evaluate(() => __P.ici.ecran === 'play' && __P.ici.ci >= 0 && __P.ici.i === 0 && !document.getElementById('play').classList.contains('revision')), '« Rejouer » ouvre le chapitre à la page 1, avec ses boutons');
  // 3. Réussir un chapitre crée sa boîte (demain). Le refaire ne la remet pas à zéro.
  await ouvre({v:2, fait:{}, voix:true, regl:{}}); cartes = await p.locator('#vite .chap').allTextContents(); vu(cartes.length === 1 && /Commencer/.test(cartes[0]), 'sauvegarde vide : « Commencer », pas de révision');
  const joueDefi = () => p.evaluate(async () => { const pause = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id); __P.jouer(0, __P.CH[0].scenes.length); let g = 0;
    while(g++ < 6000){ await pause(1); if(__P.ici.ecran !== 'play') break; const S = __P.S(); if(!$('next').hidden && !$('next').disabled){ $('next').click(); continue; }
      const bs = [...document.querySelectorAll('#ans button')].filter(x => !x.disabled); if(!bs.length) continue; if(S.at && bs[0].textContent === 'Valider'){ S.at.gagne(); bs[0].click(); continue; } if(S.bon !== undefined) bs.find(x => x.dataset.v === String(S.bon)).click(); }
    return {ecran:__P.ici.ecran, liste:[...document.querySelectorAll('#finListe li')].map(x => x.textContent), save:JSON.parse(localStorage.getItem('parts-virgules'))}; });
  r = await joueDefi(); vu(r.ecran === 'fin' && r.save.rev.part && r.save.rev.part.b === 0 && Math.abs(r.save.rev.part.t - Date.now() - J) < 60000 && /je te reposerai des questions demain/.test(r.liste[r.liste.length - 1]), 'chapitre 1 réussi : boîte 0, retour demain, et la fin le dit → « ' + r.liste[r.liste.length - 1] + ' »');
  await p.screenshot({path:'shots/rev-7-fin-chapitre.png'});
  const t1 = r.save.rev.part.t; await p.waitForTimeout(30); r = await joueDefi(); vu(r.save.rev.part.t === t1, 'refaire le chapitre ne change pas la date de révision');
  // 4. Un seul chapitre dû → 3 questions. Sept chapitres dus → 6 questions de 6 chapitres différents, les plus en retard d'abord.
  await ouvre({v:2, fait:{part:true}, voix:true, regl:{}, rev:{part:{b:0, t:1}}}); await p.locator('#vite .chap.rev').click(); await p.locator('#next').click(); r = await seance([]); vu(r.n === 3 && /3 sur 3/.test(r.titre), '1 chapitre dû : 3 questions → ' + r.titre);
  const sept = {}; ['part', 'parts', 'egal', 'comparer', 'virgule', 'centimes', 'milliemes'].forEach((id, k) => { sept[id] = {b:2, t:1000 + k}; });
  await ouvre({v:2, fait:Object.fromEntries(Object.keys(sept).map(k => [k, true])), voix:true, regl:{}, rev:sept}); await p.locator('#vite .chap.rev').click(); await p.locator('#next').click(); r = await seance([]);
  console.log('DBG', r.n, r.titre, JSON.stringify(r.lignes), JSON.stringify(r.save.rev), JSON.stringify(r.vus || ''));
  vu(r.n === 6 && r.lignes.length === 6 && r.save.rev.milliemes.b === 2 && r.save.rev.part.b === 3 && r.btns[0] === 'Encore une révision', '7 chapitres dus : 6 questions, 6 chapitres montent en boîte 3, le 7e attend, bouton « Encore une révision » → ' + JSON.stringify(r.btns));
  // 5. Le bilan « Dans la vraie vie » n'entre pas dans la révision ; boîte 4 → 60 jours
  await ouvre({v:2, fait:{vie:true, part:true}, voix:true, regl:{}, rev:{part:{b:4, t:1}}}); cartes = await p.locator('#vite .chap').allTextContents(); vu(/1 chapitre à revoir/.test(cartes[1]), 'le bilan ne compte pas dans la révision');
  await p.locator('#vite .chap.rev').click(); await p.locator('#next').click(); r = await seance([]); vu(r.save.rev.part.b === 4 && Math.abs(r.save.rev.part.t - Date.now() - 60*J) < 60000 && /dans 60 jours/.test(r.lignes[0]), 'boîte 4 : reste en boîte 4, retour dans 60 jours');
  // 6. Quitter au milieu d'une révision : rien n'est changé
  await ouvre({v:2, fait:{part:true}, voix:true, regl:{}, rev:{part:{b:1, t:5}}}); await p.locator('#vite .chap.rev').click(); await p.locator('#next').click(); await p.waitForTimeout(50); await p.locator('#quitter').click(); await p.waitForTimeout(50);
  vu(await p.evaluate(() => __P.ici.ecran === 'home' && JSON.parse(localStorage.getItem('parts-virgules')).rev.part.b === 1 && JSON.parse(localStorage.getItem('parts-virgules')).rev.part.t === 5), 'quitter au milieu : retour accueil, boîte et date inchangées');
  console.log(`\n${ok} OK, ${ko} échec(s) · erreurs page :`, errs.length ? errs : 'aucune'); await b.close();
})();
