const C12_PT = {25:[1, 4], 50:[1, 2], 75:[3, 4]};
const c12_quatre = pc => { const [a, b] = C12_PT[pc]; return `<span class="nw">${pc} % = ${fr(pc, 100)}</span> <span class="nw">= ${fr(a, b)}</span> <span class="nw">= 0,${pc === 50 ? 5 : pc}</span>`; };
const C7 = [
  /* 1. La batterie. Il parie, elle se remplit. Puis le signe se lit, puis elle se coupe en 100. */
  sc([], async S => { c12_seul(S); cadre(S, 34, 220); const P = c12_pile(S, {y:80}).mot('50 %', 40);
    await c12_q(S, {q:'Ton téléphone affiche 50 %. La batterie est…', opts:[{h:'À moitié pleine', v:'b'}, {h:'Presque vide', v:'x1'}, {h:'Presque pleine', v:'x2'}], anime:async () => { P.mot(''); await P.va(50); P.mi(); P.sous('50 %'); },
      oui:'L’orange s’arrête juste au milieu. 50 %, c’est la moitié.', non:r => (r === 'x1' ? 'Presque vide : très peu d’orange.' : 'Presque pleine : de l’orange presque jusqu’au bout.') + ' Ici, l’orange s’arrête au milieu. 50 %, c’est la moitié.'});
    c12_vide(S); cadre(S, 60, 220); S.svg.append(tx(170, 140, '50 %', 'etiq fh', 76), tx(170, 190, 'cinquante pour cent', 'etiq', 24));
    await c12_dis(S, 'Le signe % se lit « pour cent ».', '50 % se lit : « cinquante pour cent ».');
    c12_vide(S); cadre(S, 40, 220); const R = c12_pile(S, {y:80, pc:50});
    S.ask('« Pour cent » veut dire <b>sur 100</b>. On coupe la batterie en 100 petites parts égales.'); await S.bouton('Couper en 100'); await R.cent();
    await c12_q(S, {q:'100 petites parts en tout. 50 sont orange. Combien sont vides ?', opts:[{h:'50', v:'b'}, {h:'100', v:'x1'}, {h:'5', v:'x2'}], anime:() => { R.mi(); S.svg.append(tx(R.px(25), 128, '50', 'etiq', 26), tx(R.px(75), 128, '50', 'etiq', 26)); },
      oui:'50 + 50 = 100. Autant d’orange que de vide : la moitié. 50 %, c’est 50 sur 100.', non:r => (r === 'x1' ? '100, ce sont toutes les parts ensemble.' : '50 + 5, ça ne fait que 55.') + ' 50 + 50 = 100. Autant d’orange que de vide : la moitié.'});
    c12_vide(S); cadre(S, 40, 220); S.svg.append(c06_piece(100, 120, 100, 48), tx(170, 130, '=', 'etiq', 34), tx(250, 116, '100', 'etiq', 36), tx(250, 146, 'centimes', 'etiq', 19), tx(170, 206, '50 centimes : la moitié', 'etiq', 18));
    await c12_dis(S, 'Pourquoi 100 ? Tu connais déjà : 1 euro, c’est 100 centimes.', 'Tout le monde coupe en 100. Alors on peut comparer : deux batteries, deux magasins, deux notes.'); }),

  /* Le même 100, rangé en carré. Il colorie 50 cases lui-même. Puis une seule case : 1 %. */
  sc([], async S => { c12_seul(S); cadre(S, 0, 250); const G = c12_carre(S, {y:10}), lab = tx(170, 238, '100 cases', 'etiq', 18); S.svg.append(lab);
    await c12_dis(S, 'Voici encore 100 petites parts, rangées en carré.', '10 colonnes de 10 cases : 100 cases. Une colonne, c’est 10 cases.');
    const A = c12_touche(S, G, 5, () => { lab.textContent = A2() ? c12_l(10, A2()) + ' cases orange' : '0 case orange'; }); function A2(){ return G.sel ? G.sel.size : 0; }
    await essaie(S, A, {but:'Colorie 50 % du carré. Touche les colonnes.', nomme:() => `Là, ${plu(A.k(), 'colonne')} : ${10*A.k()} cases sur 100. C’est ${10*A.k()} %. Je veux 50 %.`, indice:'Une colonne : 10 cases. Compte de 10 en 10 : 10, 20, 30, 40, 50.', montre:'5 colonnes : 10, 20, 30, 40, 50 cases.'});
    c12_net(S); await c12_q(S, {q:'50 cases orange sur 100. En fraction, ça s’écrit…', opts:[{h:fr(50, 100), v:'b'}, {h:fr(100, 50), v:'x1'}, {h:fr(1, 50), v:'x2'}], anime:() => { S.svg.append(s('line', {x1:170, y1:2, x2:170, y2:218, class:'mi'})); lab.textContent = '50 orange, 50 blanches : la moitié'; },
      oui:`En bas : 100 cases en tout. En haut : 50 cases orange. 50 % = ${frp(50, 100, '.')}`, non:r => (r === 'x1' ? 'C’est à l’envers.' : `${fr(1, 50)}, ce serait 1 seule part, quand on coupe en 50.`) + ' En bas : 100 cases en tout. En haut : 50 cases orange.'});
    c12_vide(S); cadre(S, 0, 250); const H = c12_carre(S, {y:10, n:1}); H.une = true; H.draw(); const l2 = tx(170, 238, '1 seule case orange', 'etiq', 18); S.svg.append(l2);
    await c12_q(S, {q:'Et là, une seule case. C’est quel pourcentage du carré ?', opts:[{h:'1 %', v:'b'}, {h:'10 %', v:'x1'}, {h:'100 %', v:'x2'}], anime:() => { l2.textContent = '1 case sur 100 : 1 %'; },
      oui:'1 case sur 100 : 1 %. C’est une miette.', non:r => (r === 'x1' ? '10 %, ce serait une colonne entière : 10 cases.' : '100 %, ce serait les 100 cases.') + ' 1 case sur 100 : 1 %.'}); }, undefined, 'carre'),

  /* 2. Il charge la batterie lui-même. Un seul dessin à l'écran, et la consigne dit quoi toucher. */
  sc([po('t', 'Charge à atteindre', [25, 50, 75], 25, PC)], async (S, v) => { c12_seul(S); const t = v.t, mot = {25:'un quart', 50:'la moitié', 75:'trois quarts'}[t]; $('vif').className = 'gros';
    const A = c12_charge(S, {n:20, but:t/5, haut:28, etiq:i => i % 5 === 0 ? i*5 + ' %' : '', lire:i => i*5 + ' %'}); let quarts = null; /* à la première erreur, les 4 quarts se dessinent : 4 sauts pareils, 4 grands traits */
    const montreQ = () => { if(quarts) return; quarts = s('g'); for(let i = 0; i < 4; i++){ const x0 = 30 + 70*i; quarts.append(s('path', {d:`M${x0 + 3},66 Q${x0 + 35},36 ${x0 + 67},66`, class:'c12saut'}), tx(x0 + 35, 42, 'un quart', 'etiq', 14)); if(i) quarts.append(s('line', {x1:x0, y1:64, x2:x0, y2:136, class:'c12sep'})); } S.svg.append(quarts); };
    await essaie(S, A, {but:`Charge la batterie : ${mot}. Touche la batterie, ou glisse le rond orange.`, nomme:() => { montreQ(); return A.i() ? `Là, tu es à ${5*A.i()} %. C’est ${5*A.i() > t ? 'trop' : 'trop peu'} pour ${mot}. Regarde les 4 sauts pareils, sur la batterie : un saut, c’est un quart.` : 'La batterie est encore vide. Touche-la pour la charger.'; },
      indice:{25:'La moitié, c’est 50 %. Un quart, c’est la moitié de la moitié : la moitié de 50 %.', 50:'La moitié : juste au milieu, entre 0 % et 100 %.', 75:'Compte les quarts : 25, 50, 75.'}[t], montre:`${Maj(mot)} de la batterie : ${t} %.`});
    c12_net(S); if(quarts) quarts.remove(); await c12_sauts(S, 4, 4, 25); S.ask(`${Maj(mot)} de la batterie : ${t} %.`, true); S.note('4 sauts pareils pour aller au bout : 25, 50, 75, 100. Un saut, c’est un quart : 25 %.'); await S.suite(); }),

  /* Pourquoi 25 % = un quart ? Il remplit le carré avec 4 blocs de 25. Les écritures viennent après. */
  sc([], async S => { c12_seul(S); cadre(S, 0, 250); const G = c12_carre(S, {y:10, mode:'bloc', t:25, sel:new Set([0]), sep:true}), lab = tx(170, 238, '25 cases sur 100', 'etiq', 18); S.svg.append(lab);
    await c12_dis(S, 'Voici 25 cases orange : un bloc. C’est 25 % du carré.', 'Dans le bloc, 5 colonnes de 5 cases. Compte : 5, 10, 15, 20, 25.');
    const maj = () => { let q = 0; G.labs = [0, 1, 2, 3].map(i => G.sel.has(i) ? 25*++q : ''); G.draw(); lab.textContent = q > 1 ? Array(q).fill(25).join(' + ') + ' = ' + 25*q : 25*q + ' cases'; }, A = c12_touche(S, G, 4, maj);
    await essaie(S, A, {but:'Combien de blocs de 25 pour remplir tout le carré ? Touche les blocs blancs.', nomme:() => `Là, ${plu(A.k(), 'bloc')} : ${25*A.k()} cases. Le carré en a 100.`, indice:'Continue jusqu’à ce que tout soit orange. Compte : 25, 50, 75, 100.', montre:'4 blocs : 25, 50, 75, 100.'});
    c12_net(S); await c12_dis(S, '4 blocs de 25 remplissent le carré.', 'Comme 1 euro partagé entre 4 amis : 25 centimes chacun.');
    G.sel = new Set([0]); G.labs = ['25']; G.draw(); lab.textContent = '25 cases sur 100';
    await c12_q(S, {q:'Je garde 1 bloc. C’est quelle part du carré ?', opts:[{h:fr(1, 4), v:'b'}, {h:fr(1, 25), v:'x1'}, {h:fr(1, 2), v:'x2'}], oui:`4 blocs pareils, 1 bloc orange : un quart. 25 % = ${frp(1, 4, '.')}`,
      non:r => (r === 'x1' ? `${fr(1, 25)}, ce serait 1 part quand on coupe en 25. Ici, tu as compté 4 blocs pareils.` : 'La moitié, ce serait 2 blocs sur 4.') + ` 1 bloc sur 4 : ${frp(1, 4, '.')}`});
    await c12_q(S, {q:'25 cases sur 100, ce sont 25 centièmes. Avec une virgule…', opts:[{h:'0,25', v:'b'}, {h:'25,0', v:'x1'}, {h:'2,5', v:'x2'}], oui:'25 centièmes : 0,25. Comme 25 centimes : 0,25 €.', non:r => (r === 'x1' ? '25,0, ce serait 25 carrés entiers.' : '2,5, ce serait plus de 2 carrés entiers.') + ' 25 centièmes : 0,25. Comme 25 centimes : 0,25 €.'});
    $('vif').className = 'gros'; S.vif(c12_quatre(25)); await c12_dis(S, 'Quatre écritures, une seule quantité.', 'Un bloc orange. On peut l’écrire de quatre façons.'); }, undefined, 'blocs'),

  /* 3. 75 % : il charge lui-même, sans étiquettes. Il compte les quarts. */
  sc([], async S => { c12_seul(S); const A = c12_charge(S, {n:4, but:3, haut:28});
    await essaie(S, A, {but:'Charge la batterie à 75 %. Chaque trait, c’est un quart de plus.', nomme:() => A.i() ? `Là, ${plu(A.i(), 'quart')} : ${c12_l(25, A.i())} %. Je veux 75 %.` : 'La batterie est encore vide. Touche-la pour la charger.', indice:'Un quart, c’est 25 %. Compte de 25 en 25 : 25, 50, 75.', montre:'3 quarts : 25, 50, 75 %.'});
    c12_net(S); await c12_sauts(S, 3, 4, 25); S.ask('25 + 25 + 25 = 75. Trois sauts.', true); S.note('Un saut : 25 %. Deux sauts : 50 %. Trois sauts : 75 %.'); await S.suite(); c12_net(S);
    await c12_q(S, {q:'75 %, c’est quelle fraction de la batterie ?', opts:[{h:fr(3, 4), v:'b'}, {h:fr(1, 75), v:'x1'}, {h:fr(7, 5), v:'x2'}],
      anime:(ok, r) => { if(ok) return; S.svg.textContent = ''; cadre(S, 8, 252); c12_pile(S, {y:22, h:62, pc:75}); [1, 2, 3].forEach(q => S.svg.append(s('line', {x1:41 + 250*q/4, y1:27, x2:41 + 250*q/4, y2:79, class:'c12dix'}))); S.svg.append(tx(170, 110, '75 % : 3 quarts', 'etiq', 18));
        if(r === 'x1'){ const F = barre({x:20, y:146, w:300, h:50, n:1}); S.svg.append(F.g); for(let i = 1; i < 75; i++) S.svg.append(s('line', {x1:20 + 4*i, y1:148, x2:20 + 4*i, y2:194, style:'stroke:#fff;stroke-width:.7;opacity:.55'})); S.svg.append(s('rect', {x:21, y:146, width:4, height:50, style:'fill:var(--pris)'}), tx(20, 224, 'coupé en 75 : 1 seule part', 'etiq g', 17)); }
        else { [0, 1].forEach(u => { const F = barre({x:20 + u*154, y:146, w:146, h:50, n:5}); F.parts.forEach((q, i) => prendre(q, u*5 + i < 7)); S.svg.append(F.g); }); S.svg.append(tx(170, 224, '7 cinquièmes : plus que 1 entier', 'etiq', 17)); } },
      oui:`4 quarts en tout, 3 sont orange. 75 % = ${frp(3, 4, '.')}`, non:r => (r === 'x1' ? `${fr(1, 75)} : une seule part sur 75. C’est minuscule.` : `${fr(7, 5)}, c’est plus qu’une batterie entière.`) + ` 75 %, c’est 3 quarts : ${frp(3, 4, '.')}`});
    c12_vide(S); cadre(S, 0, 236); c12_carre(S, {y:12, mode:'bloc', t:25, sel:new Set([0, 1, 2]), sep:true}).labs = []; $('vif').className = 'gros'; S.vif(c12_quatre(75)); await c12_dis(S, 'Dans le carré : 3 blocs de 25.', '75 cases sur 100. 3 blocs sur 4. Et 75 centièmes : 0,75.'); }),

  /* 4. 10 % : une colonne. Une case (1 %) et une colonne (10 %) se voient ensemble. Puis 30 %, colorié par lui. */
  sc([], async S => { c12_seul(S); cadre(S, 0, 250); let G = c12_carre(S, {x:20, y:10}); S.svg.append(tx(120, 238, '100 cases', 'etiq', 18));
    await c12_q(S, {q:'10 % de ce carré, c’est…', opts:[{h:`${fr(1, 10)} du carré`, v:'b'}, {h:`${fr(1, 100)} du carré`, v:'x1'}, {h:'10 carrés entiers', v:'x2'}],
      anime:async (ok, r) => { if(r === 'x1'){ G.une = true; G.draw(); S.svg.append(tx(282, 34, '1 case :', 'etiq', 17), tx(282, 56, '1 %', 'etiq fh', 20)); } await G.va(10, 1); S.svg.append(tx(282, 118, '1 colonne :', 'etiq', 17), tx(282, 140, '10 cases', 'etiq', 17), tx(282, 164, '10 %', 'etiq fh', 20)); },
      oui:`10 cases sur 100 : 1 colonne sur 10. 10 % = ${frp(1, 10, '.')} Et ${fr(1, 10)} = 0,1.`,
      non:r => r === 'x1' ? `${fr(1, 100)}, c’est une seule case : 1 %. 10 %, c’est 10 cases. 1 colonne sur 10 : ${frp(1, 10, '.')}` : `Il n’y a qu’un seul carré. 10 %, c’est 10 cases sur 100. 1 colonne sur 10 : ${frp(1, 10, '.')}`});
    c12_vide(S); cadre(S, 0, 250); G = c12_carre(S, {y:10}); const lab = tx(170, 238, '', 'etiq', 18); S.svg.append(lab);
    const A = c12_touche(S, G, 3, () => { const k = G.sel.size; lab.textContent = k ? c12_l(10, k) + ' cases' : '0 case'; });
    await essaie(S, A, {but:'Colorie 30 % du carré. Touche les colonnes.', nomme:() => `Là, ${plu(A.k(), 'colonne')} : ${10*A.k()} %. Je veux 30 %.`, indice:'Une colonne : 10 %. Compte : 10, 20, 30.', montre:'3 colonnes : 10, 20, 30 %.'});
    c12_net(S); await c12_q(S, {q:'3 colonnes sur 10. 30 %, c’est…', opts:[{h:fr(3, 10), v:'b'}, {h:fr(3, 100), v:'x1'}, {h:fr(1, 30), v:'x2'}], oui:`3 colonnes sur 10 : ${frp(3, 10, '.')} Et ${fr(3, 10)} = 0,3.`,
      non:r => (r === 'x1' ? `${fr(3, 100)}, ce serait 3 petites cases : 3 %.` : `${fr(1, 30)}, ce serait 1 seule part, quand on coupe en 30.`) + ` Ici, 3 colonnes sur 10 : ${frp(3, 10, '.')}`}); }),

  /* Les cinquièmes : 10 colonnes, 5 parts, donc 2 colonnes par part. 20 %, pas 5 %. */
  sc([], async S => { c12_seul(S); cadre(S, 0, 250); let G = c12_carre(S, {y:10}); const lab = tx(170, 238, '10 colonnes', 'etiq', 18); S.svg.append(lab);
    await c12_q(S, {q:'On partage le carré en 5 parts égales. Combien de colonnes dans chaque part ?', opts:[{h:'2', v:'b'}, {h:'5', v:'x1'}, {h:'1', v:'x2'}], anime:async () => { lab.remove(); G.t = 20; G.sep = true; for(let k = 0; k < 5; k++){ await S.wait(170); G.labs[k] = 2*(k + 1); G.draw(); } },
      oui:'5 parts de 2 colonnes. Compte : 2, 4, 6, 8, 10 colonnes.', non:r => (r === 'x1' ? '5, c’est le nombre de parts. Il n’y a que 10 colonnes à partager.' : '5 parts de 1 colonne : ça ne fait que 5 colonnes. Il y en a 10.') + ' 5 parts de 2 colonnes : 2, 4, 6, 8, 10.'});
    c12_vide(S); cadre(S, 0, 250); G = c12_carre(S, {y:10, t:20, sel:new Set([0]), sep:true}); const l2 = tx(170, 238, 'une part sur 5', 'etiq', 18); S.svg.append(l2);
    await c12_q(S, {q:`${fr(1, 5)} du carré est orange. C’est quel pourcentage ?`, opts:[{h:'20 %', v:'b'}, {h:'5 %', v:'x1'}, {h:'2 %', v:'x2'}], anime:() => { l2.textContent = '2 colonnes : 20 cases'; },
      oui:`2 colonnes : 10, 20 cases sur 100. ${fr(1, 5)} = 20 %.`, non:r => (r === 'x1' ? 'Le 5 dit en combien on coupe. Ce n’est pas le pourcentage. 5 %, ce serait 5 cases.' : '2, ce sont les colonnes. Il faut compter les cases.') + ' 2 colonnes : 20 cases sur 100. 20 %.'});
    c12_vide(S); cadre(S, 0, 250); G = c12_carre(S, {y:10, t:20, sep:true}); const l3 = tx(170, 238, '', 'etiq', 18); S.svg.append(l3); const A = c12_touche(S, G, 2, () => { const k = G.sel.size; l3.textContent = k ? c12_l(20, k) + ' cases' : '0 case'; });
    await essaie(S, A, {but:`Colorie ${fr(2, 5)} du carré. Touche les parts.`, nomme:() => `Là, ${plu(A.k(), 'part')} sur 5. Je veux ${fr(2, 5)}.`, indice:'En haut, 2 : prends 2 parts. Une part, c’est 2 colonnes.', montre:'2 parts sur 5.'});
    c12_net(S); await c12_q(S, {q:`${frp(2, 5, ',')} c’est quel pourcentage ?`, opts:[{h:'40 %', v:'b'}, {h:'25 %', v:'x1'}, {h:'2 %', v:'x2'}], oui:`Une part : 20 %. Deux parts : 20 + 20 = 40 %.`, non:r => (r === 'x1' ? '2 et 5 ne se collent pas pour faire 25. 25 %, c’est un quart.' : '2, ce sont les parts. Compte les cases : 20, 40.') + ' Une part : 20 %. Deux parts : 40 %.'});
    /* il compte les cinquièmes jusqu'au bout : 20, 40, 60, 80, 100 */
    c12_vide(S); cadre(S, 0, 250); G = c12_carre(S, {y:10, t:20, sel:new Set([0, 1]), sep:true}); const l5 = tx(170, 238, '', 'etiq', 18); S.svg.append(l5); const B = c12_touche(S, G, 4, () => { const k = G.sel.size; l5.textContent = k ? c12_l(20, k) + ' cases' : '0 case'; });
    await essaie(S, B, {but:`Continue : colorie ${fr(4, 5)} du carré.`, nomme:() => `Là, ${plu(B.k(), 'part')} sur 5. Je veux ${fr(4, 5)}.`, indice:'En haut, 4 : prends 4 parts. Compte les cases : 20, 40, 60, 80.', montre:'4 parts sur 5 : 20, 40, 60, 80 cases.'});
    c12_net(S); await c12_q(S, {q:`${frp(4, 5, ',')} c’est quel pourcentage ?`, opts:[{h:'80 %', v:'b'}, {h:'45 %', v:'x1'}, {h:'20 %', v:'x2'}], oui:'4 parts : 20, 40, 60, 80 %. Avec la dernière part : 100 %, tout le carré.', non:r => (r === 'x1' ? '4 et 5 ne se collent pas pour faire 45.' : '20 %, c’est 1 seule part : celle qui reste blanche.') + ' 4 parts orange : 20, 40, 60, 80 %.'});
    c12_vide(S); cadre(S, 0, 250); const K = c12_carre(S, {y:10, n:10}), l4 = tx(170, 238, '10 % : un dixième', 'etiq', 18); S.svg.append(l4);
    await c12_q(S, {q:`Piège. 10 %, c’est ${frp(1, 10, '.')} Et 20 %, c’est…`, opts:[{h:fr(1, 5), v:'b'}, {h:fr(1, 20), v:'x1'}], anime:async ok => { if(ok){ await K.va(20, 1); K.t = 20; K.sep = true; K.draw(); l4.textContent = '20 % : une part sur 5'; return; }
        /* à gauche, coupé en 5 ; à droite, le même carré coupé en 20 */
        S.svg.textContent = ''; cadre(S, 0, 232); c12_carre(S, {x:20, y:12, c:140, n:20, t:20, sep:true}); c12_carre(S, {x:180, y:12, c:140, n:5, t:10, sep:true}); S.svg.append(s('line', {x1:174, y1:82, x2:326, y2:82, class:'c12sep'}), fsvg(52, 178, 1, 5, 20), tx(110, 188, '= 20 %', 'etiq', 20), fsvg(212, 178, 1, 20, 20), tx(266, 188, '= 5 %', 'etiq', 20), tx(90, 222, '20 cases', 'etiq doux', 16), tx(250, 222, '5 cases', 'etiq doux', 16)); },
      oui:`20 %, c’est 2 colonnes : une part sur 5. ${frp(1, 5, '.')} Pas un vingtième.`, non:() => `À droite, coupé en 20 : une part, c’est 5 cases, 5 %. À gauche, coupé en 5 : une part, c’est 20 cases, 20 %.`}); }, undefined, 'cinquieme'),

  /* 5. Les deux bouts : 100 %, c'est tout. 0 %, c'est rien. Puis presque tout : le téléchargement. */
  sc([], async S => { c12_seul(S); cadre(S, 0, 276); const Z = pizza({cx:170, cy:122, r:112, n:1}); S.svg.append(Z.g);
    await c12_q(S, {q:'100 % d’une pizza, c’est…', opts:[{h:'Toute la pizza', v:'b'}, {h:'100 pizzas', v:'x1'}, {h:'La moitié', v:'x2'}], anime:async () => { Z.coupe(100); Z.g.classList.add('c12fin'); for(let d = 1; d <= 10; d++){ await S.wait(90); Z.parts.forEach((q, i) => prendre(q, i < 10*d)); } S.svg.append(tx(170, 264, '100 parts sur 100', 'etiq', 18)); },
      oui:'On coupe la pizza en 100 petites parts. 100 sur 100 : on prend tout. 100 % = 1 entier.', non:r => (r === 'x1' ? 'Il n’y a qu’une pizza. Le 100 compte ses petites parts, pas des pizzas.' : 'La moitié, c’est 50 %.') + ' 100 parts sur 100 : toute la pizza. 100 % = 1 entier.'});
    c12_vide(S); cadre(S, 34, 220); const P = c12_pile(S, {y:80}).mot('0 %', 40);
    await c12_q(S, {q:'Et une batterie à 0 % ? Elle est…', opts:[{h:'Pleine', v:'x1'}, {h:'Vide', v:'b'}, {h:'À moitié pleine', v:'x2'}], anime:() => { P.mot('').sous('0 part sur 100'); },
      oui:'0 part sur 100 : rien du tout. 0 % : rien. 100 % : tout.', non:r => (r === 'x1' ? 'Pleine, c’est 100 %.' : 'À moitié pleine, c’est 50 %.') + ' 0 part sur 100 : rien du tout. 0 % : rien. 100 % : tout.'});
    c12_vide(S); const A = c12_charge(S, {n:10, but:9, barre:true, haut:38}); S.svg.append(tx(30, 62, 'Téléchargement du jeu', 'etiq g', 16));
    await essaie(S, A, {but:'Un jeu se télécharge. Avance la barre jusqu’à 90 %.', nomme:() => A.i() ? `Là, tu es à ${10*A.i()} %. Je veux 90 %.` : 'La barre est encore à 0 %. Touche-la pour avancer.', indice:'De 0 % à 100 %, il y a 10 traits : 10 % à chaque trait. Compte : 10, 20, 30… jusqu’à 90.', montre:'9 traits de 10 % : 90 %.'});
    c12_net(S); await c12_q(S, {q:'90 % du jeu est là. Il reste combien à télécharger ?', opts:[{h:'10 %', v:'b'}, {h:'90 %', v:'x1'}, {h:'100 %', v:'x2'}], anime:() => S.svg.append(tx(310, 62, 'reste 10 %', 'etiq fh dr', 16)),
      oui:'90 + 10 = 100. Il reste 10 % : presque tout est là.', non:r => (r === 'x1' ? '90 %, c’est ce qui est déjà là.' : '100 %, c’est tout le jeu.') + ' 90 + 10 = 100. Il reste 10 %.'}); }),

  /* une pause : c'est un long chapitre */
  sc([], async S => { c12_seul(S); cadre(S, 34, 220); c12_pile(S, {y:80, pc:50}).sous('50 %'); S.ask('Tu sais lire un pourcentage. Ensuite : les prix en soldes.'); S.note('Besoin d’une pause ? C’est le bon moment. Ta place est gardée.'); await S.suite('Je continue'); }, undefined, 'pause'),

  /* 6. Les soldes. Il coupe le prix lui-même, il trouve la valeur d'une part, il enlève, il paie. −50 %, puis −25 %. */
  sc([po('N', 'Prix du jean', [20, 40, 60, 80], 40, c12_e)], async (S, v) => { const N = v.N; c12_seul(S); cadre(S, 20, 210); c12_bande(S, {y:80, haut:`Le jean : ${N} €`}); c12_tag(S, 170, 192, '−50 %');
    const P = await c12_pari(S, `Un jean à ${N} €, en soldes. L’étiquette dit −50 %. À ton avis, on enlève…`, trois(N/2, 50, N/4, 5).map((x, i) => ({h:c12_e(x), v:i ? 'x' + i : 'b', x})));
    await c12_dis(S, 'Le petit trait devant 50 % veut dire « en moins ».', '−50 % : on enlève 50 % du prix. Pas 50 €. Tu vas vérifier ton pari.');
    for(const pc of [50, 25]){ const b = 100/pc, r = N/b; c12_vide(S); cadre(S, 40, 262); const D = c12_bande(S, {y:84, haut:`Le jean : ${N} €`});
      if(pc === 25){ const T = c12_tag(S, 170, 206, '−25 %'); await c12_dis(S, `Autre magasin. Le même jean, ${N} €. L’étiquette dit −25 %.`, 'On enlève 25 % du prix. À toi : coupe, puis cherche combien vaut une part.'); T.remove(); }
      await c12_coupe(S, D, pc); await c12_vaut(S, D, N, b, 5);
      await c12_dis(S, `${pc} % de ${N} €, c’est ${r} €.`, pc === 50 ? (P.x === r ? `Ton pari était juste : on enlève ${r} €.` : `Ton pari : ${P.x} €. En vrai, on enlève ${r} € : la moitié de ${N} €.`) : `Un quart de ${N} € : ${r} €. Ce n’est pas 25 €.`.replace(r === 25 ? ' Ce n’est pas 25 €.' : '§', ''));
      await c12_paie(S, D, N, pc); } }),

  /* −10 % : la même démarche en 10 parts, la liste écrite sous la bande. */
  sc([], async S => { c12_seul(S); cadre(S, 40, 262); const D = c12_bande(S, {y:84, haut:'Le casque : 30 €'});
    await c12_dis(S, 'Un casque à 30 €, à −10 %.', 'On enlève 10 % du prix : un dixième. Combien d’euros ? Cherche.');
    await c12_coupe(S, D, 10); await c12_vaut(S, D, 30, 10, 1);
    await c12_dis(S, '10 % de 30 €, c’est 3 €.', '10 parts de 3 € : 3, 6, 9… jusqu’à 30. Tu sais aussi le faire comme ça : 30 ÷ 10 = 3.');
    await c12_paie(S, D, 30, 10);
    c12_vide(S); cadre(S, 40, 232); const E = c12_bande(S, {y:92, haut:'Un vélo d’occasion : 80 €'});
    await c12_q(S, {q:'10 % de 80 €, c’est…', opts:[{h:'8 €', v:'b'}, {h:'10 €', v:'x1'}, {h:'70 €', v:'x2'}], anime:async () => { E.n = 10; E.draw(); await S.wait(300); E.val = 8; E.bas = '10 parts de 8 € : 80 €'; E.pris = 1; E.draw(); },
      oui:'80 € en 10 parts égales : 80 ÷ 10 = 8. 8 € par part.', non:r => (r === 'x1' ? '10 %, ce n’est pas 10 € : c’est un dixième du prix.' : 'Tu as fait 80 − 10. Mais 10 %, c’est un dixième du prix.') + ' 80 € en 10 parts égales : 8 € par part.'}); }, undefined, 'dix'),

  /* La moitié de 30, quand les billets ne tombent pas juste. Il partage les billets, il échange le dernier. */
  sc([], async S => { c12_seul(S); cadre(S, 0, 256); S.svg.classList.add('touche'); const sv = S.svg, bi = [], place = (x, y, v) => { const b = c12_billet(x, y, v); sv.append(b); return b; };
    sv.append(s('rect', {x:20, y:92, width:140, height:118, rx:12, class:'c12tas'}), s('rect', {x:180, y:92, width:140, height:118, rx:12, class:'c12tas'})); const T = [tx(90, 240, '0 €', 'etiq', 20), tx(250, 240, '0 €', 'etiq', 20)]; sv.append(...T);
    [90, 170, 250].forEach(x => bi.push(place(x, 44, 10)));
    S.ask('Un pull à 30 €, à −50 %. Il faut la moitié de 30 €. Partage les billets en 2 tas : touche un billet.');
    await new Promise(res => { let n = 0; bi.forEach(b => { b.classList.add('part'); b.addEventListener('click', () => { if(b.classList.contains('pris') || n >= 2) return; b.classList.add('pris'); b.setAttribute('transform', `translate(${n ? 250 : 90},122)`); T[n].textContent = '10 €'; n++; if(n === 2) res(); else S.ask('Un billet dans le premier tas. Touche un autre billet.'); }); }); });
    sv.classList.remove('touche'); const der = bi.find(b => !b.classList.contains('pris')); der.setAttribute('transform', 'translate(170,44)'); bi.forEach(b => b.classList.remove('part'));
    await c12_q(S, {q:'10 € de chaque côté. Il reste 1 billet de 10 €. Que faire ?', opts:[{h:'L’échanger contre 2 billets de 5 €', v:'b'}, {h:'Le mettre dans un seul tas', v:'x1'}, {h:'Le laisser de côté', v:'x2'}],
      anime:async () => { der.remove(); const a = place(130, 44, 5), b = place(210, 44, 5); await S.wait(400); a.setAttribute('transform', 'translate(90,172)'); T[0].textContent = '10 + 5 = 15 €'; await S.wait(400); b.setAttribute('transform', 'translate(250,172)'); T[1].textContent = '10 + 5 = 15 €'; },
      oui:'10 €, c’est 5 € et 5 €. Un billet de 5 € dans chaque tas : 15 € et 15 €.', non:r => (r === 'x1' ? 'Un tas aurait 20 €, l’autre 10 € : ce ne sont pas deux moitiés.' : 'Il faut partager tout le prix, sans rien laisser.') + ' 10 €, c’est 5 € et 5 €. Un billet de 5 € dans chaque tas : 15 € et 15 €.'});
    await c12_q(S, {q:'Le pull à 30 €, à −50 %. Tu paies…', opts:[{h:'15 €', v:'b'}, {h:'20 €', v:'x1'}, {h:'25 €', v:'x2'}], oui:'On enlève un tas : 15 €. Il reste l’autre tas : 15 €.', non:() => 'Regarde les tas : 15 € de chaque côté. On enlève un tas. Il reste 15 €.'});
    c12_vide(S); cadre(S, 40, 208); let D = c12_bande(S, {y:92, haut:'Un sac à 50 €'}); D.n = 2; D.pris = 1; D.draw();
    await c12_vaut(S, D, 50, 2, 5, 'Un sac à 50 €, à −50 %. Trouve la moitié de 50 € : le même nombre dans les 2 parts.');
    await c12_dis(S, 'La moitié de 50 €, c’est 25 €.', '25 + 25 = 50. On enlève 25 €, tu paies 25 €. 50 % de 50 €, ce n’est pas 50 € !');
    /* un quart d'un prix, de tête : la moitié, puis encore la moitié */
    c12_vide(S); cadre(S, 40, 262); D = c12_bande(S, {y:84, haut:'Des baskets à 60 €'}); D.n = 2; D.pris = 1; D.draw();
    await c12_vaut(S, D, 60, 2, 5, 'Des baskets à 60 €, à −25 %. Il faut un quart. Trouve d’abord la moitié de 60 €.');
    D.n = 4; D.pris = 1; await c12_vaut(S, D, 60, 4, 5, 'On recoupe chaque moitié en 2 : 4 parts, des quarts. Trouve la moitié de 30 €.');
    await c12_dis(S, 'La moitié, puis encore la moitié : c’est un quart.', '60, puis 30, puis 15. 25 % de 60 €, c’est 15 €.');
    await c12_paie(S, D, 60, 25); }, undefined, 'trente'),

  /* Le même pourcentage, pas le même nombre d'euros : un pourcentage de quoi ? */
  sc([], async S => { c12_seul(S); cadre(S, 10, 250); let U = c12_bande(S, {y:62, h:54, w:300, gauche:true, haut:'Le jean : 40 €'}), V = c12_bande(S, {y:176, h:54, w:75, gauche:true, haut:'Le bonnet : 10 €'});
    await c12_q(S, {q:'−50 % sur le jean. −50 % aussi sur le bonnet. On enlève autant d’euros ?', opts:[{h:'Oui, autant', v:'x1'}, {h:'Non, plus sur le jean', v:'b'}, {h:'Non, plus sur le bonnet', v:'x2'}],
      anime:async () => { for(const [D, r] of [[U, 20], [V, 5]]){ await S.wait(300); D.n = 2; D.draw(); await S.wait(300); D.pris = 1; D.val = r; D.draw(); } },
      oui:'La moitié de 40 € : 20 €. La moitié de 10 € : 5 €. Le même pourcentage, mais pas les mêmes euros.', non:r => (r === 'x1' ? 'Le pourcentage est pareil. Mais pas le prix.' : 'Le bonnet est le moins cher : sa moitié est plus petite.') + ' La moitié de 40 € : 20 €. La moitié de 10 € : 5 €.'});
    c12_vide(S); cadre(S, 10, 262); U = c12_bande(S, {y:62, h:54, w:300, gauche:true, haut:'Le vélo : 100 €'}); V = c12_bande(S, {y:176, h:54, w:30, gauche:true, haut:'Le ballon : 10 €'}); c12_tag(S, 272, 146, '−50 %'); c12_tag(S, 272, 34, '−10 %');
    await c12_q(S, {q:'−10 % sur un vélo à 100 €. −50 % sur un ballon à 10 €. Où enlève-t-on le plus d’euros ?', opts:[{h:'Sur le vélo', v:'b'}, {h:'Sur le ballon', v:'x1'}, {h:'Pareil', v:'x2'}],
      anime:async () => { await S.wait(300); U.n = 10; U.pris = 1; U.val = 10; U.draw(); await S.wait(300); V.n = 2; V.pris = 1; V.draw(); S.svg.append(tx(60, 210, 'une moitié : 5 €', 'etiq g', 17)); },
      oui:'10 % de 100 € : 10 €. 50 % de 10 € : 5 €. On enlève plus sur le vélo.', non:r => (r === 'x1' ? 'Le ballon est bien moins cher que le vélo.' : 'Compte les euros.') + ' 10 % de 100 € : 10 €. 50 % de 10 € : 5 €.'});
    await c12_dis(S, 'Un pourcentage, c’est toujours un pourcentage <b>de quelque chose</b>.', 'Demande-toi à chaque fois : 50 % de quoi ?'); }, undefined, 'tout'),

  /* 7. Comparer une fraction et un pourcentage : d'abord la même écriture. */
  sc([p('pc', 'Le pourcentage', 5, 95, 20, {pas:5, aff:PC}), po('f', 'La fraction', Object.keys(FV), '1/4')], async (S, v) => { const pc = v.pc, [a, b, fv] = FV[v.f], un = pc > fv; c12_seul(S); S.svg.append(tx(80, 160, pc + ' %', 'etiq', 46), tx(172, 154, 'ou', 'etiq doux', 22), fsvg(256, 140, a, b, 46));
    await c12_q(S, {q:`Un jean, deux magasins. Ici, ${pc} % en moins. Là, ${fr(a, b)} en moins. La plus grosse réduction ?`, opts:[{h:pc + ' %', v:un ? 'b' : 'x'}, {h:fr(a, b), v:un ? 'x' : 'b'}], fixe:true, anime:() => c12_deux(S, [[pc, pc + ' %'], [fv, [a, b]]]),
      oui:`${fr(a, b)}, c’est ${fv} %. ${Math.max(fv, pc)} cases, c’est plus que ${Math.min(fv, pc)} cases.`});
    for(const [[x, y], q, p2, f1, d1, f2, d2, com] of [[[1, 2], 50, 40, 12, '1 et 2 ne se collent pas pour faire 12.', 2, '2 %, ce serait 2 cases.', 'La moitié de 100 cases : 50.'], [[3, 4], 75, 80, 34, '3 et 4 ne se collent pas pour faire 34.', 4, '4 %, ce serait 4 cases.', 'Un quart : 25 %. Trois quarts : 25, 50, 75.']]){
      c12_vide(S); S.svg.append(fsvg(84, 140, x, y, 46), tx(162, 154, 'ou', 'etiq doux', 22), tx(258, 160, p2 + ' %', 'etiq', 46));
      await c12_q(S, {q:`${fr(x, y)} ou ${p2} % ? D’abord, la même écriture. ${frp(x, y, ',')} c’est…`, opts:[{h:q + ' %', v:'b'}, {h:f1 + ' %', v:'x1'}, {h:f2 + ' %', v:'x2'}], oui:`${com} ${fr(x, y)} = ${q} %.`, non:r => `${r === 'x1' ? d1 : d2} ${com} ${fr(x, y)} = ${q} %.`});
      const g = q > p2; await c12_q(S, {q:`Alors, le plus grand : ${fr(x, y)} ou ${p2} % ?`, opts:[{h:fr(x, y), v:g ? 'b' : 'x'}, {h:p2 + ' %', v:g ? 'x' : 'b'}], fixe:true, anime:() => c12_deux(S, [[q, [x, y]], [p2, p2 + ' %']]), oui:`${q} % contre ${p2} %. ${g ? fr(x, y) : p2 + ' %'} est plus grand.`}); } },
    v => { if(v.pc === FV[v.f][2]) v.pc += v.pc < 95 ? 5 : -5; }),

  sc([], async S => { c12_seul(S); cadre(S, 40, 220); S.svg.append(tx(170, 150, '0,5', 'etiq', 72)); S.ask('Les soldes, c’est fini. Il reste deux choses : la virgule, puis les notes.'); S.note('Besoin d’une pause ? C’est le bon moment. Ta place est gardée.'); await S.suite('Je continue'); }, undefined, 'pause2'),

  /* 8. 0,5 = 50 %, pas 5 %. Les deux se voient côte à côte. Puis sa batterie à 5 %. */
  sc([p('k', 'Le nombre à virgule', 1, 9, 5, {aff:x => '0,' + x}), p('bat', 'La batterie', 1, 9, 5, {aff:PC})], async (S, v) => { const {k, bat} = v; c12_seul(S); S.svg.append(tx(170, 170, '0,' + k, 'etiq', 72));
    await c12_q(S, {q:`0,${k}, c’est…`, opts:[{h:`${k}0 %`, v:'b'}, {h:`${k} %`, v:'x1'}, {h:`0,${k} %`, v:'x2'}], anime:() => c12_deux(S, [[10*k, `0,${k} = ${10*k} %`], [k, `0,0${k} = ${k} %`]]),
      oui:`0,${k} = 0,${k}0 : ${10*k} centièmes. ${10*k} cases sur 100 : ${10*k} %.`, non:r => (r === 'x1' ? `${k} %, c’est ${plu(k, 'case')} : 0,0${k}. Regarde à droite.` : `0,${k} %, ce ne serait même pas 1 case sur 100.`) + ` 0,${k} = 0,${k}0 : ${10*k} cases sur 100. ${10*k} %.`});
    c12_vide(S); cadre(S, 28, 218); const P = c12_pile(S, {y:38, h:50}).mot(bat + ' %', 34);
    await c12_q(S, {q:`Ta batterie est à ${bat} %. Que fais-tu ?`, opts:[{h:'Je la branche vite', v:'b'}, {h:'Rien : elle est à moitié pleine', v:'x1'}, {h:'Rien : elle est presque pleine', v:'x2'}], anime:async () => { P.mot(''); P.set(bat); P.sous(`${bat} % : presque rien`); const Q = c12_pile(S, {y:132, h:50}); await Q.va(50); Q.sous('50 % : la moitié'); },
      oui:`${bat > 1 ? bat + " petites parts" : "1 petite part"} sur 100 : presque rien.`, non:r => (r === 'x1' ? `À moitié pleine, c’est 50 %. Pas ${bat} %.` : 'Presque pleine, ce serait 90 % ou 95 %.') + ` ${bat > 1 ? bat + " petites parts" : "1 petite part"} sur 100 : presque rien.`}); }),

  /* La règle virgule → pourcentage, faite 3 fois : il colorie 0,3 puis 0,08, il lit les centièmes. Puis 0,45 sans dessin, puis un duel. */
  sc([], async S => { const nomme = (A, but) => () => `Là, ${plu(A.a(), 'colonne')} et ${plu(A.b(), 'case')} : ${dec(A.n(), 100)}. Je veux ${but}.`; c12_seul(S);
    let A = c12_deuxCpt(S, 30); await essaie(S, A, {but:'Colorie 0,3 dans le carré. Règle les colonnes, puis les cases en plus.', nomme:nomme(A, '0,3'), indice:'Le 3 est juste après la virgule : 3 dixièmes. Un dixième, c’est une colonne.', montre:'3 colonnes, 0 case en plus : 0,30.'});
    c12_net(S); A.lab.textContent = '10, 20, 30 cases'; await c12_q(S, {q:'0,3, c’est quel pourcentage ?', opts:[{h:'30 %', v:'b'}, {h:'3 %', v:'x1'}, {h:'0,3 %', v:'x2'}], oui:'30 cases sur 100 : 30 %. On le lit dans 0,30 : 30 centièmes.', non:r => (r === 'x1' ? '3 %, ce serait 3 petites cases.' : '0,3 %, ce ne serait même pas 1 case.') + ' Ici, 3 colonnes : 30 cases sur 100. 30 %.'});
    c12_vide(S); A = c12_deuxCpt(S, 8); await essaie(S, A, {but:'Maintenant, colorie 0,08.', nomme:nomme(A, '0,08'), indice:'Le 0 après la virgule : aucune colonne. Le 8 est à la deuxième place : 8 petites cases.', montre:'0 colonne, 8 cases : 0,08.'});
    c12_net(S); A.lab.textContent = '8 cases'; await c12_q(S, {q:'0,08, c’est quel pourcentage ?', opts:[{h:'8 %', v:'b'}, {h:'80 %', v:'x1'}, {h:'0,8 %', v:'x2'}], oui:'8 cases sur 100 : 8 %. 8 centièmes.', non:r => (r === 'x1' ? '80 %, ce serait 8 colonnes : 0,80.' : '0,8 %, ce ne serait même pas 1 case.') + ' Ici, 8 petites cases sur 100 : 8 %.'});
    c12_vide(S); S.svg.append(tx(170, 170, '0,45', 'etiq', 72));
    await c12_q(S, {q:'Sans colorier. 0,45, c’est quel pourcentage ?', opts:[{h:'45 %', v:'b'}, {h:'4,5 %', v:'x1'}, {h:'9 %', v:'x2'}], anime:async () => { S.svg.textContent = ''; cadre(S, 0, 250); const G = c12_carre(S, {y:10}); await G.va(40, 10); await G.va(45, 1); S.svg.append(tx(170, 238, '45 cases sur 100', 'etiq', 18)); },
      oui:'45 centièmes : 45 cases sur 100. 45 %.', non:r => (r === 'x1' ? '4,5 %, ce serait 4 cases et demie.' : 'Tu as peut-être fait 4 + 5. Mais le 4 compte des colonnes de 10.') + ' 45 centièmes : 45 cases sur 100. 45 %.'});
    await c12_dis(S, 'De la virgule au pourcentage : je lis les centièmes.', 'Deux chiffres après la virgule. 0,45 : 45 %. 0,3 = 0,30 : 30 %. 0,08 : 8 %.');
    c12_vide(S); S.svg.append(tx(80, 160, '0,7', 'etiq', 46), tx(162, 154, 'ou', 'etiq doux', 22), tx(258, 160, '65 %', 'etiq', 46));
    await c12_q(S, {q:'Le plus grand : 0,7 ou 65 % ?', opts:[{h:'0,7', v:'b'}, {h:'65 %', v:'x'}], fixe:true, anime:() => c12_deux(S, [[70, '0,7 = 70 %'], [65, '65 %']]), oui:'0,7 = 0,70 : 70 %. 70 cases contre 65.', non:() => 'Le 65 a l’air plus gros que le 7. Mais 0,7 = 0,70 : 70 %. 70 cases contre 65.'}); }, undefined, 'virgule'),

  /* Sa vie à l'école : une note. On cherche la part, pas « 15 sur 20 donc 15 % ». */
  sc([], async S => { c12_seul(S); const bande = (n, m) => { cadre(S, 50, 226); const F = barre({x:20, y:92, w:300, h:64, n}), g = s('g'); S.svg.append(F.g, g); if(m) for(let k = 1; k < m; k++) S.svg.append(s('line', {x1:20 + 300*k/m, y1:84, x2:20 + 300*k/m, y2:164, class:'c12sep'})); S.svg.append(tx(170, 76, `${n} points en tout`, 'etiq', 18)); const lab = tx(170, 196, '', 'etiq', 18); S.svg.append(lab); return {F, g, lab, col:k => F.parts.forEach((q, i) => prendre(q, i < k))}; };
    let B = bande(20, 2); await c12_q(S, {q:'Un contrôle sur 20. Tu as 10 sur 20. C’est…', opts:[{h:'50 %', v:'b'}, {h:'10 %', v:'x1'}, {h:'20 %', v:'x2'}], anime:async () => { for(let i = 1; i <= 10; i++){ await S.wait(50); B.col(i); } B.lab.textContent = '10 points sur 20 : la moitié'; },
      oui:'10 et 10 font 20. 10 sur 20, c’est la moitié : 50 %.', non:r => (r === 'x1' ? '10 %, ce serait 10 sur 100. Ici, c’est 10 sur 20.' : '20, c’est le total des points. Pas le pourcentage.') + ' 10 et 10 font 20 : la moitié. 50 %.'});
    c12_vide(S); B = bande(20, 4); const F = B.F, Z = s('g'); S.svg.append(Z); const sel = new Set(); let libre = true;
    const maj = () => { F.parts.forEach((q, i) => prendre(q, sel.has(Math.floor(i/5)))); B.lab.textContent = sel.size ? c12_l(5, sel.size) + ' points' : '4 paquets de 5 points'; };
    [0, 1, 2, 3].forEach(k => { const r = s('rect', {x:20 + 75*k, y:92, width:75, height:64, class:'c12zone', role:'button', tabindex:0, 'aria-label':'Paquet ' + (k + 1)}); r.addEventListener('click', () => { if(!libre) return; sel.has(k) ? sel.delete(k) : sel.add(k); maj(); }); Z.append(r); });
    const pose = n => { sel.clear(); for(let i = 0; i < n; i++) sel.add(i); maj(); }, A = {ok:() => sel.size === 3, gagne(){ pose(3); }, rate(){ pose(2); }, hasard(){ pose(1); }, fige(){ libre = false; Z.remove(); }}; S.at = A; maj();
    await essaie(S, A, {but:'Cette fois, tu as 15 sur 20. Touche les paquets de 5 points pour faire 15.', nomme:() => `Là, ${plu(sel.size, 'paquet')} : ${plu(5*sel.size, 'point')}. Il en faut 15.`, indice:'Compte de 5 en 5 : 5, 10, 15.', montre:'3 paquets : 5, 10, 15 points.'});
    c12_net(S); await c12_q(S, {q:'3 paquets orange sur 4. 15 sur 20, c’est…', opts:[{h:'75 %', v:'b'}, {h:'15 %', v:'x1'}, {h:'35 %', v:'x2'}], anime:() => { [25, 50, 75].forEach((q, k) => B.g.append(tx(57.5 + 75*k, 131, q + ' %', 'etiq', 18))); },
      oui:'4 paquets : un paquet, c’est un quart, 25 %. 3 paquets : 25, 50, 75 %.', non:r => (r === 'x1' ? '15 %, ce serait 15 sur 100. Ici, c’est 15 sur 20.' : 'On n’ajoute pas 15 et 20.') + ' 3 paquets sur 4 : trois quarts. 25, 50, 75 %.'});
    c12_vide(S); B = bande(10); await c12_q(S, {q:'Une dictée sur 10. Tu as 8 sur 10. C’est…', opts:[{h:'80 %', v:'b'}, {h:'8 %', v:'x1'}, {h:'18 %', v:'x2'}], anime:async () => { for(let i = 1; i <= 8; i++){ await S.wait(70); B.col(i); } B.lab.textContent = 'chaque point : 10 %'; },
      oui:'Coupé en 10 : un point, c’est 10 %. 8 points : 10, 20, 30… jusqu’à 80 %.', non:r => (r === 'x1' ? '8 %, ce serait 8 sur 100. Ici, c’est 8 sur 10.' : 'On n’ajoute pas 8 et 10.') + ' Un point sur 10, c’est 10 %. 8 points : 80 %.'}); }, undefined, 'note')
];

