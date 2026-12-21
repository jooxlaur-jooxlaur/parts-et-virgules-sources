// Joue un chapitre à la vraie souris, comme quelqu'un qui sait. Prend une image de chaque écran. Usage : node joue.js <chapitre 0..8> [faute]
const { chromium } = require('playwright');
const ci = +(process.argv[2] || 0), faute = process.argv.includes('faute'), voix = process.argv.includes('voix');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:+(process.env.LARG||414),height:+(process.env.HAUT||720)}, deviceScaleFactor:1 });
  const p = await ctx.newPage(); await p.addInitScript(require('./texte-lib.js')); const TXV = new Set(); const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if(m.type()==='error') errs.push(m.text()); });
  if(voix) await p.addInitScript(() => { window.__v = []; const T = () => Math.round(performance.now());
    const faux = { speaking:false, pending:false, paused:false, cancel(){ __v.push({k:'coupe', t:T()}); }, speak(u){ __v.push({k:'dit', t:T(), x:u.text}); }, getVoices(){ return []; }, pause(){}, resume(){}, addEventListener(){}, removeEventListener(){} };
    Object.defineProperty(window, 'speechSynthesis', {value:faux, configurable:true}); window.SpeechSynthesisUtterance = class { constructor(t){ this.text = t; } };
    ['pointerdown', 'pointerup', 'click', 'keydown', 'input'].forEach(n => window.addEventListener(n, () => __v.push({k:'geste', t:T(), n}), true));
    document.addEventListener('DOMContentLoaded', () => { for(const id of ['ask', 'note']){ const el = document.getElementById(id); let old = el.textContent; new MutationObserver(() => { const nv = el.textContent; if(nv !== old){ __v.push({k:'texte', t:T(), z:id, a:old, b:nv}); old = nv; } }).observe(el, {childList:true, subtree:true, characterData:true}); } }); });
  await p.goto('file://' + (process.env.FICHIER || '/home/user/jeu-fractions/parts-et-virgules.html') + '?test' + (faute || voix ? '&lent' : '') + (voix ? '&voix' : '')); let k = 0;
  const sh = async n => { if(voix) return; await p.waitForTimeout(faute ? 350 : 700); await p.screenshot({path:`texte1/c${ci+1}${faute?'f':''}-${String(++k).padStart(2,'0')}-${n}.png`}); };
  await sh('accueil'); await p.locator('#chaps .chap').nth(ci).click();
  const etat = () => p.evaluate(() => { const S = __P.S(); return S ? {etape:S.etape, q:S.q, bon:S.bon === undefined ? null : String(S.bon), cible:S.cible || null, ask:document.getElementById('ask').textContent, note:document.getElementById('note').textContent, ans:[...document.querySelectorAll('#ans button')].map(x => ({t:x.textContent, v:x.dataset.v, off:x.disabled})), next:!document.getElementById('next').hidden, at:!!S.at, pont:!!(S.at && S.at.pont), parts:document.querySelectorAll('#scene .part').length, touche:document.getElementById('scene').classList.contains('touche'), drag:document.getElementById('scene').classList.contains('drag'), fin:!document.getElementById('fin').hidden, deb:Math.max((M => M ? M.scrollHeight - M.clientHeight : 0)(document.getElementById('milieu')), (P => P ? P.scrollHeight - P.clientHeight : 0)(document.getElementById('play'))), pastille:(A => A.classList.contains('court') && A.classList.contains('vu') && !A.querySelector('.pasbon') ? [...A.children].filter(x => x.offsetParent).map(x => x.textContent + ' ' + Math.round(x.getBoundingClientRect().height) + 'px').join('|') || 'vide' : '')(document.getElementById('ans')), hs:Math.round(document.getElementById('scene').getBoundingClientRect().height), home:!document.getElementById('home').hidden} : {home:!document.getElementById('home').hidden, fin:!document.getElementById('fin').hidden}; });
  let vu = '', tours = 0, fautes = {};
  while(tours++ < 700){ const e = await etat(); if(e.fin || e.home) break;
    const cle = e.etape + '|' + e.q + '|' + e.ask + '|' + e.note.slice(0, 20) + '|' + e.next;
    if(cle !== vu){ vu = cle; console.log(`[${e.etape}${e.q !== undefined ? '/' + e.q : ''}] ${e.ask}${e.note ? '  →  ' + e.note : ''}`); await p.waitForTimeout(voix ? 2600 : 250); { const e2 = await etat(), d = e2.deb; if(d > 6) console.log('DEBORDE ' + d + ' px'); if(await p.evaluate(() => document.getElementById('play').classList.contains('fil'))) console.log('FIL'); if(await p.evaluate(() => document.getElementById('note').classList.contains('double'))) console.log('DOUBLE · dessin ' + e2.hs + ' px · image ' + (k + 1)); if(e2.pastille) console.log('PASTILLE ' + e2.pastille + ' · dessin ' + e2.hs + ' px · image ' + (k + 1)); } { const tx = await p.evaluate(() => window.__texteTout('body').out); tx.forEach(l => { if(!TXV.has(l)){ TXV.add(l); console.log('TEXTE ' + l); } }); } if(process.env.IMAGES) await sh('e' + e.etape + (e.q !== undefined ? 'q' + e.q : '')); }
    if(e.next){ await p.locator('#next').click(); continue; }
    const libres = e.ans.filter(x => !x.off);
    if(e.bon !== null && libres.length){ const f = faute && !fautes[cle] && e.etape !== 'defi'; fautes[cle] = 1; const cible = f ? libres.find(x => x.v !== e.bon) : libres.find(x => x.v === e.bon); await p.locator(`#ans button[data-v="${cible.v}"]`).click(); continue; }
    if(e.drag && libres.some(x => x.t === 'Couper')){ const r = await p.locator('#scene').boundingBox(); const f = faute && !fautes[cle]; fautes[cle] = 1;
      await p.mouse.move(r.x + r.width*.3, r.y + r.height*.3); await p.mouse.down(); await p.mouse.move(r.x + r.width*(f ? .7 : .505), r.y + r.height*.3, {steps:8}); await p.mouse.up(); if(f) await sh('couteau-faux'); await p.locator('#ans button').click(); await p.waitForTimeout(1300); if(f) await sh('pas-juste'); continue; }
    if((ci >= 2 || e.pont) && e.at && libres.some(x => x.t === 'Valider')){ const f = faute && !fautes[cle] && e.etape !== 'defi'; fautes[cle] = 1; await p.evaluate(f => { if(window.__v) __v.push({k:'geste', t:Math.round(performance.now()), n:'robot'}); const A = __P.S().at; f ? A.rate() : A.gagne(); }, f); await p.waitForTimeout(faute ? 250 : 30); if(f) await sh('essai-faux'); await p.locator('#ans button.agir').click(); await p.waitForTimeout(60); continue; }
    if(libres.length === 1 && e.bon === null && !['Valider', 'Couper', 'Partager'].includes(libres[0].t)){ await p.locator('#ans button.agir').click(); await p.waitForTimeout(faute ? 300 : 40); continue; }
    if(e.at && libres.some(x => x.t === 'Valider')){ const f = faute && !fautes[cle] && e.etape !== 'defi'; fautes[cle] = (fautes[cle] || 0) + 1; const n = f ? e.cible.n + 1 : e.cible.n, kk = e.cible.k;
      for(let i = 0; i < 14; i++){ const v = +(await p.locator('#nparts').textContent()); if(v === n) break; await p.locator(v < n ? '#plus' : '#moins').click(); }
      const pr = await p.evaluate(() => [...document.querySelectorAll('#scene .part')].map(x => x.classList.contains('pris')));
      for(let i = 0; i < pr.length; i++){ if(pr[i] !== (i < kk)) await p.locator('#scene .part').nth(i).click({force:true}); }
      await p.locator('#ans button').click(); await p.waitForTimeout(60); continue; }
    if(libres.some(x => x.t === 'Partager')){ const f = faute && !fautes[cle]; fautes[cle] = 1; const n = f ? 4 : e.cible.n;
      for(let i = 0; i < 14; i++){ const v = +(await p.locator('#nparts').textContent()); if(v === n) break; await p.locator(v < n ? '#plus' : '#moins').click(); }
      await p.locator('#ans button').click(); await p.waitForTimeout(1300); if(f) await sh('reste'); continue; }
    if(e.cible && e.cible.n === 12 && await p.locator('#plus').count() && !(await p.locator('#plus').isDisabled())){ await p.locator('#plus').click(); continue; }
    if(e.touche && e.parts){ const pr = await p.evaluate(() => [...document.querySelectorAll('#scene .part')].map(x => x.classList.contains('pris'))); let i = pr.findIndex(x => !x); if(ci === 0 && e.etape === 2) i = await p.evaluate(() => { const w = [...document.querySelectorAll('#scene .part')].map(x => x.getBoundingClientRect().width); return w.indexOf(Math.max(...w)); }); if(i >= 0){ await p.locator('#scene .part').nth(i).click({force:true}); continue; } }
    await p.waitForTimeout(40); }
  await sh('fin'); const e = await etat(); console.log('FIN :', JSON.stringify(e), '· sauvegarde', await p.evaluate(() => localStorage.getItem('parts-virgules')));
  if(voix){ const V = await p.evaluate(() => __v), G = V.filter(x => x.k === 'geste').map(x => x.t), geste = (a, b) => G.some(t => t > a && t <= b);
    let dits = 0, coupes = 0, seuls = 0, file = []; const vus = {};
    for(const e of V){
      if(e.k === 'coupe'){ for(const d of file){ if(!geste(d.t, e.t) && e.t < d.debut + (d.fin - d.debut)*.9){ coupes++; console.log(`VOIX COUPÉE ${e.t < d.debut + 80 ? 'avant le premier mot' : 'après ' + (e.t - d.debut) + ' ms (il fallait ~' + (d.fin - d.debut) + ')'} : « ${d.x} »`); } } file = []; }
      if(e.k === 'dit'){ dits++; const debut = Math.max(e.t, file.length ? file[file.length - 1].fin : 0); file.push({x:e.x, t:e.t, debut, fin:debut + Math.round(Math.max(700, e.x.length/14*1000))}); }
      if(e.k === 'texte'){ const av = vus[e.z]; vus[e.z] = e.t;
        if(e.a.trim() && !e.b.includes(e.a.trim()) && av !== undefined && !geste(av, e.t)){ const lire = Math.max(1200, e.a.length/12*1000), court = e.t - av < lire; if(court) seuls++; console.log(`${court ? 'TEXTE PARTI SEUL' : 'texte remplacé sans geste'} (${e.z}) après ${e.t - av} ms : « ${e.a} » → « ${e.b.slice(0, 60)} »`); } } }
    console.log(`VOIX : ${dits} phrases dites · ${coupes} coupée(s) · ${seuls} texte(s) parti(s) trop vite · ${G.length} gestes`); }
  console.log('ERREURS :', errs.length ? errs : 'aucune', '· tours', tours); await b.close();
})();
