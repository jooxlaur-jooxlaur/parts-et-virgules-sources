const partMot = b => b === 2 ? 'la moitié' : nom(1, b);
const C8 = [
  /* 1. Le tout, ce sont les 20 € ensemble. Il distribue les pièces lui-même, un tour après l'autre. La question vient après. */
  sc([], async S => { c13_seul(S); cadre(S, 0, 236); const F = barre({x:20, y:14, w:300, h:52, n:1}); S.svg.append(F.g, tx(170, 47, '1 tablette', 'numero', 19)); const it = Array.from({length:20}, (_, i) => c13_chose('euro').va(33 + (i % 10)*30.4, 126 + Math.floor(i/10)*34, .74)); S.svg.append(...it, tx(170, 204, '20 pièces de 1 € : 20 €', 'etiq', 18));
    await c13_dis(S, 'Avant, le tout, c’était une tablette ou une pizza. Ici, le tout, ce sont les 20 € ensemble.', 'Un rond : une pièce de 1 €. Il y en a 20. On peut en prendre un quart, comme pour une tablette.');
    c13_vide(S, 20, 140); c13_rang(S, 20, 'euro');
    await c13_q(S, {q:'Tu as 20 €. Tu en donnes un quart à ta sœur. Tu partages les 20 € en combien de paquets égaux ?', opts:[{h:'4', v:'b'}, {h:'20', v:'x1'}, {h:'2', v:'x2'}],
      oui:'Un quart : 1 part quand on partage en 4. Il faut 4 paquets.', non:r => (r === 'x1' ? '20, c’est le nombre de pièces.' : '2 paquets : ce serait la moitié.') + ' Un quart : 1 part quand on partage en 4.'});
    c13_vide(S, 0, 236); const P = c13_paquets(S, {N:20, b:4}); await c13_distribue(S, P, 4, '4 paquets vides. Partage les 20 € : à chaque tour, 1 € dans chaque paquet.');
    c13_net(S); await c13_q(S, {q:'Tout est partagé. Tu donnes un quart : un seul paquet. Combien d’euros donnes-tu ?', opts:[{h:'5 €', v:'b'}, {h:'4 €', v:'x1'}, {h:'16 €', v:'x2'}], anime:() => { P.prend(1); S.svg.append(tx(170, 50, 'un quart de 20 €', 'etiq fh', 20)); },
      oui:'Dans chaque paquet : 5 €. Un quart de 20 €, c’est 5 €.', non:r => (r === 'x1' ? '4, c’est le nombre de paquets. Regarde dans un paquet : 5 €.' : '16, c’est 20 − 4. Mais un quart, ce n’est pas 4 € : c’est un paquet sur 4.') + ' Un quart de 20 €, c’est 5 €.'}); }),

  /* 2. Il fait les groupes, il en prend. Il parie d'abord ce qu'il y a dans un groupe. */
  sc([], async S => { c13_seul(S); cadre(S, 30, 228); c13_tas(S, {N:12}); $('vif').textContent = '';
    const P = await c13_pari(S, '12 bonbons, partagés en 3 groupes égaux. À ton avis, combien dans un groupe ?', [3, 4, 6].map(x => ({h:String(x), v:x === 4 ? 'b' : 'x' + x, x})));
    c13_vide(S, 24, 246); let R = await c13_groupes(S, {N:12, but:[1, 3], dit:`Prends ${fr(1, 3)} des 12 bonbons. Touche + pour faire des groupes. Puis touche un groupe : tu le prends.`});
    await c13_dis(S, `Tu as pris ${fr(1, 3)} des 12 bonbons : un groupe, 4 bonbons.`, (P.x === 4 ? 'Ton pari était bon : 4.' : `Ton pari : ${P.x}. En vrai : 4.`) + ' Vérifie : 4 + 4 + 4 = 12.');
    await c13_q(S, {q:`Et ${fr(2, 3)} des 12 bonbons ? Combien de bonbons ?`, opts:[{h:'8', v:'b'}, {h:'4', v:'x1'}, {h:'6', v:'x2'}], anime:async () => { R.labs = j => j < 2 ? 4*(j + 1) : ''; await S.wait(300); R.pose(3, 2); },
      oui:'Deux groupes de 4 : 4, 8. Ça fait 8.', non:r => (r === 'x1' ? '4, c’est un seul groupe. Il en faut 2.' : '6, c’est la moitié de 12.') + ' Deux groupes de 4 : 4, 8. Ça fait 8.'});
    c13_vide(S, 24, 246); R = await c13_groupes(S, {N:15, but:[2, 3], dit:`À toi, tout seul. 15 bonbons. Prends-en ${frp(2, 3, '.')}`}); R.labs = j => j < 2 ? 5*(j + 1) : ''; R.draw();
    await c13_dis(S, `${fr(2, 3)} de 15 bonbons : 10 bonbons.`, '15 en 3 : 5 dans chaque groupe. Deux groupes : 5, 10. On partage par le bas, puis on prend le haut.'); }),

  /* Ce que dit chaque nombre, et le petit mot « de ». */
  sc([], async S => { const ecr = () => { c13_vide(S, 40, 232); S.svg.append(fsvg(70, 128, 2, 3, 50), tx(110, 146, 'de 12 bonbons', 'etiq g', 28)); }; ecr();
    await c13_q(S, {q:'Le 3 du bas dit de…', opts:[{h:'partager en 3', v:'b'}, {h:'prendre 3 bonbons', v:'x1'}, {h:'enlever 3', v:'x2'}], anime:() => S.svg.append(tx(24, 218, 'en bas : je partage en 3', 'etiq g fb', 18)),
      oui:'Le bas dit en combien de groupes égaux on partage.', non:r => (r === 'x1' ? 'Prendre, c’est le travail du haut.' : 'Enlever 3, ce serait 12 − 3. Ici, on n’enlève rien.') + ' Le bas dit en combien de groupes égaux on partage.'});
    await c13_q(S, {q:'Le 2 du haut dit de…', opts:[{h:'prendre 2 groupes', v:'b'}, {h:'prendre 2 bonbons', v:'x1'}, {h:'partager en 2', v:'x2'}], anime:() => S.svg.append(tx(24, 64, 'en haut : je prends 2 groupes', 'etiq g fh', 18)),
      oui:'Le haut dit combien de groupes on prend.', non:r => (r === 'x1' ? '2 bonbons, c’est trop peu. On prend 2 groupes entiers.' : 'Partager, c’est le travail du bas.') + ' Le haut dit combien de groupes on prend.'});
    await c13_dis(S, 'Le petit mot « de » dit dans quoi on prend : <b>de</b> 12 bonbons.', 'On partage par le bas, puis on prend le haut.'); }, undefined, 'regle'),

  /* 3. Trois quarts de 20 € : les deux gestes, par lui. */
  sc([], async S => { c13_seul(S); cadre(S, 20, 250); const R = await c13_groupes(S, {N:20, type:'euro', but:[3, 4], dit:`Tu as 20 €. Un jeu coûte ${fr(3, 4)} de ton argent. Fais les groupes, puis prends l’argent du jeu.`});
    await c13_q(S, {q:'Combien coûte le jeu ?', opts:[{h:'15 €', v:'b'}, {h:'5 €', v:'x1'}, {h:'12 €', v:'x2'}], anime:async () => { let n = 0; R.labs = j => j < n ? 5*(j + 1) : ''; for(n = 1; n <= 3; n++){ R.draw(); await S.wait(380); } n = 3; },
      oui:`20 en 4 : 5 dans chaque groupe. Trois groupes : 5, 10, 15. ${fr(3, 4)} de 20 €, c’est 15 €.`, non:r => (r === 'x1' ? '5 €, c’est un seul quart. Il en faut 3.' : '12, c’est 3 × 4. Il manque les 20 € : on partage 20.') + ' Un groupe : 5 €. Trois groupes : 5, 10, 15.'}); }),

  /* Sans l'outil : une question pour partager, une question pour prendre. */
  sc([], async S => { c13_seul(S); cadre(S, 24, 246); const R = c13_tas(S, {N:15, file:true});
    await c13_q(S, {q:`15 billes. Tu en donnes ${frp(2, 5, '.')} D’abord : combien dans une seule part ?`, opts:[{h:'3', v:'b'}, {h:'5', v:'x1'}, {h:'10', v:'x2'}], anime:async () => { await S.wait(250); R.pose(5, 0); },
      oui:'15 en 5 parts : 3 billes par part. 3, 6, 9, 12, 15.', non:r => (r === 'x1' ? '5, c’est le nombre de parts.' : '10, c’est 15 − 5. Mais on partage, on n’enlève pas.') + ' 15 en 5 : 3 billes par part. 3, 6, 9, 12, 15.'});
    await c13_q(S, {q:`Une part : 3 billes. Alors ${fr(2, 5)} de 15 billes, c’est…`, opts:[{h:'6 billes', v:'b'}, {h:'3 billes', v:'x1'}, {h:'2 billes', v:'x2'}], anime:async () => { R.labs = j => j < 2 ? 3*(j + 1) : ''; await S.wait(250); R.pose(5, 2); },
      oui:'Deux parts : 3, 6. Tu donnes 6 billes.', non:r => (r === 'x1' ? '3, c’est une seule part. Il en faut 2.' : '2, c’est le nombre de parts à prendre. Chaque part a 3 billes.') + ' Deux parts : 3, 6. Tu donnes 6 billes.'}); }, undefined, 'seul'),

  /* De 12 en 3 à 120 en 3 : les mêmes groupes, avec des paquets de 10. */
  sc([], async S => { c13_seul(S); cadre(S, 24, 246); let R = c13_tas(S, {N:12, g:3}); R.labs = () => '4'; R.draw();
    await c13_dis(S, '12 bonbons en 3 groupes : 4 dans chaque groupe.', 'Ça, tu sais le faire. Maintenant, chaque bonbon devient un paquet de 10.');
    c13_vide(S, 24, 246); R = c13_tas(S, {N:12, type:'dix'}); await c13_dis(S, '12 paquets de 10.', 'Compte de 10 en 10 : 10, 20, 30… jusqu’à 120. 12 paquets de 10, c’est 120.');
    c13_vide(S, 24, 246); R = await c13_groupes(S, {N:12, type:'dix', but:[1, 3], dit:`Partage 120 : prends ${fr(1, 3)} des paquets.`});
    await c13_q(S, {q:`Regarde ton groupe : 4 paquets de 10. Alors ${fr(1, 3)} de 120, c’est…`, opts:[{h:'40', v:'b'}, {h:'4', v:'x1'}, {h:'14', v:'x2'}], anime:() => { R.labs = () => '40'; R.draw(); },
      oui:'4 paquets de 10 : 10, 20, 30, 40. Vérifie : 40 + 40 + 40 = 120.', non:r => (r === 'x1' ? '4, c’est le nombre de paquets. Dans chaque paquet, il y a 10.' : '4 paquets de 10, ce n’est pas 4 + 10.') + ' On compte : 10, 20, 30, 40.'});
    await c13_dis(S, '12 en 3, ça fait 4. Donc 120 en 3, ça fait 40.', '12 paquets de 10 se partagent en 3 sans reste. Alors on partage les paquets, puis on remet le 0.');
    c13_vide(S, 24, 246); const T = tx(170, 134, '60 bonbons', 'etiq', 30); S.svg.append(T);
    await c13_q(S, {q:'À toi, avec 60 bonbons. 60, c’est combien de paquets de 10 ?', opts:[{h:'6', v:'b'}, {h:'10', v:'x1'}, {h:'60', v:'x2'}], anime:() => { T.remove(); R = c13_tas(S, {N:6, type:'dix', file:true}); R.large(); },
      oui:'10, 20, 30, 40, 50, 60 : 6 paquets.', non:r => (r === 'x1' ? '10, c’est ce qu’il y a dans un paquet.' : '60, c’est le nombre de bonbons.') + ' On compte : 10, 20, 30, 40, 50, 60. Ça fait 6 paquets.'});
    await c13_q(S, {q:`6 paquets de 10. Alors ${fr(1, 3)} de 60, c’est…`, opts:[{h:'20', v:'b'}, {h:'2', v:'x1'}, {h:'30', v:'x2'}], anime:async () => { R.labs = () => '20'; await S.wait(250); R.pose(3, 1); },
      oui:'6 paquets en 3 : 2 paquets. 2 paquets de 10 : 20.', non:r => (r === 'x1' ? '2, c’est le nombre de paquets. Remets le 0.' : '30, c’est la moitié de 60.') + ' 6 paquets en 3 : 2 paquets. Ça fait 20.'}); }, undefined, 'dizaines'),

  /* 4. Le film : une bande entière dès le départ. Il coupe, il cherche la valeur, il prend. */
  sc([], async S => { c13_seul(S); cadre(S, 24, 200); const D = c13_bande(S, {y:70, u:' min', haut:'Le film : 120 minutes'});
    await c13_coupe(S, D, 3, `Un film dure 120 minutes. Tu en as vu ${frp(1, 3, '.')} En combien de parts tu coupes le film ?`, 'Un tiers : 1 part quand on coupe en 3.');
    await c13_vaut(S, D, 120, 10, 'Combien de minutes dans chaque part ? En tout, il faut 120.');
    D.bas = ''; D.pris = 1; D.draw(); await c13_dis(S, `Tu as vu ${fr(1, 3)} du film : 40 minutes.`, '40 + 40 + 40 = 120. Comme 12 en 3 : 4.');
    await c13_prend(S, D, 2, `Le lendemain, tu en es à ${fr(2, 3)} du film. Touche les parts déjà vues.`);
    await c13_q(S, {q:`${fr(2, 3)} de 120 minutes, c’est…`, opts:[{h:'80 min', v:'b'}, {h:'40 min', v:'x1'}, {h:'60 min', v:'x2'}], anime:() => c13_compte(S, D, 2), oui:'Une part : 40. Deux parts : 40, 80. Tu as vu 80 minutes.', non:r => (r === 'x1' ? '40, c’est une seule part. Il en faut 2.' : '60, c’est la moitié du film.') + ' Deux parts : 40, 80.'}); }),

  /* 5. La recette : d'abord la part (2 personnes sur 4), ensuite seulement la farine. */
  sc([], async S => { c13_seul(S); cadre(S, 24, 210); const gens = k => Array.from({length:4}, (_, i) => { const A = ami(80 + 60*i, 120, i < k ? '#FF8A3D' : '#B9A78C', 1.35); S.svg.append(A.g); return A; }); gens(0); S.svg.append(tx(170, 60, 'Crêpes pour 4 : 200 g de farine', 'etiq', 19));
    await c13_q(S, {q:'La recette est pour 4 personnes. Vous êtes 2. Il faut…', opts:[{h:'moins de farine', v:'b'}, {h:'plus de farine', v:'x1'}, {h:'autant de farine', v:'x2'}], anime:() => { gens(2); S.svg.append(tx(110, 178, 'vous 2', 'etiq fh', 18)); },
      oui:'Moins de personnes : moins de crêpes, donc moins de farine.', non:r => (r === 'x1' ? 'Avec plus de farine, tu fais des crêpes pour plus de 4.' : 'Avec autant de farine, tu fais des crêpes pour 4.') + ' Vous êtes 2.'});
    await c13_q(S, {q:'Vous êtes 2 personnes sur 4. C’est quelle part de la recette ?', opts:[{h:fr(1, 2), v:'b'}, {h:fr(1, 4), v:'x1'}, {h:fr(4, 2), v:'x2'}],
      oui:`2 sur 4, c’est la moitié. ${fr(2, 4)} = ${frp(1, 2, '.')}`, non:r => (r === 'x1' ? `${fr(1, 4)}, ce serait 1 seule personne sur 4.` : `${fr(4, 2)}, ce serait 2 recettes entières.`) + ` 2 sur 4, c’est la moitié : ${frp(1, 2, '.')}`});
    c13_vide(S, 24, 200); const D = c13_bande(S, {y:70, u:' g', haut:'La farine : 200 g'});
    await c13_coupe(S, D, 2, `Il faut ${fr(1, 2)} de 200 g. En combien de parts tu coupes la farine ?`, 'Une moitié : 1 part quand on coupe en 2.'); await c13_vaut(S, D, 200, 10, 'Combien de grammes dans chaque part ? En tout, il faut 200 g.');
    D.bas = ''; D.pris = 1; D.draw(); await c13_dis(S, 'Pour vous 2 : 100 g de farine.', '2 personnes en moins, ce n’est pas 2 grammes en moins. On prend la même part de tout : la moitié de la farine, la moitié du lait…'); }),

  /* 6. Les soldes en deux temps : ce qu'on enlève, puis ce qu'on paie. */
  sc([], async S => { c13_seul(S); cadre(S, 10, 224); const D = c13_bande(S, {y:62, haut:'Les baskets : 60 €'}), T = c13_tag(S, 170, 176, '−25 %');
    await c13_dis(S, 'Des baskets à 60 €. L’étiquette dit −25 %.', `25 %, c’est ${frp(1, 4, '.')} On enlève un quart du prix. D’abord : combien d’euros on enlève ?`); T.remove();
    await c13_coupe(S, D, 4, '25 %, c’est un quart. En combien de parts tu coupes le prix ?', 'Un quart : 1 part quand on coupe en 4.');
    await c13_change(S); c13_vide(S, 10, 224); S.svg.append(D.g);
    await c13_vaut(S, D, 60, 5, 'Combien d’euros dans chaque part ? En tout, il faut 60 €.');
    D.pris = 1; D.draw(); await c13_dis(S, 'Un quart de 60, c’est 15. C’est ce qu’on enlève : tu économises 15 €.', 'Pense à l’heure : 60 minutes. Un quart d’heure, c’est 15 minutes. 15, 30, 45, 60.');
    await c13_q(S, {q:'On enlève 15 €. Et maintenant, combien tu paies ?', opts:[{h:'45 €', v:'b'}, {h:'15 €', v:'x1'}, {h:'35 €', v:'x2'}], anime:() => c13_enleve(S, D, 60, 25),
      oui:'Il reste 3 parts à payer : 15, 30, 45. Tu paies 45 €.', non:r => (r === 'x1' ? '15 €, c’est ce qu’on enlève. Toi, tu paies le reste.' : '35, c’est 60 − 25. Mais 25 %, ce n’est pas 25 € : c’est un quart du prix.') + ' Il reste 3 parts : 15, 30, 45.'}); }),

  /* Un autre prix, avec moins d'aide : les paquets de 10 resservent. */
  sc([], async S => { c13_seul(S); cadre(S, 10, 224); const D = c13_bande(S, {y:62, haut:'Le manteau : 80 €'}); let T = c13_tag(S, 170, 176, '−25 %');
    await c13_q(S, {q:'Un manteau à 80 €, à −25 %. Combien d’euros on enlève ?', opts:[{h:'20 €', v:'b'}, {h:'25 €', v:'x1'}, {h:'4 €', v:'x2'}], anime:async () => { T.remove(); D.n = 4; D.draw(); await S.wait(300); D.val = 20; D.bas = '20 + 20 + 20 + 20 = 80 €'; D.pris = 1; D.draw(); },
      oui:`25 %, c’est ${frp(1, 4, '.')} 8 en 4 : 2. Donc 80 en 4 : 20.`, non:r => (r === 'x1' ? '25 %, ce n’est pas 25 € : c’est un quart du prix.' : '4, c’est le nombre de parts.') + ' 8 en 4 : 2. Donc 80 en 4 : 20.'});
    await c13_q(S, {q:'On enlève 20 €. Combien tu paies ?', opts:[{h:'60 €', v:'b'}, {h:'20 €', v:'x1'}, {h:'55 €', v:'x2'}], anime:() => c13_enleve(S, D, 80, 25), oui:'Il reste 3 parts : 20, 40, 60. Tu paies 60 €.', non:r => (r === 'x1' ? '20 €, c’est ce qu’on enlève.' : '55, c’est 80 − 25. Mais on enlève 20 €, pas 25 €.') + ' Il reste 3 parts : 20, 40, 60.'}); }, undefined, 'soldes2'),

  /* La même fraction, pas le même tout. Une grande fraction d'un petit tas peut faire moins. */
  sc([], async S => { c13_seul(S); cadre(S, 14, 226); const U = c13_bande(S, {y:50, h:52, w:75, haut:'Léa a 10 €'}), W = c13_bande(S, {y:160, h:52, w:300, haut:'Tom a 40 €'});
    await c13_q(S, {q:`Léa donne ${fr(1, 2)} de ses 10 €. Tom donne ${fr(1, 4)} de ses 40 €. Qui donne le plus d’euros ?`, opts:[{h:'Léa', v:'x1'}, {h:'Tom', v:'b'}, {h:'Pareil', v:'x2'}], fixe:true,
      anime:async () => { await S.wait(250); Object.assign(U, {n:2, pris:1, val:5}).draw(); await S.wait(350); Object.assign(W, {n:4, pris:1, val:10}).draw(); },
      oui:'La moitié de 10 € : 5 €. Un quart de 40 € : 10 €. Tom donne plus.', non:r => (r === 'x1' ? 'Léa a peu d’argent. ' : '') + 'La moitié de 10 € : 5 €. Un quart de 40 € : 10 €.'});
    c13_vide(S, 14, 226); const X = c13_bande(S, {y:50, h:52, w:300, haut:'Léa a 20 €'}), Y = c13_bande(S, {y:160, h:52, w:300, haut:'Tom a 20 €'});
    await c13_q(S, {q:`Cette fois, ils ont 20 € tous les deux. Léa donne ${frp(1, 2, ',')} Tom donne ${frp(1, 4, '.')} Qui donne le plus ?`, opts:[{h:'Léa', v:'b'}, {h:'Tom', v:'x1'}, {h:'Pareil', v:'x2'}], fixe:true,
      anime:async () => { await S.wait(250); Object.assign(X, {n:2, pris:1, val:10}).draw(); await S.wait(350); Object.assign(Y, {n:4, pris:1, val:5}).draw(); },
      oui:'La moitié de 20 € : 10 €. Un quart de 20 € : 5 €. Le même tout : la plus grande fraction gagne.', non:() => 'La moitié de 20 € : 10 €. Un quart de 20 € : 5 €. Léa donne plus.'});
    await c13_dis(S, 'Une fraction toute seule ne dit pas combien d’euros.', 'Demande-toi toujours : une part <b>de quoi</b> ?'); }, undefined, 'dequoi'),

  /* 7. 3 pizzas pour 4 : tout est servi, ami par ami. Puis le lien : un quart de 3 pizzas. */
  sc([], async S => { c13_seul(S); cadre(S, 0, 276); const px = u => 70 + 100*u, ax = j => 44 + 84*j, Z = [0, 1, 2].map(u => pizza({cx:px(u), cy:56, r:38, n:1})); [0, 1, 2, 3].forEach(j => { S.svg.append(s('circle', {cx:ax(j), cy:168, r:40, class:'c13plat'})); S.svg.append(ami(ax(j), 240, COL[j % 4], 1).g); }); Z.forEach(z => S.svg.append(z.g));
    await c13_q(S, {q:'3 pizzas pour 4 amis. Chacun doit avoir pareil. En combien de parts tu coupes chaque pizza ?', opts:[{h:'4', v:'b'}, {h:'3', v:'x1'}, {h:'2', v:'x2'}], anime:async () => { for(const z of Z){ await S.wait(200); z.coupe(4); } },
      oui:'4 amis : 4 parts dans chaque pizza. Une part pour chacun.', non:r => (r === 'x1' ? '3, c’est le nombre de pizzas. Avec 3 parts par pizza, il manque une part pour un ami.' : '2 parts pour 4 amis : ça ne suffit pas.') + ' 4 amis : 4 parts dans chaque pizza.'});
    for(let j = 0; j < 4; j++){ S.ask(j ? `${plu(j, 'ami')} ${j > 1 ? 'servis' : 'servi'}. Encore un.` : 'Sers le premier ami : une part de chaque pizza.'); await S.bouton('Servir un ami'); for(let u = 0; u < 3; u++){ await S.wait(200); const q = Z[u].parts[(j + u) % 4]; prendre(q); bouge(q, ax(j) - px(u), 112); } }
    c13_net(S); cadre(S, 84, 276); await c13_q(S, {q:'Tout est servi. Chacun reçoit quelle part d’une pizza ?', opts:[{h:fr(3, 4), v:'b'}, {h:fr(4, 3), v:'x1'}, {h:fr(1, 4), v:'x2'}],
      oui:`Dans une assiette : 3 parts, des quarts. Chacun a ${fr(3, 4)} de pizza.`, non:r => (r === 'x1' ? `${fr(4, 3)}, c’est plus d’une pizza entière.` : `${fr(1, 4)}, c’est une seule part.`) + ` Compte dans une assiette : 3 parts, des quarts. Ça fait ${frp(3, 4, '.')}`});
    Z.forEach((z, u) => [1, 2, 3].forEach(j => prendre(z.parts[(j + u) % 4], false))); S.svg.append(s('path', {d:'M6,122 v-7 H334 v7', class:'pacc'}), tx(170, 106, 'le tout : les 3 pizzas ensemble', 'etiq', 17));
    await c13_q(S, {q:'Le tout : les 3 pizzas ensemble, dans 4 assiettes. Une assiette, c’est quelle part du tout ?', opts:[{h:fr(1, 4), v:'b'}, {h:fr(3, 4), v:'x1'}, {h:fr(1, 3), v:'x2'}],
      oui:`1 assiette sur 4 : ${fr(1, 4)} des 3 pizzas.`, non:r => (r === 'x1' ? `${fr(3, 4)}, c’est la part d’une seule pizza.` : '3, c’est le nombre de pizzas. Compte les assiettes : 4.') + ` 1 assiette sur 4 : ${fr(1, 4)} des 3 pizzas.`});
    await c13_dis(S, `L’assiette orange, c’est ${fr(1, 4)} des 3 pizzas.`, `Dedans, il y a ${fr(3, 4)} d’une pizza. C’est la même assiette. Seul le tout change : 3 pizzas, ou une seule.`); }),

  /* 8. Le pourboire : le mot d'abord. Ici on ajoute, au lieu d'enlever. */
  sc([], async S => { c13_seul(S); cadre(S, 24, 210); const D = c13_bande(S, {y:70, haut:'Le repas : 40 €'});
    await c13_dis(S, 'Au restaurant, le repas coûte 40 €. Le serveur a été gentil.', 'Tu laisses un peu d’argent en plus pour lui : un pourboire. Tu choisis 10 % de 40 €.');
    await c13_coupe(S, D, 10, `10 %, c’est ${frp(1, 10, '.')} En combien de parts tu coupes les 40 € ?`, 'Un dixième : 1 part quand on coupe en 10.');
    await c13_vaut(S, D, 40, 1, 'Combien d’euros dans chaque part ? En tout, il faut 40 €.');
    D.pris = 1; D.draw(); await c13_dis(S, 'Le pourboire : un dixième de 40 €, c’est 4 €.', '10 parts de 4 €. Regarde les nombres sous la bande : 4, 8, 12… jusqu’à 40.');
    await c13_q(S, {q:'Le repas : 40 €. Le pourboire : 4 €. En tout, tu donnes…', opts:[{h:'44 €', v:'b'}, {h:'36 €', v:'x1'}, {h:'50 €', v:'x2'}], anime:() => c13_enPlus(S, D, 40), oui:'40 + 4 = 44. Un pourboire, ça s’ajoute.', non:r => (r === 'x1' ? '36, c’est 40 − 4. En soldes, on enlève. Un pourboire, ça s’ajoute.' : '50, c’est 40 + 10. Mais 10 %, ce n’est pas 10 €.') + ' 40 + 4 = 44.'}); }),

  /* Quand ça ne tombe pas juste : on échange contre des pièces plus petites. */
  sc([], async S => { c13_seul(S); cadre(S, 0, 236); const P = c13_paquets(S, {N:10, b:4}); await c13_distribue(S, P, 4, `Prends ${fr(1, 4)} de 10 €. D’abord, partage les 10 € en 4 paquets.`); c13_net(S);
    await c13_q(S, {q:'2 € dans chaque paquet. Il reste 2 €, pour 4 paquets. Que faire ?', opts:[{h:'Les changer en petites pièces', v:'b'}, {h:'Les laisser de côté', v:'x1'}, {h:'Les mettre dans un seul paquet', v:'x2'}],
      anime:async () => { const [u, w] = P.I.slice(8); u.remove(); w.remove(); const Q = [0, 1, 2, 3].map(j => { const e = c13_chose('demi').va(110 + 40*j, 34, .8); S.svg.append(e); return e; }); await S.wait(450); for(let j = 0; j < 4; j++){ Q[j].va(P.X(j), 142, .8); P.L[j].textContent = '2,50 €'; await S.wait(250); } },
      oui:'1 €, c’est 2 pièces de 50 centimes. 2 €, ça fait 4 pièces : une dans chaque paquet.', non:r => (r === 'x1' ? 'On partage tout l’argent.' : 'Un paquet aurait plus que les autres.') + ' 2 €, c’est 4 fois 50 centimes.'});
    await c13_q(S, {q:`Alors ${fr(1, 4)} de 10 €, c’est…`, opts:[{h:'2,50 €', v:'b'}, {h:'2 €', v:'x1'}, {h:'4 €', v:'x2'}], anime:() => { P.prend(1); }, oui:'2 € et 50 centimes : 2,50 €. Un reste ? On le change en centimes.', non:r => (r === 'x1' ? 'Tu as oublié la pièce de 50 centimes.' : '4, c’est le nombre de paquets.') + ' Dans un paquet : 2,50 €.'}); }, undefined, 'reste'),

  /* Deux situations de sa vie, presque sans aide. */
  sc([], async S => { c13_seul(S); cadre(S, 24, 210); let D = c13_bande(S, {y:70, u:' km', haut:'Le trajet : 100 km'});
    await c13_q(S, {q:`Un trajet de 100 km. Tu en as fait ${frp(3, 5, '.')} D’abord, combien de km dans une seule part ?`, opts:[{h:'20 km', v:'b'}, {h:'5 km', v:'x1'}, {h:'50 km', v:'x2'}], anime:async () => { D.n = 5; D.draw(); await S.wait(300); D.val = 20; D.bas = `${c13_plus(20, 5)} = 100 km`; D.draw(); },
      oui:'100, c’est 10 paquets de 10. 10 en 5 : 2 paquets par part. Ça fait 20.', non:r => (r === 'x1' ? '5, c’est le nombre de parts.' : '50, c’est coupé en 2, pas en 5.') + ' 100, c’est 10 paquets de 10. 10 en 5 : 2 paquets par part. Ça fait 20.'});
    await c13_q(S, {q:`Une part : 20 km. Et ${fr(3, 5)} de 100 km ?`, opts:[{h:'60 km', v:'b'}, {h:'20 km', v:'x1'}, {h:'35 km', v:'x2'}], anime:() => c13_compte(S, D, 3), oui:'Trois parts : 20, 40, 60. Tu as fait 60 km.', non:r => (r === 'x1' ? '20, c’est une seule part. Il en faut 3.' : '3 et 5 ne se collent pas pour faire 35.') + ' Trois parts : 20, 40, 60.'});
    c13_vide(S, 24, 210); D = c13_bande(S, {y:70, u:' élèves', haut:'La classe : 25 élèves'});
    await c13_q(S, {q:`Une classe de 25 élèves. ${fr(2, 5)} mangent à la cantine. Combien d’élèves ?`, opts:[{h:'10 élèves', v:'b'}, {h:'5 élèves', v:'x1'}, {h:'23 élèves', v:'x2'}], anime:async () => { D.n = 5; D.draw(); await S.wait(300); D.val = 5; D.draw(); await S.wait(300); await c13_compte(S, D, 2); },
      oui:'25 en 5 : 5 élèves par part. Deux parts : 5, 10.', non:r => (r === 'x1' ? '5, c’est une seule part. Il en faut 2.' : '23, c’est 25 − 2. On partage, on n’enlève pas.') + ' Deux parts : 5, 10.'}); }, undefined, 'vie2')
];

