# ───────── 14. LE VERDICT : on sait toujours si on a eu bon (audit élève, type CORR : 71 remarques sur les 7 premiers chapitres audités) ─────────
def repk(old, new, k):
    global t, n
    c = t.count(old)
    if c != k: sys.exit(f'remplacement {n + 1} : {c} fois au lieu de {k} → {old[:110]!r}')
    t = t.replace(old, new); n += 1
avant('</style>', lis('verdict.css'))

# a) la note commence par un verdict net. « Oui. » / « Regarde. » deviennent « ✓ Juste » / « ✗ Ce n'est pas ça » (plus de « Oui. » collé à une question oui/non).
rep(r"""    note(html, info){ $('note').className = info ? 'info' : ''; $('note').innerHTML = typo(nb(html)); dire(html.replace(""",
    r"""    note(html, info, garde){ const V = verdict(html); html = V.html; $('note').className = V.etat === 'ko' ? 'info ko' : V.etat === 'ok' ? 'ok' : info ? 'info' : 'neutre'; $('note').innerHTML = V.tete + typo(nb(html)); dire((V.dit + html).replace(""")
rep(r"""$('outils').hidden = true; serre(); $('note').scrollIntoView({block:'nearest'}); },""",
    r"""if(!garde) $('outils').hidden = true; serre(); $('note').scrollIntoView({block:'nearest'}); },""")
avant("/* une question à choix : je parie, le dessin répond, une phrase reste */", r"""/* le verdict : un mot + un signe + une couleur. Jamais « Oui » ou « Non » (ça se lit comme la réponse à une question oui/non). */
function verdict(html){ const m = /^(Oui\.|Juste\.|Regarde le cadre\.|Regarde\.|Pas cette fois\. Regarde la bonne réponse\.|Pas encore\.)\s*/.exec(html); if(!m) return {etat:'', tete:'', dit:'', html};
  const ok = m[1] === 'Oui.' || m[1] === 'Juste.', encore = m[1] === 'Pas encore.'; let reste = html.slice(m[0].length); if(m[1] === 'Regarde le cadre.') reste = 'Regarde le cadre. ' + reste;
  const mot = ok ? 'Juste' : encore ? 'Pas encore' : 'Ce n’est pas ça';
  return {etat:ok ? 'ok' : 'ko', tete:`<div class="verd ${ok ? 'ok' : 'ko'}"><span class="vico" aria-hidden="true">${ok ? '✓' : '✗'}</span><span>${mot}</span></div>`, dit:mot + '. ', html:reste}; }
/* après un geste réussi (« Valider ») : un signe court « ✓ Juste » sur le dessin. Il ne porte aucun texte à lire : il part tout seul. */
function flash(){ const c = $('cadre'); if(!c) return; const v = $('flash'); if(v) v.remove(); const f = h('div', {id:'flash', role:'status'}, '✓ Juste'); c.append(f); setTimeout(() => f.remove(), 1100); }
function oeilPourquoi(p){ const H = sp => { const t = pNom(sp); if(sp.txt || sp.lignes) return t; const q = t.split('/'); return q.length === 2 ? fr(q[0], q[1]) : t; }, val = sp => sp && sp.b ? sp.a/sp.b : null, x = val(p.g), y = val(p.d);
  if(p.nom) return (p.pareil ? 'C’était pareil : ' : 'Ce n’était pas pareil : ') + p.nom.replace(' ≠ ', ' et ') + '.';
  if(p.pareil) return `C’était la même quantité : ${H(p.g)} = ${H(p.d)}.`;
  return 'Ce n’était pas la même quantité. ' + (x !== null && y !== null && x !== y ? `${H(x > y ? p.g : p.d)} est plus grand que ${H(x > y ? p.d : p.g)}` : `${H(p.g)} et ${H(p.d)}`) + '.'; }
""")

