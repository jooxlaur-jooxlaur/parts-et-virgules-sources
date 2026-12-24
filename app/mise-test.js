// Mise en page : à beaucoup de tailles de fenêtre, avec tous les panneaux ouverts un par un,
// aucun bouton ne doit disparaître, se faire couper, se chevaucher ou devenir inatteignable.
// Usage : node mise-test.js [dossier d'images] [fichier]
const { chromium } = require('playwright'); const DIR = process.argv[2] || '', F = process.argv[3] || '/home/user/jeu-fractions/parts-et-virgules.html';
const TAILLES = [[320, 568, 1], [360, 640, 1], [375, 667, 1], [414, 720, 1], [414, 896, 1], [480, 800, 1], [500, 900, 0], [568, 320, 1], [667, 375, 1], [896, 414, 1], [600, 400, 0], [640, 900, 0], [700, 500, 0], [768, 1024, 1], [820, 1180, 1], [900, 500, 0], [1024, 600, 0], [1024, 768, 1], [1100, 450, 0], [1180, 820, 1], [1280, 800, 0], [1366, 768, 0], [1920, 1080, 0]];
const regarde = () => { const W = innerWidth, H = innerHeight, out = [], info = [], de = document.documentElement, T = 3;
  const nom = el => (el.id ? '#' + el.id : '') + (el.getAttribute('aria-label') ? ' « ' + el.getAttribute('aria-label').slice(0, 40) + ' »' : el.textContent.trim() ? ' « ' + el.textContent.trim().replace(/\s+/g, ' ').slice(0, 28) + ' »' : ' <' + el.tagName.toLowerCase() + (el.className && el.className.baseVal === undefined ? '.' + String(el.className).split(' ')[0] : '') + '>');
  const ou = el => { const c = el.closest('#aideUI, #lieChoix, #vGrand, #regl, #tiroir, #feuille, .fen, #tablebar, #voile'); return c ? (c.id ? '#' + c.id : '.fen[' + c.dataset.id + ']') : 'page'; };
  if(de.scrollWidth > W + 1) out.push(`la page est plus large que l'écran (${de.scrollWidth} > ${W})`);
  if(de.scrollHeight > H + 1) info.push(`la page entière défile de ${de.scrollHeight - H} px`);
  const vu = el => { const r = el.getBoundingClientRect(); if(r.width < 2 || r.height < 2) return false; for(let a = el; a && a !== document; a = a.parentElement){ const cs = getComputedStyle(a); if(cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; } return true; };
  const roule = (a, axe) => { const cs = getComputedStyle(a), o = axe === 'x' ? cs.overflowX : cs.overflowY; return (o === 'auto' || o === 'scroll') && (axe === 'x' ? a.scrollWidth > a.clientWidth + 1 : a.scrollHeight > a.clientHeight + 1); };
  const tous = [...document.querySelectorAll('button, input, select, a[href], [role="button"], [tabindex="0"]')].filter(vu), bons = [];
  // un calque du dessus (tiroir, réglages, vue en grand, aide…) a le droit de couvrir ce qui est dessous
  const calques = ['#aideUI', '#lieChoix', '#vGrand', '#regl', '#tiroir', '#voile'].filter(s => { const e = document.querySelector(s); return e && vu(e); });
  for(const el of tous){ let r = el.getBoundingClientRect(), pb = '', defile = false; const n = nom(el), zone = ou(el);
    /* un élément en position absolue n'est pas coupé par un parent « static » : seul son bloc de référence (et plus haut) peut le couper */ let hors = getComputedStyle(el).position;
    for(let a = el.parentElement; a && a !== document.body.parentElement; a = a.parentElement){ const cs = getComputedStyle(a); if(hors === 'fixed') break; if(hors === 'absolute' && cs.position === 'static') continue; hors = cs.position === 'absolute' || cs.position === 'fixed' ? cs.position : ''; if(cs.display === 'contents' || cs.overflowX === 'visible' && cs.overflowY === 'visible') continue; const ar = a.getBoundingClientRect();
      for(const axe of ['x', 'y']){ const o = axe === 'x' ? cs.overflowX : cs.overflowY; if(o === 'visible') continue; const d = axe === 'x' ? Math.max(ar.left - r.left, r.right - ar.right) : Math.max(ar.top - r.top, r.bottom - ar.bottom); if(d <= T) continue;
        if(roule(a, axe) || (a === de || a === document.body)){ defile = true; r = axe === 'x' ? {left:Math.max(r.left, ar.left), right:Math.min(Math.max(r.left, ar.left) + 1, ar.right), top:r.top, bottom:r.bottom, width:r.width, height:r.height} : {left:r.left, right:r.right, top:Math.max(r.top, ar.top), bottom:Math.min(Math.max(r.top, ar.top) + 1, ar.bottom), width:r.width, height:r.height}; } else if(!pb) pb = `coupé de ${Math.round(d)} px (${axe === 'x' ? 'sur le côté' : 'en hauteur'}) par ${nom(a).slice(0, 40)}`; } }
    const dehors = Math.max(-r.left, r.right - W, -r.top, r.bottom - H);
    if(!pb && dehors > T && !defile && !(de.scrollHeight > H + 1 && (r.bottom > H || r.top < 0))) pb = `sort de l'écran de ${Math.round(dehors)} px, et rien ne défile pour l'atteindre`;
    if(pb){ out.push(`${zone} ${n} : ${pb}`); continue; }
    if(defile || dehors > T){ info.push(`${zone} ${n} : il faut faire défiler`); continue; }
    const cx = Math.min(W - 1, Math.max(0, r.left + r.width/2)), cy = Math.min(H - 1, Math.max(0, r.top + r.height/2)), haut = document.elementsFromPoint(cx, cy).find(x => getComputedStyle(x).pointerEvents !== 'none' || x === el);
    if(haut && (el.contains(haut) || haut.contains(el) && haut.closest('button, label') === haut)){ bons.push({el, r, n, zone}); continue; }
    if(haut && haut.contains(el) && (el.disabled || getComputedStyle(el).pointerEvents === 'none')){ continue; }   /* éteint : on ne peut pas le toucher, c'est voulu */
    if(haut && el.closest('#lie.voile #lieVues') && haut.closest('#lie.voile #lieVues')){ info.push(`${zone} ${n} : sous le voile « Parie d'abord »`); continue; }
    { let colle = false; for(let a = haut; a && a !== document.body; a = a.parentElement){ if(getComputedStyle(a).position === 'sticky') colle = true; if(colle && a.contains(el) && roule(a, 'y')){ colle = 'oui'; break; } } if(colle === 'oui'){ info.push(`${zone} ${n} : sous un bandeau collé, il faut faire défiler`); continue; } }
    const qui = haut ? ou(haut) : '?', el2 = haut ? nom(haut).slice(0, 40) : '?';
    if(calques.some(c => haut && haut.closest(c)) && !el.closest(calques.join(','))) { info.push(`${zone} ${n} : sous le calque ${qui}`); continue; }
    out.push(`${zone} ${n} : caché sous ${qui} ${el2}`); }
  for(let i = 0; i < bons.length; i++) for(let j = i + 1; j < bons.length; j++){ const a = bons[i], b = bons[j]; if(a.el.contains(b.el) || b.el.contains(a.el)) continue; if(calques.length && !!a.el.closest(calques.join(',')) !== !!b.el.closest(calques.join(','))) continue;   /* un calque ouvert a le droit de déborder sur ce qui est dessous */ const lx = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), ly = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top); if(lx > 6 && ly > 6) out.push(`${a.zone} ${a.n} et ${b.zone} ${b.n} se chevauchent (${Math.round(lx)} × ${Math.round(ly)} px)`); }
  for(const el of [...document.querySelectorAll('button, #ask, #note, .otxt, .fbar b, #lieMot, .vcap, #aideTxt, h1, h2, .chap')].filter(vu)){ const cs = getComputedStyle(el); if(cs.overflowX === 'visible' && cs.overflowY === 'visible') { if(el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0 && cs.display !== 'inline'){ const r = el.getBoundingClientRect(); if(r.right > W + T) out.push(`${ou(el)} ${nom(el)} : le texte dépasse à droite de l'écran`); } continue; }
    if(el.scrollWidth > el.clientWidth + 2 && cs.overflowX !== 'auto' && cs.overflowX !== 'scroll') out.push(`${ou(el)} ${nom(el)} : texte coupé sur le côté (${el.scrollWidth - el.clientWidth} px)`);
    if(el.scrollHeight > el.clientHeight + 3 && cs.overflowY !== 'auto' && cs.overflowY !== 'scroll' && el.tagName === 'BUTTON') out.push(`${ou(el)} ${nom(el)} : texte coupé en hauteur (${el.scrollHeight - el.clientHeight} px)`); }
  for(const s of ['.fen', '#tiroir', '#regl', '#vGrand', '#lieChoix', '#feuille', '#aideBulle', '#aideBarre', '#tablebar']) for(const el of [...document.querySelectorAll(s)].filter(vu)){ const r = el.getBoundingClientRect(), d = Math.max(-r.left, r.right - W, -r.top, r.bottom - H); if(d > T){ let ok = false; for(let a = el.parentElement; a; a = a.parentElement) if(roule(a, 'x') || roule(a, 'y')) ok = true; if(de.scrollHeight > H + 1) ok = true; (ok ? info : out).push(`le panneau ${ou(el)} sort de l'écran de ${Math.round(d)} px` + (ok ? ' (on peut faire défiler)' : '')); } }
  // les boutons de la barre de la leçon : toujours là, ou sous un calque qu'on ferme
  const barre = ['#quitter', '#voix', '#prec', '#refaire', '#regler', '#nav .ouvreBoite', '#suiv', '#tete .aideB'].map(s => document.querySelector(s)).filter(Boolean), play = document.getElementById('play');
  if(play && !play.hidden && vu(play)) for(const el of barre){ if(!vu(el)){ out.push(`barre de la leçon : ${nom(el)} n'est plus affiché`); continue; } }
  return {out, info, n:tous.length}; };
