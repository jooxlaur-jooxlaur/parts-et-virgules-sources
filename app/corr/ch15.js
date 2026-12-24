/* ═════════ ADDITIONNER DES FRACTIONS ═════════ (refait d'après l'audit élève A15-01 à A15-44)
   Le fil : on ne peut compter ensemble que des parts de la même taille. D'abord la même coupe, ensuite on compte.
   L'idée fausse visée : 1/2 + 1/4 = 2/6 (on ajoute les hauts et les bas). Elle est dessinée, mesurée, et reprise dans chaque page. */
const CAF = [
  /* 1. Les deux morceaux sont dessinés. Il parie. Puis, sous ses yeux : le demi se coupe en 2 quarts, le quart vient se coller. Et 2/6 est dessiné à côté du demi. */
  sc([], async S => { c15_seul(S); const sv = S.svg; cadre(S, 0, 220);
    c15_pizza(S, 82, 100, 66, 'o.'); c15_pizza(S, 258, 100, 66, 'v...'); sv.append(tx(170, 112, '+', 'etiq', 34), fsvg(82, 194, 1, 2, 19), fsvg(258, 194, 1, 4, 19));
    const P0 = await c15_pari(S, `Tu prends ${fr(1, 2)} de pizza. Puis encore ${fr(1, 4)} de pizza. Ton pari : en tout, tu as…`, shuffle([{h:fr(3, 4), v:'b'}, {h:fr(2, 6), v:'x1'}, {h:fr(2, 4), v:'x2'}])), r = P0.v, ok = r === 'b';
    { sv.textContent = ''; const seul = ok, cx = seul ? 170 : 88, R = seul ? 88 : 74, mot = tx(cx, 208, 'un demi', 'etiq fh', 18); sv.append(mot); let P = c15_pizza(S, cx, 100, R, 'o.'); await S.wait(800);
      P.g.remove(); P = c15_pizza(S, cx, 100, R, 'oo..'); mot.textContent = '2 quarts'; await S.wait(800);
      const q = c15_pizza(S, cx, 100, R, '..v.'); q.parts.forEach((p, i) => { if(i !== 2) p.remove(); }); q.parts[2].classList.add('c15vol'); bouge(q.parts[2], seul ? -60 : 150, 20); await S.wait(60); bouge(q.parts[2], 0, 0); await S.wait(420); mot.textContent = '3 quarts';
      if(!ok) { r === 'x1' ? c15_pizza(S, 252, 100, 74, 'oo....') : c15_pizza(S, 252, 100, 74, 'oo..'); sv.append(tx(252, 208, 'ton pari', 'etiq doux', 18)); } }
    S.ask(ok ? `Ton pari est bon : ${frp(3, 4, '.')}` : `Ton pari : ${frp(...(r === 'x1' ? [2, 6] : [2, 4]), '.')} En vrai : ${frp(3, 4, '.')}`);
    S.note('Un demi, c’est 2 quarts. Et encore 1 quart : 3 quarts.' + (ok ? '' : r === 'x1' ? ` À droite, ${fr(2, 6)} : c’est bien plus petit.` : ` À droite, ${fr(2, 4)} : c’est ton demi tout seul.`)); await S.suite();
    c15_neuf(S); cadre(S, 0, 220); c15_pizza(S, 88, 100, 74, 'o.'); c15_pizza(S, 252, 100, 74, 'oo....'); S.svg.append(tx(88, 208, 'ton demi', 'etiq fh', 18), fsvg(252, 196, 2, 6, 19));
    await quest(S, {q:`Beaucoup de gens répondent ${frp(2, 6, '.')} À côté de ton demi, c’est…`, opts:['Moins', 'Pareil', 'Plus'], bon:'Moins', fixe:true,
      oui:'Impossible : tu as déjà un demi, et tu ajoutes encore. Le total est toujours plus gros que chaque morceau. Vérifie-le à chaque addition.', non:() => `Regarde les deux dessins : ${fr(2, 6)} est plus petit que ton demi. Or tu as ajouté ! Le total est toujours plus gros que chaque morceau.`}); }),

  /* 2. Mêmes parts : il touche, il choisit le résultat (le piège : 5/16). Deux couleurs, et ce qui est déjà pris ne bouge plus. */
  sc([p('b', 'Coupée en', 5, 10, 8), p('a', 'Déjà pris', 1, v => v.b - 2, 2), p('c', 'On ajoute', 1, v => v.b - v.a, 3)], async (S, v) => { const {a, b, c} = v, t = a + c;
    c15_seul(S); cadre(S, 40, 236); const F = c15_barre(S, {y:60, h:72}, 'o'.repeat(a) + 'm'.repeat(b - a)), ex = s('g'); S.svg.append(ex);
    S.ask(`Tu as ${fr(a, b)} de tablette. Prends encore ${frp(c, b, '.')} Touche ${plu(c, 'part')}.`); await c15_touche(S, F.parts, c, n => S.ask(n < c ? `${plu(n, 'part')} de plus. Encore ${c - n}.` : 'Voilà.', true));
    await quest(S, {q:`${fr(a, b)} + ${frp(c, b, ',')} ça fait…`, opts:[fr(t, b), fr(t, 2*b), fr(c, b)],
      apres:(ok, r) => { F.parts.filter(p => p.classList.contains('pris')).forEach((p, i) => ex.append(tx(p.cx, p.cy + 7, i + 1, 'numero', Math.min(20, p.w*.6)))); if(r === 'x1'){ c15_barre(S, {y:170, h:36}, 'o'.repeat(t) + 'm'.repeat(2*b - t)); ex.append(tx(20, 226, `coupée en ${2*b} : des parts plus petites`, 'etiq doux g', 15)); } },
      oui:`${a} + ${c} = ${t} parts. Le bas donne le nom des parts : des ${PL(b)}. Elles n’ont pas changé de taille. Le bas reste ${b}.`,
      non:r => r === 'x1' ? `En bas, ${2*b} : ce serait une tablette coupée en ${2*b}. Regarde dessous. Ici, les parts sont toujours des ${PL(b)}. Le bas reste ${b}.` : `${c}, ce sont seulement les parts que tu viens d’ajouter. Compte aussi les ${a} parts orange : ${t} en tout.`});
    c15_neuf(S); cadre(S, 0, 130); S.svg.append(fsvg(100, 62, 4, 10, 46), tx(170, 80, '+', 'etiq', 40), fsvg(240, 62, 3, 10, 46));
    await quest(S, {q:'Sans dessin, cette fois. Ça fait…', opts:[fr(7, 10), fr(7, 20), fr(1, 10)], apres:() => { S.svg.textContent = ''; cadre(S, 40, 170); c15_barre(S, {y:70, h:72}, 'oooovvvmmm'); },
      oui:'4 dixièmes + 3 dixièmes : 7 dixièmes. Comme 4 pommes + 3 pommes : 7 pommes.', non:r => r === 'x1' ? '4 pommes + 3 pommes, ça fait 7 pommes. 4 dixièmes + 3 dixièmes : 7 dixièmes. Le bas est un nom : on ne l’ajoute pas.' : '1 dixième, c’est ce qu’il y a entre les deux. Mais ici, on ajoute : 4 + 3 = 7 dixièmes.'}); }),

  /* Ça déborde : la première pizza se remplit, on en commence une autre. Puis « juste 1 ». */
  sc([], async S => { c15_seul(S); const sv = S.svg; cadre(S, 0, 206); const M = unites({forme:'pizza', U:2, n:4, box:{x:10, y:0, w:320, h:200}}); sv.append(M.g); M.colorie(3); let n = 3;
    sv.classList.add('touche'); S.ask(`Tu as ${fr(3, 4)} de pizza. Prends encore ${frp(2, 4, '.')} Touche 2 parts.`);
    await new Promise(res => { M.touche = () => { if(n >= 5) return; prendre(M.parts[n], true); M.parts[n].classList.add('c15vi'); n++; if(n === 4) S.ask('La pizza 1 est entière. Encore une part : elle va dans la pizza 2.'); else { sv.classList.remove('touche'); res(); } }; });
    const num = () => M.parts.slice(0, 5).forEach((p, i) => sv.append(tx(p.cx, p.cy + 7, i + 1, 'numero', 20)));
    await quest(S, {q:`${fr(3, 4)} + ${frp(2, 4, ',')} ça fait…`, opts:[fr(5, 4), fr(5, 8)], apres:num, oui:'3 quarts + 2 quarts : 5 quarts. Le total peut dépasser 1. Le bas reste 4 : ce sont toujours des quarts.', non:() => `Il y a 8 places, mais chaque pizza est coupée en 4 : les parts sont des quarts. 5 quarts. Et ${fr(5, 8)}, ce serait moins d’une pizza : tu en as plus d’une !`});
    await quest(S, {q:`${fr(5, 4)} de pizza, c’est…`, opts:[`1 pizza et ${fr(1, 4)}`, '5 pizzas', `1 pizza et ${fr(5, 4)}`], oui:c15_eg(fr(5, 4), `1 + ${frp(1, 4, '.')}`) + ' 4 quarts font 1 pizza entière. Il reste 1 quart.', non:r => r === 'x1' ? '5, ce sont des quarts, pas des pizzas. 4 quarts font 1 pizza. Il reste 1 quart.' : 'Regarde la pizza 2 : une seule part. 4 quarts font 1 pizza. Il reste 1 quart.'});
    c15_neuf(S); cadre(S, 0, 130); S.svg.append(fsvg(100, 62, 2, 3, 46), tx(170, 80, '+', 'etiq', 40), fsvg(240, 62, 1, 3, 46));
    await quest(S, {q:'Et là, ça fait…', opts:['1', fr(3, 6), '3'], apres:() => { S.svg.textContent = ''; cadre(S, 40, 170); c15_barre(S, {y:70, h:72}, 'oov'); }, oui:`2 tiers + 1 tiers : 3 tiers. ${c15_eg(fr(3, 3), '1')} : toute la tablette.`,
      non:r => r === 'x1' ? `${fr(3, 6)}, c’est la moitié : plus petit que ${frp(2, 3, '.')} Impossible. 2 tiers + 1 tiers : 3 tiers, toute la tablette. Donc 1.` : `3, ce sont des tiers, pas des tablettes. ${c15_eg(fr(3, 3), '1')} : une seule tablette entière.`}); }, undefined, 'depasse'),

  /* POURQUOI il faut les mêmes parts. Un demi et un quart, bout à bout : « ça fait 2 quoi ? » */
  sc([], async S => { c15_seul(S); const sv = S.svg; cadre(S, 0, 250); const bout = (y, h, cuts, cl) => { const F = barre({x:20, y, w:300, h}); F.draw(cuts); cl.forEach((c, i) => { const q = F.parts[i]; prendre(q, c !== '.'); q.classList.toggle('c15vi', c === 'v'); q.classList.toggle('c15vide', c === '.'); }); sv.append(F.g); return F; };
    bout(34, 58, [0, .5, .75, 1], ['o', 'v', '.']); sv.append(tx(95, 24, 'un demi', 'etiq fh', 17), tx(207, 24, 'un quart', 'etiq fc', 17));
    await quest(S, {q:`${fr(1, 2)} + ${fr(1, 4)} : un grand morceau, un petit morceau. Ça fait 2 quoi ?`, opts:[{h:'2 demis', v:'x1'}, {h:'2 quarts', v:'x2'}, {h:'On ne peut pas encore le dire', v:'b'}], fixe:true,
      apres:() => { bout(112, 38, [0, .5, 1], ['o', 'o']); sv.append(tx(20, 171, '2 demis : trop long', 'etiq g', 20)); bout(182, 38, [0, .25, .5], ['v', 'v']); sv.append(tx(20, 242, '2 quarts : trop court', 'etiq g', 20), s('line', {x1:245, y1:28, x2:245, y2:226, class:'mi'})); },
      oui:'2 demis, trop long. 2 quarts, trop court. Un demi et un quart n’ont pas la même taille : on ne peut pas les compter ensemble.',
      non:r => r === 'x1' ? '2 demis : trop long. Un demi et un quart n’ont pas la même taille. On ne peut pas les compter ensemble.' : '2 quarts : trop court. Un demi et un quart n’ont pas la même taille. On ne peut pas les compter ensemble.'});
    c15_neuf(S); cadre(S, 0, 236); const F = barre({x:20, y:34, w:300, h:58}); F.draw([0, .5, .75, 1]); ['o', 'v', '.'].forEach((c, i) => { prendre(F.parts[i], c !== '.'); F.parts[i].classList.toggle('c15vi', c === 'v'); F.parts[i].classList.toggle('c15vide', c === '.'); }); S.svg.append(F.g); cadre(S, 10, 230);
    await quest(S, {q:'Que faire, pour pouvoir compter ?', opts:[{h:'Recouper, pour avoir des parts de la même taille', v:'b'}, {h:'Ajouter les deux nombres du bas', v:'x1'}],
      apres:(ok, r) => { F.g.remove(); const G = c15_barre(S, {y:34, h:58}, 'oov.'); G.parts.slice(0, 3).forEach((p, i) => S.svg.append(tx(p.cx, p.cy + 7, i + 1, 'numero', 20))); if(r === 'x1'){ c15_barre(S, {y:134, h:44}, 'oommmm'); S.svg.append(tx(20, 200, '2 parts sur 6 : trop court', 'etiq g', 20)); } },
      oui:'Le demi, recoupé : 2 quarts. Maintenant, toutes les parts ont la même taille. On compte : 1, 2, 3 quarts.',
      non:() => `2 parts sur 6 : trop court, regarde en bas. Recoupe le demi en quarts. Compte : 1, 2, 3 quarts.`}); }, undefined, 'taille'),

  /* 3. Il recoupe le demi lui-même. Puis il rassemble : le quart violet vient se poser, 2/4 devient 3/4. Une 2e fois en trouvant le nouveau haut. */
  sc([pList('q', 'Le calcul', ['1/2 + 1/4', '1/2 + 1/8', '1/4 + 1/8', '1/2 + 3/10'])], async (S, v) => { const [f1, f2] = v.q.split(' + ').map(lisF);
    await c15_tout(S, f1, f2, {mode:'une', but:`${fr(...f1)} + ${frp(...f2, '.')} Recoupe la tablette du haut, pour avoir les mêmes parts qu’en bas.`});
    c15_neuf(S);
    await c15_tout(S, [1, 3], [1, 6], {mode:'une', cache:true, but:`${fr(1, 3)} + ${frp(1, 6, '.')} Recoupe la tablette du haut, pour avoir les mêmes parts qu’en bas.`}); }),

  /* Le nom le plus simple : 3/6, c'est aussi 1/2. Les deux sont justes. Il recolle lui-même. */
  sc([], async S => { c15_seul(S); const A = simplifie(S, 3, 6);
    await c15_essaie(S, A, {but:`Tu viens de trouver ${frp(3, 6, '.')} Recolle les parts : cherche le nom le plus simple.`, nomme:() => `Tu en es à ${frp(A.a(), A.b(), '.')} On peut encore recoller.`, court:() => `Tu en es à ${frp(A.a(), A.b(), '.')}`, indice:'3 parts orange, 3 parts marron. Recolle-les 3 par 3.', montre:'3 par 3 : il reste 2 grosses parts, dont 1 orange.'});
    c15_net(); $('vif').textContent = '';
    await quest(S, {q:`Tu as écrit ${fr(3, 6)} et Léa ${frp(1, 2, '.')} Qui a juste ?`, opts:['Toutes les deux réponses', 'Seulement la mienne', 'Seulement celle de Léa'], fixe:true, bon:'Toutes les deux réponses',
      oui:`${c15_eg(fr(3, 6), frp(1, 2, '.'))} La même quantité, deux noms. À l’école, on aime le nom le plus simple. Si on te le demande, recolle à la fin.`, non:() => `${c15_eg(fr(3, 6), frp(1, 2, '.'))} L’orange n’a pas bougé : les deux sont justes.`});
    c15_neuf(S); cadre(S, 0, 130); S.svg.append(fsvg(100, 62, 5, 8, 46), tx(170, 80, '+', 'etiq', 40), fsvg(240, 62, 1, 8, 46));
    await quest(S, {q:'Ça fait…', opts:[fr(6, 8), fr(6, 16), fr(5, 8)], apres:() => { S.svg.textContent = ''; cadre(S, 40, 170); c15_barre(S, {y:70, h:72}, 'ooooovmm'); }, oui:'5 huitièmes + 1 huitième : 6 huitièmes.', non:r => r === 'x1' ? 'Les parts restent des huitièmes. 5 + 1 = 6 huitièmes.' : 'Tu as oublié la part violette. 5 + 1 = 6 huitièmes.'});
    await quest(S, {q:`${fr(6, 8)} : son nom le plus simple, c’est…`, opts:[fr(3, 4), fr(1, 2), fr(3, 8)], apres:() => { S.svg.textContent = ''; cadre(S, 30, 210); c15_barre(S, {y:44, h:56}, 'oooooomm'); c15_barre(S, {y:134, h:56}, 'ooom'); },
      oui:'2 par 2 : 6 parts font 3 paquets, 8 parts font 4 paquets. 3 quarts.', non:r => r === 'x1' ? `${fr(1, 2)}, ce serait 4 parts sur 8. Tu en as 6. Recolle 2 par 2 : 3 quarts.` : 'Tu as recollé en haut, mais pas en bas. 2 par 2 : 6 devient 3, et 8 devient 4. 3 quarts.'}); }, undefined, 'simple'),

  /* 4. Des demis et des tiers : aucun ne rentre dans l'autre. Il essaie les coupes une par une ; il voit les traits tomber à côté, ou juste. */
  sc([], async S => { c15_seul(S); cadre(S, 0, 206); const F = c15_barre(S, {y:16, h:50}, 'om'), V = c15_barre(S, {y:128, h:50}, 'vmm'), sous = s('g'); sous.append(tx(20, 90, '1 demi', 'etiq fh g', 16)); S.svg.append(sous, tx(20, 198, '1 tiers', 'etiq fc g', 16)); cadre(S, 0, 212);
    await quest(S, {q:`${fr(1, 2)} + ${frp(1, 3, '.')} On recoupe les demis : 2, 4, 6, 8 parts. Peut-on tomber sur 3 parts, comme en bas ?`, opts:['Oui', 'Non'], bon:'Non', fixe:true, apres:async () => { sous.textContent = ''; grosTraits(S, F, 2); const X = n => 44 + (n - 2)*42;
        for(const n of [2, 4, 6, 8]){ F.coupe(n); F.parts.forEach((p, i) => prendre(p, i < n/2)); if(n === 4) sous.append(tx(X(3), 97, '3', 'etiq doux', 20), s('path', {d:`M${X(2)} 103 Q${X(3)} 128 ${X(4)} 103`, class:'c15fleche'})); sous.append(tx(X(n), 97, n, 'etiq', 22)); await S.wait(450); } },
      oui:'De 2 en 2 : 2, 4, 6, 8. Jamais 3. Il faut recouper les deux tablettes.', non:() => 'De 2 en 2 : 2, 4, 6, 8. On saute par-dessus 3. Il faut recouper les deux tablettes.'});
    c15_neuf(S); await c15_tout(S, [1, 2], [1, 3], {mode:'un', cache:true, but:'Cherche une coupe qui tombe juste dans les deux tablettes : chaque trait noir doit tomber sur un trait de coupe.'}); }),

  /* 5. Il cherche avec les deux listes : 3, 6, 9, 12… et 4, 8, 12… Il trouve les deux hauts, il rassemble, il dit le total. Le mot de l'école vient à la fin. */
  sc([pList('q', 'Le calcul', ['1/3 + 1/4', '1/2 + 1/5', '1/2 + 2/5', '3/4 + 1/6'])], async (S, v) => { const [f1, f2] = v.q.split(' + ').map(lisF), N = ppcm(f1[1], f2[1]);
    await c15_tout(S, f1, f2, {mode:'listes', cache:true, but:`${fr(...f1)} + ${frp(...f2, '.')} Avance dans les deux listes. Arrête-toi quand les deux tablettes ont le même nombre de parts.`, plus:` ${2*N} irait aussi. Mais avec ${N}, il y a moins de parts à compter.`});
    c15_neuf(S); S.svg.append(fsvg(80, 64, ...f1, 40), tx(140, 80, '=', 'etiq', 34), fsvg(200, 64, f1[0]*N/f1[1], N, 40), fsvg(80, 180, ...f2, 40), tx(140, 196, '=', 'etiq', 34), fsvg(200, 180, f2[0]*N/f2[1], N, 40)); cadre(S, 10, 240);
    S.ask(`Les deux fractions ont maintenant ${N} en bas.`); S.note('Le nombre du bas s’appelle le dénominateur. À l’école, on dit : mettre au même dénominateur.'); await S.suite(); }),

  /* Encore deux, seul : 2/3 (un haut plus grand que 1), puis sans aucune tablette, avec les listes pour seule aide. */
  sc([], async S => { await c15_tout(S, [2, 3], [1, 4], {mode:'listes', cache:true, but:`À toi : ${fr(2, 3)} + ${frp(1, 4, '.')} Trouve le nombre qui est dans les deux listes.`});
    c15_neuf(S); await c15_tout(S, [1, 3], [2, 5], {mode:'listes', cache:true, sans:true, but:`Sans les tablettes, cette fois. ${fr(1, 3)} + ${frp(2, 5, '.')} Trouve le nombre qui est dans les deux listes.`}); }, undefined, 'seul'),

  /* Quel cas est-ce ? Les trois cas côte à côte. On regarde les deux bas. Les listes sont écrites. */
  sc([], async S => { c15_seul(S); cadre(S, 0, 214); [[2, 8, 3, 8, 'je compte'], [1, 2, 1, 4, 'j’en recoupe une'], [1, 3, 1, 4, 'je recoupe les deux']].forEach(([a, b, c, d, t], i) => { const y = 34 + i*70; S.svg.append(fsvg(40, y, a, b, 21), tx(70, y + 9, '+', 'etiq', 20), fsvg(100, y, c, d, 21), tx(136, y + 8, t, 'etiq g', 17)); });
    S.ask('Tu as vu trois sortes d’additions. Avant de calculer, regarde les deux bas.'); S.note('Même bas : je compte tout de suite. Un bas est dans la liste de l’autre : j’en recoupe une. Sinon : je recoupe les deux.'); await S.suite();
    const O = [{h:'Je compte tout de suite', v:'compte'}, {h:'J’en recoupe une seule', v:'une'}, {h:'Je recoupe les deux', v:'deux'}];
    for(const [f1, f2, bon, dit] of [[[2, 9], [4, 9], 'compte', `Des neuvièmes et des neuvièmes. 2 + 4 = 6 : ${frp(6, 9, '.')}`], [[1, 2], [3, 10], 'une', 'De 2 en 2 : 2, 4, 6, 8, 10. On tombe sur 10. Je recoupe seulement les demis.'], [[1, 2], [1, 5], 'deux', '5 n’est pas dans la liste de 2. Je recoupe les deux, en 10.'], [[1, 6], [2, 3], 'une', 'De 3 en 3 : 3, 6. On tombe sur 6. Je recoupe seulement les tiers.']]){
      c15_neuf(S); const L = c15_listes(S, f1, f2); await quest(S, {q:`${fr(...f1)} + ${frp(...f2, '.')} Que fais-tu ?`, opts:O, bon, fixe:true, apres:() => L.montre(), oui:dit,
        non:r => r === 'compte' ? `Ce ne sont pas les mêmes parts. ${dit}` : bon === 'compte' ? `Pas besoin : les bas sont déjà les mêmes. ${dit}` : dit}); } }, undefined, 'trois'),

  /* Il a choisi le chemin : maintenant il fait tout le calcul, seul, et il note ses étapes. */
  sc([], async S => { await c15_entier(S, [1, 2], '+', [3, 10], `Fais tout le calcul : ${fr(1, 2)} + ${frp(3, 10, '.')} D’abord les deux bas. La flèche va à la case suivante.`);
    await c15_entier(S, [1, 2], '+', [1, 5], `Encore une, seul : ${fr(1, 2)} + ${frp(1, 5, '.')} Les bas, puis les hauts, puis le total.`); }, undefined, 'entier'),

  /* 6. Enlever. Orange : ce que j'ai. Il recoupe le demi à enlever, il enlève 2 quarts un par un. */
  sc([], async S => { c15_seul(S); cadre(S, 0, 220); const sv = S.svg; let P = c15_pizza(S, 82, 100, 66, 'ooom'), Q = c15_pizza(S, 258, 100, 66, 'v.'); const m1 = tx(82, 208, 'tu as : 3 quarts', 'etiq fh', 15), m2 = tx(252, 208, 'à donner : un demi', 'etiq fc', 15); sv.append(m1, tx(170, 112, '−', 'etiq', 34), m2);
    await quest(S, {q:`Tu as ${fr(3, 4)} de pizza. Tu donnes ${fr(1, 2)} de pizza à Tom. Pour enlever un demi, combien de quarts faut-il enlever ?`, opts:['2 quarts', '1 quart', '3 quarts'], fixe:true, bon:'2 quarts', apres:() => { Q.g.remove(); Q = c15_pizza(S, 258, 100, 66, 'vv..'); m2.textContent = 'à donner : 2 quarts'; },
      oui:'Même règle que pour ajouter : les mêmes parts d’abord. Un demi, c’est 2 quarts.', non:r => r === '1 quart' ? '1 quart, c’est la moitié d’un demi. Regarde à droite : le demi recoupé donne 2 quarts.' : '3 quarts, c’est tout ce que tu as. Regarde à droite : le demi recoupé donne 2 quarts.'});
    sv.classList.add('touche'); S.ask('Enlève 2 quarts. Touche ta pizza : une part s’en va à chaque fois.'); let n = 0;
    await new Promise(res => P.g.addEventListener('click', () => { if(n >= 2) return; const p = P.parts[2 - n]; prendre(p, false); p.classList.add('c15ote', 'c15vide'); n++; m1.textContent = 'ce qui reste'; if(n === 1) S.ask('1 quart de moins. Encore 1.', true); else { sv.classList.remove('touche'); res(); } }));
    await quest(S, {q:`${fr(3, 4)} − ${frp(1, 2, '.')} Il reste…`, opts:[fr(1, 4), fr(2, 2), fr(2, 4)], oui:`${c15_eg(`${fr(3, 4)} − ${fr(1, 2)}`, `${fr(3, 4)} − ${fr(2, 4)}`, frp(1, 4, '.'))} Vérifie : il reste moins qu’au départ. C’est possible.`,
      non:r => r === 'x1' ? `${fr(2, 2)}, c’est une pizza entière : plus qu’au départ ! Impossible. On n’enlève pas les bas. 3 quarts − 2 quarts : 1 quart.` : `${fr(2, 4)}, c’est ce que tu as donné. Regarde l’orange qui reste : 1 quart.`}); }),

  /* Deux autres, avec les tablettes : une seule à recouper, puis les deux. */
  sc([], async S => { await c15_tout(S, [7, 10], [1, 2], {op:'−', mode:'listes', cache:true, but:`${fr(7, 10)} − ${frp(1, 2, '.')} Mets d’abord le même nombre de parts dans les deux tablettes.`, fin:`Si on te demande le nom le plus simple : ${c15_eg(fr(2, 10), frp(1, 5, '.'))}`});
    c15_neuf(S); await c15_tout(S, [2, 3], [1, 2], {op:'−', mode:'listes', cache:true, but:`${fr(2, 3)} − ${frp(1, 2, '.')} Cette fois, il faut recouper les deux.`}); }, undefined, 'moins2'),

  /* Une soustraction entière, seul, avec le même brouillon. */
  sc([], async S => { await c15_entier(S, [3, 5], '−', [1, 2], `Seul, maintenant : ${fr(3, 5)} − ${frp(1, 2, '.')} Les bas, puis les hauts, puis ce qui reste.`); }, undefined, 'moins3'),

  /* 7. La même coupe sert à comparer. Il redit la coupe, il retrouve les deux hauts, puis il compare : la part en plus est encadrée. */
  sc([], S => c15_tout(S, [2, 3], [3, 4], {op:'<', mode:'listes', cache:true, but:`Qui est le plus grand : ${fr(2, 3)} ou ${fr(3, 4)} ? Mets d’abord les mêmes parts.`, plus:' La même coupe que tout à l’heure, pour des tiers et des quarts.'})),

  /* L'habitude : vérifier sans calculer. Un cas impossible, un cas assez gros et juste, un cas assez gros mais faux : la vérification n'attrape que les grosses erreurs. */
  sc([], async S => { const O = ['Oui', 'Non'], J = [{h:'Oui, c’est juste', v:'oui'}, {h:'Non, c’est faux', v:'non'}], vrai = (L, a, b) => { cadre(S, 0, 256); c15_barre(S, {y:210, h:36, w:250}, L); S.svg.append(fsvg(300, 226, a, b, 17)); }, pose = (f1, f2, t, L1, L2) => { c15_neuf(S); cadre(S, 0, 204); S.svg.append(fsvg(74, 40, ...f1, 30), tx(118, 52, '+', 'etiq', 26), fsvg(162, 40, ...f2, 30), tx(206, 52, '=', 'etiq', 26), fsvg(250, 40, ...t, 30), tx(286, 52, '?', 'etiq doux', 30));
        const b = [[f1, 98], [t, 156]].map(([f, y]) => { S.svg.append(fsvg(300, y + 16, ...f, 17)); return c15_barre(S, {y, h:36, w:250}, '.'.repeat(f[1])); }); return () => b.forEach((F, i) => F.parts.forEach((p, j) => { const on = j < (i ? t : f1)[0]; p.classList.remove('c15vide'); prendre(p, on); })); };
    let m = pose([1, 2], [1, 5], [2, 7]);
    await quest(S, {q:`Tom répond ${frp(2, 7, '.')} Sans calculer : est-ce plus gros que ${fr(1, 2)} ?`, opts:O, bon:'Non', fixe:true, apres:m, oui:`${fr(2, 7)} est plus petit que ${frp(1, 2, '.')} Mais Tom a déjà ${frp(1, 2, ',')} et il ajoute. Donc c’est faux. Il a ajouté les bas.`, non:() => `La moitié de 7, c’est 3 et demi. 2, c’est moins : ${fr(2, 7)} est plus petit que ${frp(1, 2, '.')} Mais Tom a ajouté ! Donc c’est faux.`});
    m = pose([3, 5], [1, 5], [4, 5]);
    await quest(S, {q:`Léa répond ${frp(4, 5, '.')} Est-ce plus gros que ${fr(3, 5)} ?`, opts:O, bon:'Oui', fixe:true, apres:m, oui:'Plus gros, comme il faut. Donc ça peut être juste. Pour le savoir, on compte.', non:() => '4 cinquièmes, c’est plus que 3 cinquièmes. Donc ça peut être juste. Pour le savoir, on compte.'});
    await quest(S, {q:`Alors compte. ${c15_eg(`${fr(3, 5)} + ${fr(1, 5)}`, frp(4, 5, ','))} est-ce juste ?`, opts:J, bon:'oui', fixe:true, apres:() => vrai('ooov.', 4, 5), oui:'3 + 1 = 4 cinquièmes. Léa a juste.', non:() => 'Tu as dit : c’est faux. Compte en bas : 3 cinquièmes + 1 cinquième = 4 cinquièmes. Léa a juste.'});
    m = pose([1, 2], [1, 3], [4, 6]);
    await quest(S, {q:`Sam répond ${frp(4, 6, '.')} Est-ce plus gros que ${fr(1, 2)} ?`, opts:O, bon:'Oui', fixe:true, apres:m, oui:'Plus gros, comme il faut. Mais est-ce juste ? Pour le savoir, on compte.', non:() => `La moitié de 6, c’est 3. 4, c’est plus : ${fr(4, 6)} est plus gros que ${frp(1, 2, '.')} Mais est-ce juste ? On compte.`});
    await quest(S, {q:`Compte en sixièmes. ${c15_eg(`${fr(1, 2)} + ${fr(1, 3)}`, frp(4, 6, ','))} est-ce juste ?`, opts:J, bon:'non', fixe:true, apres:() => vrai('ooovv.', 5, 6), oui:'3 sixièmes + 2 sixièmes = 5 sixièmes, pas 4. Vérifier attrape les grosses erreurs, pas toutes. Il faut aussi compter.',
      non:() => 'Tu as dit : c’est juste. Compte en bas : 3 sixièmes + 2 sixièmes = 5 sixièmes, pas 4. Vérifier attrape les grosses erreurs, pas toutes. Il faut aussi compter.'}); }, undefined, 'verifie'),

  /* 8. Dans sa vie : l'horloge qu'il avance lui-même, puis le bol d'un litre qu'il remplit. */
  sc([], async S => { c15_seul(S); const H = c15_heure(S, 4, {min:true}); let k = 0, cp = S.compteur({min:0, max:4, val:0, mot:'quarts d’heure', on:v => { k = v; H.set(Math.min(v, 2), Math.max(0, v - 2)); }});
    let A = {ok:() => k === 3, gagne(){ cp.set(3); }, rate(){ cp.set(2); }, hasard(){ cp.set(Math.floor(Math.random()*5)); }, fige(){ cp.bloque(true); }}; S.at = A;
    await c15_essaie(S, A, {but:'Une demi-heure de bus, puis un quart d’heure à pied. Avance l’aiguille du temps total.', court:() => `Là, tu as ${plu(k, 'quart')} d’heure.`, nomme:() => k === 2 ? 'Là, tu as seulement la demi-heure de bus. Ajoute le quart d’heure à pied.' : `Là, tu as ${plu(k, 'quart')} d’heure. La demi-heure de bus, c’est 2 quarts d’heure.`, indice:'Le bus : 2 quarts d’heure. À pied : 1 quart d’heure de plus.', montre:'2 quarts d’heure de bus, et 1 quart d’heure à pied.'});
    S.at = null; c15_net();
    await quest(S, {q:'En tout, ça fait…', opts:['Trois quarts d’heure', 'Deux sixièmes d’heure', 'Une heure'], oui:'30 minutes + 15 minutes = 45 minutes. Trois quarts d’heure. Les minutes et les fractions sont d’accord.', non:r => r === 'x1' ? 'Deux sixièmes d’heure, c’est 20 minutes : moins que le bus tout seul. Regarde l’horloge : 45 minutes, trois quarts d’heure.' : 'Une heure, ce serait deux demi-heures. Il manque un quart. Regarde l’horloge : 45 minutes, trois quarts d’heure.'});
    c15_neuf(S); const B = c15_bol(S, 6); B.set(0, 0); const P = await c15_pari(S, `Une crêpe géante : ${fr(1, 2)} L de lait et ${fr(1, 3)} L de crème. Ton pari : ça tient dans ce bol de 1 L ?`, [{h:'Oui', v:'b'}, {h:'Non', v:'x'}]);
    let a = 0, c = 0, but = 3; k = 0; cp = S.compteur({min:0, max:6, val:0, mot:'sixièmes de litre', on:v => { k = v; B.set(Math.min(v, 3), Math.max(0, v - 3)); }});
    A = {ok:() => k === but, gagne(){ cp.set(but); }, rate(){ cp.set(but - 1); }, hasard(){ cp.set(Math.floor(Math.random()*7)); }, fige(){}}; S.at = A;
    await c15_essaie(S, A, {court:() => `Là, tu es à ${plu(k, 'sixième')}.`, but:`Ton pari : ${P.h.toLowerCase()}. Vérifie : le bol a 6 parts égales. Verse ${fr(1, 2)} L de lait.`, nomme:() => `Là, tu es à ${plu(k, 'sixième')} de litre. La moitié du bol, c’est combien ?`, indice:'La moitié de 6, c’est 3. Verse 3 sixièmes.', montre:'3 sixièmes : la moitié du bol.'});
    B.noms([['lait', 1.4, 'fh']]); but = 5; S.at = A;
    await c15_essaie(S, A, {court:() => `Là, tu es à ${plu(k, 'sixième')}.`, but:`Ajoute maintenant ${fr(1, 3)} L de crème.`, nomme:() => k <= 3 ? 'Il n’y a que le lait. Ajoute la crème par-dessus.' : `La crème : tu as versé ${plu(k - 3, 'sixième')}. Un tiers, en sixièmes, c’est combien ?`, indice:`${c15_eg(fr(1, 3), frp(2, 6, '.'))} 3 de lait et 2 de crème : monte jusqu’à 5.`, montre:'2 sixièmes de plus : on arrive à 5.'});
    S.at = null; c15_net(); B.noms([['crème', 3.9, 'fc']]);
    S.ask(P.v === 'b' ? 'Tu avais parié oui. Ton pari est bon : ça tient.' : 'Tu avais parié non. Pari raté : ça tient dans le bol.'); S.note(`${c15_eg(`${fr(1, 2)} + ${fr(1, 3)}`, `${fr(3, 6)} + ${fr(2, 6)}`, frp(5, 6, '.'))} Un peu moins de 1 L. Il reste ${fr(1, 6)} L de place.`, false); await S.suite(); }),

  /* Encore dans sa vie, avec d'autres nombres : un tiers d'heure et un quart d'heure (l'horloge a justement 12 parts), puis la batterie. */
  sc([], async S => { c15_seul(S); const H = c15_heure(S, 12); H.set(4, 0); S.svg.append(tx(170, 262, '1 tiers d’heure', 'etiq fh', 16)); cadre(S, 0, 270);
    await quest(S, {q:`Tes devoirs : ${fr(1, 3)} d’heure. L’horloge a 12 parts de 5 minutes. Ça fait combien de minutes ?`, opts:['20 min', '3 min', '30 min'], oui:'4 parts sur 12. 4 fois 5 minutes : 5, 10, 15, 20 minutes.', non:r => r === 'x1' ? 'Un tiers d’heure, ce n’est pas 3 minutes : c’est l’heure coupée en 3. Ici, 4 parts sur 12. 5, 10, 15, 20 minutes.' : '30 minutes, c’est une demi-heure. Un tiers, c’est moins. 4 parts : 5, 10, 15, 20 minutes.'});
    c15_neuf(S); const K = c15_heure(S, 12); K.set(4, 0); cadre(S, 0, 260);
    await quest(S, {q:`Puis ${fr(1, 4)} d’heure pour ranger. En tout, quelle fraction de l’heure ?`, opts:[fr(7, 12), fr(2, 7), fr(7, 24)], apres:async () => { for(let j = 1; j <= 3; j++){ await S.wait(400); K.set(4, j); } },
      oui:'4 parts + 3 parts : 7 parts sur 12. Et 20 minutes + 15 minutes = 35 minutes. Tout est d’accord.', non:r => r === 'x1' ? `${fr(2, 7)}, c’est moins qu’un tiers : impossible. 4 parts + 3 parts : 7 parts sur 12.` : 'L’horloge a toujours 12 parts : le bas reste 12. 4 parts + 3 parts : 7 parts sur 12. 35 minutes.'});
    c15_neuf(S); await c15_tout(S, [4, 5], [1, 2], {op:'−', mode:'listes', cache:true, but:`Ta batterie est pleine aux ${frp(4, 5, '.')} Le film en utilise ${frp(1, 2, '.')} Mets d’abord les mêmes parts.`, fin:'Il te reste 3 dixièmes de batterie.'}); }, undefined, 'vie2')
];

