/* ───────── 15. AIDES DU MOTEUR, nées de l'audit élève ───────── */
/* un signe de comparaison que la voix sait lire */
const SG = {'<':'est plus petit que', '>':'est plus grand que', '=':'égale'};
const sg = x => `<span class="sg" data-dit=" ${SG[x]} ">${x === '<' ? '&lt;' : x === '>' ? '&gt;' : '='}</span>`;
const trou = '<span class="trou" data-dit=" quel signe ">?</span>';
/* une question du défi qui sait dire quelle idée elle vérifie, et quelle page la réenseigne */
const QD = (idee, page, f) => Object.assign(S => f(S), {idee, page});
/* une question à choix au milieu d'une page : la phrase reste, puis on nettoie pour la suite. Le dessin n'est pas touché. */
async function quest(S, o){ S.ask(o.q); const list = o.opts.map((x, i) => typeof x === 'string' ? {h:x, v:o.bon ? x : (i ? 'x' + i : 'b')} : x), r = await S.choix(o.fixe || o.bon ? list : shuffle(list), o.bon || 'b'), ok = S.juste;
  if(o.apres) await o.apres(ok, r); S.note((ok ? 'Oui. ' : 'Regarde. ') + (!ok && o.non && o.non(r) || o.oui), !ok); await S.suite();
  $('note').textContent = ''; $('note').className = ''; $('ans').textContent = ''; $('ans').className = ''; return ok; }