# b) ma réponse reste à l'écran, étiquetée ; la bonne aussi
rep(r"""if(bon !== undefined && o.v !== bon) b.classList.add('pasbon'); S.juste = o.v === bon;""",
    r"""if(bon !== undefined && o.v !== bon){ b.classList.add('pasbon'); $('ans').classList.add('faux'); } S.juste = o.v === bon;""")
rep(r"""S.bon = undefined; S.at = null; lie.page(); },""", r"""S.bon = undefined; S.at = null; S.pourquoi = ''; lie.page(); },""")

# c) les ateliers « Valider » : la consigne reste écrite ; l'essai raté reçoit un vrai signal (« ✗ Pas encore » + l'aide) ; l'essai réussi aussi (« ✓ Juste »)
rep(r"""async function essaie(S, A, o){ let e = 0; S.ask(o.but);
  for(;;){ await S.bouton('Valider'); if(A.ok()) break; e++; S.ask(e % 2 && o.nomme ? o.nomme() : (typeof o.indice === 'function' ? o.indice() : o.indice) || o.but); }
  A.fige(); }""",
    r"""async function essaie(S, A, o){ let e = 0, touche = TEST, montre = false; S.ask(o.but); const vieux = () => $('note').classList.add('vieux'), tt = () => { touche = true; }, ind = () => (typeof o.indice === 'function' ? o.indice() : o.indice) || '';
  S.svg.addEventListener('pointerdown', tt); $('outils').addEventListener('pointerdown', tt); $('outils').addEventListener('click', tt);
  for(;;){ const pr = S.bouton('Valider');
    /* après 2 essais ratés : « Montre-moi ». L'appli fait le geste, dit pourquoi, puis défait : c'est à lui de le refaire. */
    if(e >= 2 && A.gagne && A.rate){ const m = h('button', {class:'second', id:'montre'}, 'Montre-moi'); m.onclick = () => { montre = true; const b = $('ans').querySelector('.agir'); if(b) b.click(); }; $('ans').append(m); }
    await pr; const mm = $('montre'); if(mm) mm.remove();
    if(montre){ montre = false; A.gagne(); S.note('Voilà le geste. ' + (o.montre || ind()), true, true); await S.suite('À moi'); $('note').textContent = ''; $('note').className = ''; A.rate(); S.ask('À toi : refais-le. ' + o.but, true); continue; }
    if(A.ok()) break;
    if(!touche){ S.note('Pas encore. Fais d’abord le geste sur le dessin. Ensuite, touche Valider.', true, true); continue; }
    e++; const aide = (e % 2 && o.nomme ? o.nomme() : ind()) || (o.nomme ? o.nomme() : '') || 'Relis la consigne, puis change ton dessin.';
    S.note('Pas encore. ' + aide, true, true); S.svg.addEventListener('pointerdown', vieux, {once:true}); $('outils').addEventListener('pointerdown', vieux, {once:true}); }
  S.svg.removeEventListener('pointerdown', tt); $('outils').removeEventListener('pointerdown', tt); $('outils').removeEventListener('click', tt);
  $('note').textContent = ''; $('note').className = ''; A.fige(); flash(); }""")

# d) Coup d'œil : après une erreur, on s'arrête, on dit ce que c'était et pourquoi ; plus de « Oui / Non » posé sous la question
rep(r"""      sv.append(tx(170, 44, r === bon ? (o.oui ? 'Juste' : 'Oui') : (o.oui ? 'Raté' : 'Non'), 'etiq overd ' + (r === bon ? 'ok' : 'ko'), 30)); await S.wait(r === bon ? 650 : 1000); }""",
    r"""      if(r === bon){ sv.append(tx(170, 44, '✓ Juste', 'etiq overd ok', 30)); await S.wait(650); }
      else { const deux = [p.g, p.d].every(sp => sp && sp.b && sp.b <= 12 && sp.a >= 0 && sp.a <= sp.b && !sp.lignes);
        if(deux && !o.paires){ sv.textContent = ''; sv.classList.remove('stable'); B2(S, [p.g.a, p.g.b], [p.d.a, p.d.b]); }
        S.note('Regarde. ' + oeilPourquoi(p) + (deux && !o.paires ? ' Compare les deux longueurs orange.' : ''), true); await S.suite(); } }""")
