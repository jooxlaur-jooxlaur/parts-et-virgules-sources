const C5 = [
  /* 1. Le besoin. La règle entière, depuis 0 : la pointe du crayon tombe entre deux nombres. Le morceau grossit sous ses yeux. Il compte lui-même les petites parts. */
  sc([p('u', 'Centimètres entiers', 1, 12, 7), p('d', 'Dixièmes en plus', 1, 9, 4)], async (S, v) => { c05_seul(S); const {u, d} = v, bout = u + d/10, max = Math.max(10, u + 2), zr = max > 10 ? 13 : 16;
    const pose = () => { const sv = S.svg, haut = s('g'), bas = s('g'); sv.append(haut, bas); sv.classList.add('stable'); cadre(S, 4, 244); return {haut, bas}; };
    const grande = (G, y, mot) => { G.textContent = ''; const R = c05_regle({de:0, a:max, x0:20, w:300, y, h:44, bout, ch:20, z:zr}); G.append(R.g); if(mot) G.append(tx(14, y + 62, 'cm : centimètres', 'etiq doux g', 14)); return R; };
    const loupe = (G, R) => G.append(s('rect', {x:R.px(u) - 3, y:8, width:R.px(u + 1) - R.px(u) + 6, height:86, rx:6, class:'c05loupe'}));
    let D = pose(), R0 = grande(D.haut, 100, true);
    await quest(S, {q:'Un crayon sur une règle. On mesure depuis le 0, jusqu’à la pointe. Le crayon mesure…', opts:[`${u} cm`, `${u + 1} cm`, `Entre ${u} et ${u + 1}`], bon:`Entre ${u} et ${u + 1}`,
      apres:async () => { for(const y of [82, 64, 46]){ await S.wait(140); R0 = grande(D.haut, y); } loupe(D.haut, R0); const x1 = R0.px(u), x2 = R0.px(u + 1);
        for(let k = 0; k <= 5; k++){ await S.wait(k ? 330 : 200); const w = 30 + 54*k, cx = (x1 + x2)/2 + (170 - (x1 + x2)/2)*k/5, x0 = cx - w/2; D.bas.textContent = '';
          const Z = c05_regle({de:u, a:u + 1, x0, w, y:150, h:60, bout, ch:10 + 2.4*k, z:11 + 1.4*k, sous:true}); D.bas.append(s('path', {d:`M${x1 - 3},94 L${x0 - 8},150 M${x2 + 3},94 L${x0 + w + 8},150`, class:'c05fil'}), Z.g); } },
      oui:`La pointe dépasse le ${u}. Elle n’arrive pas au ${u + 1}. Regarde en bas : le morceau entre ${u} et ${u + 1}, en plus gros.`,
      non:r => r === `${u} cm` ? `Pas ${u} : la pointe dépasse le trait du ${u}. Regarde en bas : le morceau entre ${u} et ${u + 1}, en plus gros.` : `Pas ${u + 1} : la pointe n’arrive pas au trait du ${u + 1}. Regarde en bas : le morceau entre ${u} et ${u + 1}, en plus gros.`});
    c05_vide(S); D = pose(); R0 = grande(D.haut, 46); loupe(D.haut, R0); const Z = c05_zoom(D.bas, u, bout, 150); D.bas.prepend(s('path', {d:`M${R0.px(u) - 3},94 L12,150 M${R0.px(u + 1) + 3},94 L328,150`, class:'c05fil'})); S.svg.classList.add('touche'); let k = 0, libre = true;
    Z.cells.forEach(part => part.addEventListener('click', () => { if(!libre) return; k += part.classList.contains('pris') ? -1 : 1; k = Math.max(0, Math.min(10, k)); Z.compte(k); }));
    const A = {ok:() => k === d, gagne(){ k = d; Z.compte(k); }, rate(){ k = d < 9 ? d + 1 : d - 1; Z.compte(k); }, hasard(){ k = Math.floor(Math.random()*11); Z.compte(k); }, fige(){ libre = false; }}; S.at = A;
    await essaie(S, A, {but:`Entre ${u} et ${u + 1}, il y a des petites parts. Touche-les une par une, du ${u} jusqu’à la pointe. Compte.`,
      nomme:() => `Tu as touché ${c05_pp(k)}. ${k < d ? 'La pointe est plus loin.' : 'Tu as dépassé la pointe.'}`, indice:`Touche la première petite part, juste après le ${u}. Puis la suivante. Arrête-toi au trait pointillé.`, montre:`${c05_pp(d)}, du ${u} jusqu’à la pointe.`});
    Z.compte(d, true); S.note(`Oui. ${c05_pp(d)} jusqu’à la pointe. Et entre ${u} et ${u + 1}, il y en a 10 en tout.`); await S.suite();
    S.ask('Quand on coupe en 10, chaque part s’appelle <b>un dixième</b>.'); S.note(`Le crayon mesure ${u} cm et ${plu(d, 'dixième')} de centimètre. Dans ce chapitre : comment l’écrire avec un seul nombre.`); await S.suite(); }),

  /* 2. Une tablette entière = 1 unité. Il la coupe lui-même en 10. Il prend UNE part : un dixième. Il remplit les deux cases, la virgule vient se poser entre elles. */
  sc([], async S => { c05_seul(S); const sv = S.svg; sv.classList.add('stable'); cadre(S, 26, 138); const F = barre({x:20, y:44, w:300, h:76}); sv.append(F.g);
    S.ask('Voici 1 tablette entière. Une chose entière, on l’appelle <b>1 unité</b>.'); await S.suite();
    const c = S.compteur({min:1, max:12, val:1, mot:'parts', on:n => F.coupe(n)}), A = {ok:() => c.val === 10, gagne(){ c.set(10); }, rate(){ c.set(9); }, hasard(){ c.set(1 + Math.floor(Math.random()*12)); }, fige(){ c.bloque(true); }}; S.at = A;
    await essaie(S, A, {but:'Sur la règle : 10 petites parts entre deux nombres. Fais pareil : coupe la tablette en 10 parts égales.', nomme:() => `Là, il y a ${plu(c.val, 'part')}. J’en veux 10.`, indice:'Appuie sur +, et compte les parts : 2, 3, 4… jusqu’à 10.', montre:'10 parts égales.'});
    $('outils').textContent = ''; S.ask('10 parts égales. Touche une part pour la prendre.'); await touchePour(S, [F], 1);
    S.ask('1 part sur 10 : c’est <b>un dixième</b>.'); S.note(`Tu sais déjà l’écrire : ${frp(1, 10, '.')} En bas : coupé en 10. En haut : 1 part prise.`); await S.suite(); $('note').textContent = ''; $('note').className = ''; cadre(S, 26, 244);
    const T = c05_cases(S, {y:176, noms:['tablettes entières', 'dixièmes']}).set(null, null);
    await quest(S, {q:'Deux cases à remplir. D’abord celle de gauche : combien de tablettes entières sont orange ?', opts:['0', '1', '10'], bon:'0', apres:() => T.set(0),
      oui:'Aucune tablette entière n’est orange. Dans la case de gauche : 0.', non:r => r === '1' ? 'Il y a bien 1 tablette. Mais elle n’est pas orange en entier : une seule petite part. Aucune tablette entière orange : 0.' : '10, c’est le nombre de parts. Aucune tablette entière n’est orange : 0.'});
    await quest(S, {q:'La case de droite : combien de dixièmes sont orange ?', opts:['1', '10', '0'], bon:'1', apres:() => T.set(0, 1),
      oui:'1 petite part orange : 1 dixième. Dans la case de droite : 1.', non:r => r === '10' ? '10, ce sont toutes les parts. Une seule est orange : 1 dixième.' : 'Regarde la tablette : une part est orange. 1 dixième.'});
    S.ask('Deux cases, deux chiffres. Entre les deux, on pose une virgule.'); await S.bouton('Poser la virgule');
    for(const dy of [-44, -30, -15, 0]){ T.virgule(true, dy); await S.wait(130); } $('vif').className = 'gros'; S.vif(`0,${dx(1)}`);
    S.ask('Ça s’écrit 0,1. On lit : « zéro virgule un ».'); S.note('Le 0 : aucune tablette entière. La virgule : elle sépare les entières et les morceaux. Le 1 : un dixième.'); await S.suite();
    S.ask(`${fr(1, 10)} et 0,1 : deux écritures, la même petite part.`); S.note('Pourquoi une deuxième écriture ? Avec la virgule, tout tient sur une seule ligne. On écrit comme ça les mesures, les bouteilles, les prix.'); await S.suite(); }),

  /* Il compte de dixième en dixième, une part à la fois : 0,2 · 0,3 … 0,9. Le tableau suit. Puis il prend 0,7 sans le tableau. */
  sc([p('k2', 'Dixièmes à prendre, cases vides', 2, 8, 7)], async (S, v) => { c05_seul(S); const k2 = v.k2, sv = S.svg; sv.classList.add('stable', 'touche'); cadre(S, 26, 244);
    const F = barre({x:20, y:44, w:300, h:76, n:10}); sv.append(F.g); const T = c05_cases(S, {y:176, noms:['tablettes entières', 'dixièmes']}).virgule(true); let k = 1; $('vif').className = 'gros';
    const maj = () => { F.parts.forEach((part, i) => prendre(part, i < k)); T.set(0, k); S.vif(`0,${dx(k)}`); }; maj();
    S.ask('Tu as 1 dixième : 0,1. Ajoute un dixième : touche une part marron.');
    await new Promise(res => { F.touche = part => { if(part.classList.contains('pris')) return; k++; maj(); if(k === 9){ F.touche = null; res(); } else S.ask(`${k} dixièmes : 0,${k}. On lit : « zéro virgule ${NB[k]} ». Encore un.`); }; });
    S.ask('9 dixièmes : 0,9. On lit : « zéro virgule neuf ».'); S.note('Tu as compté de dixième en dixième, de 0,1 à 0,9. Le chiffre après la virgule a suivi : il compte les dixièmes.'); await S.suite();
    c05_vide(S); S.svg.classList.add('stable', 'touche'); cadre(S, 26, 244); const G = barre({x:20, y:44, w:300, h:76, n:10}); S.svg.append(G.g); const T2 = c05_cases(S, {y:176, noms:['tablettes entières', 'dixièmes']}).virgule(true).set(null, null); let libre = true;
    G.touche = part => { if(libre) prendre(part, !part.classList.contains('pris')); }; const n = () => compte(G), pose = x => G.parts.forEach((part, i) => prendre(part, i < x));
    const A = {ok:() => n() === k2, gagne(){ pose(k2); }, rate(){ pose(k2 - 1); }, hasard(){ pose(Math.floor(Math.random()*11)); }, fige(){ libre = false; }}; S.at = A;
    await essaie(S, A, {but:`Touche les parts pour prendre 0,${k2}. Les cases se rempliront après.`, nomme:() => n() === 10 ? `Là, tu as les 10 dixièmes : toute la tablette. Je veux 0,${k2}.` : `Là, tu as ${plu(n(), 'dixième')} : ${dec(n())}. Je veux 0,${k2}.`, indice:`0,${k2} : 0 tablette entière, ${k2} dixièmes. Prends ${k2} parts.`, montre:`0,${k2} : ${k2} parts sur 10.`});
    T2.set(0, k2); S.vif(`${fr(k2, 10)} = 0,${dx(k2)}`); S.note(`Oui. 0,${k2}, c’est ${k2} dixièmes. On lit : « zéro virgule ${NB[k2]} ».`); await S.suite(); }, undefined, 'compte'),

  /* LE passage : après 0,9. Il parie, il touche la 10e part, la case déborde, il échange : 10 dixièmes contre 1 unité. */
  sc([], async S => { c05_seul(S); const sv = S.svg; sv.classList.add('stable', 'touche'); cadre(S, 26, 244);
    const M = unites({forme:'barre', U:1, n:10, box:{x:20, y:42, w:300, h:80}}); sv.append(M.g); M.colorie(9); const T = c05_cases(S, {y:176, noms:['tablettes entières', 'dixièmes']}).virgule(true).set(0, 9); $('vif').className = 'gros'; S.vif(`0,${dx(9)}`);
    const P = await c05_pari(S, 'Tu es à 0,9. Tu ajoutes encore un dixième. Ça fera…', [{h:'1', v:'b'}, {h:'0,10', v:'x1'}, {h:'1,9', v:'x2'}]);
    S.ask(`Ton pari : ${P.h}. Vérifie : touche la dernière part marron.`); await new Promise(res => { M.touche = part => { if(part.classList.contains('pris')) return; M.touche = null; res(); }; });
    M.colorie(10); T.set(0, 10).trop(true); S.vif('10 dixièmes'); S.ask('10 dixièmes. Mais une case ne garde qu’un seul chiffre : 10, ça ne rentre pas.'); S.note('Regarde la tablette : elle est orange en entier. 10 dixièmes, c’est 1 tablette entière.', false, true); await S.bouton('Échanger : 10 dixièmes contre 1 entière');
    $('note').textContent = ''; $('note').className = ''; M.coupe(1); M.colorie(1); await S.wait(450);
    const vol = s('rect', {x:140, y:70, width:60, height:20, rx:5, class:'c05vol'}); sv.append(vol); T.set(0, 0).trop(false);
    for(let i = 1; i <= 4; i++){ await S.wait(130); vol.setAttribute('x', 140 + (T.xu - 30 - 140)*i/4); vol.setAttribute('y', 70 + (T.y + 17 - 70)*i/4); } await S.wait(200); vol.remove(); T.set(1, 0); S.vif(`1,${dx(0)}`);
    S.ask('10 dixièmes = 1 unité. Ça s’écrit 1,0. Ou tout simplement 1.');
    S.note(P.v === 'b' ? 'Oui. Les 10 dixièmes font 1 tablette entière. Elle passe à gauche de la virgule. Après 0,9 vient 1.'
      : P.v === 'x1' ? 'Regarde. 0,10 voudrait dire : aucune tablette entière. Mais la tablette entière est orange ! Les 10 dixièmes font 1 unité : elle passe à gauche de la virgule. Après 0,9 vient 1.'
      : 'Regarde. 1,9, ce serait 1 tablette entière et encore 9 dixièmes. Ici : 1 tablette entière, et rien de plus. Après 0,9 vient 1.', P.v !== 'b'); await S.suite(); }, undefined, 'echange'),

  /* Pourquoi 10 ? Parce que nos nombres marchent déjà par paquets de 10. Et deux mots à ne pas mélanger : dizaine, dixième. */
  sc([], async S => { c05_seul(S); const sv = S.svg; sv.classList.add('stable'); cadre(S, 30, 226);
    const F = B1(S, 10, 10, 92); sv.append(tx(170, 72, '10 dixièmes', 'etiq fh', 19), tx(170, 204, '= 1 unité', 'etiq', 19));
    S.ask('Tu viens de le faire : 10 dixièmes font 1 unité.'); S.note('On échange 10 petits contre 1 grand.'); await S.suite();
    c05_vide(S); S.svg.classList.add('stable'); cadre(S, 14, 250);
    for(let i = 0; i < 10; i++){ const B = barre({x:24 + (i % 2)*152, y:26 + Math.floor(i/2)*38, w:140, h:30, n:1}); prendre(B.parts[0], true); S.svg.append(B.g); } S.svg.append(tx(170, 238, '10 tablettes entières = 1 dizaine', 'etiq', 18));
    S.ask('Avec les nombres entiers, c’est pareil. 10 tablettes entières font un paquet : <b>1 dizaine</b>.'); S.note('Nos nombres marchent par paquets de 10. Avec la virgule, on continue vers les petits. C’est pour ça qu’on coupe en 10 : pas en 4, pas en 8.'); await S.suite();
    c05_vide(S); S.svg.classList.add('stable'); cadre(S, 22, 226); const noms = s('g');
    const pt = barre({x:14, y:44, w:150, h:40, n:10}); prendre(pt.parts[0], true); const un = barre({x:14, y:132, w:150, h:40, n:1}); prendre(un.parts[0], true); S.svg.append(pt.g, un.g, noms);
    for(let i = 0; i < 10; i++){ const B = barre({x:192 + (i % 2)*70, y:40 + Math.floor(i/2)*30, w:64, h:24, n:1}); prendre(B.parts[0], true); S.svg.append(B.g); }
    const OPT = [{h:'La petite part orange', v:'pt'}, {h:'La tablette entière', v:'un'}, {h:'Le paquet de 10 tablettes', v:'paq'}], lab = (x, y, t) => noms.append(tx(x, y, t, 'etiq', 16));
    await quest(S, {q:'Dizaine, dixième : deux mots qui se ressemblent. Un dixième, c’est…', opts:OPT, bon:'pt', fixe:true, apres:() => lab(89, 106, 'un dixième'),
      oui:'Un dixième : 1 tablette coupée en 10, 1 seule part. C’est petit.', non:r => r === 'paq' ? 'Ça, c’est une dizaine : 10 tablettes entières. Un dixième, c’est la petite part : 1 tablette coupée en 10, 1 seule part.' : 'La tablette entière, c’est 1 unité. Un dixième, c’est une seule de ses 10 parts.'});
    await quest(S, {q:'Et une dizaine, c’est…', opts:OPT, bon:'paq', fixe:true, apres:() => { lab(89, 194, 'une unité'); lab(259, 212, 'une dizaine'); },
      oui:'Une dizaine : 10 tablettes entières. C’est gros. Un dixième : une petite part. Ne les mélange pas.', non:r => r === 'pt' ? 'La petite part, c’est un dixième. Une dizaine, c’est le gros paquet : 10 tablettes entières.' : 'Une seule tablette, c’est 1 unité. Une dizaine, c’est 10 tablettes entières.'}); }, undefined, 'dizaine'),

  /* 3. Lire, quatre fois de suite. Chaque mauvaise réponse est dessinée : « 4,0, ce serait 4 tablettes entières », « 0,6, ce sont les parts marron ». */
  sc([p('k', 'Parts orange (sur 10)', 2, 8, 4)], async (S, v) => { c05_seul(S); const ks = [v.k, 9, 10, 1];
    for(let t = 0; t < ks.length; t++){ if(t) c05_vide(S); const k = ks[t], F = B1(S, k, 10, 40); S.svg.classList.add('stable'); cadre(S, 24, 136);
      const opts = k === 10 ? [{h:'1,0', v:'b'}, {h:'10,0', v:'x1'}, {h:'0,10', v:'x4'}] : [{h:dec(k), v:'b'}, {h:k + ',0', v:'x1'}, k === 5 ? {h:dec(k + 1), v:'x3'} : {h:dec(10 - k), v:'x2'}];
      await quest(S, {q:t ? 'Et là ? La partie orange, c’est…' : 'La partie orange de la tablette, c’est…', opts, apres:(ok, r) => { numerote(S, F); c05_idee(S, k, r); $('vif').className = 'gros'; S.vif(k === 10 ? `1,${dx(0)}` : `0,${dx(k)}`); },
        oui:k === 10 ? 'Toute la tablette est orange : 10 dixièmes, c’est 1 unité. 1,0. Ou tout simplement 1.' : `${plu(k, 'part')} orange sur 10 : ${plu(k, 'dixième')}. Aucune tablette entière : 0 avant la virgule.`,
        non:r => r === 'x1' ? (k === 10 ? '10,0, ce serait 10 tablettes entières : une dizaine. Ici, une seule tablette : 1,0.' : `${k},0, ce serait ${c05_te(k)} : regarde en bas. Ici, aucune tablette entière n’est orange. ${plu(k, 'dixième')} : 0,${k}.`)
          : r === 'x2' ? `0,${10 - k}, ${k === 9 ? 'c’est la part marron' : 'ce sont les parts marron'}. On cherche les parts orange : il y en a ${k}. 0,${k}.`
          : r === 'x4' ? '10 dixièmes, oui. Mais 10 dixièmes font 1 tablette entière : on échange. 1 unité, 0 dixième : 1,0.' : `Compte encore les parts orange : il y en a ${k}. 0,${k}.`}); } }),

  /* Au-delà de 1 : il continue à compter, sur une 2e tablette. 1,1 · 1,2 · 1,3. Puis il compte tout : 13 dixièmes. */
  sc([], async S => { c05_seul(S); const sv = S.svg; sv.classList.add('stable', 'touche'); cadre(S, 0, 262);
    const M = unites({forme:'barre', U:2, n:10, box:{x:20, y:6, w:300, h:160}}); sv.append(M.g); const T = c05_cases(S, {y:198, noms:['tablettes entières', 'dixièmes']}).virgule(true), num = s('g'); sv.append(num); let k = 10; $('vif').className = 'gros';
    const maj = () => { M.colorie(k); T.set(1, k - 10); S.vif(`1,${dx(k - 10)}`); }; maj();
    S.ask('Tu as 1 tablette entière : 1,0. Il t’en faut plus. Touche une part de la tablette 2.');
    await new Promise(res => { M.touche = part => { if(part.classList.contains('pris')) return; k++; maj(); if(k === 13){ M.touche = null; res(); } else S.ask(`1,${k - 10} : 1 tablette entière et ${plu(k - 10, 'dixième')}. On lit : « un virgule ${NB[k - 10]} ». Encore un.`); }; });
    S.ask('1,3 : 1 tablette entière et 3 dixièmes. On lit : « un virgule trois ».'); await S.suite();
    await quest(S, {q:'Compte toutes les parts orange. Combien de dixièmes en tout ?', opts:[{h:'13', v:'b'}, {h:'3', v:'x1'}, {h:'4', v:'x2'}], apres:() => M.parts.forEach((part, i) => { if(i < 13) num.append(tx(part.cx, part.cy + 5, i + 1, 'numero', 14)); }),
      oui:'10 dans la tablette 1. Et 3 dans la tablette 2. 13 dixièmes.', non:r => r === 'x1' ? '3, c’est seulement la tablette 2. La tablette 1 est orange aussi : 10 dixièmes. 10 et 3 : 13.' : 'Une tablette entière, ce n’est pas 1 dixième : c’est 10 dixièmes. 10 et 3 : 13.'});
    $('vif').className = ''; S.vif(`${fr(13, 10)} = 1,${dx(3)}`); S.ask(`13 dixièmes, ça s’écrit ${frp(13, 10, '.')} Et aussi 1,3.`); S.note(`Les 10 premiers dixièmes font 1 unité. Il en reste 3. Comme ${fr(5, 4)} de pizza : 1 pizza entière et ${frp(1, 4, '.')}`); await S.suite(); }, undefined, 'plus1'),

  /* Il écrit lui-même un nombre plus grand que 1 dans les deux cases, à partir du dessin. Puis il le compte en dixièmes. */
  sc([p('n', 'Dixièmes orange', 11, 29, 17)], async (S, v) => { for(const [t, n] of [v.n, 26, 3].entries()){ if(t) c05_vide(S); else c05_seul(S); const U = Math.floor(n/10), D = n % 10, sv = S.svg, ht = U > 1 ? 178 : U ? 160 : 80; sv.classList.add('stable'); cadre(S, 0, ht + 98 + (U ? 4 : 0));
    const M = unites({forme:'barre', U:U + 1, n:10, box:{x:20, y:6, w:300, h:ht}}); M.colorie(n); sv.append(M.g); const T = c05_cases(S, {y:ht + 34 + (U ? 4 : 0) - (U > 1 ? 4 : 0), noms:['tablettes entières', 'dixièmes']}).virgule(true), num = s('g'); sv.append(num); let u = 0, d = 0; $('outils').classList.add('deux');
    const cu = S.compteur({id:'U', min:0, max:9, val:0, mot:'entières', on:x => { u = x; T.set(u, d); }}), cd = S.compteur({min:0, max:9, val:0, mot:'dixièmes', on:x => { d = x; T.set(u, d); }});
    const A = {ok:() => u === U && d === D, gagne(){ cu.set(U); cd.set(D); }, rate(){ if(U !== D){ cu.set(D); cd.set(U); } else { cu.set(0); cd.set(D); } }, hasard(){ cu.set(Math.floor(Math.random()*10)); cd.set(Math.floor(Math.random()*10)); }, fige(){ cu.bloque(true); cd.bloque(true); }}; S.at = A;
    await essaie(S, A, {but:['À toi d’écrire ce nombre. Remplis les deux cases avec les boutons.', 'Un autre dessin. Écris ce nombre.', 'Encore un. Écris ce nombre.'][t],
      nomme:() => u === D && d === U && U !== D ? `Tu as écrit ${u},${d} : c’est inversé. À gauche : les tablettes entières.` : `Tu as écrit ${u},${d} : ${c05_te(u)} et ${plu(d, 'dixième')}. Compare avec le dessin.`,
      indice:!U ? 'Aucune tablette toute orange : 0 à gauche. À droite : compte les parts orange.' : t ? 'À gauche : les tablettes toutes orange. À droite : les parts de la dernière.' : 'À gauche : compte les tablettes toutes orange. À droite : compte les parts orange de la dernière tablette.', montre:`${Maj(c05_te(U))}, et ${plu(D, 'dixième')} : ${U},${D}.`});
    $('outils').textContent = ''; $('outils').className = ''; $('vif').className = 'gros'; S.vif(`${U},${dx(D)}`); S.note(`Oui. ${U ? Maj(c05_te(U)) : '0 tablette entière'} et ${plu(D, 'dixième')}` + (t ? '.' : ` : ${U},${D}. On lit : « ${NB[U]} virgule ${NB[D]} ».`)); await S.suite(); $('note').textContent = ''; $('note').className = ''; if(t) continue;
    const dizaines = Array.from({length:U}, (_, i) => 10*(i + 1)).join(', '), faux = trois(String(n), String(D), String(U + D), String(D + 1));
    await quest(S, {q:`${U},${D} : combien de dixièmes en tout ?`, opts:[{h:faux[0], v:'b'}, {h:faux[1], v:'xd'}, {h:faux[2], v:'xs'}], apres:() => M.parts.forEach((part, i) => { if(i < n) num.append(tx(part.cx, part.cy + 5, i + 1, 'numero', U > 1 ? 11 : 14)); }),
      oui:`Chaque tablette entière : 10 dixièmes. ${dizaines}, et encore ${D} : ${n} dixièmes. ${U},${D}, c’est ${frp(n, 10, '.')}`,
      non:r => r === 'xd' ? `${D}, ce sont seulement les dixièmes après la virgule. ${U > 1 ? 'Les tablettes entières comptent' : 'La tablette entière compte'} aussi : ${dizaines}. En tout : ${n} dixièmes.` : `Une tablette entière, ce n’est pas 1 dixième : c’est 10 dixièmes. ${dizaines}, et encore ${D} : ${n} dixièmes.`}); } },
    v => { if(v.n % 10 === 0) v.n++; }, 'ecris'),

  /* Le chemin inverse : de la fraction vers la virgule. 14/10 rempli avec lui, puis 23/10 tout seul. */
  sc([], async S => { c05_seul(S); const pose = (U, y0, h0) => { const sv = S.svg; sv.classList.add('stable'); cadre(S, 0, U > 2 ? 276 : 262); const M = unites({forme:'barre', U, n:10, box:{x:20, y:6, w:300, h:h0}}); sv.append(M.g); return [M, c05_cases(S, {y:y0, noms:['tablettes entières', 'dixièmes']}).virgule(true).set(null, null)]; };
    let [M, T] = pose(2, 198, 160);
    await quest(S, {q:`Tu as ${fr(14, 10)} : 14 dixièmes à ranger. Combien de tablettes entières vas-tu remplir ?`, opts:[{h:'1', v:'b'}, {h:'4', v:'x1'}, {h:'14', v:'x2'}], apres:async () => { for(let k = 1; k <= 10; k++){ M.colorie(k); await S.wait(160); } T.set(1); },
      oui:'10 dixièmes remplissent 1 tablette.', non:r => r === 'x1' ? '10 dixièmes remplissent 1 tablette. Le 4, ce sera les dixièmes qui restent.' : '14, c’est le nombre de petites parts. 10 petites parts remplissent 1 tablette.'});
    await quest(S, {q:'10 dixièmes sont rangés. Sur 14, combien en reste-t-il ?', opts:[{h:'4', v:'b'}, {h:'14', v:'x1'}, {h:'10', v:'x2'}], apres:async () => { for(let k = 11; k <= 14; k++){ M.colorie(k); await S.wait(300); } T.set(1, 4); },
      oui:'11, 12, 13, 14 : il en restait 4.', non:r => r === 'x1' ? '14, c’est tout. 10 sont déjà dans la tablette 1. 11, 12, 13, 14 : il en restait 4.' : '10, ce sont ceux de la tablette 1. Après 10 : 11, 12, 13, 14. Il en restait 4.'});
    S.ask(`${fr(14, 10)} = 1,4`); S.note('1 tablette entière et 4 dixièmes.'); await S.suite();
    c05_vide(S); [M, T] = pose(3, 212, 178); let u = 0, d = 0; T.set(0, 0); $('outils').classList.add('deux');
    const cu = S.compteur({id:'U', min:0, max:9, val:0, mot:'entières', on:x => { u = x; T.set(u, d); }}), cd = S.compteur({min:0, max:9, val:0, mot:'dixièmes', on:x => { d = x; T.set(u, d); }});
    const A = {ok:() => u === 2 && d === 3, gagne(){ cu.set(2); cd.set(3); }, rate(){ cu.set(3); cd.set(2); }, hasard(){ cu.set(Math.floor(Math.random()*10)); cd.set(Math.floor(Math.random()*10)); }, fige(){ cu.bloque(true); cd.bloque(true); }}; S.at = A;
    await essaie(S, A, {but:`Écris ${fr(23, 10)} avec une virgule.`, nomme:() => `${u},${d}, c’est ${plu(10*u + d, 'dixième')}. Il en faut 23.`, indice:'10 dixièmes remplissent 1 tablette. 20 dixièmes en remplissent 2. Combien en reste-t-il ?', montre:'20 dixièmes : 2 tablettes entières. Il en reste 3. 2,3.'});
    $('outils').textContent = ''; $('outils').className = ''; for(const k of [10, 20, 23]){ M.colorie(k); await S.wait(450); }
    S.ask(`${fr(23, 10)} = 2,3`); S.note('Oui. 2 tablettes entières et 3 dixièmes.'); await S.suite(); }, undefined, 'versvirgule'),

  /* 4. Sur la ligne. Les tablettes sont séparées et nommées. Arrêt sur 0,9 → 1 (il parie, il avance d'un pas). Puis 1,3. Puis sans tablettes, sans nombre écrit : des boutons « petit pas » pour viser. */
  sc([pDix('x1', 'Première flèche', 11, 19, 13), pDix('x2', 'Deuxième flèche, sans les tablettes', 11, 29, 25)], async (S, v) => { c05_seul(S); const {x1, x2} = v, d1 = x1 - 10, U2 = Math.floor(x2/10), D2 = x2 % 10; $('vif').className = 'gros';
    let A = c05_ligne(S, {max:2, barre:true, but:10, depart:9, lire:i => `${dec(i)} · ${plu(i, 'dixième')}`}); A.fige();
    const P = await c05_pari(S, 'La ligne des nombres, sous les tablettes. La flèche est à 0,9. Encore un dixième : elle arrivera sur…', [{h:'1', v:'b'}, {h:'0,10', v:'x1'}, {h:'1,9', v:'x2'}]);
    A.boutons(); A.vise(10); await essaie(S, A, {but:`Ton pari : ${P.h}. Vérifie : avance la flèche d’un seul petit pas.`, nomme:() => `Là, c’est ${dec(A.i())}. Un seul petit pas après 0,9.`, indice:'La flèche était sur le 9e petit trait. Touche le bouton de droite, une seule fois.', montre:'Un petit pas après 0,9 : la flèche tombe sur le 1.'});
    S.note(P.v === 'b' ? 'Oui. 10 dixièmes : la tablette 1 est toute orange. Sur la ligne, c’est le 1. 1,0 et 1 : le même endroit.'
      : P.v === 'x1' ? 'Regarde. 0,10 commence par 0 : aucune unité entière. Mais la tablette 1 est toute orange. La flèche est sur le 1.' : 'Regarde. 1,9 est bien plus loin : presque à 2. Un seul petit pas après 0,9 : c’est 1.', P.v !== 'b'); await S.suite(); $('note').textContent = ''; $('note').className = '';
    A.vise(x1); await essaie(S, A, {but:`Continue. Glisse la flèche jusqu’à ${dec(x1)}.`, nomme:() => `Là, c’est ${dec(A.i())}. Je veux ${dec(x1)}.`, indice:`1 unité entière : va d’abord au 1. Puis ${c05_pas(d1)} de plus.`, montre:`Le 1, puis ${c05_pas(d1)}.`});
    S.note(`Oui. 1 unité entière et ${plu(d1, 'dixième')}. En tout : ${x1} dixièmes.` + places(`1,${dx(d1)}`, [['1 unité entière'], [plu(d1, 'dixième'), 'lh']])); await S.suite();
    $('note').textContent = ''; $('note').className = ''; A.vise(20, 19); A.fige(); $('outils').hidden = true;
    await quest(S, {q:'La flèche est à 1,9. Un petit pas de plus : elle arrivera sur…', opts:[{h:'2', v:'b'}, {h:'1,10', v:'x1'}, {h:'2,9', v:'x2'}], apres:async () => { await S.wait(300); A.pose(20); },
      oui:'Comme après 0,9 : 10 dixièmes font 1 unité de plus.', non:r => r === 'x1' ? '1,10 commence par 1. Mais 2 tablettes sont toutes orange : c’est 2.' : '2,9, c’est presque 3. Un seul petit pas après 1,9 : c’est 2.'});
    c05_vide(S); A = c05_ligne(S, {max:Math.max(2, U2 + 1), but:x2, pas:true});
    await essaie(S, A, {but:`Sans les tablettes, sans le nombre écrit. Place ${dec(x2)}.`, nomme:() => `Là, c’est ${dec(A.i())}. Je veux ${dec(x2)}.`, indice:c05_chemin(x2), montre:c05_chemin(x2)});
    A.nomme(dec(x2)); $('outils').textContent = ''; S.note(`Oui. Avant la virgule : les unités entières. Après la virgule : les dixièmes.` + places(`${U2},${dx(D2)}`, [[entieres(U2)], [plu(D2, 'dixième'), 'lh']])); await S.suite(); },
    v => { if(v.x2 % 10 === 0) v.x2++; }),

  /* 5. 0,5 = la moitié. Il prend 0,5 lui-même, il parie, puis il recolle lui-même (le geste du chapitre 3). Le piège « un cinquième » est dessiné à côté. */
  sc([], async S => { c05_seul(S); const sv = S.svg; sv.classList.add('stable', 'touche'); cadre(S, 4, 140); const G = barre({x:20, y:44, w:300, h:76, n:10}), sous = s('g'); sv.append(G.g, sous); let libre = true;
    G.touche = part => { if(libre) prendre(part, !part.classList.contains('pris')); }; const n = () => compte(G), pose = x => G.parts.forEach((part, i) => prendre(part, i < x));
    const A = {ok:() => n() === 5, gagne(){ pose(5); }, rate(){ pose(4); }, hasard(){ pose(Math.floor(Math.random()*11)); }, fige(){ libre = false; pose(5); }}; S.at = A;
    await essaie(S, A, {but:'Une tablette coupée en 10. Prends 0,5 tablette.', nomme:() => `Là, tu as ${plu(n(), 'dixième')} : ${n() === 10 ? '1,0' : dec(n())}. Je veux 0,5.`, indice:'0,5 : 0 tablette entière, 5 dixièmes. Prends 5 parts.', montre:'0,5 : 5 parts sur 10.'});
    await quest(S, {q:'0,5 tablette, c’est…', opts:[{h:'La moitié', v:'b'}, {h:'Un cinquième', v:'x1'}, {h:'5 tablettes', v:'x2'}],
      apres:(ok, r) => { moitie(S, G); if(r === 'x1'){ cadre(S, 4, 252); const C = barre({x:20, y:168, w:300, h:50, n:5}); prendre(C.parts[0], true); sous.append(C.g, tx(170, 240, 'un cinquième : coupé en 5, 1 part', 'etiq doux', 15)); } },
      oui:'5 parts d’un côté, 5 de l’autre : la moitié de la tablette.',
      non:r => r === 'x1' ? 'Un cinquième, c’est couper en 5 et prendre 1 part : regarde en bas. 0,5, c’est couper en 10 et prendre 5 parts : la moitié.' : '5 tablettes entières, ça s’écrirait 5,0 : le 5 avant la virgule. Ici, le 5 est après la virgule : 5 dixièmes. La moitié.'});
    c05_vide(S); $('vif').className = 'gros'; const B = simplifie(S, 5, 10);
    await essaie(S, B, {but:'Vérifie toi-même : recolle les parts. Trouve le nom le plus simple.', nomme:() => `Tu en es à ${frp(B.a(), B.b(), '.')} On peut encore recoller.`, indice:'5 parts orange, 5 parts marron. Recolle-les 5 par 5.', montre:'5 par 5 : il reste 2 grosses parts, dont 1 orange.'});
    $('outils').textContent = ''; S.note(`Oui. <span class="nw">0,5 = ${fr(5, 10)} = ${frp(1, 2, '.')}</span> La moitié.`); await S.suite(); }),

  /* L'idée fausse, de face : « le chiffre après la virgule dit en combien on coupe ». Un cinquième, il le recoupe en dixièmes : 0,2. Pas 0,5. */
  sc([], async S => { c05_seul(S); const F0 = B1(S, 1, 5); S.svg.append(fsvg(170, 40, 1, 5, 26)); S.svg.classList.add('stable'); cadre(S, 8, 210);
    const P = await c05_pari(S, `Voici un cinquième de tablette. Ton pari : avec une virgule, ça s’écrit…`, [{h:'0,2', v:'b'}, {h:'0,5', v:'x1'}, {h:'1,5', v:'x2'}]);
    c05_vide(S); $('vif').className = 'gros'; const A = recoupe(S, 1, 5, {but:2, max:4, lire:k => fr(k, 5*k)});
    await essaie(S, A, {but:`Ton pari : ${P.h}. Vérifie : recoupe la tablette pour avoir 10 parts.`, nomme:() => `Là, la tablette a ${5*A.k()} parts. Il en faut 10.`, indice:'5 parts, et il en faut 10 : coupe chaque part en 2 morceaux.', montre:'Chaque cinquième coupé en 2 : 10 parts. 2 sont orange.'});
    $('outils').textContent = ''; S.vif(`${fr(1, 5)} = ${fr(2, 10)} = 0,${dx(2)}`);
S.ask('La même tablette, recoupée : 2 parts orange sur 10.'); const eg = `<span class="nw">${fr(1, 5)} = ${fr(2, 10)} = 0,2</span>`;
    S.note(P.v === 'b' ? 'Oui. Un cinquième, c’est 2 dixièmes : 0,2.'
      : P.v === 'x1' ? 'Regarde. ' + c05_lignes(eg, 'Le 5 dit en combien on coupe.', 'Il ne compte pas des dixièmes.') : 'Regarde. ' + c05_lignes(eg, '1,5, ce serait plus qu’une tablette entière.'), P.v !== 'b'); await S.suite();
    c05_vide(S); S.svg.append(tx(170, 132, '0,', 'etiq', 80), tx(232, 132, '?', 'etiq fh', 80)); S.svg.classList.add('stable'); cadre(S, 40, 170);
    await quest(S, {q:'Le chiffre juste après la virgule dit…', opts:[{h:'combien de dixièmes on prend', v:'b'}, {h:'en combien on coupe', v:'x1'}, {h:'combien de tablettes entières', v:'x2'}],
      oui:'Avec la virgule, on coupe toujours en 10. Le chiffre compte les parts prises : les dixièmes.', non:r => r === 'x1' ? 'Avec la virgule, on coupe toujours en 10 : pas besoin de le dire. Le chiffre compte les dixièmes pris.' : 'Les tablettes entières sont avant la virgule. Juste après : les dixièmes.'});
    c05_vide(S); const F = B1(S, 0, 10); S.svg.classList.add('stable'); cadre(S, 60, 230);
    await quest(S, {q:'Alors, 0,4 tablette, c’est…', opts:[{h:'4 parts sur 10', v:'b'}, {h:'Un quart', v:'x1'}, {h:'4 tablettes', v:'x2'}], apres:() => { F.parts.forEach((part, i) => prendre(part, i < 4)); numerote(S, F); },
      oui:'Après la virgule : 4 dixièmes. 4 parts, quand on coupe en 10.', non:r => r === 'x1' ? 'Un quart, c’est couper en 4. Avec la virgule, on coupe toujours en 10 : 0,4, c’est 4 dixièmes.' : '4 tablettes entières, ça s’écrirait 4,0. Ici, le 4 est après la virgule : 4 dixièmes.'}); }, undefined, 'cinquieme'),

  /* 6. Comparer. Il parie (rien n'est jugé), il place lui-même les deux nombres sur la ligne, la ligne répond. Puis une 2e paire, vite. */
  sc(['Première question', pDix('x1', 'Premier nombre', 1, 39, 9), pDix('x2', 'Deuxième nombre', 1, 39, 12), 'Deuxième question', pDix('x3', 'Premier nombre', 1, 39, 21), pDix('x4', 'Deuxième nombre', 1, 39, 18)], async (S, v) => { c05_seul(S); const {x1:a, x2:b} = v, g = Math.max(a, b), pt = Math.min(a, b);
    c05_duel(S, a, b); const P = await c05_pari(S, 'Ton pari, sans dessin. Le plus grand ?', [{h:c05_n(a), v:a > b ? 'b' : 'x'}, {h:c05_n(b), v:b > a ? 'b' : 'x'}], {fixe:true});
    c05_vide(S); const A = c05_ligne(S, {max:Math.max(2, Math.ceil(g/10)), but:a, pas:true});
    await essaie(S, A, {but:`Ton pari : ${P.h}. Vérifie sur la ligne. Place ${c05_n(a)}.`, nomme:() => `Là, c’est ${dec(A.i())}. Je veux ${c05_n(a)}.`, indice:c05_chemin(a), montre:c05_chemin(a)});
    A.fixe(c05_n(a)); A.vise(b, 0);
    await essaie(S, A, {but:`Place maintenant ${c05_n(b)}.`, nomme:() => `Là, c’est ${dec(A.i())}. Je veux ${c05_n(b)}.`, indice:c05_chemin(b), montre:c05_chemin(b)});
    A.fixe(c05_n(b)); $('outils').textContent = ''; S.ask(`${c05_n(g)} est plus à droite : c’est le plus grand.`); S.note((P.v === 'b' ? 'Oui. ' : 'Regarde. ') + c05_pourquoi(g, pt, P.v !== 'b'), P.v !== 'b'); await S.suite();
    c05_vide(S); const c = v.x3, e = v.x4, g2 = Math.max(c, e), p2 = Math.min(c, e); c05_duel(S, c, e);
    await quest(S, {q:'Une autre paire. Le plus grand ?', opts:[{h:c05_n(c), v:c > e ? 'b' : 'x'}, {h:c05_n(e), v:e > c ? 'b' : 'x'}], fixe:true, apres:() => { S.svg.textContent = ''; marques(S, {max:Math.max(1, Math.ceil(g2/10)), n:10, pts:[[p2, c05_n(p2)], [g2, c05_n(g2)]]}); },
      oui:c05_pourquoi(g2, p2, false), non:() => c05_pourquoi(g2, p2, true)}); },
    v => { differents(v, 'x1', 'x2', 39); differents(v, 'x3', 'x4', 39); }),

  /* Les deux cas qui manquaient : mêmes unités (on regarde les dixièmes), et un nombre entier contre un nombre à virgule. */
  sc([], async S => { c05_seul(S);
    for(const [a, b, q] of [[23, 27, 'Les mêmes unités entières. Le plus grand ?'], [20, 19, 'Un nombre entier contre un nombre à virgule. Le plus grand ?'], [8, 10, 'Et là ? Le plus grand ?']]){ if(a !== 23) c05_vide(S); const g = Math.max(a, b), pt = Math.min(a, b); c05_duel(S, a, b);
      await quest(S, {q, opts:[{h:c05_n(a), v:a > b ? 'b' : 'x'}, {h:c05_n(b), v:b > a ? 'b' : 'x'}], fixe:true, apres:() => { S.svg.textContent = ''; marques(S, {max:Math.max(1, Math.ceil(g/10)), n:10, pts:[[pt, c05_n(pt)], [g, c05_n(g)]]}); },
        oui:c05_pourquoi(g, pt, false), non:() => c05_pourquoi(g, pt, true)}); }
    c05_vide(S); S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:'Pour comparer deux nombres à virgule, tu regardes d’abord…', opts:[{h:'les unités entières', v:'b'}, {h:'le chiffre après la virgule', v:'x1'}, {h:'le nombre de chiffres', v:'x2'}],
      oui:'D’abord les unités entières. Si elles sont pareilles : les dixièmes.', non:r => r === 'x1' ? 'Les dixièmes sont de petites parts. On regarde d’abord les unités entières. Si elles sont pareilles : les dixièmes.' : '1,9 a deux chiffres, et 2 un seul : pourtant 2 est plus grand. On regarde d’abord les unités entières.'}); }, undefined, 'comparer2'),

  /* 7. Situer entre deux entiers : la virgule ne colle pas deux nombres. Puis : un seul nombre, compté en dixièmes (10, 20, et 5). */
  sc([pDix('x', 'Le nombre', 11, 39, 25)], async (S, v) => { c05_seul(S); const x = v.x, U = Math.floor(x/10), D = x % 10, T3 = trois(`Entre ${U} et ${U + 1}`, `Entre ${D} et ${D + 1}`, `Après ${x}`, `Entre ${x} et ${x + 1}`);
    S.svg.append(tx(170, 170, dec(x), 'etiq', 80));
    await quest(S, {q:`${dec(x)} est…`, opts:[{h:T3[0], v:'b'}, {h:T3[1], v:T3[1].startsWith('Entre ' + D + ' ') ? 'xd' : 'xn'}, {h:T3[2], v:'xn'}], apres:() => { S.svg.textContent = ''; marques(S, {max:U + 1, n:10, pts:[[x, dec(x)]]}); },
      oui:`${Maj(entieres(U))} et ${plu(D, 'dixième')} : plus que ${U}, pas encore ${U + 1}.`,
      non:r => r === 'xd' ? `Le ${D} est après la virgule : ce sont ${plu(D, 'dixième')}, de petites parts. Les unités entières, c’est le ${U}. Donc entre ${U} et ${U + 1}.` : `${x}, ce serait ${x} unités entières : très loin à droite. La virgule sépare : ${entieres(U)}, puis ${plu(D, 'dixième')}. Donc entre ${U} et ${U + 1}.`});
    c05_vide(S); S.svg.classList.add('stable'); cadre(S, 0, 250); const M = unites({forme:'barre', U:U + 1, n:10, box:{x:20, y:6, w:300, h:U > 1 ? 236 : 170}}); M.colorie(x); S.svg.append(M.g);
    const dizaines = Array.from({length:U}, (_, i) => 10*(i + 1)).join(', '), faux = trois(String(x), String(D), String(U + D), String(D + 1));
    await quest(S, {q:`Voici ${dec(x)} en tablettes. Combien de dixièmes en tout ?`, opts:[{h:faux[0], v:'b'}, {h:faux[1], v:'xd'}, {h:faux[2], v:'xs'}],
      apres:() => M.F.forEach((F, u) => { const k = Math.min(10, x - 10*u); if(k > 0) S.svg.append(tx(F.o.x + F.o.w*k/10 - 14, F.o.y + F.o.h/2 + 7, 10*u + k, 'numero', 18)); }),
      oui:`Chaque tablette entière : 10 dixièmes. ${dizaines}, et encore ${D} : ${x} dixièmes. ${dec(x)}, c’est un seul nombre : ${frp(x, 10, '.')}`,
      non:r => r === 'xd' ? `${D}, ce sont seulement les dixièmes après la virgule. Les tablettes entières comptent aussi : ${dizaines}. En tout : ${x} dixièmes.` : `Une tablette entière, ce n’est pas 1 dixième : c’est 10 dixièmes. ${dizaines}, et encore ${D} : ${x} dixièmes.`}); },
    v => { if(v.x % 10 === 0) v.x++; }),

  /* 8. Dans sa vie. La bouteille : de vraies bouteilles. La règle : le millimètre est nommé et montré AVANT la question. */
  sc(['La bouteille', p('L', 'Litres entiers', 1, 2, 1), 'La règle', p('u', 'Centimètres entiers', 1, 12, 7), p('d', 'Millimètres en plus', 1, 9, 4)], async (S, v) => { c05_seul(S); const {L, u, d} = v, lit = plu(L, 'litre');
    { const B = bouteille({cx:170, cy:136, r:96, n:1}); S.svg.append(B.g, tx(170, 178, `${L},5 L`, 'etiq', 26)); }
    await quest(S, {q:`Sur une bouteille, tu lis : ${L},5 L. « L » veut dire litre. ${L},5 L, c’est…`, opts:[{h:lit + ' et demi', v:'b'}, {h:L + '5 litres', v:'x1'}, {h:lit + ' et 5 verres', v:'x2'}],
      apres:() => { S.svg.textContent = ''; c05_bouteilles(S, L === 1 ? [[100, 10, '1 L'], [240, 5, '0,5 L']] : [[62, 10, '1 L'], [170, 10, '1 L'], [278, 5, '0,5 L']], L === 1 ? 96 : 84, false, 25); },
      oui:`${Maj(lit)} ${L > 1 ? 'entiers' : 'entier'}, et 5 dixièmes de litre. 5 dixièmes : la moitié d’un litre.`,
      non:r => r === 'x1' ? `${L}5 litres, ce serait ${L}5 litres entiers. La virgule sépare : ${lit} ${L > 1 ? 'entiers' : 'entier'}, puis 5 dixièmes de litre : la moitié d’un litre.` : `Après la virgule, on ne compte pas des verres : on compte des dixièmes de litre. 5 dixièmes : la moitié d’un litre.`});
    c05_vide(S); S.svg.classList.add('stable'); cadre(S, 96, 262); const g = s('g'); S.svg.append(g); const Z = c05_zoom(g, u, u + d/10, 150); Z.compte(d, true);
    g.append(s('path', {d:`M${Z.px(u) + 32},216 v7 h26 v-7`, class:'c05acc'}), tx(Z.px(u) + 45, 246, '1 mm', 'etiq', 15));
    S.ask(`Ta règle, comme à la première page. Entre ${u} et ${u + 1} : 10 petites parts.`); S.note('Chaque petite part s’appelle <b>1 millimètre</b>. On écrit : mm. 1 millimètre, c’est 1 dixième de centimètre.'); await S.suite(); $('note').textContent = ''; $('note').className = '';
    const O = trois(`${u} cm et ${d} mm`, `${u}${d} cm`, `${d} cm et ${u} mm`, `${u + 1} cm et ${d} mm`);
    await quest(S, {q:`Le crayon mesure ${u},${d} cm. C’est…`, opts:[{h:O[0], v:'b'}, {h:O[1], v:O[1] === `${u}${d} cm` ? 'x1' : 'x2'}, {h:O[2], v:'x2'}],
      oui:`${plu(u, 'centimètre')} ${u > 1 ? 'entiers' : 'entier'}, et ${plu(d, 'dixième')} de centimètre : ${plu(d, 'millimètre')}. Un crayon comme à la première page : tu sais maintenant l’écrire. ${u},${d} cm.`,
      non:r => r === 'x1' ? `${u}${d} cm, ce serait ${u}${d} centimètres entiers : bien plus long que ta règle. La virgule sépare : ${u} cm, puis ${plu(d, 'dixième')} de centimètre.` : `Avant la virgule : les centimètres entiers. Il y en a ${u}. Après : les dixièmes de centimètre, les millimètres. Il y en a ${d}.`}); }),

  /* Deux autres situations (des nombres pas déjà vus), puis la mission loin de l'écran. */
  sc([], async S => { c05_seul(S); c05_bouteilles(S, [[84, 5, '0,5 L', 60], [240, 0, '1 L']], 96); S.svg.classList.add('stable');
    await quest(S, {q:'Une petite bouteille d’eau : 0,5 L. Combien en faut-il pour remplir la grande, de 1 litre ?', opts:[{h:'2', v:'b'}, {h:'5', v:'x1'}, {h:'10', v:'x2'}],
      apres:async () => { for(const k of [5, 10]){ await S.wait(450); c05_verse(S, k); } },
      oui:'0,5 : la moitié d’un litre. 2 moitiés font 1 litre. 5 dixièmes et 5 dixièmes : 10 dixièmes, c’est 1.',
      non:r => r === 'x1' ? 'Le 5 de 0,5, ce sont 5 dixièmes de litre : la moitié. Il faut 2 moitiés pour faire 1 litre.' : '10, c’est le nombre de dixièmes dans 1 litre. Une petite bouteille en apporte 5. 5 et 5 : 10. Il en faut 2.'});
    c05_vide(S); S.svg.append(tx(170, 120, 'Léa : 3,1 mètres', 'etiq', 26), tx(170, 180, 'Tom : 2,8 mètres', 'etiq', 26)); S.svg.classList.add('stable'); cadre(S, 70, 210);
    await quest(S, {q:'Saut en longueur, en mètres. Qui saute le plus loin ?', opts:['Léa', 'Tom', 'Pareil'], bon:'Léa', fixe:true,
      apres:() => { S.svg.textContent = ''; marques(S, {max:4, n:10, pts:[[28, 'Tom 2,8'], [31, 'Léa 3,1']]}); cadre(S, 82, 236); },
      oui:'Léa : 3 mètres entiers, et un peu plus. Tom : 2 mètres entiers seulement. On regarde d’abord les unités entières.',
      non:r => r === 'Tom' ? '8 est plus grand que 1, oui. Mais ce sont des dixièmes de mètre : de petites parts. Léa a 3 mètres entiers. Tom, 2 seulement.' : 'Pas pareil : Léa a 3 mètres entiers. Tom, 2 seulement. On regarde d’abord les unités entières.'});
    c05_vide(S); S.svg.classList.add('stable'); cadre(S, 70, 250); const R = c05_regle({de:0, a:10, x0:20, w:300, y:150, h:54, z:16}); S.svg.append(R.g, s('rect', {x:20, y:112, width:118, height:34, rx:7, class:'c05gomme'}), tx(79, 135, 'ta gomme', 'etiq', 15), s('line', {x1:138, y1:106, x2:138, y2:152, class:'mi'}), tx(170, 232, '… virgule … centimètres', 'etiq doux', 16));
    S.ask('Ta mission, loin de l’écran.'); S.note('Prends ta vraie règle. Mesure ta gomme, depuis le 0. Compte les centimètres entiers, puis les petites parts. Dis le nombre tout haut, avec la virgule.'); await S.suite('C’est noté'); }, undefined, 'vie2')
];