/* ───────── le défi : les mêmes gestes, d'autres nombres ───────── */
/* après la réponse, on ne vide QUE le dessin : S.vide() (dans c13_vide) effacerait aussi la question et les réponses étiquetées */
const c13_dessin = (S, y0, y1) => { S.svg.textContent = ''; c13_seul(S); cadre(S, y0, y1); };
const c13_tasD = (S, N, b, a, type) => { c13_dessin(S, 24, 246); const R = c13_tas(S, {N, g:b, type}); R.labs = j => j < a ? N/b*(j + 1) : ''; R.pose(b, a); };
const c13_seulD = (S, N, type) => { c13_seul(S); cadre(S, 24, 136); c13_rang(S, N, type); };
const c13_ecritD = (S, a, b, t) => { c13_seul(S); cadre(S, 60, 220); S.svg.append(fsvg(80, 134, a, b, 50), tx(122, 150, 'de ' + t, 'etiq g', 30)); };
const D8 = [
  QD('Une seule part', 0, S => { const [b, N] = pick([[2, 8], [5, 15], [2, 6]]), r = N/b; return qcm(S, {q:`Tu as ${N} €. Tu en donnes ${frp(1, b, '.')} Tu donnes…`, opts:[c13_e(r), c13_e(b), c13_e(N - b)], avant:() => c13_seulD(S, N, 'euro'), apres:() => c13_tasD(S, N, b, 1, 'euro'), pq:`On partage ${N} en ${b} : ${r} dans chaque part. Tu en donnes une.`}); }),
  QD('Ce que dit chaque nombre', 'regle', S => { const [a, b, N] = pick([[3, 5, 30], [3, 4, 16], [2, 5, 10], [2, 3, 30]]), bas = Math.random() < .5, n = bas ? b : a; return qcm(S, {q:`Le ${n} ${bas ? 'du bas' : 'du haut'} dit de…`, opts:bas ? [`partager en ${b}`, `prendre ${b} parts`, `enlever ${b}`] : [`prendre ${a} parts`, `partager en ${a}`, `prendre ${a} €`], avant:() => c13_ecritD(S, a, b, N + ' €'), apres:() => c13_ecritD(S, a, b, N + ' €'), pq:'On partage par le bas, puis on prend le haut.'}); }),
  QD('Faire les groupes et en prendre', 1, S => { c13_seul(S); cadre(S, 24, 246); const [N, a, b] = pick([[10, 2, 5], [6, 2, 3], [10, 4, 5], [12, 3, 4]]); const R = c13_tas(S, {N, but:[a, b], cpt:true, touche:true}); return uneFois(S, R, `${N} bonbons. Prends-en ${frp(a, b, '.')}`, () => `Toi : ${plu(R.g(), 'groupe')}, ${R.k()} pris. En bas, ${b} : ${b} groupes égaux. En haut, ${a} : tu prends ${a} groupes.`); }),
  QD('Plusieurs parts', 2, S => { const [a, b, N, f] = pick([[3, 4, 16, 13], [3, 5, 15, 12], [4, 5, 20, 15]]), r = N/b; return qcm(S, {q:`Tu as ${N} €. Tu en dépenses ${frp(a, b, '.')} Tu dépenses…`, opts:[c13_e(a*r), c13_e(r), c13_e(f)], avant:() => c13_seulD(S, N, 'euro'), apres:() => c13_tasD(S, N, b, a, 'euro'), pq:`${N} en ${b} : ${r} par part. ${a} parts : ${c13_l(r, a)}.`}); }),
  QD('Les grands nombres', 3, S => { const [a, b, N, f, pq] = pick([[1, 3, 150, 75, '15 en 3 : 5. Donc 150 en 3 : 50.'], [2, 3, 90, 87, '9 en 3 : 3. Donc 90 en 3 : 30. Deux parts : 30, 60.'], [1, 4, 160, 80, '16 en 4 : 4. Donc 160 en 4 : 40.'], [3, 4, 200, 180, '20 en 4 : 5. Donc 200 en 4 : 50. Trois parts : 50, 100, 150.']]), r = N/b, m = x => x + ' min';
    return qcm(S, {q:`Une vidéo dure ${N} minutes. Tu en as vu ${frp(a, b, '.')} Tu as vu…`, opts:[m(a*r), m(a > 1 ? r : b), m(f)], avant:() => { c13_seul(S); cadre(S, 24, 200); c13_bande(S, {y:70, haut:`La vidéo : ${N} minutes`}); }, apres:() => { c13_dessin(S, 24, 200); const D = c13_bande(S, {y:70, u:' min', haut:`La vidéo : ${N} minutes`}); Object.assign(D, {n:b, val:r, pris:a, cumul:a}).draw(); }, pq}); }),
  QD('Le prix à payer en soldes', 5, S => { const [N, f] = pick([[40, 36], [20, 5], [120, 95], [200, 175]]), r = N/4, F = [r, f, N].filter((x, i, L) => x !== 3*r && L.indexOf(x) === i).slice(0, 2); return qcm(S, {q:`Un sac à ${N} €, à −25 %. Tu paies…`, opts:[3*r, ...F].map(c13_e), avant:() => { c13_seul(S); cadre(S, 10, 224); c13_bande(S, {y:62, haut:`Le sac : ${N} €`}); c13_tag(S, 170, 176, '−25 %'); }, apres:() => { c13_dessin(S, 10, 224); const D = c13_bande(S, {y:62, haut:`Le sac : ${N} €`}); Object.assign(D, {n:4, val:r}).draw(); c13_enleve(S, D, N, 25); }, pq:`25 %, c’est un quart : ${r} €. On l’enlève. Il reste 3 parts : ${c13_l(r, 3)}.`}); }),
  QD('Une part de quoi ?', 'dequoi', S => { const [[a, A], [b, B]] = shuffle(pick([[[2, 8], [3, 30]], [[2, 6], [5, 50]], [[2, 10], [5, 20]], [[2, 16], [4, 20]], [[2, 30], [3, 30]]])), x = A/a, y = B/b, m = Math.max(A, B); let U, W;
    return qcm(S, {q:`Zoé donne ${fr(1, a)} de ses ${A} €. Max donne ${fr(1, b)} de ses ${B} €. Qui donne le plus d’euros ?`, opts:[{h:'Zoé', v:x > y ? 'b' : 'x1'}, {h:'Max', v:x > y ? 'x1' : 'b'}, {h:'Pareil', v:'x2'}], fixe:true, garde:true, avant:() => { c13_seul(S); cadre(S, 14, 226); U = c13_bande(S, {y:50, h:52, w:300*A/m, haut:`Zoé a ${A} €`}); W = c13_bande(S, {y:160, h:52, w:300*B/m, haut:`Max a ${B} €`}); },
      apres:() => { Object.assign(U, {n:a, pris:1, val:x}).draw(); Object.assign(W, {n:b, pris:1, val:y}).draw(); }, pq:`${Maj(partMot(a))} de ${A} € : ${x} €. ${Maj(partMot(b))} de ${B} € : ${y} €.`}); }),
  QD('Partager plusieurs pizzas', 6, S => { const [n, m] = pick([[2, 3], [2, 5], [3, 5]]), Z = () => Array.from({length:n}, (_, u) => { const z = pizza({cx:170 + (u - (n - 1)/2)*(n > 2 ? 108 : 130), cy:80, r:44}); S.svg.append(z.g); return z; }); return qcm(S, {q:`${n} pizzas pour ${m} amis. Chacun reçoit quelle part d’une pizza ?`, opts:[fr(n, m), fr(m, n), fr(1, m)], avant:() => { c13_seul(S); cadre(S, 10, 230); Z(); amisRang(S, m, 170, 180, 300, 60); }, apres:() => { c13_dessin(S, 10, 230); Z().forEach(z => { z.coupe(m); prendre(z.parts[0]); z.sors(z.parts[0]); }); amisRang(S, m, 170, 180, 300, 60); }, pq:`Chaque pizza en ${m}. Chacun prend 1 part par pizza : ${n} parts. ${Maj(nom(n, m))}.`}); })
];

