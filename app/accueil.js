  const vite = $('vite'); vite.textContent = '';
  const carte = (cls, num, t, d, fn) => { const b = h('button', {class:'chap ' + cls}, h('div', {class:'num'}, num), h('div', null, h('b', null, nbT(t)), h('span', null, nbT(d)))); b.onclick = fn; return b; };
  const prochain = CH.findIndex(C => !save.fait[C.id]), commence = CH.some(C => save.fait[C.id]), D = dus();
  if(prochain >= 0) vite.append(carte('go', '▶', commence ? 'Continuer' : 'Commencer', `Chapitre ${prochain + 1} · ${CH[prochain].t}`, () => jouer(prochain)));
  if(D.length) vite.append(carte('rev', '↻', 'Révision', `${plu(D.length, 'chapitre')} à revoir · questions mélangées`, revision));
  const att = suivis().filter(C => !D.includes(C)).map(C => revDe(C).t).sort((a, b) => a - b)[0];
  $('proch').hidden = !att || D.length > 0; if(att) $('proch').textContent = 'Prochaine révision : ' + quand(att) + '.';
  const box = $('chaps'); box.textContent = ''; let g = -1;
  CH.forEach((C, i) => { if(C.g !== g){ g = C.g; const ids = CH.filter(X => X.g === g), faits = ids.filter(X => save.fait[X.id]).length;
      box.append(h('h2', {class:'partie'}, PARTIES[g][0], h('small', null, faits ? `${faits} sur ${ids.length}` : ''))); }
    const b = h('button', {class:'chap' + (save.fait[C.id] ? ' fait' : '')}, h('div', {class:'num'}, save.fait[C.id] ? '✓' : String(i + 1)), h('div', null, h('b', null, nbT(C.t)), h('span', null, nbT(C.d))));
    b.onclick = () => jouer(i); box.append(b); });
}
/* Une séance de révision : 6 questions au plus, tirées des défis des chapitres à revoir, sans dire de quel chapitre elles viennent. */
async function revision(){
  const D = dus(); if(!D.length){ accueil(); return; }
  const C6 = D.slice(0, 6), par = C6.length === 1 ? 3 : C6.length === 2 ? 3 : C6.length === 3 ? 2 : 1, Q = [];
  C6.forEach(C => { const L = shuffle((typeof C.defi === 'function' ? C.defi() : C.defi).slice()); for(let k = 0; k < Math.min(par, L.length); k++) Q.push({C, f:L[k]}); });
  for(let k = 0; Q.length < 6 && C6.length > 3 && k < C6.length; k++){ const C = C6[k], L = shuffle(C.defi.slice()).filter(f => !Q.some(q => q.f === f)); if(L[0]) Q.push({C, f:L[0]}); }
  const ordre = shuffle(Q), my = ++jeton, S = cur = contexte(my); ici.ci = -1; ici.i = 0; montre('play'); $('play').classList.add('revision'); boutonVoix(); $('points').textContent = '';
  try {
    S.vide(); S.svg.append(tx(170, 140, 'Révision', 'etiq', 44), tx(170, 185, plu(ordre.length, 'question') + ' · mélangées · sans aide', 'etiq doux', 18));
    S.ask('Des questions de plusieurs chapitres. À toi de retrouver la bonne idée.'); await S.suite('C’est parti');
    const faux = new Set(); let pts = 0;
    for(let i = 0; i < ordre.length; i++){ S.vide(); S.vif(`Révision · question ${i + 1} sur ${ordre.length}`); S.q = i;
      const ok = await ordre[i].f(S); if(ok) pts++; else faux.add(ordre[i].C.id);
      if(!$('note').textContent) S.note(ok ? 'Juste.' : 'Pas cette fois. Regarde la bonne réponse.', !ok);
      await S.suite(); }
    const now = maintenant();
    C6.forEach(C => { const b = faux.has(C.id) ? 0 : Math.min(DELAIS.length - 1, revDe(C).b + 1); save.rev[C.id] = {b, t:now + DELAIS[b]*JOUR}; }); garde();
    S.q = 'fin'; S.pts = pts; jeton++; montre('fin'); $('finTitre').textContent = `Révision faite : ${pts} sur ${ordre.length}.`;
    const L = $('finListe'), B = $('finBtns'); L.textContent = ''; B.textContent = '';
    C6.forEach(C => { const non = faux.has(C.id), li = h('li', {class:'revl' + (non ? ' non' : '')}, h('span', {class:'m'}, non ? '↻' : '✓'), h('b', null, nbT(C.t)), h('small', null, non ? 'À rejouer. Je te le redemande demain.' : 'Ça tient. Je te le redemande ' + quand(save.rev[C.id].t) + '.')); L.append(li); });
    const aRejouer = C6.find(C => faux.has(C.id));
    if(aRejouer){ const r = h('button', {class:'agir'}, 'Rejouer : ' + aRejouer.t); r.onclick = () => jouer(CH.indexOf(aRejouer), 0); B.append(r); }
    if(dus().length){ const e = h('button', aRejouer ? null : {class:'agir'}, 'Encore une révision'); e.onclick = revision; B.append(e); }
    const m = h('button', aRejouer || dus().length ? null : {class:'agir'}, 'Accueil'); m.onclick = accueil; B.append(m);
  } catch(e){ if(e !== 'stop') throw e; }
}