/* ───────── les outils du chapitre 5 (préfixe c05_) ───────── */
/* Les vues liées (carré, tableau…) se taisent sur les pages de la leçon : la leçon dessine elle-même son tableau à deux cases, au moment où l'élève le remplit.
   Pour les rallumer : c05_VUES = true. */
const c05_VUES = false;
const C05_CSS = '.c05c{fill:var(--carte);stroke:var(--encre);stroke-width:2.5}.c05c.di{stroke:var(--haut)}.c05c.trop{stroke-dasharray:7 5;fill:var(--infofond)}'
  + '.c05mm{fill:#fff;fill-opacity:.01;stroke:none;pointer-events:all}.part.pris .c05mm{fill:var(--pris);fill-opacity:.9}'
  + '.c05fil{stroke:var(--doux);stroke-width:1.5;stroke-dasharray:4 4;fill:none}.c05loupe{fill:none;stroke:var(--bas);stroke-width:2.5}'
  + '.ligne .c05gh,.c05gh{fill:#8C93A6;stroke:none}.c05acc{fill:none;stroke:var(--encre);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
  + '.c05vol{fill:var(--pris);stroke:var(--haut);stroke-width:2}.c05gomme{fill:#CFE3F7;stroke:var(--bas);stroke-width:2}.c05pas .rond{font-size:30px;font-weight:700}.c05pas .cval{min-width:96px}';
