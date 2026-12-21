/* ═════════ LA MISE EN LIGNES : le texte se coupe là où on respire ═════════
   Règles (lecture facile) : 1. une phrase par ligne ; 2. une phrase trop longue se coupe après une virgule ou deux-points, pas au milieu d'un groupe de mots ;
   3. les petits mots (le, la, de, un, à…) et les nombres restent collés au mot qui suit.
   Tout passe par des balises de mise en forme : le texte lui-même ne change pas d'une lettre (la voix et les robots lisent la même chose). */
const TYPO_PETITS = 'il|elle|ils|elles|le|la|les|un|une|des|du|de|à|au|aux|en|et|ou|où|ta|ton|tes|ma|mon|mes|sa|son|ses|ce|cet|cette|ces|ne|par|sur|sous|pour|dans|sans|chez|vers|entre|avec|très|plus|pas|d’un|d’une|qu’en|qu’un|qu’une|qu’à|chaque|quel|quelle';
const TYPO_COLLE = new RegExp('(^|[^\\p{L}\\p{N}’\'‑-])((?:(?:' + TYPO_PETITS + '|[−-]?\\d[\\d,]*)[ \\u00a0]){1,4})([^\\s\\u00a0<]+)', 'giu');
const typoEsc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* les petits mots collés au mot suivant (dans un morceau de texte sans balise) */
const TYPO_UNION = /[\p{L}\p{N}]+(?:[-‑][\p{L}\p{N}]+)+/gu;
function typoColle(t){ let r = t.replace(TYPO_COLLE, (m, av, petits, mot) => av + '<span class="nc">' + petits + mot + '</span>');
  /* hors des groupes déjà collés : un mot à trait d'union reste entier */
  return r.split(/(<span class="nc">[^<]*<\/span>)/).map(x => x.startsWith('<span class="nc">') ? x : x.replace(TYPO_UNION, m => '<span class="nc">' + m + '</span>')).join(''); }