rep(r"""const nom = p.nom || pNom(p.g) + (p.pareil ? ' = ' : ' ≠ ') + pNom(p.d), mots""", r"""const nom = (p.nom || pNom(p.g) + (p.pareil ? ' = ' : ' et ') + pNom(p.d)).replace(' ≠ ', ' et '), mots""")
rep(r"""    if(pts < 9) S.note(`Réussi à partir de 9. « Recommencer » tire 10 autres paires. Rien n’est bloqué.${avant ? ' Ton meilleur score : ' + Math.max(avant, pts) + '.' : ''}`, true);
    await S.suite(); };""",
    r"""    if(pts < 9){ S.note(`Pour réussir : 9 sur 10. Tu peux refaire 10 autres paires, ou continuer.${avant ? ' Ton meilleur score : ' + Math.max(avant, pts) + '.' : ''}`, true);
      let re = false; const b = h('button', {class:'second'}, 'Refaire 10 autres paires'); b.onclick = () => { re = true; $('next').click(); }; $('ans').append(b);
      await S.suite(); if(re) return f(S); }
    else await S.suite(); };""")

# e) le défi : une erreur reçoit une raison quand la question en fournit une (S.pourquoi) ; le bilan ne ment plus (« presque » seulement à 1 point du seuil) ; on peut revoir la leçon
repk(r"""      if(!$('note').textContent) S.note(ok ? 'Juste.' : 'Pas cette fois. Regarde la bonne réponse.', !ok);""",
     r"""      if(!$('note').textContent) S.note(ok ? 'Juste.' : 'Regarde. ' + (S.pourquoi || 'La bonne réponse est montrée.'), !ok);""", 2)
rep(r"""    S.ask(`Il en faut ${seuil}. Tu y es presque.`);
    const r = await S.choix(['Refaire le défi', 'Plus tard']); if(r !== 'Refaire le défi') return false;""",
    r"""    S.ask(pts >= seuil - 1 ? `Tu y es presque. Il en faut ${seuil}.` : `Pas encore. Il en faut ${seuil} sur ${Q.length}.`);
    if(pts < seuil - 1) S.note('Ce n’est pas grave. Revois la leçon, puis reviens au défi : les questions changent.', true);
    const r = await S.choix(pts < seuil - 1 ? ['Revoir la leçon', 'Refaire le défi', 'Plus tard'] : ['Refaire le défi', 'Revoir la leçon', 'Plus tard']); if(r === 'Revoir la leçon'){ S.revoir = true; return false; } if(r !== 'Refaire le défi') return false;""")
rep(r"""garde(); fin(ci); } else accueil();
  } catch(e){ if(e !== 'stop') throw e; }""",
    r"""garde(); fin(ci); } else if(S.revoir){ S.revoir = false; setTimeout(() => jouer(ci, 0), 0); } else accueil();
  } catch(e){ if(e !== 'stop') throw e; }""")

# ───────── 15. AIDES DU MOTEUR ─────────
def bloc(debut, fin, nouveau):
    """remplace tout ce qui va de `debut` (inclus) à `fin` (exclu) ; chacun doit exister une seule fois"""
    global t, n
    if t.count(debut) != 1 or t.count(fin) != 1: sys.exit(f'bloc : {t.count(debut)} début(s), {t.count(fin)} fin(s) → {debut[:80]!r}')
    i, j = t.index(debut), t.index(fin)
    if j < i: sys.exit('bloc : la fin est avant le début → ' + debut[:80])
    t = t[:i] + nouveau + t[j:]; n += 1
