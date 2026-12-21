import re
t = open('typo.js', encoding='utf-8').read()
a = t.index('function typo(html){'); b = t.index('/* pour un texte simple, sans balise')
neuf = r'''function typo(html){
  const T = String(html).split(/(<[^>]+>)/); let out = '', ph = [], gr = '', prof = 0, bloc = 0, bord = '', prec = '';
  const nu = x => x.replace(/<[^>]+>/g, '').trim();
  const mets = (txt, brut) => { gr += brut ? txt : typoColle(txt); const m = txt.match(/[^\s\u00a0][\s\u00a0]*$/); if(m) prec = m[0][0]; };
  const finGr = () => { const g = gr.trim(); if(g) ph.push(g); gr = ''; };
  const finPh = () => { finGr(); if(!ph.length) return; out += '<span class="ph">' + (ph.length === 1 ? ph[0] : ph.map(g => '<span class="gr">' + g + '</span>').join(' ')) + '</span> '; ph = []; };
  /* fin de phrase : un seul mot (« Oui. », « Regarde. ») reste sur la ligne de la phrase suivante */
  const phrase = () => { if(!ph.length && /^[^\s\u00a0]+$/.test(nu(gr))) finGr(); else finPh(); };
  const debutPhrase = c => /[\p{Lu}\p{N}«−(]/u.test(c);
  const suivant = i => { for(let k = i; k < T.length; k++){ const y = T[k]; if(!y || (y[0] === '<' && y[y.length - 1] === '>')) continue; const c = y.trimStart()[0]; if(c) return c; } return ''; };
  /* une coupe était en attente à la fin du morceau d'avant : on la fait (ou on rend l'espace) */
  const regle = c => { if(bord === 'gr') finGr(); else if(debutPhrase(c)) phrase(); else gr += ' '; bord = ''; };
  const BLOC = /^<(div|p|ul|ol|table|svg)\b/i;
  for(let i = 0; i < T.length; i++){ const x = T[i]; if(!x) continue;
    if(bloc){ out += x; if(/^<\/(div|p|ul|ol|table|svg)\b/i.test(x)) bloc--; else if(BLOC.test(x) && !/\/>$/.test(x)) bloc++; if(!bloc) out += ' '; continue; }
    if(x[0] === '<' && x[x.length - 1] === '>'){
      if(!prof && BLOC.test(x)){ finPh(); out += x; bloc = 1; bord = ''; prec = ''; continue; }
      if(!prof && /^<br\b/i.test(x)){ finPh(); bord = ''; prec = ''; continue; }
      if(/^<\//.test(x)){ prof = Math.max(0, prof - 1); gr += x; continue; }
      if(!prof && bord) regle(suivant(i + 1));
      gr += x; if(!/\/>$/.test(x) && !/^<(img|input|hr|wbr)\b/i.test(x)) prof++; continue; }
    if(prof){ mets(x); continue; }
    /* du texte au premier niveau : on y cherche les fins de phrase et les fins de groupe */
    let t = x;
    if(bord || (/^[ \u00a0\n]/.test(t) && /[.?!]/.test(prec))){ const c = t.trimStart()[0] || ''; if(!bord) bord = 'ph'; if(!c) continue; regle(c); t = t.trimStart(); }
    const re = /([.?!…]+[»)”]?)([ \u00a0\n]+)|([,;:])([ \n]+)/g; let der = 0, m;
    while((m = re.exec(t))){ const fin = m.index + m[0].length, suite = t.slice(fin);
      if(m[1]){ const sur = /[.?!]/.test(m[1]);
        if(!suite){ if(!sur) break; mets(t.slice(der, m.index + m[1].length)); der = fin; bord = 'ph'; break; }
        if(!debutPhrase(suite[0]) || (!sur && !/\p{Lu}/u.test(suite[0]))) continue;                       // « en … 4 parts » : pas une fin de phrase
        mets(t.slice(der, m.index + m[1].length)); der = fin; phrase(); }
      else { mets(t.slice(der, m.index + 1)); der = fin; if(!suite){ bord = 'gr'; break; } finGr(); } }
    if(der < t.length) mets(t.slice(der)); }
  finPh(); return out.trim(); }
'''
open('typo.js', 'w', encoding='utf-8').write(t[:a] + neuf + t[b:])
