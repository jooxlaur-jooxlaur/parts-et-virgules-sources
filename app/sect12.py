
# ───────── 12. retours du 21/12 (commentaires) : « ça coupe » et « pourquoi 3 par 3 ne marche pas » ─────────
# a) un texte ne se cache plus : si une phrase par ligne ne tient pas, les phrases se suivent (comme avant) ; puis le dessin cède un peu ; sinon une flèche dit qu'il y a une suite
rep(r"""  const serreFin = M => { if(!$('note').textContent) return; let d = M.scrollHeight - M.clientHeight; if(d > 6){ $('ans').classList.add('court');""",
    r"""  let trop = false;
  const suiteBas = () => { const M = $('milieu'); M.classList.toggle('suite', M.scrollHeight - M.clientHeight - M.scrollTop > 8); };
  const serreFin = M => { let d = M.scrollHeight - M.clientHeight; if(d > 6) trop = true;
    /* pendant la question : le dessin cède un peu de place au texte, jamais plus d'un quart */
    if(!$('note').textContent){ if(d > 6 && $('play').classList.contains('fil')){ const hs = sv.getBoundingClientRect().height; if(hs > 0) sv.style.maxHeight = Math.round(Math.max(hs*.75, hs - d)) + 'px'; } return; }
    if(d > 6){ $('ans').classList.add('court');""")
rep(r"""  const serre = () => { const M = $('milieu'); if(lie.tasse()){ serreFin(M); return; }
    sv.setAttribute('viewBox', '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;""",
    r"""  const serre0 = () => { const M = $('milieu'); if(lie.tasse()){ if(M.scrollHeight > M.clientHeight + 6 || $('cadre').classList.contains('serre')) trop = true; serreFin(M); return; }
    sv.setAttribute('viewBox', '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return; trop = true;""")
rep(r"""    serreFin(M); };
  lie.fin = () => serreFin($('milieu'));""",
    r"""    serreFin(M); };
  /* une phrase par ligne tant que tout tient ; si ça déborde, les phrases se suivent avant que le dessin ne cède quoi que ce soit */
  const serre = () => { const P = $('play'), p0 = sv.classList.contains('petit'); P.classList.remove('fil'); trop = false; serre0();
    if(trop){ if(!p0) sv.classList.remove('petit'); P.classList.add('fil'); serre0(); } suiteBas(); };
  $('milieu').onscroll = suiteBas;
  lie.fin = () => { const P = $('play'); if(!P.classList.contains('fil') && $('cadre').classList.contains('serre')){ P.classList.add('fil'); lie.tasse(); } serreFin($('milieu')); suiteBas(); };""")
# b) recoller k par k : quand ça coince, le dessin montre les paquets et celui qui coince ; la phrase dit ce qu'on voit (les parts pas prises sont marron, pas blanches)
rep(r"""function simplifie(S, a0, b0){""", r"""/* les paquets qu'on essaie de faire : un cadre par paquet ; celui qui coince est en pointillés, avec une croix au-dessus */
const paquets = (S, F, a, b, k) => { const g = s('g', {class:'paq'}), o = F.o, w = o.w/b, r = b % k, n = Math.floor(b/k);
  const cadre = (i0, m, non) => { g.append(s('rect', {x:o.x + w*i0 + 1.5, y:o.y - 9, width:w*m - 3, height:o.h + 18, rx:9, class:non ? 'non' : ''}));
    if(non){ const cx = o.x + w*(i0 + m/2), cy = o.y - 30; g.append(s('path', {d:`M${cx - 10} ${cy - 10}L${cx + 10} ${cy + 10}M${cx + 10} ${cy - 10}L${cx - 10} ${cy + 10}`, class:'croix'})); } };
  for(let j = 0; j < n; j++){ const dans = Math.max(0, Math.min(k, a - j*k)); cadre(j*k, k, !r && dans > 0 && dans < k); }
  if(r) cadre(n*k, r, true); S.svg.append(g); return g; };
function simplifie(S, a0, b0){""")
rep(r"""      if(b % k) return S.ask(`${b} parts en tout : ${k} par ${k}, ça ne tombe pas juste.`);
      if(a % k){ gt = grosTraits(S, F, b/k); return S.ask(`${plu(a, 'part')} orange : ${k} par ${k}, ça ne tombe pas juste. Un paquet aurait de l’orange et du blanc.`); }""",
    r"""      if(b % k || a % k){ const r = b % k, x = a % k; gt = paquets(S, F, a, b, k);
        return S.ask(r ? `Il reste ${plu(r, 'part')} : pas assez pour un paquet de ${k}.` : `Ce paquet est mélangé : ${x} orange, ${k - x} marron. On ne peut pas le recoller.`); }""")