avant('</style>', lis('moteur15.css'))
avant("/* ═════════ CHAPITRE 4 : QUI EST LE PLUS GRAND ? ═════════ */", lis('moteur15.js') + '\n')
rep(r"""d.querySelectorAll('.fr').forEach(f => f.replaceWith(' ' + f.dataset.dit + ' '));""", r"""d.querySelectorAll('[data-dit]').forEach(f => f.replaceWith(' ' + f.dataset.dit + ' '));""")
# au défi, une question à choix garde sa raison pour la correction (o.pq, ou la phrase propre à l'erreur)
rep(r"""  if(o.apres){ if(!o.garde) S.svg.textContent = ''; o.apres(ok); }
  if(o.oui){""", r"""  if(o.apres){ if(!o.garde) S.svg.textContent = ''; o.apres(ok); }
  if(!ok && S.etape === 'defi') S.pourquoi = (o.non && o.non(r)) || o.pq || '';
  if(o.oui){""")
rep(r"""async function uneFois(S, A, but){ S.ask(but); await S.bouton('Valider'); const ok = A.ok(); if(!ok){ await S.wait(500); A.gagne(); }""",
    r"""async function uneFois(S, A, but, pq){ S.ask(but); await S.bouton('Valider'); const ok = A.ok(); if(!ok){ if(pq) S.pourquoi = typeof pq === 'function' ? pq() : pq; await S.wait(500); A.gagne(); }""")
# le défi retient les idées ratées : elles sont nommées à la fin, et « Revoir la leçon » ouvre la bonne page
rep(r"""    let pts = 0;
    for(let i = 0; i < Q.length; i++){ S.vide(); S.vif(`Défi · question ${i + 1} sur ${Q.length}`); S.q = i;
      const ok = await Q[i](S); if(ok) pts++;""",
    r"""    let pts = 0; const rates = [];
    for(let i = 0; i < Q.length; i++){ S.vide(); S.vif(`Défi · question ${i + 1} sur ${Q.length}`); S.q = i;
      const ok = await Q[i](S); if(ok) pts++; else if(Q[i].idee && !rates.some(x => x.idee === Q[i].idee)) rates.push(Q[i]);""")
rep(r"""    if(pts < seuil - 1) S.note('Ce n’est pas grave. Revois la leçon, puis reviens au défi : les questions changent.', true);""",
    r"""    S.revoirPage = rates.length ? rates[0].page : undefined;
    if(rates.length) S.note('À revoir : ' + rates.slice(0, 3).map(x => x.idee).join(' · ') + '.', true);
    else if(pts < seuil - 1) S.note('Ce n’est pas grave. Revois la leçon, puis reviens au défi : les questions changent.', true);""")
rep(r"""else if(S.revoir){ S.revoir = false; setTimeout(() => jouer(ci, 0), 0); }""",
    r"""else if(S.revoir){ S.revoir = false; const pg = S.revoirPage === undefined ? -1 : C.scenes.findIndex(X => X.id === S.revoirPage); setTimeout(() => jouer(ci, Math.max(0, pg)), 0); }""")
import glob
exec(lis('moteur16.py'))   # le moteur 16 fait maintenant partie de l'app (plus de PV_M16)
# PV_CORR = « 04,07 » : ne prendre que ces chapitres-là (un agent ne doit pas subir le fichier en cours d'un autre). Sans PV_CORR : tous.
_seuls = [x for x in os.environ.get('PV_CORR', '').split(',') if x]
# PV_MOI = « 07 » : le correcteur du chapitre 07 lit SES fichiers dans corr/, et ceux des autres chapitres dans corr-fige/ (copie figée : il ne subit pas le travail en cours des autres).
_moi = os.environ.get('PV_MOI', '')
_lis0 = lis
def lis(p):
    if _moi and p.startswith('corr/') and not os.path.basename(p).startswith('ch' + _moi): p = 'corr-fige/' + p[5:]
    return _lis0(p)
for _f in sorted(glob.glob(os.path.join(ICI, 'corr', 'ch*.py'))):
    if _seuls and os.path.basename(_f)[2:4] not in _seuls: continue
    if _moi and os.path.basename(_f)[2:4] != _moi: _f = os.path.join(ICI, 'corr-fige', os.path.basename(_f))
    exec(open(_f, encoding='utf-8').read())