/* ───────── le défi : ce que la leçon a fait faire, avec d'autres nombres ───────── */
const c12_prixD = (S, N, pc) => { S.svg.textContent = ''; cadre(S, 40, 262); const b = 100/pc, D = c12_bande(S, {y:84, haut:N + ' €'}); D.n = b; D.val = N/b; D.pris = 1; D.draw(); c12_enleve(S, D, N, N/b); };
const c12_gros = (S, t) => { c12_seul(S); S.svg.append(Array.isArray(t) ? fsvg(170, 140, t[0], t[1], 62) : tx(170, 170, t, 'etiq', 72)); };
/* le défi refait ne redonne pas les mêmes nombres : on épuise d'abord ceux qui n'ont pas servi */
const C12_VU = {}, c12_neuf = (k, L) => { let v = C12_VU[k] || []; if(v.length >= L.length) v = v.slice(-1); const i = pick(L.map((_, j) => j).filter(j => !v.includes(j))); C12_VU[k] = [...v, i]; return L[i]; };
const D7 = [
  QD('Ce que veut dire « pour cent »', 0, S => { const k = c12_neuf('sens', [12, 35, 7, 60, 85]); return qcm(S, {q:`${k} % veut dire…`, opts:[`${k} parts sur 100`, `1 part sur ${k}`, `100 parts sur ${k}`], avant:() => c12_gros(S, k + ' %'), apres:() => { cadre(S, 0, 250); c12_carre(S, {y:10, n:k}); S.svg.append(tx(170, 238, `${k} cases sur 100`, 'etiq', 18)); }, pq:`Pour cent : sur 100. ${k} %, c’est ${k} parts sur 100.`}); }),
  QD('Charger à un pourcentage', 4, S => { c12_seul(S); const pc = c12_neuf('charge', [20, 40, 60, 70, 80]), A = c12_charge(S, {n:10, but:pc/10}); return uneFois(S, A, `Charge la batterie à ${pc} %.`, () => `Tu étais à ${10*A.i()} %. Chaque trait, c’est 10 %. On compte : ${c12_l(10, pc/10)}.`); }),
  QD('Fraction et pourcentage', 'cinquieme', S => { const [pc, bon, f1, f2, pq] = c12_neuf('frac', [[60, [3, 5], [1, 60], [6, 100], 'Un cinquième, c’est 20 %. Compte : 20, 40, 60 %. 3 parts sur 5.'], [80, [4, 5], [1, 80], [8, 100], 'Un cinquième, c’est 20 %. Compte : 20, 40, 60, 80 %. 4 parts sur 5.'], [70, [7, 10], [1, 70], [7, 100], 'Une colonne, c’est 10 %. 7 colonnes sur 10 : 70 %.'], [90, [9, 10], [1, 90], [9, 100], 'Une colonne, c’est 10 %. 9 colonnes sur 10 : 90 %.']]);
    return qcm(S, {q:`${pc} %, c’est…`, opts:[bon, f1, f2].map(f => fr(f[0], f[1])), avant:() => c12_gros(S, pc + ' %'), apres:() => { cadre(S, 0, 250); const G = c12_carre(S, {y:10, n:pc}); if(bon[1] === 5){ G.t = 20; G.sep = true; G.draw(); } S.svg.append(tx(170, 238, `${pc} cases sur 100`, 'etiq', 18)); }, pq}); }),
  QD('Virgule et pourcentage', 'virgule', S => { const [t, n, f1, f2] = c12_neuf('virg', [['0,6', 60, 6, '0,6'], ['0,04', 4, 40, '0,4'], ['0,35', 35, '3,5', 8], ['0,9', 90, 9, '0,9'], ['0,02', 2, 20, '0,2'], ['0,58', 58, '5,8', 13]]); return qcm(S, {q:`${t}, c’est…`, opts:[n, f1, f2].map(x => x + ' %'), avant:() => c12_gros(S, t), apres:() => { cadre(S, 0, 250); c12_carre(S, {y:10, n}); S.svg.append(tx(170, 238, `${n} cases sur 100`, 'etiq', 18)); }, pq:`Lis les centièmes : ${dec(n, 100)}. ${n} centièmes : ${n} %.`}); }),
  QD('Le prix à payer en soldes', 5, S => { const [N, pc] = c12_neuf('prix', [[80, 25], [20, 25], [50, 10], [70, 10], [40, 10], [90, 10]]), r = N*pc/100, x = N - pc; return qcm(S, {q:`Prix : ${N} €. Étiquette : −${pc} %. Tu paies…`, opts:[N - r, ...shuffle([r, N + r, ...(x > 0 ? [x] : [])]).slice(0, 2)].map(c12_e), avant:() => { c12_seul(S); cadre(S, 40, 232); c12_bande(S, {y:92, haut:N + ' €'}); c12_tag(S, 170, 204, `−${pc} %`); }, apres:() => c12_prixD(S, N, pc), pq:(pc === 25 ? `Un quart : la moitié de ${N} €, c’est ${N/2} €. Encore la moitié : ${r} €.` : `${pc} %, c’est ${C12_MOT[pc]} : on coupe ${N} € en ${100/pc}. Une part : ${r} €.`) + ` On l’enlève : <span class="nw">${N} − ${r} = ${N - r}</span>.`}); }),
  QD('Un pourcentage de quoi ?', 'tout', S => { const [A, a, B, b, pq] = c12_neuf('quoi', [[['une tablette', 200], 10, ['une trousse', 10], 50, '10 % de 200 € : 20 €. 50 % de 10 € : 5 €.'], [['un manteau', 80], 50, ['un tee-shirt', 20], 50, 'La moitié de 80 € : 40 €. La moitié de 20 € : 10 €.'], [['des rollers', 60], 10, ['une gourde', 20], 50, '10 % de 60 € : 6 €. 50 % de 20 € : 10 €.'], [['un livre', 20], 25, ['une montre', 100], 25, 'Un quart de 20 € : 5 €. Un quart de 100 € : 25 €.']]), va = A[1]*a/100, vb = B[1]*b/100, m = Math.max(A[1], B[1]), nu = t => Maj(t.replace(/^une? |^des /, '')); let U, V;
    return qcm(S, {q:`−${a} % sur ${A[0]} à ${A[1]} €. −${b} % sur ${B[0]} à ${B[1]} €. Où enlève-t-on le plus d’euros ?`, opts:[{h:nu(A[0]), v:va > vb ? 'b' : 'x'}, {h:nu(B[0]), v:va > vb ? 'x' : 'b'}, {h:'Pareil', v:'p'}], fixe:true, bon:'b', garde:true, avant:() => { c12_seul(S); cadre(S, 10, 262); U = c12_bande(S, {y:62, h:54, w:300*A[1]/m, gauche:true, haut:`${nu(A[0])} : ${A[1]} €`}); V = c12_bande(S, {y:176, h:54, w:300*B[1]/m, gauche:true, haut:`${nu(B[0])} : ${B[1]} €`}); },
      apres:() => [[U, a, va], [V, b, vb]].forEach(([D, q, r]) => { D.n = 100/q; D.pris = 1; D.draw(); D.g.append(tx(320, D.F.o.y - 20, `en moins : ${r} €`, 'etiq fh dr', 17)); }), pq}); }),
  QD('Comparer une fraction, une virgule, un pourcentage', 6, S => { const [g, gv, pt, pv] = c12_neuf('duel', [[[1, 2], 50, '45 %', 45], ['35 %', 35, [1, 4], 25], ['0,8', 80, '72 %', 72], [[3, 4], 75, '70 %', 70], ['30 %', 30, [1, 5], 20], ['55 %', 55, '0,5', 50], ['15 %', 15, [1, 10], 10]]), ORD = shuffle([0, 1]), H = x => Array.isArray(x) ? fr(x[0], x[1]) : x, L = (x, v) => [v, Array.isArray(x) ? x : /%/.test(x) ? x : `${x} = ${v} %`];
    return qcm(S, {q:'Le plus grand ?', opts:[{h:H(g), v:'b'}, {h:H(pt), v:'x'}], avant:() => { c12_seul(S); S.svg.append(tx(170, 154, 'ou', 'etiq doux', 22)); ORD.forEach((k, i) => { const x = [g, pt][k], X = 82 + 176*i; S.svg.append(Array.isArray(x) ? fsvg(X, 140, x[0], x[1], 46) : tx(X, 160, x, 'etiq', 46)); }); }, apres:() => { c12_deux(S, ORD.map(k => k ? L(pt, pv) : L(g, gv))); }, pq:'D’abord, la même écriture. ' + ORD.map((k, i) => { const x = k ? pt : g, v = k ? pv : gv; return `${i ? 'À droite' : 'À gauche'} : ${typeof x === 'string' && /%/.test(x) ? '' : H(x) + ' = '}${v} %.`; }).join(' ')}); }),
  QD('Une note en pourcentage', 'note', S => { const [k, n, pc, f, pq, g] = c12_neuf('note', [[5, 20, 25, 5, '20 points, c’est 4 paquets de 5. 5 points : un paquet sur 4, un quart. 25 %.', 50], [6, 10, 60, 6, 'Un point sur 10, c’est 10 %. 6 points : 60 %.'], [9, 10, 90, 9, 'Un point sur 10, c’est 10 %. 9 points : 90 %.'], [7, 10, 70, 7, 'Un point sur 10, c’est 10 %. 7 points : 70 %.']]);
    return qcm(S, {q:`Tu as ${k} sur ${n} au contrôle. En pourcentage…`, opts:[pc, f, g || k + n].map(x => x + ' %'), avant:() => c12_gros(S, [k, n]), apres:() => { cadre(S, 50, 226); const F = barre({x:20, y:92, w:300, h:64, n}); F.parts.forEach((q, i) => prendre(q, i < k)); S.svg.append(F.g); if(n === 20) [1, 2, 3].forEach(i => S.svg.append(s('line', {x1:20 + 75*i, y1:84, x2:20 + 75*i, y2:164, class:'c12sep'}))); S.svg.append(tx(170, 196, `${k} points sur ${n} : ${pc} %`, 'etiq', 18)); }, pq}); })
];