/* une question sans bonne réponse (un choix de chemin, un avis) : rien n'est jugé */
async function avis(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = 'long'; S.bon = list[0].v;      // S.bon : seulement pour que les robots sachent qu'il faut toucher un bouton
  const r = await new Promise(res => { list.forEach(o => { const b = h('button', {html:nb(o.h)}); b.dataset.v = o.v; b.onclick = () => res(o.v); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; $('ans').textContent = ''; $('ans').className = ''; return r; }

/* deux tablettes l'une sous l'autre, qu'on peut recouper chacune de son côté. À droite : son nom de départ, puis « = son nouveau nom ».
   Les listes (o.listes, ou R.listes(true)) : sous chaque tablette, ses nombres de parts possibles (b, 2b, 3b…) jusqu'au nombre atteint ; le nombre commun est entouré en vert. */
function deuxBarres(S, f1, f2, o){ o = o || {}; const max = o.max || 6, sv = S.svg; sv.classList.add('stable'); let listes = !!o.listes; const Y1 = o.titres ? 36 : 22, Y2 = Y1 + 106; cadre(S, 6, Y2 + 96);
  const mk = (f, y, i) => { const F = barre({x:20, y, w:200, h:52, n:f[1]}), gros = s('g', {class:'gros'}), noms = s('g'), liste = s('g', {class:'sauts'}); sv.append(F.g, gros, noms, liste);
    for(let j = 1; j < f[1]; j++) gros.append(s('line', {x1:20 + 200*j/f[1], y1:y - 6, x2:20 + 200*j/f[1], y2:y + 58})); if(o.titres) sv.append(tx(20, y - 12, o.titres[i], 'ptag', 14));
    return {F, noms, liste, y, f, k:1}; };
  const U = mk(f1, Y1, 0), V = mk(f2, Y2, 1), meme = () => U.f[1]*U.k === V.f[1]*V.k;
  const maj = () => { [U, V].forEach(X => { const [a, b] = X.f, n = b*X.k; X.F.coupe(n); X.F.parts.forEach((part, i) => prendre(part, i < a*X.k));
      X.noms.textContent = ''; X.noms.append(fsvg(246, X.y + 22, a, b, 20)); if(X.k > 1) X.noms.append(tx(277, X.y + 34, '=', 'etiq', 21), fsvg(310, X.y + 22, a*X.k, n, 20));
      X.liste.textContent = ''; if(listes){ const pas = Math.min(42, 200/Math.max(X.k, 4)); for(let k = 1; k <= X.k; k++){ const x = 38 + (k - 1)*pas, ici = k === X.k;
          if(ici) X.liste.append(s('rect', {x:x - 19, y:X.y + 62, width:38, height:30, rx:9, class:'saut' + (meme() ? ' ok' : '')}));
          X.liste.append(tx(x, X.y + 84, b*k, 'etiq' + (ici ? '' : ' doux'), 20)); } } });
    if(o.lire) o.lire(U.f[1]*U.k, V.f[1]*V.k, meme()); };
  const R = {U, V, meme, n1:() => U.f[1]*U.k, n2:() => V.f[1]*V.k, set(k1, k2){ U.k = k1; V.k = k2; maj(); }, listes(x){ listes = x; maj(); },
    /* recouper sous les yeux, un cran à la fois, jusqu'à D parts des deux côtés */
    async va(D){ const c1 = D/U.f[1], c2 = D/V.f[1]; while(U.k < c1 || V.k < c2){ await S.wait(520); if(U.k < c1) U.k++; else V.k++; maj(); } await S.wait(350); }};
  maj(); return R; }
/* les mêmes deux tablettes, avec un compteur chacune. Le compteur n'affiche pas « combien de morceaux par part » mais le nombre de parts de la tablette :
   en appuyant sur +, il lit la liste 4, 8, 12, 16… Quand les deux nombres sont les mêmes, ils passent au vert. */
function recoupe2(S, f1, f2, o){ o = o || {}; const max = o.max || 6, K = [1, 1], out = [], btn = []; let libre = true, R;
  const aff = () => { [0, 1].forEach(i => { out[i].textContent = (i ? f2 : f1)[1]*K[i]; btn[i][0].disabled = !libre || K[i] <= 1; btn[i][1].disabled = !libre || K[i] >= max; out[i].parentNode.classList.toggle('pareil', R ? R.meme() : false); }); };
  ['en haut', 'en bas'].forEach((mot, i) => { const moins = h('button', {class:'rond', id:'moins' + (i + 1), 'aria-label':'Moins de parts ' + mot}, '−'), plus = h('button', {class:'rond', id:'plus' + (i + 1), 'aria-label':'Recouper : plus de parts ' + mot}, '+'), o2 = h('output', {id:'nparts' + (i + 1)});
    $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, o2, h('small', null, 'parts ' + mot)), plus)); out.push(o2); btn.push([moins, plus]);
    moins.onclick = () => { K[i]--; R.set(K[0], K[1]); aff(); }; plus.onclick = () => { K[i]++; R.set(K[0], K[1]); aff(); }; });
  $('outils').classList.add('deux'); R = deuxBarres(S, f1, f2, o); aff();
  const A = Object.assign(R, {ok:R.meme, pose(a, b){ K[0] = a; K[1] = b; R.set(a, b); aff(); }, gagne(){ const D = ppcm(f1[1], f2[1]); A.pose(D/f1[1], D/f2[1]); }, rate(){ A.pose(1, 1); }, hasard(){ A.pose(1, 1); }, fige(){ libre = false; aff(); }});
  S.at = A; return A; }
/* toute la démarche « mêmes parts » faite par l'élève : il recoupe, il voit les deux listes, il dit pourquoi ce nombre, il compare */
const listeDe = (b, n) => Array.from({length:n/b}, (_, i) => b*(i + 1)).join(', ');
async function memesParts(S, f1, f2, o){ o = o || {}; const [a1, b1] = f1, [a2, b2] = f2, F1 = fr(a1, b1), F2 = fr(a2, b2), D = ppcm(b1, b2); $('vif').className = '';
  const A = recoupe2(S, f1, f2, {titres:o.titres});
  await essaie(S, A, {but:o.but || `${F1} ou ${F2} ? Recoupe pour avoir les mêmes parts.`,
    nomme:() => `${A.n1()} parts en haut, ${A.n2()} parts en bas. Pas encore les mêmes.`,
    indice:() => `En haut, tu peux avoir ${listeDe(b1, Math.max(D, 3*b1))} parts. En bas : ${listeDe(b2, Math.max(D, 3*b2))}. Cherche le même nombre des deux côtés.`,
    montre:`${D} parts en haut, ${D} parts en bas : les mêmes parts.`});
  $('outils').textContent = ''; $('outils').className = ''; A.listes(true); const n = A.n1(), A1 = a1*n/b1, A2 = a2*n/b2, un = A1 > A2;
  S.ask(`${n} parts en haut, ${n} parts en bas : les mêmes parts.`); S.note(`En comptant de ${b1} en ${b1} : ${listeDe(b1, n)}. De ${b2} en ${b2} : ${listeDe(b2, n)}. ${n} est dans les deux listes.` + (n !== D ? ` ${D} aussi : avec ${D}, il y a moins de parts à compter.` : '')); await S.suite(); $('note').textContent = ''; $('note').className = '';
  if(o.pourquoi) await quest(S, {q:`Pourquoi ${n} parts ?`, opts:[{h:`${n} est dans la liste de ${b1} et dans celle de ${b2}`, v:'b'}, {h:`On coupe toujours en ${n}`, v:'x1'}, {h:`${n} est un grand nombre`, v:'x2'}],
    oui:`${n} est dans les deux listes. Alors les deux tablettes peuvent avoir ${n} parts : les mêmes parts.`,
    non:r => r === 'x1' ? `Pas toujours : ça dépend des parts de départ. Ici, ${n} est dans la liste de ${b1} et dans celle de ${b2}.` : `Grand ou petit, peu importe. Ce qui compte : ${n} est dans la liste de ${b1} et dans celle de ${b2}.`});
  return quest(S, {q:`Compare les parts orange. Le plus grand : ${F1} ou ${F2} ?`, opts:[{h:F1, v:un ? 'b' : 'x'}, {h:F2, v:un ? 'x' : 'b'}], fixe:true,
    oui:`${fr(A1, n)} contre ${frp(A2, n, '.')} Mêmes parts : ${Math.max(A1, A2)}, c’est plus que ${Math.min(A1, A2)}. Donc ${un ? F1 : F2} est plus grand que ${frp(un ? a2 : a1, un ? b2 : b1, '.')}`}); }
