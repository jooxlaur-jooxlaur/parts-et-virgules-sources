// Robot « le lien » : ce que disent les vues liées est-il cohérent avec la leçon ?
// 1. chapitre 1 : quand rien n'est pris, la tablette et la bouteille disent la même chose
// 2. l'horloge donne son nombre : le tour de l'aiguille, puis les parts d'heure
// 3. une page sans nombre à suivre affiche « Libre », une page avec un nombre affiche « Lié »
// 4. pendant un pari, les vues restent voilées (l'horloge ne donne pas la réponse)
const { chromium } = require('playwright');
(async () => {
  const f = process.argv[2] || '/home/user/jeu-fractions/parts-et-virgules.html';
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: 896 } });
  let bon = 0, rate = 0; const ok = (c, m) => { if (c) bon++; else { rate++; console.log('RATÉ', m); } };
  p.on('pageerror', e => { rate++; console.log('ERREUR', e.message); });
  await p.goto('file://' + f + '?test&lent'); await p.waitForFunction(() => window.__P && window.__P.CH);
  const ouvre = (id, vues) => p.evaluate(([id, vues]) => { const s = window.__P.save; s.lie = s.lie || {}; s.lie.off = false; s.lie.c = s.lie.c || {}; s.lie.c[id] = { dock: vues, ouv: vues }; }, [id, vues]);
  const page = async (ci, i) => { await p.evaluate(([ci, i]) => { window.__P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(600); };
  const etat = () => p.evaluate(() => { const L = window.__P.lie, c = {}; document.querySelectorAll('#lieVues .vue').forEach(v => { c[v.dataset.vue] = (v.querySelector('.vcap') || {}).textContent || ''; });
    const li = document.getElementById('lieLien'); return { mot: document.getElementById('lieMot').textContent, lien: li ? li.textContent : '', D: L.D.map(q => `${q.a}/${q.b}`).join(';'), lu: L.L.length, voile: L.voile(), c, pale: document.querySelectorAll('#lieVues .veau.la').length }; });
  const bas = () => p.locator('#bas button:visible').first().click();

  // 1. rien n'est pris : les deux vues montrent l'unité entière
  await ouvre('part', ['barre', 'bouteille']);
  for (const i of [1, 3]) { await page(0, i); const e = await etat();
    ok(e.c.barre.includes('entière') && e.c.bouteille.includes('entière'), `1.${i + 1} : tablette « ${e.c.barre} » · bouteille « ${e.c.bouteille} »`);
    ok(!/vide/.test(e.c.bouteille), `1.${i + 1} : la bouteille ne dit plus « vide »`); ok(e.pale === 1, `1.${i + 1} : la bouteille est dessinée entière (${e.pale})`); ok(e.lien === 'Lié', `1.${i + 1} : bouton ${e.lien}`); }
  await page(0, 2); let e = await etat(); ok(e.c.barre === e.c.bouteille && /2\sparts/.test(e.c.barre), `1.3 : mêmes mots pour 2 parts : « ${e.c.barre} » / « ${e.c.bouteille} »`);
  await page(0, 4); e = await etat(); ok(e.D === '1/2' && /0,5/.test(e.c.bouteille) && /1\spart sur 2/.test(e.c.barre), `1.5 : 1/2 → « ${e.c.barre} » / « ${e.c.bouteille} »`); ok(e.pale === 1, '1.5 : le reste de la bouteille est toujours là');

  // 2. l'horloge
  await ouvre('part', ['pizza', 'bouteille']); await page(0, 7); e = await etat();
  ok(e.D === '0/12' && e.lu === 1 && e.lien === 'Lié', `1.8 début : ${e.D}, lu ${e.lu}, bouton ${e.lien}`);
  await bas(); const vus = []; for (let k = 0; k < 34; k++) { await p.waitForTimeout(100); const d = (await etat()).D; if (vus[vus.length - 1] !== d) vus.push(d); }
  ok(vus.length >= 8 && vus[vus.length - 1] === '12/12', `1.8 : les vues suivent le tour (${vus.join(' → ')})`);
  ok(vus.every((d, i) => !i || parseInt(d) > parseInt(vus[i - 1])), '1.8 : le tour ne revient jamais en arrière');
  e = await etat(); ok(/12\sparts sur 12/.test(e.c.pizza) && /^1\sL/.test(e.c.bouteille), `1.8 tour fini : « ${e.c.pizza} » / « ${e.c.bouteille} »`);
  await bas(); await p.waitForTimeout(700); e = await etat(); ok(e.D === '0/1', `1.8 une heure entière : ${e.D}`);
  const n = await p.evaluate(() => { const m = document.getElementById('ask').textContent.match(/en (\d+) parts/); return m ? +m[1] : 0; });
  await bas(); await p.waitForTimeout(900); e = await etat(); ok(n > 1 && e.D === `0/${n}`, `1.8 heure coupée en ${n} : ${e.D}`);
  await p.locator('#scene .hzone').first().click(); await p.waitForTimeout(900); e = await etat(); ok(e.D === `1/${n}` && new RegExp(`1\\spart sur ${n}`).test(e.c.pizza), `1.8 une part : ${e.D} « ${e.c.pizza} »`);

  // 3. pages sans nombre à suivre : « Libre »
  for (const [ci, i, id, vues] of [[19, 1, 'relatifs', ['droite']], [7, 1, 'fois10', ['tableau']], [21, 1, 'puissances', ['tableau']]]) { await ouvre(id, vues); await page(ci, i); e = await etat();
    ok(e.lu === 0 && e.lien === 'Libre' && /libres/.test(e.mot), `${ci + 1}.${i + 1} sans nombre : bouton « ${e.lien} », message « ${e.mot} »`); }
  await ouvre('virgule', ['carre', 'tableau']); await page(4, 1); e = await etat(); ok(e.lu === 1 && e.lien === 'Lié', `5.2 avec un nombre : bouton « ${e.lien} »`);
  await p.click('#lieLien'); await p.waitForTimeout(250); e = await etat(); ok(e.lien === 'Coupé', `5.2 lien coupé : « ${e.lien} »`); await p.click('#lieLien'); await p.waitForTimeout(250); e = await etat(); ok(e.lien === 'Lié', `5.2 lien remis : « ${e.lien} »`);

  // 4. pendant un pari avec l'horloge : les vues sont voilées, le bouton ne dit rien de plus
  await ouvre('part', ['pizza', 'bouteille']); await page(0, 8); e = await etat(); ok(e.voile && /Parie/.test(e.mot) && e.lien === 'Lié', `1.9 pari : voile ${e.voile}, « ${e.mot} », bouton ${e.lien}`);
  const voile = await p.evaluate(() => [...document.querySelectorAll('#lieVues .vvoile')].every(v => getComputedStyle(v).display !== 'none' && getComputedStyle(v).visibility !== 'hidden' && +getComputedStyle(v).opacity > .9));
  ok(voile, '1.9 pari : le voile couvre chaque vue');
  await ouvre('parts', ['pizza', 'barre']); await page(1, 7); e = await etat(); ok(e.voile && e.lien === 'Lié', `2.8 pari avec l'horloge : voile ${e.voile}`);
  await ouvre('egal', ['pizza', 'bouteille']); await page(2, 7); e = await etat(); ok(e.voile && e.lien === 'Lié', `3.8 pari avec l'horloge : voile ${e.voile}`);

  console.log(`LIEN : ${bon} bons · ${rate} ratés`); await b.close(); process.exit(rate ? 1 : 0);
})();