const c05_css = () => { if(typeof document !== 'undefined' && document.head && !$('c05css')) document.head.append(h('style', {id:'c05css'}, C05_CSS)); };
c05_css();      // dès le chargement : le défi peut être lancé seul, sans passer par la leçon
const c05_seul = S => { c05_css(); if(!c05_VUES){ lie.moi = true; lie.sale(); } };
const c05_vide = S => { S.vide(); c05_seul(S); };
const c05_pp = n => n + (n > 1 ? ' petites parts' : ' petite part');
const c05_pas = n => n + (n > 1 ? ' petits pas' : ' petit pas');
const c05_te = n => n + (n > 1 ? ' tablettes entières' : ' tablette entière');
const c05_n = x => x % 10 ? dec(x) : String(x/10);                      // 12 → « 1,2 » · 20 → « 2 »
const c05_chemin = x => { const U = Math.floor(x/10), D = x % 10; return U ? `${entieres(U)} : va d’abord au ${U}. ` + (D ? `Puis avance de ${c05_pas(D)}.` : 'Pas de dixième en plus : reste là.') : `Moins que 1 : pars du 0. Avance de ${c05_pas(D)}.`; };
/* une idée par ligne, même quand la place manque (des blocs : le moteur ne les recolle pas) */
const c05_lignes = (...L) => L.filter(Boolean).map(x => `<div>${x}</div>`).join(' ');
/* pourquoi g est plus grand que pt (deux nombres comptés en dixièmes). piege : il vient de se tromper, on nomme son idée. */
const c05_pourquoi = (g, pt, piege) => { const Ug = Math.floor(g/10), Up = Math.floor(pt/10), G = c05_n(g), P = c05_n(pt);
  if(Ug === Up) return `Autant d’unités entières : ${Ug} et ${Up}. <b>Alors on regarde les dixièmes</b> : ${g % 10}, c’est plus que ${pt % 10}.`;
const dg = g % 10, dp = pt % 10;
  return c05_lignes('<b>D’abord les unités entières.</b>', (!dg && dp ? `Le nombre ${G}, c’est ${G},0` : G) + ` : ${entieres(Ug)}.`, `${P} : ${entieres(Up)}.`, piege && dp > dg ? `Les ${dp} dixièmes sont de petites parts.` : '', piege && dp > dg ? `${G} gagne.` : ''); };