/* ───────── le défi : 8 questions, il en faut 6. Aucun nombre de la leçon. ───────── */
const c15_ecrit = (S, f1, sg, f2) => { S.svg.append(fsvg(95, 128, ...f1, 50), tx(170, 146, sg, 'etiq', 44), fsvg(245, 128, ...f2, 50)); };
/* après la réponse : les deux tablettes recoupées, et le total (ou ce qui reste) */
function c15_corrige(S, f1, f2, op){ S.svg.textContent = ''; const n = ppcm(f1[1], f2[1]), A = f1[0]*n/f1[1], B = f2[0]*n/f2[1], D = c15_duo(S, f1, f2, {op}); D.set(n, n); if(op === '−'){ D.numerote(1); const L = D.R[0].F.parts; for(let j = A - B; j < A; j++){ prendre(L[j], false); L[j].classList.add('c15ote'); } return; }
  const T = D.total(); T.parts.forEach((p, j) => { if(j < A + B){ p.classList.remove('c15vide'); prendre(p, true); p.classList.toggle('c15vi', j >= A); } }); D.nomme(A + B); }
const DAF = [
  QD('Mêmes parts : je compte', 1, S => { const [a, c, b] = pick([[2, 5, 9], [3, 2, 7], [4, 3, 11], [3, 5, 12], [1, 5, 7]]), t = a + c;
    return qcm(S, {q:`${fr(a, b)} + ${fr(c, b)} =`, opts:[fr(t, b), fr(t, 2*b), fr(Math.max(a, c), b)], avant:() => c15_ecrit(S, [a, b], '+', [c, b]), apres:() => { c15_seul(S); cadre(S, 40, 170); c15_barre(S, {y:70, h:72}, 'o'.repeat(a) + 'v'.repeat(c) + 'm'.repeat(b - t)); },
      non:r => r === 'x1' ? `Tu as ajouté les bas. Mais les parts restent des ${PL(b)} : le bas ne change pas. ${a} + ${c} = ${t} ${PL(b)}.` : `Tu as oublié une des deux fractions. ${a} + ${c} = ${t} ${PL(b)}.`}); }),
  QD('Le total dépasse 1', 'depasse', S => { const [a, c, b] = pick([[4, 3, 5], [5, 2, 6], [2, 2, 3], [5, 6, 8]]), t = a + c, r1 = t - b;
    return qcm(S, {q:`Tu prends ${fr(a, b)} de pizza, puis encore ${frp(c, b, '.')} En tout…`, opts:[`1 pizza et ${fr(r1, b)}`, `${fr(t, 2*b)} de pizza`, `${t} pizzas`], avant:() => c15_ecrit(S, [a, b], '+', [c, b]),
      apres:() => { c15_seul(S); cadre(S, 0, 206); const M = unites({forme:'pizza', U:2, n:b, box:{x:10, y:0, w:320, h:200}}); M.colorie(t); M.parts.forEach((p, i) => { if(i >= a && i < t) p.classList.add('c15vi'); }); S.svg.append(M.g); },
      non:r => (r === 'x1' ? `Les parts restent des ${PL(b)}. ` : `${t}, ce sont des parts. `) + `<span class="nw">${a} + ${c} = ${t} ${PL(b)}.</span> ${b} ${PL(b)} font 1 pizza. Il reste ${plu(r1, PART[b]).replace('tierss', 'tiers')}.`}); }),
  QD('Un bas est dans la liste de l’autre', 2, S => { const [a, b, c, d] = pick([[1, 2, 3, 8], [1, 4, 5, 8], [1, 3, 2, 9], [1, 5, 7, 10], [1, 2, 1, 10]]), k = d/b, t = a*k + c;
    return qcm(S, {q:`${fr(a, b)} + ${fr(c, d)} =`, opts:[fr(t, d), fr(a + c, b + d), fr(a + c, d)], avant:() => c15_brouillon(S, [a, b], '+', [c, d]), apres:() => c15_corrige(S, [a, b], [c, d], '+'),
      non:r => r === 'x1' ? `Tu as ajouté les bas. Il faut d’abord les mêmes parts : ${c15_eg(fr(a, b), frp(a*k, d, '.'))} Puis <span class="nw">${a*k} + ${c} = ${t}.</span>` : `Tu as mis ${d} en bas, mais sans changer le haut. Chaque ${PART[b]} est recoupé en ${k} : ${c15_eg(fr(a, b), frp(a*k, d, '.'))} <span class="nw">${a*k} + ${c} = ${t}.</span>`}); }),
  QD('La même coupe pour les deux', 4, async S => { const [f1, f2] = pick([[[1, 4], [1, 5]], [[1, 3], [3, 5]], [[1, 2], [4, 5]], [[3, 4], [1, 3]]]), N = ppcm(f1[1], f2[1]), D = c15_duo(S, f1, f2, {cache:true}), A = await c15_cherche(S, D, f1, f2, {mode:'listes', defi:true});
    return uneFois(S, A, `Mets le même nombre de parts dans les deux tablettes, pour pouvoir ajouter ${fr(...f1)} et ${frp(...f2, '.')}`, `De ${f1[1]} en ${f1[1]} : ${listeDe(f1[1], N)}. De ${f2[1]} en ${f2[1]} : ${listeDe(f2[1], N)}. ${N} est dans les deux listes.`); }),
  QD('Je recoupe les deux', 'seul', S => { const [a, b, c, d] = pick([[1, 3, 1, 5], [1, 4, 1, 5], [2, 3, 1, 5], [1, 4, 2, 5]]), n = b*d, A = a*d, B = c*b, t = A + B, melange = Math.random() < .5;
    return qcm(S, {q:`${fr(a, b)} + ${fr(c, d)} =`, opts:[fr(t, n), fr(a + c, b + d), melange ? fr(t, b + d) : fr(a + c, n)], avant:() => c15_brouillon(S, [a, b], '+', [c, d], {listes:true}), apres:() => c15_corrige(S, [a, b], [c, d], '+'),
      non:r => (r === 'x1' ? 'Tu as ajouté les hauts et les bas du départ. ' : melange ? 'Les hauts sont bons. Mais on n’ajoute pas les bas. ' : `Le ${n} du bas est bon. Mais les hauts changent aussi. `) + `${c15_eg(fr(a, b), frp(A, n, '.'))} ${c15_eg(fr(c, d), frp(B, n, '.'))} <span class="nw">${A} + ${B} = ${t}.</span>`}); }),
  QD('Enlever : les mêmes parts d’abord', 'moins2', S => { const [a, b, c, d] = pick([[7, 8, 1, 4], [5, 6, 1, 3], [9, 10, 2, 5], [5, 8, 1, 2]]), k = b/d, B = c*k, t = a - B;
    return qcm(S, {q:`${fr(a, b)} − ${fr(c, d)} =`, opts:[fr(t, b), fr(a - c, b - d), fr(a - c, b)], avant:() => c15_brouillon(S, [a, b], '−', [c, d]), apres:() => c15_corrige(S, [a, b], [c, d], '−'),
      non:r => (r === 'x1' ? 'On n’enlève pas les bas. ' : `${fr(a - c, b)} : tu as enlevé ${plu(c, 'part')}, sans recouper. `) + `${c15_eg(fr(c, d), frp(B, b, '.'))} <span class="nw">${a} − ${B} = ${t}</span> ${t > 1 ? PL(b) : PART[b]}.`}); }),
  QD('Le nom le plus simple', 'simple', S => { const [a, c, b, x, y, k, f1, f2] = pick([[3, 1, 8, 1, 2, 4, [4, 16], [1, 4]], [1, 1, 8, 1, 4, 2, [2, 16], [1, 8]], [1, 3, 10, 2, 5, 2, [4, 20], [2, 10]], [4, 2, 9, 2, 3, 3, [6, 18], [2, 9]]]), t = a + c;
    return qcm(S, {q:`${c15_eg(`${fr(a, b)} + ${fr(c, b)}`, frp(t, b, '.'))} Le nom le plus simple de ce total, c’est…`, opts:[fr(x, y), fr(...f1), fr(...f2)], avant:() => { c15_seul(S); cadre(S, 60, 220); S.svg.append(fsvg(120, 128, t, b, 50), tx(190, 146, '=', 'etiq', 40), tx(248, 146, '?', 'etiq doux', 56)); },
      apres:() => { c15_seul(S); cadre(S, 30, 210); c15_barre(S, {y:44, h:56}, 'o'.repeat(t) + 'm'.repeat(b - t)); c15_barre(S, {y:134, h:56}, 'o'.repeat(x) + 'm'.repeat(y - x)); },
      non:r => (r === 'x1' ? 'Pour simplifier, on recolle : les nombres deviennent plus petits. ' : 'Il faut recoller en haut et en bas. ') + `${k} par ${k} : ${t} devient ${x}, ${b} devient ${y}. ${c15_eg(fr(t, b), frp(x, y, '.'))}`}); }),
  QD('Vérifier : le total est plus gros que chaque morceau', 'verifie', S => { const [f1, f2, faux] = pick([[[3, 4], [1, 5], [4, 9]], [[1, 2], [1, 7], [2, 9]], [[4, 5], [1, 6], [5, 11]], [[2, 3], [1, 6], [3, 9]]]);
    return qcm(S, {q:`${c15_eg(`${fr(...f1)} + ${fr(...f2)}`, fr(...faux))} : c’est faux. Comment le voir sans calculer ?`, opts:[{h:`C’est moins que ${fr(...f1)}`, v:'b'}, {h:'C’est plus que 1', v:'x1'}, {h:'Les nombres sont trop petits', v:'x2'}], avant:() => c15_ecrit(S, f1, '+', f2),
      apres:() => { c15_seul(S); cadre(S, 20, 150); [[f1, 30], [faux, 96]].forEach(([f, y]) => { c15_barre(S, {y, h:44, w:250}, 'o'.repeat(f[0]) + 'm'.repeat(f[1] - f[0])); S.svg.append(fsvg(302, y + 18, ...f, 20)); }); },
      pq:`Tu ajoutes : le total doit être plus gros que ${frp(...f1, '.')} Regarde : ${fr(...faux)} est plus petit.`}); })
];

