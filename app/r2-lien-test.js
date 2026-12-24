// Ce que disent les vues est-il d'accord avec la leçon ? Sur l'app d'aujourd'hui (remplace lien-test.js).
// Usage : node r2-lien-test.js [fichier.html]
// 1. rien n'est pris : toutes les vues disent la même chose (l'unité entière)   2. l'horloge donne son nombre
// 3. page sans nombre : les vues se disent « libres » (ou ne se proposent pas) ; page avec un nombre : liées   4. pendant un pari, rien n'est montré
const { chromium, ouvre, va, pas, jusqua, D, compte } = require('./r2-lib.js');
const C = compte(), ok = C.dit;
(async () => { const b = await chromium.launch(), { c, p, errs, tape } = await ouvre(b, 1280, 800, false, { suite: '&lent' });   // grand écran : deux vues tiennent ensemble
  const garde = (id, vues) => p.evaluate(([id, v]) => { __P.save.lie.off = false; __P.save.lie.c[id] = { dock: v, ouv: v }; }, [id, vues]);
  const et = () => p.evaluate(() => { const L = __P.lie, c = {}, net = t => (t || '').replace(/[\u00a0\u202f\s]+/g, ' ').trim(), vu = x => !!x && !!x.offsetParent; document.querySelectorAll('#lieVues .vue').forEach(v => { if (vu(v)) c[v.dataset.vue] = net((v.querySelector('.vcap') || {}).textContent); });
    return { D: L.D.map(q => q.a + '/' + q.b).join(' ; '), lu: L.L.length, voile: L.voile(), c, vues: vu(document.getElementById('lie')), past: vu(document.getElementById('lieCache')), mot: net(document.getElementById('lieMot').textContent), pale: document.querySelectorAll('#lieVues .veau.la').length, relier: vu(document.getElementById('lieLien')) }; });
  const lent = t => p.waitForTimeout(t); let e;
  try {
    // 1. rien n'est pris
    await garde('part', ['pizza', 'barre']); await va(p, 'part', '1'); e = await et(); ok(/entière/.test(e.c.pizza) && e.c.pizza === e.c.barre, `1.2 : la pizza et la tablette disent la même chose : « ${e.c.pizza} » / « ${e.c.barre} »`);
    await va(p, 'part', '2'); e = await et(); ok(e.D === '0/2' && /2 parts/.test(e.c.pizza) && e.c.pizza === e.c.barre, `1.3 : mêmes mots pour 2 parts : « ${e.c.pizza} » / « ${e.c.barre} »`);
    await garde('parts', ['barre', 'bouteille']);
    for (const [id, n, re] of [['2', '2.3', /entière/], ['0', '2.1', /4 parts/], ['4', '2.7', /4 parts/]]) { await va(p, 'parts', id); e = await et(); ok(re.test(e.c.barre) && re.test(e.c.bouteille), `${n}, rien de pris : tablette « ${e.c.barre} » · bouteille « ${e.c.bouteille} »`);
      ok(e.c.bouteille !== undefined && !/vide/.test(e.c.bouteille), `${n} : la bouteille ne dit pas « vide »`); ok(e.pale === 1, `${n} : la bouteille est dessinée entière (${e.pale})`); ok(e.lu === 1 && !e.relier, `${n} : les vues sont liées à la leçon`); if (id === '2') await p.screenshot({ path: 'w/r2-lien-test-rien.png' }); }
    await garde('egal', ['barre', 'bouteille']); await va(p, 'egal', '1'); e = await et(); ok(e.D === '1/2' && /0,5 L/.test(e.c.bouteille) && /1 part sur 2/.test(e.c.barre), `3.3 : 1/2 → « ${e.c.barre} » / « ${e.c.bouteille} »`); ok(e.pale === 1, '3.3 : le reste de la bouteille est toujours là');

    // 2. l'horloge
    await garde('part', ['pizza', 'barre']); await va(p, 'part', '7'); e = await et(); ok(e.D === '0/12' && e.lu === 1, `1.12 début : ${e.D}, lu ${e.lu}`); await tape('#next'); await p.locator('#ans button', { hasText: 'Faire un tour' }).waitFor();
    // on note chaque nombre montré par les vues, dans la page : pas de mesure perdue si la machine est lente
    await p.evaluate(() => { const T = window.__tour = []; const f = () => { const v = __P.lie.D.map(q => q.a + '/' + q.b).join(), c = (document.querySelector('.vue[data-vue=pizza] .vcap') || {}).textContent; if (!T.length || T[T.length - 1][0] !== v) T.push([v, c]); }; f(); __P.lie.suiveurs.push(f); });
    await tape('#ans button'); await p.waitForFunction(() => !document.getElementById('next').hidden, null, { timeout: 60000 }); await lent(400); const vus = (await p.evaluate(() => window.__tour)).map(x => x[0]);
    ok(vus.length >= 8 && vus[vus.length - 1] === '12/12', `1.12 : les vues suivent le tour (${vus.join(' → ')})`); ok(vus.every((d, i) => /\/12$/.test(d) && (!i || parseInt(d) > parseInt(vus[i - 1]))), '1.12 : le tour ne revient jamais en arrière');
    e = await et(); ok(/12 parts sur 12/.test(e.c.pizza) && /12 parts sur 12/.test(e.c.barre), `1.12 tour fini : « ${e.c.pizza} » / « ${e.c.barre} »`); await p.screenshot({ path: 'w/r2-lien-test-horloge.png' });
    await jusqua(p, () => /Voici 1 heure/.test(document.getElementById('ask').textContent)); await lent(400); e = await et(); ok(e.D === '0/1', `1.12 une heure entière : ${e.D}`);
    await va(p, 'part', 'quartheure'); await jusqua(p, () => /Touche les 4 parts/.test(document.getElementById('ask').textContent)); await lent(500); e = await et(); ok(e.D === '0/4', `1.13 heure coupée en 4 : ${e.D}`);
    await p.locator('#scene .part').first().click({ force: true }); await lent(600); e = await et(); ok(e.D === '1/4' && /1 part sur 4/.test(e.c.pizza), `1.13 je touche un quart d’heure : ${e.D} « ${e.c.pizza} »`);

    // 3. pages sans nombre à suivre
    await p.evaluate(() => { __P.save.lie.c = {}; });
    for (const [ch, id, n, vue] of [['fois10', '1', '8.3', 'tableau'], ['puissances', 'compter', '22.2', 'tableau']]) { await va(p, ch, id); e = await et(); ok(e.lu === 0 && !e.vues && !e.past, `${n} sans nombre, aucune vue ouverte : rien n’est proposé`);
      await garde(ch, [vue]); await va(p, ch, id); e = await et(); ok(e.lu === 0 && e.vues && /libres/.test(e.mot), `${n} sans nombre, le tableau déjà ouvert : il dit qu’il est libre → « ${e.mot} »`); }
    await garde('relatifs', ['droite']); await va(p, 'relatifs', 'ascenseur'); e = await et(); ok(e.lu === 0 && !e.vues && !e.past, '20.2 sans nombre : le chapitre fait taire les vues');
    await p.evaluate(() => { __P.save.lie.c = {}; }); await va(p, 'virgule', '1'); await tape('#lieCache'); e = await et(); ok(e.vues && e.lu === 1 && !/libre|coupé/i.test(e.mot), `5.2 avec un nombre : vues liées → « ${e.mot} »`);
    const bascule = async () => { await tape('.ouvreBoite:visible'); await tape('#lienOutils'); await tape('#tiroirFermer'); }; await bascule(); e = await et(); ok(/Lien coupé/.test(e.mot) && e.relier, `5.2 lien coupé : « ${e.mot} », bouton « Relier » là`); await tape('#lieLien'); e = await et(); ok(!/coupé/i.test(e.mot) && !e.relier && e.lu === 1, `5.2 lien remis : « ${e.mot} »`);

    // 4. pendant un pari, même avec une vue ouverte : rien à l'écran, rien dans le mot
    for (const [ch, id, n, v] of [['part', '8', '1.14 (l’heure)', ['pizza', 'barre']], ['parts', '1', '2.2', ['pizza', 'barre']], ['egal', '7', '3.17 (l’heure)', ['pizza', 'bouteille']]]) { await garde(ch, v); await va(p, ch, id); await lent(300); e = await et();
      ok(await p.evaluate(() => __P.lie.pari) && e.voile && !e.vues && !e.past && !Object.keys(e.c).length, `${n} pari : aucune vue, aucune pastille`); if (ch === 'part') await p.screenshot({ path: 'w/r2-lien-test-pari.png' });
      await pas(p); await lent(900); e = await et(); ok(e.vues && !e.voile, `${n} après la réponse : les vues reviennent → ${e.D}`); }
  } catch (x) { ok(false, 'le robot s’est arrêté : ' + String(x.message).split('\n')[0]); await p.screenshot({ path: 'w/r2-lien-test-arret.png' }).catch(() => {}); }
  ok(!errs.length, 'aucune erreur de page'); await b.close(); C.bilan(errs); process.exit(C.ko ? 1 : 0); })();