/* un pari : il choisit, rien n'est jugé tout de suite. C'est le dessin (ou son propre geste) qui répondra. Rend {v, h}. */
async function c05_pari(S, q, list, o){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; const L = o && o.fixe ? list : shuffle(list); S.bon = 'b';      // S.bon : pour que les robots sachent quoi toucher
  const r = await new Promise(res => { L.forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); if(L.some(x => x.h.length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; $('ans').textContent = ''; $('ans').className = ''; return r; }
/* deux nombres face à face, avant un pari */
const c05_duel = (S, a, b) => S.svg.append(tx(96, 168, c05_n(a), 'etiq', 56), tx(170, 160, 'ou', 'etiq doux', 22), tx(244, 168, c05_n(b), 'etiq', 56));
/* le tableau à deux cases, dans le dessin : à gauche les unités entières, à droite les dixièmes (orange). La virgule se pose entre les deux. null = « ? ». */
function c05_cases(S, o){ o = o || {}; const y = o.y === undefined ? 180 : o.y, cx = o.x || 170, w = 64, hh = 54, ec = 30, xu = cx - ec/2 - w, xd = cx + ec/2, noms = o.noms || ['unités entières', 'dixièmes'];
  const ru = s('rect', {x:xu, y, width:w, height:hh, rx:10, class:'c05c'}), rd = s('rect', {x:xd, y, width:w, height:hh, rx:10, class:'c05c di'});
  const tu = tx(xu + w/2, y + hh - 14, '', 'etiq', 38), td = tx(xd + w/2, y + hh - 14, '', 'etiq fh', 38), vg = tx(cx, y + hh - 6, ',', 'etiq', 52);
  const g = s('g', null, tx(xu + w, y - 9, noms[0], 'etiq doux dr', 14.5), tx(xd, y - 9, noms[1], 'etiq fh g', 14.5), ru, rd, tu, td, vg); vg.style.display = 'none'; S.svg.append(g);
  const T = {g, xu:xu + w/2, xd:xd + w/2, y, hh,
    set(u, d){ if(u !== undefined){ tu.textContent = u === null ? '?' : u; tu.classList.toggle('doux', u === null); } if(d !== undefined){ td.textContent = d === null ? '?' : d; td.setAttribute('font-size', String(d).length > 1 ? 30 : 38); } return T; },
    virgule(on, dy){ vg.style.display = on ? '' : 'none'; vg.setAttribute('y', y + hh - 6 + (dy || 0)); return T; }, trop(on){ rd.classList.toggle('trop', !!on); return T; }};
  return T; }
/* une règle, de `de` à `a` centimètres, dessinée de x0 à x0 + w. Les petits traits n'apparaissent que s'ils ont la place. bout : la pointe du crayon posé dessus. */
function c05_regle(o){ const {de, a, x0, w, y} = o, hh = o.h || 58, px = x => x0 + w*(x - de)/(a - de), g = s('g', {class:'ligne'}), pm = w/((a - de)*10);
  g.append(s('rect', {x:x0 - 8, y, width:w + 16, height:hh, rx:6, class:'reglecorps'}));
  for(let i = Math.round(de*10); i <= Math.round(a*10); i++){ const maj = i % 10 === 0, mi = i % 5 === 0; if(!maj && pm < 2.1) continue; const x = px(i/10);
    g.append(s('line', {x1:x, y1:y, x2:x, y2:y + (maj ? hh*.42 : mi ? hh*.3 : hh*.2), class:maj ? 'tmaj' : 'tmin'})); if(maj) g.append(tx(x, o.sous ? y + hh + (o.z || 17) + 2 : y + hh - 8, i/10, 'etiq', o.z || 17)); }
  if(o.bout !== undefined){ const xb = px(o.bout), xg = de > 0 ? x0 - 8 : px(0), ch = o.ch || 22, yc = y - ch - 12;
    g.append(s('rect', {x:xg, y:yc, width:Math.max(xb - xg - ch*.75, 2), height:ch, rx:4, class:'crayon'}), s('path', {d:`M${xb - ch*.75},${yc} L${xb},${yc + ch/2} L${xb - ch*.75},${yc + ch}Z`, class:'mine'}), s('line', {x1:xb, y1:yc + ch/2, x2:xb, y2:y + 2, class:'mi'})); }
  return {g, px}; }
/* le morceau entre u et u + 1, en gros : ses 10 petites parts se touchent. compte(k, tout) : k parts prises et numérotées (tout : les autres numéros en gris). */
function c05_zoom(g, u, bout, y){ const Z = c05_regle({de:u, a:u + 1, x0:20, w:300, y, h:60, bout, sous:true, z:18}), nums = s('g'); Z.cells = []; g.append(Z.g);
  for(let i = 0; i < 10; i++){ const x = Z.px(u + i/10), part = s('g', {class:'part'}, s('rect', {x:x + 1, y:y + 1, width:28, height:58, class:'c05mm'})); part.i = i; part.cx = x + 15; Z.cells.push(part); Z.g.insertBefore(part, Z.g.children[1]); }
  Z.g.append(nums); Z.compte = (k, tout) => { nums.textContent = ''; Z.cells.forEach((part, i) => { prendre(part, i < k); if(i < k) nums.append(tx(part.cx, y + 46, i + 1, 'numero', 17)); else if(tout) nums.append(tx(part.cx, y + 45, i + 1, 'etiq doux', 14)); }); }; return Z; }
/* la mauvaise idée, dessinée sous la tablette : x1 = « k,0 » (k tablettes entières) · x2 = « 0,(10 − k) » (les parts marron) */
function c05_idee(S, k, r){ const sv = S.svg;
  if(r === 'x1'){ const cols = Math.min(k, 5), w = 52, hh = 20; cadre(S, 24, 170 + Math.ceil(k/5)*26); sv.append(tx(170, 152, `${k},0, ce serait ${c05_te(k)} :`, 'etiq doux', 15));
    for(let i = 0; i < k; i++){ const B = barre({x:170 - cols*(w + 6)/2 + 3 + (i % cols)*(w + 6), y:164 + Math.floor(i/cols)*(hh + 6), w, h:hh, n:1}); prendre(B.parts[0], true); sv.append(B.g); } }
  else if(r === 'x2' && k < 10){ const x0 = 20 + 30*k; cadre(S, 24, 172); sv.append(s('path', {d:`M${x0 + 3},128 v8 h${30*(10 - k) - 6} v-8`, class:'c05acc'}), tx(Math.max(92, Math.min(248, x0 + 15*(10 - k))), 160, `0,${10 - k} : ${k === 9 ? 'la part marron' : 'les parts marron'}`, 'etiq doux', 15)); } }
/* de vraies bouteilles d'un litre, graduées en dixièmes : [cx, dixièmes pleins, étiquette, rayon] */
function c05_bouteilles(S, L, r, garde, tl){ L.forEach(([cx, k, lab, rr]) => { const R = rr || r, cy = 136 + (r - R), B = bouteille({cx, cy, r:R, n:rr ? 5 : 10}); B.parts.forEach((part, i) => prendre(part, rr ? k > 0 : i < k)); B.g.dataset.q = 'L'; S.svg.append(B.g, tx(cx, 136 + r + (tl ? 36 : 30), lab, 'etiq', tl || (lab.length > 10 ? 14 : 19))); }); }
/* 1 ou 2 petites bouteilles (5 dixièmes chacune) versées dans la grande : les 10 tranches en deux paquets de 5 */
function c05_verse(S, k){ const sv = S.svg; sv.textContent = ''; for(let i = 0; i < k/5; i++) c05_bouteilles(S, [[34 + 64*i, 5, '0,5 L', 60]], 96); c05_bouteilles(S, [[190, k, k === 5 ? '0,5 L' : '1 L']], 96);
  sv.append(s('line', {x1:139, y1:155.2, x2:241, y2:155.2, class:'mi'}), tx(242, 200, '5 dixièmes', 'etiq fh g', 17)); if(k === 10) sv.append(tx(242, 124, '5 dixièmes', 'etiq fh g', 17)); cadre(S, 34, 272); }
/* la ligne des nombres en dixièmes, à lui. Avec o.barre : une tablette par unité, chacune sur son plateau, avec son nom. o.pas : deux boutons « un petit pas ».
   A.vise(but, depart) : un nouveau but sur la même ligne · A.fixe(nom) : la flèche devient une marque qui reste · A.nomme(texte) : le nom au-dessus de la flèche */
function c05_ligne(S, o){ const U = o.max, n = 10, T = U*n, X0 = 26, W = 288, haut = !!o.barre, y = haut ? 206 : 150, px = i => X0 + W*i/T, sv = S.svg;
  const g = s('g', {class:'ligne'}, s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 8, y2:y, class:'axe'})), fixes = s('g'), bars = [];
  for(let i = 0; i <= T; i++){ const maj = i % n === 0, mi = i % n === 5, d = maj ? 13 : mi ? 9 : 6; g.append(s('line', {x1:px(i), y1:y - d, x2:px(i), y2:y + d, class:maj ? 'tmaj' : 'tmin'})); if(maj) g.append(tx(px(i), y + 36, i/n, 'etiq', 19)); }
  if(haut) for(let u = 0; u < U; u++){ const x = px(u*n) + 5, w = W/U - 10; g.append(s('rect', {x:x - 3, y:56, width:w + 6, height:80, rx:10, class:'plateau'}), tx(x, 72, 'Tablette ' + (u + 1), 'unom', 13)); const B = barre({x, y:80, w, h:48, n}); bars.push(B); g.append(B.g); }
  const fleche = s('g', {class:'curseur'}, s('path', {d:`M0,${y - 14} l-11,-18 l22,0Z`}), s('circle', {cx:0, cy:y - 43, r:13})), nomF = tx(0, y - 64, '', 'etiq', 20);
  g.append(fixes, fleche, nomF); sv.append(g); sv.classList.add('stable'); cadre(S, haut ? 40 : 12, haut ? 262 : 222);
  let i = o.depart || 0, libre = true, but = o.but;
  const maj = () => { fleche.setAttribute('transform', `translate(${px(i)},0)`); nomF.setAttribute('x', px(i)); bars.forEach((B, u) => B.parts.forEach((part, j) => prendre(part, u*n + j < i))); if(o.lire) S.vif(o.lire(i)); };
  const va = x => { if(!libre) return; i = Math.max(0, Math.min(T, x)); nomF.textContent = ''; maj(); };
  S.glisse(x => va(Math.round((x - X0)/W*T))); maj();
  const boutons = () => { if($('outils').querySelector('.c05pas')) return; const mk = (t, lab, d) => { const b = h('button', {class:'rond', 'aria-label':lab}, t); b.onclick = () => va(i + d); return b; }; $('outils').append(h('div', {class:'compteur c05pas'}, mk('←', 'Un petit pas vers la gauche', -1), h('div', {class:'cval'}, h('small', null, 'un petit pas')), mk('→', 'Un petit pas vers la droite', 1))); };
  if(o.pas) boutons();
  g.classList.add('pubq'); g.__q = () => ({a:i, b:n, secret:!o.lire && libre}); g.__r = (a, b) => { const x = a*n/b; if(!libre || !Number.isInteger(x) || x < 0 || x > T) return false; va(x); return true; };
  const marque = (k, lab, gris) => { if(gris){ cadre(S, haut ? 40 : 12, y + 86); fixes.append(s('path', {d:`M${px(k)},${y + 44} l-9,14 l18,0Z`, class:'c05gh'}), tx(px(k), y + 76, lab, 'etiq doux', 15)); return; } const pres = [...fixes.querySelectorAll('text')].some(t => Math.abs(+t.getAttribute('x') - px(k)) < 46); const yl = y - 66 - (pres ? 24 : 0); fixes.append(s('line', {x1:px(k), y1:y - 30, x2:px(k), y2:yl + 6, class:'c05fil'}), s('path', {d:`M${px(k)},${y - 14} l-9,-16 l18,0Z`, class:'marque'}), tx(px(k), yl, lab, 'etiq', 19)); };
  const A = {i:() => i, pose(x){ i = x; maj(); }, ok:() => i === but, marque, boutons, nomme(t){ nomF.textContent = t; },
    vise(b, depart){ but = b; libre = true; $('outils').hidden = false; fleche.style.display = ''; if(depart !== undefined) i = depart; nomF.textContent = ''; maj(); }, fixe(lab){ marque(i, lab); fleche.style.display = 'none'; nomF.textContent = ''; },
    gagne(){ A.pose(but); }, corrige(){ if(i !== but) marque(i, 'toi', true); A.pose(but); nomF.textContent = dec(but); }, rate(){ A.pose(but > 1 ? but - 1 : but + 1); }, hasard(){ A.pose(Math.floor(Math.random()*(T + 1))); }, fige(){ libre = false; lie.sale(); }};
  S.at = A; return A; }
/* au défi : un seul essai. S'il se trompe, sa place reste en gris, la flèche va à la bonne. */
async function c05_place(S, A, but, pq){ S.ask(but); await S.bouton('Valider'); const ok = A.ok(); if(!ok){ S.pourquoi = pq; await S.wait(500); A.corrige(); } A.fige(); return ok; }

const D5 = [
  QD('7 parts orange sur 10, c’est 0,7', 2, S => { const k = pick([2, 6, 8]); let F;
    return qcm(S, {q:'La partie orange de la tablette, c’est…', opts:[{h:dec(k), v:'b'}, {h:k + ',0', v:'x1'}, {h:dec(10 - k), v:'x2'}], avant:() => { F = B1(S, k, 10); }, garde:true, apres:() => numerote(S, F),
      non:r => r === 'x1' ? `${k},0, ce serait ${c05_te(k)}. Ici : ${plu(k, 'dixième')}, et aucune tablette entière. 0,${k}.` : `0,${10 - k}, ce sont les parts marron. Les parts orange : ${k}. 0,${k}.`}); }),
  QD('13 dixièmes, ça s’écrit 1,3', 'versvirgule', S => { const a = pick([6, 8, 12, 16, 18, 21]), U = Math.floor(a/10), D = a % 10;
    return qcm(S, {q:`${frp(a, 10, ',')} avec une virgule, c’est…`, opts:[{h:dec(a), v:'b'}, {h:a + ',10', v:'x1'}, {h:a < 10 ? a + ',0' : '0,' + a, v:'x2'}],
      apres:() => { const M = unites({forme:'barre', U:U + 1, n:10, box:{x:20, y:30, w:300, h:U > 1 ? 240 : U ? 180 : 110}}); M.colorie(a); S.svg.append(M.g); },
      pq:a < 10 ? `${a} dixièmes, et aucune unité entière : 0 avant la virgule. 0,${a}.` : `${a} dixièmes : ${10*U} dixièmes font ${entieres(U)}. Il en reste ${D}. ${U},${D}.`}); }),
  QD('Après 1,9 vient 2, pas 1,10', 3, S => { const U = pick([2, 3, 4]), x = 10*U + 9;
    return qcm(S, {q:`Tu es à ${dec(x)}. Tu ajoutes encore un dixième. Tu arrives à…`, opts:[{h:String(U + 1), v:'b'}, {h:`${U},10`, v:'x1'}, {h:`${U + 1},9`, v:'x2'}],
      apres:() => marques(S, {max:U + 1, n:10, pts:[[x, dec(x)], [x + 1, String(U + 1)]]}), pq:`Après 9 dixièmes vient le 10e. Et 10 dixièmes font 1 unité de plus : on arrive à ${U + 1}.`}); }),
  QD('2,5, c’est 25 dixièmes, entre 2 et 3', 6, S => { const x = pick([16, 18, 24, 27, 32]), U = Math.floor(x/10), D = x % 10;
    if(Math.random() < .5) return qcm(S, {q:`${dec(x)} : combien de dixièmes en tout ?`, opts:[{h:String(x), v:'b'}, {h:String(D), v:'x1'}, {h:String(U + D), v:'x2'}],
      apres:() => { const M = unites({forme:'barre', U:U + 1, n:10, box:{x:20, y:20, w:300, h:U > 1 ? 250 : 180}}); M.colorie(x); S.svg.append(M.g); }, pq:`Chaque unité entière : 10 dixièmes. Donc ${10*U}, et encore ${D} : ${x} dixièmes.`});
    return qcm(S, {q:`${dec(x)} est…`, opts:[{h:`Entre ${U} et ${U + 1}`, v:'b'}, {h:`Entre ${D} et ${D + 1}`, v:'x1'}, {h:`Après ${x}`, v:'x2'}], apres:() => marques(S, {max:U + 1, n:10, pts:[[x, dec(x)]]}),
      pq:`Avant la virgule : ${entieres(U)}. Après : ${plu(D, 'dixième')}, de petites parts. Donc entre ${U} et ${U + 1}.`}); }),
  QD('Trouver la place de 1,3 sur la ligne', 3, S => { const but = pick([6, 11, 16, 18]);
    return c05_place(S, c05_ligne(S, {max:2, but, pas:true}), `Place ${dec(but)}.`, `${c05_chemin(but)} La marque grise, dessous : ta place.`); }),
  QD('1,2 est plus grand que 0,9', 5, S => { const [g, pt] = pick([[32, 28], [11, 7], [16, 14], [30, 26], [10, 6], [24, 19], [35, 31]]);
    return qcm(S, {q:'Le plus grand ?', opts:[{h:c05_n(g), v:'b'}, {h:c05_n(pt), v:'x'}], avant:() => c05_duel(S, ...(Math.random() < .5 ? [g, pt] : [pt, g])), apres:() => marques(S, {max:Math.ceil(g/10), n:10, pts:[[pt, c05_n(pt)], [g, c05_n(g)]]}), pq:c05_pourquoi(g, pt, true)}); }),
  QD('0,5, c’est la moitié. Un cinquième, c’est 0,2', 'cinquieme', S => { const Q = pick([
      {q:'0,5 gâteau, c’est…', o:[{h:'La moitié', v:'b'}, {h:'Un cinquième', v:'x1'}, {h:'5 gâteaux', v:'x2'}], k:5, pq:'0,5 : 5 dixièmes. 5 parts sur 10 : la moitié. Un cinquième, ce serait couper en 5.'},
      {q:`${fr(1, 5)} de tablette, avec une virgule, c’est…`, o:[{h:'0,2', v:'b'}, {h:'0,5', v:'x1'}, {h:'5,1', v:'x2'}], k:2, c:5, pq:'Un cinquième, recoupé en dixièmes : 2 dixièmes. 0,2. Après la virgule, le chiffre compte des dixièmes.'},
      {q:'0,2 tablette, c’est…', o:[{h:'2 parts sur 10', v:'b'}, {h:'La moitié', v:'x1'}, {h:'2 tablettes', v:'x2'}], k:2, pq:'Après la virgule : 2 dixièmes. 2 parts, quand on coupe en 10. La moitié, ce serait 5 dixièmes : 0,5.'},
      {q:'0,3 tablette, c’est…', o:[{h:'3 parts sur 10', v:'b'}, {h:'Un tiers', v:'x1'}, {h:'3 tablettes', v:'x2'}], k:3, pq:'Après la virgule : 3 dixièmes. 3 parts, quand on coupe en 10. Un tiers, ce serait couper en 3.'}]);
    return qcm(S, {q:Q.q, opts:Q.o, apres:() => { const F = B1(S, Q.k, 10); if(Q.c) grosTraits(S, F, Q.c); if(Q.k === 5) moitie(S, F); numerote(S, F); }, pq:Q.pq}); }),
  QD('1,5 L, c’est 1 litre et demi', 7, S => { const Q = pick([
      {q:'Une bouteille de 2,5 L, c’est…', o:[{h:'2 litres et demi', v:'b'}, {h:'25 litres', v:'x1'}, {h:'2 litres et 5 verres', v:'x2'}], des:() => c05_bouteilles(S, [[62, 10, '1 L'], [170, 10, '1 L'], [278, 5, '0,5 L']], 84), pq:'Avant la virgule : 2 litres entiers. Après : 5 dixièmes de litre, la moitié d’un litre.'},
      {q:'Sur ta règle, 3,6 cm, c’est…', o:[{h:'3 cm et 6 mm', v:'b'}, {h:'36 cm', v:'x1'}, {h:'6 cm et 3 mm', v:'x2'}], des:() => { const g = s('g'); S.svg.append(g); c05_zoom(g, 3, 3.6, 150).compte(6, true); }, pq:'Avant la virgule : 3 centimètres entiers. Après : 6 dixièmes de centimètre, 6 millimètres.'},
      {q:'Nina saute 2,9 mètres. Sam saute 3,2 mètres. Qui saute le plus loin ?', o:[{h:'Sam', v:'b'}, {h:'Nina', v:'x1'}, {h:'Pareil', v:'x2'}], des:() => marques(S, {max:4, n:10, pts:[[29, 'Nina 2,9'], [32, 'Sam 3,2']]}), pq:'Sam : 3 mètres entiers. Nina : 2 seulement. On regarde d’abord les unités entières.'},
      {q:'Une gourde de 0,5 L, c’est…', o:[{h:'Un demi-litre', v:'b'}, {h:'5 litres', v:'x1'}, {h:'Un cinquième de litre', v:'x2'}], des:() => c05_bouteilles(S, [[170, 5, '0,5 L']], 96), pq:'0,5 : 5 dixièmes de litre. La moitié d’un litre.'}]);
    return qcm(S, {q:Q.q, opts:Q.o, apres:Q.des, pq:Q.pq}); })
];
/* les mots que ce chapitre introduit et que le lexique n'a pas encore */
lexAjoute('dizaine', 'dizaines?', 'Une dizaine', 'Un paquet de 10 choses entières. Une dizaine de tablettes : 10 tablettes entières. À ne pas mélanger avec un dixième, une petite part.',
  g => { for(let i = 0; i < 10; i++) g.append(s('rect', {x:22 + (i % 5)*32, y:12 + Math.floor(i/5)*26, width:28, height:20, rx:4, fill:'var(--haut)'})); });
lexAjoute('millimetre', 'millimètres?', 'Un millimètre', 'Une petite part de ta règle. 10 millimètres font 1 centimètre. On écrit : mm.', ['b', 10, 1]);
/* ── le pont : sur la ligne de 20 petits pas, l'aide n'écrit que les repères utiles, juste au-dessus de leur trait ── */
{ const avant = pCible; pCible = (S, c, B, deux) => { const C = avant(S, c, B, deux); if(!c.c05) return C; const g = s('g'), N = c.n*c.U, x0 = B.x + 22, w = B.w - 44, nom = C.nomme;
    C.g = s('g', null, C.g, g); C.num = () => { g.textContent = ''; c.c05.forEach(k => g.append(tx(x0 + w*k/N, B.y + B.h/2 - 21, k, 'etiq fh', 17))); }; C.nomme = t => { g.textContent = ''; nom(t); }; return C; }; }
/* ── le Coup d'œil : la raison dit le nombre du dessin, avec une virgule. Il s'écrit aussi sur le dessin. ── */
const c05_dit = (k, a, b, pareil) => { const m = 10*a/b, U = x => Math.floor(x/10), mots = x => [U(x) ? entieres(U(x)) : '', x % 10 ? plu(x % 10, 'dixième') : ''].filter(Boolean).join(' et '), L = c05_lignes, K = dec(k);
  if(b === 2) return pareil ? L('Le dessin montre la moitié : 1 part sur 2.', '0,5, c’est 5 dixièmes : la moitié aussi. Pareil.') : L('Le dessin montre la moitié : 0,5.', `${K}, c’est ${plu(k, 'part')} sur 10.`);
  if(b === 5) return pareil ? L('Un cinquième, c’est 2 parts sur 10.', 'C’est 0,2 : pareil.') : L('Le dessin montre un cinquième : 0,2.', '0,5, c’est la moitié.');
  if(b === 4) return L('Le dessin montre un quart : coupé en 4.', `${K}, c’est ${plu(k, 'part')} sur 10.`);
  if(pareil) return L(`${mots(m)} : ${dec(m)}.`, 'C’est pareil.');
  return U(k) !== U(m) ? L(`Le dessin montre ${dec(m)} : ${entieres(U(m))}.`, `${K} : ${entieres(U(k))}.`) : L(`Le dessin montre ${dec(m)} : ${mots(m)}.`, `${K}, c’est ${mots(k)}.`); };
const c05_oeil = o => { const f0 = oeil(o), M = new Map(o.paires.map(p => ['Regarde. ' + oeilPourquoi(p), p])), f = async S => { const n0 = S.note;
    S.note = (t, ...r) => { const p = M.get(String(t)); if(!p) return n0.call(S, t, ...r); const {type, a, b} = p.d; if(10*a % b === 0) S.svg.append(type === 'pizza' ? tx(252, 210, dec(10*a/b), 'etiq fh', 16) : tx(312, 195, dec(10*a/b), 'etiq fh dr', 17)); return n0.call(S, 'Regarde. ' + c05_dit(p.g.a, a, b, p.pareil), ...r); };
    try { return await f0(S); } finally { S.note = n0; } }; return Object.assign(f, {id:'oeil', oeil:o}); };