(async () => { const b = await chromium.launch(); const errs = []; let pb = 0, etats = 0, choses = 0; const parEtat = {}, parPb = {};
  for(const [W, H, tac] of TAILLES){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:!!tac, isMobile:!!tac && W < 1000, deviceScaleFactor:1}), p = await c.newPage(); p.on('pageerror', e => errs.push(W + '×' + H + ' ' + String(e)));
    await p.goto('file://' + F + '?test'); await p.waitForTimeout(250); const clic = async sel => { const l = p.locator(sel).first(); if(!(await l.count()) || !(await l.isVisible())) return false; try { if(tac) await l.tap({timeout:1500}); else await l.click({timeout:1500}); } catch(e){ return false; } await p.waitForTimeout(160); return true; };
    const vois = async etat => { await p.waitForTimeout(140); const r = await p.evaluate(regarde); etats++; choses += r.n; const mode = await p.evaluate(() => __P.modeF() || 'bureau');
      if(process.env.TOUT && DIR) await p.screenshot({path:`${DIR}/t-${W}x${H}-${etat.replace(/[^a-z0-9]+/gi, '-')}.png`});
      if(r.out.length){ pb += r.out.length; console.log(`\nRATÉ ${W}×${H} (${mode}) · ${etat}`); r.out.slice(0, 12).forEach(x => console.log('   ' + x)); if(r.out.length > 12) console.log(`   … et ${r.out.length - 12} autres`); parEtat[etat] = (parEtat[etat] || 0) + r.out.length; r.out.forEach(x => { const k = x.replace(/\d+/g, 'N').slice(0, 90); parPb[k] = (parPb[k] || 0) + 1; }); if(DIR) await p.screenshot({path:`${DIR}/m-${W}x${H}-${etat.replace(/[^a-z0-9]+/gi, '-')}.png`}); } };
    const ferme = async () => { await p.evaluate(() => { __P.ouverts.slice().forEach(o => __P.fermeOutil(o.id)); if(window.aideBascule) aideBascule(false); __P.vue(false); }); await p.keyboard.press('Escape'); await p.waitForTimeout(120); };
    await vois('accueil');
    if(await clic('#home .ouvreBoite')){ await vois('accueil + boîte à outils'); await clic('#tiroirFermer'); }
    await p.evaluate(() => { aideBascule(true); }); await vois('accueil + aide'); await p.evaluate(() => { aideBascule(false); });
    for(const [ci, i] of [[4, 0], [14, 2], [6, 4]]){ await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(350); const L = `leçon ${ci + 1}.${i + 1}`; await vois(L);
      if(ci === 4){
        if(await clic('#regler')){ await vois(L + ' + régler'); await clic('#reglFermer'); }
        if(await clic('#nav .ouvreBoite')){ await vois(L + ' + boîte à outils'); await clic('#tiroirFermer'); }
        if(await clic('#liePlus')){ await vois(L + ' + choisir les vues'); await p.keyboard.press('Escape'); await p.waitForTimeout(100); }
        if(await clic('#lieVues .vzoom')){ await vois(L + ' + vue en grand'); await p.keyboard.press('Escape'); await p.waitForTimeout(100); }
        await p.evaluate(() => { aideBascule(true); }); await vois(L + ' + aide'); if(await clic('#refaire')){ await vois(L + ' + une bulle d’aide'); } await p.evaluate(() => { aideBascule(false); });
        const ids = ['carre', 'droite', 'tableau', 'convert'];
        for(let k = 0; k < ids.length; k++){ await p.evaluate(id => { __P.fenOutil(id, 'ici'); __P.range(); }, ids[k]); await p.waitForTimeout(260); const mode = await p.evaluate(() => __P.modeF());
          if(mode === 'bas' || mode === 'cote') for(const e of ['bas', 'mi', 'haut']){ await p.evaluate(e => { __P.FE.etat = e; __P.range(); }, e); await vois(`${L} + ${k + 1} outil(s), feuille « ${e} »`); }
          else await vois(`${L} + ${k + 1} outil(s)`);
          if(k === 1){ await p.evaluate(() => { aideBascule(true); }); await vois(`${L} + 2 outils + aide`); await p.evaluate(() => { aideBascule(false); }); if(await clic('#nav .ouvreBoite')){ await vois(`${L} + 2 outils + boîte à outils`); await clic('#tiroirFermer'); } } }
        await p.evaluate(() => { __P.vue(true); }); await vois(L + ' + 4 outils, outils seuls'); await p.evaluate(() => { __P.vue(false); });
        await p.evaluate(() => { __P.FE.etat = 'mi'; __P.range(); }); await ferme(); }
      if(await clic('#ans button:not(:disabled)')){ await p.waitForTimeout(250); await vois(L + ' après une réponse'); } }
    await c.close(); }
  console.log(`\n${TAILLES.length} tailles de fenêtre · ${etats} écrans regardés · ${choses} boutons et champs · ${pb} problème(s) · erreurs du programme : ${errs.length ? errs.slice(0, 3) : 'aucune'}`);
  if(pb){ console.log('\nPar écran :'); Object.entries(parEtat).sort((a, c) => c[1] - a[1]).slice(0, 25).forEach(([k, v]) => console.log(`  ${v} × ${k}`)); console.log('\nPar défaut :'); Object.entries(parPb).sort((a, c) => c[1] - a[1]).slice(0, 40).forEach(([k, v]) => console.log(`  ${v} × ${k}`)); }
  await b.close(); })();