/* un petit mot juste avant un mot en gras (« donne le <b>nom</b> »), ou un nombre en gras juste avant son nom (« <b>5</b> centimes ») : ils restent ensemble */
const TYPO_AV = new RegExp('(^|[^\\p{L}\\p{N}’\'‑-])((?:(?:' + TYPO_PETITS + '|[−-]?\\d[\\d,]*)[ \\u00a0]){1,3})(<(b|i|em|strong)\\b[^>]*>[^<]{1,24}</\\4>[.,;:!?…]?)', 'giu');
const TYPO_AP = new RegExp('(<(b|i|em|strong)\\b[^>]*>(?:' + TYPO_PETITS + '|[−-]?\\d[\\d,]*)</\\2>)([ \\u00a0])([^\\s\\u00a0<]+)', 'giu');
/* un petit mot juste avant une fraction reste avec elle (« entre 1/2 », « par 1/4 ») */
const TYPO_AVF = new RegExp('(^|[^\\p{L}\\p{N}’\'‑-])((?:(?:' + TYPO_PETITS + ')[ \\u00a0]){1,2})(<span class="fr"[^>]*><span class="n">[^<]*</span><span class="d">[^<]*</span></span>)', 'giu');
function typoGras(html){ return html.replace(TYPO_AVF, (m, av, petits, f) => av + '<span class="nc">' + petits + f + '</span>').replace(TYPO_AV, (m, av, petits, gras) => av + '<span class="nc">' + petits + gras + '</span>').replace(TYPO_AP, (m, gras, b, esp, mot) => '<span class="nc">' + gras + esp + mot + '</span>'); }
/* un texte avec ses balises → des phrases (.ph, une par ligne) faites de groupes (.gr, qui restent entiers tant qu'ils tiennent sur la ligne) */
function typo(html){
  const T = typoGras(String(html)).split(/(<[^>]+>)/); let out = '', ph = [], gr = '', prof = 0, bloc = 0, bord = '', prec = '', sep = false;
  const nu = x => x.replace(/<[^>]+>/g, '').trim();
  const mets = (txt, brut) => { gr += brut ? txt : typoColle(txt); const m = txt.match(/[^\s\u00a0][\s\u00a0]*$/); if(m) prec = m[0][0]; };
  const finGr = () => { const g = gr.trim(); if(g) ph.push(g); gr = ''; };
  const finPh = () => { finGr(); if(!ph.length) return; out += (sep ? ' ' : '') + '<span class="ph">' + (ph.length === 1 ? ph[0] : ph.map(g => '<span class="gr">' + g + '</span>').join(' ')) + '</span>'; sep = true; ph = []; };
  /* fin de phrase : un seul mot (« Oui. », « Regarde. ») reste sur la ligne de la phrase suivante */
  const phrase = () => { if(!ph.length && /^[^\s\u00a0]+$/.test(nu(gr))) finGr(); else finPh(); };
  const debutPhrase = c => /[\p{Lu}\p{N}«−(]/u.test(c);
  const suivant = i => { for(let k = i; k < T.length; k++){ const y = T[k]; if(!y || (y[0] === '<' && y[y.length - 1] === '>')) continue; const c = y.trimStart()[0]; if(c) return c; } return ''; };
  /* une coupe était en attente à la fin du morceau d'avant : on la fait (ou on rend l'espace) */
  const regle = c => { if(bord === 'gr') finGr(); else if(debutPhrase(c)) phrase(); else gr += ' '; bord = ''; };
  const BLOC = /^<(div|p|ul|ol|table|svg)\b/i;
  for(let i = 0; i < T.length; i++){ const x = T[i]; if(!x) continue;
    if(bloc){ out += x[0] === '<' ? x : typoColle(x); if(/^<\/(div|p|ul|ol|table|svg)\b/i.test(x)) bloc--; else if(BLOC.test(x) && !/\/>$/.test(x)) bloc++; continue; }
    if(x[0] === '<' && x[x.length - 1] === '>'){
      if(!prof && /^<(p|li)\b/i.test(x) && !/\/>$/.test(x)){ /* un paragraphe : ses phrases à lui */ const nomB = x.match(/^<(\w+)/)[1].toLowerCase(); let k = i + 1, pr = 1; for(; k < T.length; k++){ const y = T[k]; if(new RegExp('^<' + nomB + '\\b', 'i').test(y) && !/\/>$/.test(y)) pr++; else if(new RegExp('^</' + nomB + '\\b', 'i').test(y) && !--pr) break; }
        finPh(); out += x + typo(T.slice(i + 1, k).join('')) + (T[k] || ''); i = k; bord = ''; prec = ''; sep = false; continue; }
      if(!prof && BLOC.test(x)){ finPh(); out += x; bloc = 1; bord = ''; prec = ''; sep = false; continue; }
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
/* pour un texte simple, sans balise (bulles d'aide, messages) */
const typoT = t => typo(typoEsc(t));
/* une légende courte en plusieurs morceaux séparés par « · » : elle ne se coupe qu'entre les morceaux */
function typoLegende(el, t){ el.textContent = ''; String(t).split(' · ').forEach((m, i) => { if(i) el.append(' · '); const sp = document.createElement('span'); sp.className = 'gr'; sp.innerHTML = typoColle(typoEsc(m)); el.append(sp); }); }
/* les mêmes règles pour un élément déjà à l'écran. colle = vrai : on colle seulement les petits mots (titres, étiquettes). */
function typoEl(el, colle){ if(el.querySelector('.ph, .nc')) return; for(const c of el.querySelectorAll('*')) if(!/^(B|I|EM|STRONG|SPAN|SUP|SUB|U)$/.test(c.tagName)) return;
  const av = el.innerHTML, ap = colle ? av.split(/(<[^>]+>)/).map(x => x[0] === '<' ? x : typoColle(x)).join('') : typo(av); if(ap !== av) el.innerHTML = ap; }
function typoZone(racine){ if(!racine) return; racine.querySelectorAll('p, li, small, dd, figcaption').forEach(el => { if(!el.closest('svg, #ask, #note, .otxt, #lieMot')) typoEl(el); });
  /* partout ailleurs (titres, étiquettes, boutons) : les petits mots collés, sans toucher au reste */
  const tw = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT), N = []; let n; while((n = tw.nextNode())){ const p = n.parentElement; if(!p || !/[^ \u00a0\n][ \u00a0][^ \u00a0\n]/.test(n.textContent) || p.closest('svg, script, style, .nc, .fr, #ask, #note, .otxt, #lieMot, #points, .vcap, input, textarea')) continue;
    /* dans une boîte « flex » ou « grille », chaque morceau deviendrait une case à part (« Chapitre / 1 · / Une part ») : on n'y touche pas */
    if(/flex|grid/.test(getComputedStyle(p).display)) continue; N.push(n); }
  N.forEach(n => { const av = typoEsc(n.textContent), ap = typoColle(av); if(ap === av) return; const m = document.createElement('template'); m.innerHTML = ap; n.replaceWith(m.content); }); }
if(typeof document !== 'undefined') addEventListener('DOMContentLoaded', () => { let t = 0; const Z = ['home', 'fin', 'tiroir', 'regl', 'aideUI', 'ans', 'outils'], passe = () => { t = 0; Z.forEach(id => typoZone(document.getElementById(id))); const c = document.getElementById('lieChoix'); if(c) typoZone(c); };
  const obs = new MutationObserver(() => { if(!t) t = setTimeout(passe, 30); }); [...Z.map(id => document.getElementById(id)), document.getElementById('play')].forEach(el => { if(el) obs.observe(el, el.id === 'play' ? {childList:true} : {childList:true, subtree:true, characterData:true}); }); passe(); });
/* la place de la leçon change sans que la page change (barre d'aide, clavier, fenêtre qu'on tire) : on refait tenir le texte et le dessin */
if(typeof document !== 'undefined' && typeof ResizeObserver !== 'undefined') addEventListener('DOMContentLoaded', () => { const M = document.getElementById('milieu'); if(!M) return; let h0 = 0, tr = 0;
  new ResizeObserver(() => { const h = M.clientHeight; if(Math.abs(h - h0) < 4) return; h0 = h; clearTimeout(tr); tr = setTimeout(() => { try { if(lie.serre) lie.serre(); } catch(e){} h0 = M.clientHeight; }, 80); }).observe(M); });
if(typeof module !== 'undefined') module.exports = {typo, typoT, typoColle};
