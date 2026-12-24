// Essai de la section 16 : qui joue ?, invité, idées fragiles, à consolider, réveil, mission. Usage : node prof-test.js [fichier]
const { chromium } = require('playwright'); const F = process.argv[2] || __dirname + '/travail.html', OUT = process.env.SORTIE || 'v16/a'; require('fs').mkdirSync(OUT, {recursive:true});
let nok = 0, nko = 0; const vrai = (c, m) => { if(c) nok++; else { nko++; console.log('RATÉ : ' + m); } };
(async () => { const b = await chromium.launch(), ctx = await b.newContext({viewport:{width:414, height:720}}), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
  let k = 0; const sh = async n => { await p.waitForTimeout(250); await p.screenshot({path:`${OUT}/${String(++k).padStart(2, '0')}-${n}.png`}); };
  const etat = () => p.evaluate(() => { const S = __P.S(); return {ecran:__P.ici.ecran, etape:S && S.etape, q:S && S.q, bon:S && S.bon !== undefined && S.bon !== null ? String(S.bon) : null, at:!!(S && S.at), ask:document.getElementById('ask').textContent, next:!document.getElementById('next').hidden && !!document.getElementById('next').offsetParent,
    ans:[...document.querySelectorAll('#ans button')].filter(x => !x.disabled).map(x => ({t:x.textContent, v:x.dataset.v, id:x.id, agir:x.classList.contains('agir')}))}; });
  // joue jusqu'à ce que stop(e) soit vrai ; faute(e) dit s'il faut se tromper à cet écran
  const joue = async (stop, faute) => { for(let t = 0; t < 900; t++){ const e = await etat(); if(stop(e)) return e; if(e.ecran !== 'play') return e;
      if(e.next){ await p.locator('#next').click(); continue; }
      if(e.bon !== null && e.ans.some(x => x.v !== undefined)){ const f = faute && faute(e), c = e.ans.find(x => x.v !== undefined && (f ? x.v !== e.bon : x.v === e.bon)); await p.locator(`#ans button[data-v="${c.v}"]`).first().click(); await p.waitForTimeout(30); continue; }
      if(e.at && e.ans.some(x => x.t === 'Valider')){ /* un geste : on le rate aussi quand il faut se tromper (le rappel peut tomber sur un geste) */ const f = !!(faute && faute(e)); await p.evaluate(f => { const A = __P.S().at; f && A.rate ? A.rate() : A.gagne(); }, f); await p.locator('#ans button.agir').click(); await p.waitForTimeout(30); continue; }
      if(e.ans.length === 1 && e.ans[0].agir){ await p.locator('#ans button.agir').click(); continue; }
      await p.waitForTimeout(30); } return etat(); };
  await p.goto('file://' + F + '?test'); await p.waitForTimeout(300);
  // 1. un seul nom : pas de fenêtre à l'ouverture, la pilule dit « Moi »
  vrai((await p.locator('#quiBtn').textContent()).includes('Moi'), 'pilule « Moi »'); vrai(await p.locator('#qui').count() === 0, 'pas de fenêtre au départ'); await sh('accueil');
  await p.evaluate(() => { __P.save.fait.part = true; __P.garde(); });
  // 2. ajouter Lina
  await p.locator('#quiBtn').click(); await sh('qui'); await p.locator('#qui .qplus').click(); await p.locator('#qui input').fill('Lina'); await sh('nouveau'); await p.locator('#qui .qbtns .agir').click(); await p.waitForTimeout(200);
  vrai((await p.locator('#quiBtn').textContent()).includes('Lina'), 'pilule « Lina »'); vrai(await p.evaluate(() => !__P.save.fait.part), 'Lina commence à zéro'); vrai(await p.locator('#chaps .chap.fait').count() === 0, 'accueil de Lina sans chapitre fait');
  await p.evaluate(() => { __P.save.fait.parts = true; __P.garde(); });
  // 3. revenir à Moi : sa progression est là, pas celle de Lina
  await p.locator('#quiBtn').click(); await sh('deux-noms'); await p.locator('#qui .qnom').first().click(); await p.waitForTimeout(200);
  vrai(await p.evaluate(() => __P.save.fait.part === true && !__P.save.fait.parts), 'Moi retrouve sa progression seule'); vrai(await p.locator('#chaps .chap.fait').count() === 1, 'accueil de Moi : 1 chapitre fait');
  // 4. invité : rien n'est gardé
  await p.locator('#quiBtn').click(); await p.locator('#qui .qinv').click(); await p.waitForTimeout(200); vrai((await p.locator('#quiBtn').textContent()).includes('Invité'), 'pilule « Invité »');
  await p.evaluate(() => { __P.save.fait.egal = true; __P.garde(); }); await sh('invite');
  vrai(await p.evaluate(() => !Object.keys(localStorage).some(k => (localStorage.getItem(k) || '').includes('"egal":true'))), 'invité : rien dans la mémoire');
  // 5. même nom refusé ; renommer ; effacer avec confirmation
  await p.locator('#quiBtn').click(); await p.locator('#qui .qplus').click(); await p.locator('#qui input').fill('lina'); await p.locator('#qui .qbtns .agir').click(); vrai((await p.locator('#qui').textContent()).includes('existe déjà'), 'nom en double refusé'); await sh('double');
  await p.locator('#qui input').fill('5eA'); await p.locator('#qui .qbtns .agir').click(); await p.waitForTimeout(200); vrai((await p.locator('#quiBtn').textContent()).includes('5eA'), 'pilule « 5eA »');
  await p.locator('#quiBtn').click(); await p.locator('#qui .qedit').nth(2).click(); await sh('edite'); await p.locator('#qui .qsup').click(); await sh('efface'); await p.locator('#qui .qbtns .qsup').click(); await p.waitForTimeout(200);
  vrai(await p.evaluate(() => __P.profils().liste.length === 2), '5eA effacé : 2 noms restent'); vrai((await p.locator('#quiBtn').textContent()).includes('Moi'), 'retour sur le premier nom après effacement');
  // 6. rouvrir avec deux noms : la fenêtre « Qui joue ? » s'ouvre seule (hors robots : ici avec ?qui)
  await p.goto('file://' + F + '?test&qui'); await p.waitForTimeout(700); vrai(await p.locator('#qui').count() === 1, 'fenêtre ouverte seule quand il y a plusieurs noms'); await sh('ouverture'); await p.locator('#qui .qnom').nth(1).click(); await p.waitForTimeout(200);
  vrai(await p.evaluate(() => __P.save.fait.parts === true && !__P.save.fait.part), 'Lina retrouvée après rechargement');
  // 7. Lina rate deux questions du défi du chapitre 4 → idées fragiles → carte « À consolider »
  await p.evaluate(() => void __P.jouer(3, __P.CH[3].scenes.length - 1)); let nq = 0; await joue(e => e.ecran !== 'play', e => e.etape === 'defi' && typeof e.q === 'number' && e.q < 2); await sh('defi-fin');
  const fr = await p.evaluate(() => __P.fragiles().map(x => x.idee)); console.log('idées fragiles :', JSON.stringify(fr)); vrai(fr.length >= 1, 'au moins une idée fragile après 2 fautes au défi');
  /* nouvelle règle (accueil refait) : la carte « À retravailler » ne vient que pour un chapitre FINI (défi réussi ET toutes les pages faites). Ici Lina a sauté au défi : la carte ne doit pas venir. */
  await p.evaluate(() => void __P.accueil()); await p.waitForTimeout(200); vrai(await p.locator('#cons').count() === 0, 'pas de carte « À retravailler » tant que la leçon du chapitre n’est pas finie'); await sh('accueil-sans-cons');
  /* puis la leçon est faite (comme une sauvegarde où le chapitre est fini) : la carte vient */
  await p.evaluate(() => { const id = __P.CH[3].id; if(__P.save.pages) delete __P.save.pages[id]; __P.save.fait[id] = true; __P.garde(); __P.accueil(); }); await p.waitForTimeout(200);
  /* une seule carte à la fois : tant qu'une révision est due, c'est elle qui passe d'abord */
  const nd = await p.evaluate(() => __P.dus().length); if(nd){ vrai(await p.locator('#cons').count() === 0, 'révision due : la carte « À retravailler » attend son tour'); await sh('accueil-revision-dabord');
    await p.evaluate(() => { __P.CH.forEach(C => { if(__P.save.fait[C.id]) __P.save.rev[C.id] = {b:1, t:Date.now() + 30*864e5}; }); __P.garde(); __P.accueil(); }); await p.waitForTimeout(200); }
  vrai(await p.locator('#cons').count() === 1, 'carte « À retravailler » sur l’accueil : chapitre fini, aucune révision due'); await sh('accueil-cons');
  await p.locator('#cons').click(); await p.waitForTimeout(200); await sh('cons-depart'); await joue(e => e.ecran !== 'play'); await sh('cons-fin');
  vrai(await p.evaluate(() => __P.fragiles().length === 0), 'plus d’idée fragile après la séance réussie'); await p.evaluate(() => void __P.accueil()); await p.waitForTimeout(150); vrai(await p.locator('#cons').count() === 0, 'la carte a disparu');
  // 8. le défi réussi pose la mission ; 4 heures plus tard l'accueil la redemande
  await p.evaluate(() => void __P.jouer(3, __P.CH[3].scenes.length - 1)); await joue(e => e.ecran !== 'play'); await sh('fin-ch4'); vrai(await p.locator('#finListe li.mission').count() === 1, 'mission affichée à la fin du chapitre 4');
  await p.evaluate(() => void __P.accueil()); await p.waitForTimeout(150); vrai(await p.locator('#mis').count() === 0, 'pas de carte mission tout de suite');
  await p.evaluate(() => { window.__maintenant = Date.now() + 4*36e5; __P.accueil(); }); await p.waitForTimeout(150); vrai(await p.locator('#mis').count() === 1, 'carte mission 4 heures après'); await sh('mission'); await p.locator('#mis .misb .agir').click(); await sh('mission-oui');
  vrai(await p.evaluate(() => !__P.save.mission), 'mission rangée après « Oui »');
  // 9. le réveil : chapitre 9 (arrondir) demande 2 questions des chapitres d'avant. « Passer » marche ; une faute propose « Revoir ».
  await p.goto('file://' + F + '?test&reveil'); await p.waitForTimeout(400); await p.evaluate(() => { window.__maintenant = Date.now() + 40*36e5; __P.jouer(8); }); await p.waitForTimeout(250); await sh('reveil');
  vrai(await p.locator('#passe').count() === 1, 'réveil : bouton Passer'); await p.locator('#passe').click(); await p.waitForTimeout(250); let e = await etat(); vrai(e.etape === 0, 'Passer mène à la page 0 (étape ' + e.etape + ')'); await sh('apres-passe');
  await p.evaluate(() => void __P.jouer(8)); await p.waitForTimeout(200); await p.locator('#next').click(); e = await joue(x => !!x.ans.find(y => y.id === 'vaRevoir'), x => true); await sh('reveil-rate'); vrai(e.ans.some(x => x.id === 'vaRevoir'), 'réveil raté : bouton « Revoir »');
  await p.locator('#vaRevoir').click(); await p.waitForTimeout(300); const ou = await p.evaluate(() => __P.ici.ci); vrai(ou !== 8, 'Revoir emmène dans un autre chapitre (' + ou + ')'); await sh('revoir');
  // et sans faute : deux questions puis la page 0
  await p.evaluate(() => void __P.jouer(8)); await p.waitForTimeout(200); e = await joue(x => x.etape === 0 && typeof x.q !== 'string'); vrai(e.etape === 0, 'réveil réussi → page 0'); await sh('reveil-ok');
  // 10. invité : pas de réveil
  await p.evaluate(() => { __P.prendsInvite(); __P.jouer(8); }); await p.waitForTimeout(250); vrai(await p.locator('#passe').count() === 0, 'invité : pas de réveil');
  console.log(`BILAN section 16 : ${nok} bons · ${nko} ratés · erreurs : ${errs.length ? JSON.stringify(errs) : 'aucune'}`); await b.close(); })();
