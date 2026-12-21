// La relecture des lignes : pour un élément, où le texte se coupe-t-il ? Rend les lignes et ce qui cloche.
module.exports = () => {
  const PETITS = new Set('le la les un une des du de à au aux en et ou où ta ton tes ma mon mes sa son ses ce cet cette ces ne par sur sous pour dans sans chez vers entre avec très plus pas d’un d’une chaque quel quelle'.split(' '));
  const nu = t => t.toLowerCase().replace(/^[«(]+|[.,;:!?»)…]+$/g, '');
  window.__lignes = el => { const W = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while((n = tw.nextNode())){ const p = n.parentElement; if(!p || p.closest('.lect,.fois,.fr,svg,.vvoile,sup,.coche')) continue; const cs = getComputedStyle(p); if(cs.display === 'none' || cs.visibility === 'hidden') continue;
      const re = /[^ \n\t]+/g; let m; while((m = re.exec(n.textContent))){ const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const q = r.getClientRects(); if(!q.length) continue;
        W.push({t:m[0], top:q[0].top, bas:q[q.length - 1].bottom, g:q[0].left, d:q[q.length - 1].right, casse:q.length > 1 && q[q.length - 1].top > q[0].top + 4}); } }
    const L = []; W.forEach((w, i) => { if(!i || w.top > W[i - 1].bas - 4 || w.g < W[i - 1].g - 2) L.push([]); w.l = L.length - 1; L[L.length - 1].push(w); });
    const D = [], R = el.getBoundingClientRect();
    L.forEach((l, k) => { const der = l[l.length - 1], idx = W.indexOf(der);
      if(k < L.length - 1 && W[idx + 1] && !/[.,;:!?…»)]$/.test(der.t)){ const m = nu(der.t); if(PETITS.has(m) || /^[−-]?\d[\d,]*$/.test(m) && /^\p{Ll}/u.test(W[idx + 1].t)) D.push(`petit mot en fin de ligne : « ${l.map(x => x.t).join(' ')} | ${W[idx + 1].t}… »`); }
      l.forEach((w, j) => { if(!j) return; const pr = l[j - 1], ip = W.indexOf(pr); if(/[.?!]$/.test(pr.t) && /^[\p{Lu}\p{N}«−]/u.test(w.t)){ const seul = j === 1 && (ip === 0 || /[.?!]$/.test(W[ip - 1].t)); if(!seul) D.push(`phrase qui démarre en milieu de ligne : « ${l.map(x => x.t).join(' ')} »`); } });
      if(der.d > R.right + 1.5) D.push(`dépasse à droite de ${Math.round(der.d - R.right)} px : « ${l.map(x => x.t).join(' ')} »`); });
    W.forEach(w => { if(w.casse) D.push(`mot cassé en deux : « ${w.t} »`); });
    if(el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== 'visible') D.push(`texte coupé par le bord (${el.scrollWidth - el.clientWidth} px)`);
    return {lignes:L.map(l => l.map(x => x.t).join(' ')), D}; };
  /* tout l'écran : chaque bloc de texte visible est relu */
  window.__texteTout = racine => { const R = document.querySelector(racine || 'body'), blocs = new Map(), tw = document.createTreeWalker(R, NodeFilter.SHOW_TEXT); let n; const W = innerWidth, H = innerHeight;
    while((n = tw.nextNode())){ if(!n.textContent.trim()) continue; let p = n.parentElement; if(!p || p.closest('svg,.vvoile,script,style,.fr,sup')) continue;
      let vis = true; for(let a = p; a && a !== document.documentElement; a = a.parentElement){ const cs = getComputedStyle(a); if(cs.display === 'none' || cs.visibility === 'hidden' || a.hidden || +cs.opacity === 0){ vis = false; break; } } if(!vis) continue;
      while(p.parentElement && p.tagName !== 'BUTTON' && /^inline/.test(getComputedStyle(p).display)) p = p.parentElement;
      const r = p.getBoundingClientRect(); if(r.width < 2 || r.height < 2) continue; if(!blocs.has(p)) blocs.set(p, []); blocs.get(p).push(n); }
    const out = [];
    blocs.forEach((noeuds, el) => { const Wd = []; noeuds.forEach(n => { const re = /[^ \n\t]+/g; let m; while((m = re.exec(n.textContent))){ const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const q = r.getClientRects(); if(!q.length) continue;
          Wd.push({t:m[0], top:q[0].top, bas:q[q.length - 1].bottom, g:q[0].left, d:q[q.length - 1].right, casse:q.length > 1 && q[q.length - 1].top > q[0].top + 4}); } });
      if(Wd.length < 2) return; const L = []; Wd.forEach((w, i) => { if(!i || w.top > Wd[i - 1].bas - 4 || w.g < Wd[i - 1].g - 2) L.push([]); L[L.length - 1].push(w); });
      const nomEl = (el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '')) + (el.closest('[id]') && !el.id ? ' dans #' + el.closest('[id]').id : ''), R2 = el.getBoundingClientRect();
      L.forEach((l, k) => { const der = l[l.length - 1], idx = Wd.indexOf(der), txt = l.map(x => x.t).join(' ');
        if(k < L.length - 1 && Wd[idx + 1] && !/[.,;:!?…»)]$/.test(der.t)){ const m = nu(der.t); if(PETITS.has(m) || /^[−-]?\d[\d,]*$/.test(m) && /^\p{Ll}/u.test(Wd[idx + 1].t)) out.push(`${nomEl} · petit mot en fin de ligne : « ${txt} | ${Wd[idx + 1].t}… »`); }
        l.forEach((w, j) => { if(!j) return; const pr = l[j - 1], ip = Wd.indexOf(pr); if(/[.?!]$/.test(pr.t) && /^[\p{Lu}«]/u.test(w.t)){ const seul = j === 1 && (ip === 0 || /[.?!]$/.test(Wd[ip - 1].t)); if(!seul && !(el.closest('#play.fil') && el.closest('#ask,#note'))) out.push(`${nomEl} · phrase qui démarre en milieu de ligne : « ${txt} »`); } });
        if(der.d > Math.min(R2.right, W) + 1.5 && getComputedStyle(el).overflowX !== 'auto') out.push(`${nomEl} · dépasse à droite de ${Math.round(der.d - Math.min(R2.right, W))} px : « ${txt} »`); });
      Wd.forEach(w => { if(w.casse) out.push(`${nomEl} · mot cassé en deux : « ${w.t} »`); });
      if(L.length > 1){ const dl = L[L.length - 1]; if(dl.length === 1 && dl[0].t.replace(/[.,;:!?…»)]/g, '').length <= 3 && L[L.length - 2].length > 2) out.push(`${nomEl} · un petit mot seul sur la dernière ligne : « ${L[L.length - 2].map(x => x.t).join(' ')} | ${dl[0].t} »`); } });
    /* l'habillage : un morceau collé (.nc), un groupe (.gr), une phrase (.ph) doivent garder leur forme et la taille du texte autour */
    const vusH = new Set(); document.querySelectorAll('.nc,.gr,.ph').forEach(x => { if(!x.offsetParent && getComputedStyle(x).position !== 'fixed') return; const s = getComputedStyle(x), ps = getComputedStyle(x.parentElement), fil = x.closest('#play.fil') && x.closest('#ask,#note');
      const att = x.classList.contains('nc') ? (x.closest('#ans button') ? 'inline-block' : 'inline') : fil ? 'inline' : x.classList.contains('gr') ? 'inline-block' : 'block';
      const d = s.display !== att ? `habillage cassé (.${x.className} en ${s.display}, attendu ${att})` : s.fontSize !== ps.fontSize ? `taille ${s.fontSize} dans du ${ps.fontSize}` : s.color !== ps.color ? `couleur ${s.color} dans du ${ps.color}` : s.fontWeight !== ps.fontWeight ? `graisse ${s.fontWeight} dans du ${ps.fontWeight}` : ''; if(!d) return; const k = d + x.textContent.slice(0, 30); if(vusH.has(k)) return; vusH.add(k); out.push(`habillage · ${d} : « ${x.textContent.slice(0, 40)} »`); });
    return {out, blocs:blocs.size}; };
  window.__texte = sel => { const out = []; document.querySelectorAll(sel).forEach(el => { if(!el.offsetParent && getComputedStyle(el).position !== 'fixed') return; const r = window.__lignes(el); r.D.forEach(d => out.push((el.id ? '#' + el.id : '.' + String(el.className).split(' ')[0]) + ' · ' + d)); }); return out; };
};