/* ───────── le pont : l'aide regarde où il en est (A15-33) ───────── */
const c15_aide = (seuls, sinon) => { const k = cur && cur.at && cur.at.k ? cur.at.k() : 0, x = seuls.find(q => q[0] === k); return x ? x[1] : sinon; };
/* ───────── le Coup d'œil : chaque paire a sa raison ─────────
   nom (bilan) : le vrai total, toujours. Sans « = » quand ce n'est pas pareil (le moteur l'écarte).
   [calcul, réponse, pareil ?, raison]. Réponse : [haut, bas] écrit, ou {type, a, b} dessiné, ou '1'. */
const C15_OEIL = (() => { const f = fr, B = (a, b, n) => ({type:'barre', a, b, n:n || b}), Z = (a, b) => ({type:'pizza', a, b, n:b}), L = (a, b) => ({type:'droite', a, b, n:b});
  const X = [[[1, 2], '+', [1, 4]], [[1, 3], '+', [1, 3]], [[1, 4], '+', [1, 4]], [[2, 5], '+', [1, 5]], [[1, 2], '+', [1, 2]], [[1, 2], '+', [1, 6]], [[1, 2], '+', [1, 3]], [[3, 8], '+', [1, 8]], [[1, 2], '+', [3, 8]], [[1, 4], '+', [1, 8]], [[3, 4], '−', [1, 2]], [[5, 8], '−', [1, 8]], [[1, 2], '+', [1, 10]], [[3, 6], '+', [2, 6]], [[4, 5], '−', [1, 5]]];
  const O = {0:[[B(3, 4), [6, 8]], [B(2, 6), [2, 6], '1'], `2 quarts + 1 quart = ${f(3, 4)}`], 1:[[Z(2, 3), [2, 3]], [Z(2, 6), [2, 6]], `1 tiers + 1 tiers = ${f(2, 3)}. Le bas ne change pas`], 2:[[B(1, 2), [2, 4]], [[2, 8], [3, 4]], `1 quart + 1 quart = ${f(2, 4)}, la moitié`], 3:[[[3, 5], B(3, 5)], [[3, 10], B(4, 5)], `2 + 1 = 3 cinquièmes : ${f(3, 5)}`],
    4:[['1', Z(2, 2)], [[2, 4], Z(1, 2)], 'Deux demis font 1 entier'], 5:[[[4, 6], B(4, 6)], [[2, 8], B(2, 6)], `3 sixièmes + 1 sixième = ${f(4, 6)}`], 6:[[[5, 6], L(5, 6)], [[2, 5], [2, 6]], `3 sixièmes + 2 sixièmes = ${f(5, 6)}`], 7:[[[4, 8], B(1, 2)], [[4, 16], [5, 8]], `3 + 1 = 4 huitièmes : ${f(4, 8)}, la moitié`],
    8:[[[7, 8], L(7, 8)], [[4, 10], [4, 8]], `4 huitièmes + 3 huitièmes = ${f(7, 8)}`], 9:[[[3, 8], B(3, 8)], [[2, 12], B(2, 8)], `2 huitièmes + 1 huitième = ${f(3, 8)}`], 10:[[[1, 4], Z(1, 4)], [[2, 2], Z(2, 4)], `3 quarts − 2 quarts = ${f(1, 4)}`], 11:[[[4, 8], B(1, 2)], [[4, 4], [6, 8]], `5 − 1 = 4 huitièmes : ${f(4, 8)}, la moitié`],
    12:[[[6, 10], L(6, 10)], [[2, 12], [2, 10]], `5 dixièmes + 1 dixième = ${f(6, 10)}`], 13:[[[5, 6], B(5, 6)], [[5, 12], B(4, 6)], `3 + 2 = 5 sixièmes : ${f(5, 6)}`], 14:[[[3, 5], B(3, 5)], ['3', [5, 5]], `4 − 1 = 3 cinquièmes : ${f(3, 5)}`]};
  const val = ([p, s, q]) => { const n = p[1]*q[1], t = p[0]*q[1] + (s === '+' ? 1 : -1)*q[0]*p[1]; return [t, n]; }, vrai = c => { const [t, n] = val(c), k = n/ppcm(c[0][1], c[2][1]); return `${t/k}/${n/k}`; }, sp = x => typeof x === 'string' ? {type:'ecrit', txt:x, a:+x, b:1} : Array.isArray(x) ? {type:'ecrit', a:x[0], b:x[1], txt:[x]} : Object.assign({}, x);
  const ec = x => typeof x === 'string' ? x : Array.isArray(x) ? x.join('/') : `${x.a*x.n/x.b}/${x.n}`;
  return X.flatMap((c, i) => { const [oui, non, dit] = O[i], [t, n] = val(c); return [[oui, true], [non, false]].flatMap(([R, pareil]) => R.map(r => ({g:{type:'ecrit', txt:c, a:t, b:n}, d:Object.assign(sp(r), {c15:dit}), pareil, nom:typeof r === 'string' || Array.isArray(r) ? `${c[0].join('/')} ${c[1]} ${c[2].join('/')} ` + (pareil ? '= ' + ec(r) : `fait ${vrai(c)} et pas ${ec(r)}`) : 'total ' + vrai(c)}))); }); })();
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.c15 ? (p.pareil ? 'C’était le même nombre. ' : 'Ce n’était pas le même nombre. ') + p.d.c15 + '.' : avant(p); }
/* le pont : une cible marquée c15 garde sa propre aide (le moteur répondait « compte les pas », alors que c'est l'addition qui est fausse) */
{ const avant = pAide; pAide = (p, C, sol, niv) => p.cible.c15 && niv === 1 && C.k() ? p.aide1 : avant(p, C, sol, niv); }
/* le mot que ce chapitre introduit */
lexAjoute('memedenominateur', 'même dénominateur', 'Mettre au même dénominateur', 'Recouper deux fractions pour qu’elles aient le même nombre en bas : les mêmes parts. Alors on peut les ajouter.');
