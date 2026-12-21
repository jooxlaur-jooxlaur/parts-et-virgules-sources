/* ═════════ L'AIDE : on touche « ? », puis ce qu'on veut comprendre ═════════
   Une bulle se pose à côté de la chose touchée et dit, en 2 phrases : ce que c'est, ce que ça fait.
   Règles : en mode aide, rien ne se déclenche (on peut toucher sans risque) ; la bulle ne donne jamais la réponse d'une question ;
   « Le tour » promène la bulle sur tout l'écran ; la voix lit la bulle si elle est allumée.
   REG = la liste [sélecteur, nom, texte]. On remonte depuis la chose touchée : le premier ancêtre qui a une ligne gagne. */
const AIDE = {on:false, tour:null, el:null, intro:false};
function aideBouton(cls){ const b = h('button', {class:'aideB' + (cls ? ' ' + cls : ''), type:'button', 'aria-label':'Aide : toucher ce bouton, puis ce qu’on veut comprendre', 'aria-pressed':'false', title:'Aide'}, '?'); b.onclick = e => { e.stopPropagation(); aideBascule(); }; return b; }
{ const lab = el => (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' '), mot = el => (el.textContent || '').trim().replace(/\s+/g, ' ');
  const souris = !!window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches, QUOI = souris ? 'Clique sur ce que tu veux comprendre.' : 'Touche ce que tu veux comprendre.';
  const outilDe = el => { const f = el.closest('.fen[data-id]'); return f && OUTILS.find(o => o.id === f.dataset.id); };
  const ST = {'Haut':'le haut de la fraction : combien de parts on prend', 'Bas':'le bas de la fraction : en combien de parts égales on coupe', 'Parts':'le nombre de parts égales',
    'egales:Fois':'par combien on recoupe : le haut et le bas sont multipliés ensemble', 'Fois':'combien de fois on prend la fraction',
    'A haut':'le haut de la première fraction', 'A bas':'le bas de la première fraction', 'B haut':'le haut de la deuxième fraction', 'B bas':'le bas de la deuxième fraction', '2e haut':'le haut de la deuxième fraction', '2e bas':'le bas de la deuxième fraction',
    'Quantité':'la quantité à partager : des euros, des billes…', 'Unités':'le chiffre des unités', 'Dixièmes':'le chiffre des dixièmes : le premier après la virgule', 'Centièmes':'le chiffre des centièmes : le deuxième après la virgule', 'Millièmes':'le chiffre des millièmes : le troisième après la virgule',
    'Colonnes':'les colonnes coloriées : une colonne, c’est un dixième', 'Carreaux':'les carreaux en plus : un carreau, c’est un centième', 'Carrés entiers':'les carrés entiers : pour un nombre plus grand que 1',
    'De':'l’unité de départ', 'Vers':'l’unité d’arrivée', 'Tablettes':'le nombre de tablettes à partager', '%':'le pourcentage', 'Pour':'la quantité connue', 'il faut':'ce qu’il faut pour cette quantité', 'Et pour':'la nouvelle quantité : celle qu’on cherche',
    'Départ':'le nombre de départ sur la ligne', 'Nombre':'le nombre qu’on ajoute ou qu’on enlève'};
  const SEG = {'Tablette':'Change la forme du dessin. La fraction reste la même.', 'Pizza':'Change la forme du dessin. La fraction reste la même.', 'Bouteille':'Change la forme du dessin. La fraction reste la même.',
    'Dixièmes':'Le tableau s’arrête aux dixièmes : un chiffre après la virgule.', 'Centièmes':'Le tableau va jusqu’aux centièmes : deux chiffres après la virgule.', 'Millièmes':'Le tableau va jusqu’aux millièmes : trois chiffres après la virgule.',
    '+':'Choisit l’addition.', '−':'Choisit la soustraction.', 'Longueur':'Les unités de longueur : kilomètre, mètre, centimètre.', 'Masse':'Les unités de masse : kilo, gramme.', 'Contenance':'Les unités de contenance : litre, centilitre.',
    'À l’unité':'Arrondit au nombre entier le plus proche.', 'Au dixième':'Arrondit à un chiffre après la virgule.', 'Au centième':'Arrondit à deux chiffres après la virgule.',
    'Entier × fraction':'Un nombre entier fois une fraction. Par exemple : 3 fois deux cinquièmes.', 'Fraction × fraction':'Une fraction d’une fraction. Par exemple : la moitié d’un tiers.',
    'Réduction':'Le prix baisse, comme pendant les soldes.', 'Hausse':'Le prix monte.', 'Recette':'L’histoire d’une recette. Le calcul passe par « pour 1 ».', 'Prix':'L’histoire d’un prix au kilo. Le calcul passe par « pour 1 ».', 'Vitesse':'L’histoire d’une vitesse. Le calcul passe par « pour 1 ».'};
  const PT = [[/^Glisser le nombre du bas/, 'Décale le nombre du bas d’une colonne. Pour mettre les virgules l’une sous l’autre.'], [/^(Tout effacer|Effacer)$/, 'Vide le dessin. Tu repars de zéro.'], [/^Recouper en mêmes parts$/, 'Recoupe les deux fractions en parts de même taille. Après, on peut les comparer ou les compter ensemble.'], [/^Zoom$/, 'Grossit la ligne autour du point. On voit des parts plus fines.'],
    [/^Colorier/, 'Colorie d’un coup cette part du carré.'], [/^Ranger en colonnes$/, 'Range les carreaux coloriés en colonnes de 10. On lit mieux les dixièmes.'], [/^Puissances de 10$/, 'Écrit le nom des colonnes avec des puissances de 10.'],
    [/^Remettre$/, 'Remet le nombre à sa place de départ.'], [/^Aligner les virgules$/, 'Place les virgules l’une sous l’autre. C’est la règle pour additionner des nombres à virgule.'],
    [/^Multiplier par 10/, 'Multiplie par 10. Chaque chiffre glisse d’une colonne vers la gauche.'], [/^Diviser par 10/, 'Divise par 10. Chaque chiffre glisse d’une colonne vers la droite.'], [/^Retenue|retenue/, 'La retenue : ce qui passe dans la colonne d’à côté.']];
  const DES = {parts:'Touche une part pour la prendre. Retouche-la pour la rendre.', entiers:'Plusieurs tablettes : c’est une fraction plus grande que 1. Touche les parts.', egales:'En haut, la fraction. En bas, la même, recoupée. L’orange garde la même taille.',
    comparer:'Deux fractions, l’une sous l’autre. Celle qui va le plus loin est la plus grande.', droite:'La ligne des nombres. Fais glisser le point pour placer la fraction.', quantite:'La quantité est partagée en parts égales. Touche les parts que tu prends.',
    tableau:'Le nombre en tablettes : unités, dixièmes, centièmes. Tu peux colorier avec le doigt.', carre:'Un carré de 100 carreaux. Colorie avec le doigt : un carreau, c’est un centième.', convert:'Le carré montre la fraction. Colorie, et lis son écriture à virgule.',
    glisse:'Le glisse-nombre. Fais glisser les chiffres : ils changent de colonne, la virgule ne bouge pas.', unites:'Le tableau des unités. Touche une colonne : la virgule s’y place.', arrondir:'Le nombre est entre deux nombres ronds. Fais-le glisser : le plus proche gagne.',
    posee:'L’opération posée en colonnes. Fais glisser le nombre du bas pour aligner les virgules.', ajouter:'Deux fractions. Quand les parts ont la même taille, on les compte ensemble.', fois:'Chaque tablette montre la fraction. On compte toutes les parts orange.',
    diviser:'Les tablettes sont coupées en morceaux. On compte combien de morceaux rentrent.', solde:'La barre du prix. Fais glisser pour changer le pourcentage.', proportion:'Deux lignes : ce qu’on sait, et ce qu’on cherche. On passe par « pour 1 ».', relatifs:'La ligne des nombres, avec zéro au milieu. Fais glisser le départ ou l’arrivée.'};
  const VUE = {pizza:'une pizza', barre:'une tablette', bouteille:'une bouteille de 1 litre', droite:'la droite graduée', carre:'le carré de 100', tableau:'le tableau des chiffres', ecrit:'ses écritures : fraction, virgule, pourcentage', pieces:'des pièces et des billets'};
  const scene = () => { const sv = $('scene'); if(sv.querySelector('.ocarte')) return 'Deux cartes. Tu dis si elles montrent le même nombre. Va vite : c’est un coup d’œil.';
    if(sv.querySelector('.pdes, .pcib')) return 'En haut : l’exemple. En bas : ton dessin. Règle le tien pour montrer la même quantité.';
    if(sv.classList.contains('touche')) return 'Le dessin de la leçon. Touche une part pour la prendre. Retouche-la pour la rendre.';
    if(sv.classList.contains('drag')) return 'Le dessin de la leçon. Ici, tu fais glisser ton doigt dessus pour le régler.';
    return 'Le dessin de la leçon. Il montre ce que dit la question.'; };
  /* [sélecteur, nom, texte, options] — o.t = false : pas dans le tour ; o.g : ligne générale (le robot de couverture la signale) */
  const REG = [
    ['.aideB', 'L’aide', 'Touche ce bouton. Puis touche ce que tu veux comprendre : un bouton, un dessin, un outil. Retouche-le pour sortir.'],
    ['#lectB', 'Lecture facile', 'Écarte les lettres et les lignes. Le texte se lit mieux. Retouche pour revenir.'],
    /* ── l'accueil ── */
    ['#home h1', 'Parts et virgules', 'Le nom de l’appli. Les parts : les fractions. Les virgules : les nombres à virgule.', {t:false}],
    ['.chap.go', 'Commencer', 'Ouvre le chapitre où tu t’es arrêté. La première fois : le chapitre 1.'],
    ['#proch', 'Les révisions', 'Dit quand des questions reviendront. Les revoir quelques jours après aide à retenir.'],
    ['#vite .chap, #vite button', 'À revoir', 'Des questions déjà vues, mélangées. Deux minutes, pour ne pas oublier.'],
    ['#home .ouvreBoite', 'La boîte à outils', 'Ouvre les outils : des dessins que tu règles toi-même, pour essayer librement.'],
    ['#chaps h2, #chaps h3, #chaps .partie', 'Une partie', 'Les chapitres sont rangés par parties, du plus simple au plus avancé.', {t:false}],
    ['#chaps .chap', 'Un chapitre', 'Touche pour l’ouvrir. Environ 4 minutes. Rien n’est bloqué : tu peux les faire dans l’ordre que tu veux.'],
    ['#home .pied', 'Tes données', 'Ton avancée reste sur cet appareil. Rien n’est envoyé.', {t:false}],
    /* ── la leçon : le haut ── */
    ['#quitter', 'Quitter', 'Revient à l’accueil. Ta place est gardée.'],
    ['#scene [aria-label^="Un de plus"], #scene [aria-label^="Un de moins"]', el => /plus/.test(lab(el)) ? 'Un de plus' : 'Un de moins', el => (/plus/.test(lab(el)) ? 'Ajoute 1 dans la colonne des ' : 'Enlève 1 dans la colonne des ') + lab(el).split(':').pop().trim() + '.'],
    ['#points button.la', 'Tu es ici', 'Le trait orange : la page où tu es.'],
    ['#points button:last-child', 'Le défi', 'Le dernier trait : le défi de fin. Sans aide. Touche-le pour y aller.'],
    ['#points button', el => lab(el), 'Un trait, une page. Touche-le pour aller à cette page.'],
    ['#points', 'Les pages du chapitre', 'Chaque trait est une page. L’orange : tu es ici. Touche un trait pour y aller. Le dernier : le défi.'],
    ['#voix', 'La voix', 'Allume ou coupe la voix qui lit les questions.'],
    ['#prec', 'Page précédente', 'Revient à la page d’avant.'],
    ['#suiv', 'Page suivante', 'Passe à la page d’après, même sans avoir répondu.'],
    ['#refaire', 'Recommencer', 'Rejoue cette page, avec d’autres nombres quand c’est possible.'],
    ['#regler', 'Régler', 'Change les nombres de cette page. Pour refaire l’exercice avec tes propres nombres.'],
    ['#play .ouvreBoite', 'Les outils', 'Ouvre la boîte à outils. Un outil s’ouvre à côté de la leçon, sans la fermer.'],
    /* ── la leçon : les vues liées ── */
    ['#lieLien', el => el.classList.contains('seules') ? 'Libre' : 'Lié', el => el.classList.contains('seules') ? 'Libre : sur cette page, la leçon ne donne pas de nombre à suivre. Les vues bougent seules. Touche-les pour essayer.' : 'Lié : les vues suivent le dessin de la leçon. Touche pour couper le lien, et régler les vues toi-même.'],
    ['#liePlus', 'Vues', 'Choisis les vues proposées dans ce chapitre : pizza, tablette, droite, tableau…'],
    ['#lieCache', 'Ranger les vues', 'Referme les vues, pour revoir le dessin de la leçon en grand.'],
    ['#lieDock .dv', el => 'La vue « ' + mot(el) + ' »', 'Ouvre ou referme cette vue. Une vue montre le même nombre que la leçon, d’une autre façon.'],
    ['#lieChoix .tout', el => 'La vue « ' + (mot(el.querySelector('.tnom') || el)) + ' »', 'Coche-la pour la proposer dans ce chapitre. Décoche-la pour l’enlever.'],
    ['#lieChoix button', el => lab(el), 'Ferme cette liste. Tes choix sont gardés.'],
    ['#lieChoix', 'Les vues de ce chapitre', 'La liste des vues possibles. Coche celles que tu veux voir sous le dessin.', {t:false}],
    ['.vpas', 'Un de moins, un de plus', 'Change le nombre de cette vue, un pas à la fois.'],
    ['.vzoom', 'Voir en grand', 'Ouvre cette vue sur tout l’écran.'],
    ['.vfl', 'Voir la suite', 'Le dessin est plus long que la fenêtre. Touche pour le faire défiler. Tu peux aussi le faire glisser.'],
    ['.vcel', 'Une colonne du tableau', 'Chaque colonne a son chiffre : unités, dixièmes, centièmes. Touche une colonne pour la choisir.'],
    ['.gx', 'Fermer', 'Referme la vue en grand.'],
    ['.vretour', 'Revenir', 'Remet cette vue sur le nombre de la leçon.'],
    ['.vautre', 'Une autre vue', 'Propose une vue qui sait dessiner ce nombre.'],
    ['.vcap', 'Ce que montre la vue', 'Le nombre dessiné par cette vue, écrit en mots.', {t:false}],
    ['#vGrand .gcarte', el => 'En grand', 'La même vue, sur tout l’écran. Elle suit toujours la leçon.', {t:false}],
    ['.vue[data-vue]', el => 'Une vue', el => 'Le même nombre que le dessin, montré avec ' + (VUE[el.dataset.vue] || 'un autre dessin') + '. Elle suit la leçon toute seule.'],
    ['#lieMot', 'Le lien', 'Dit ce que montrent les vues en ce moment.', {t:false}],
    /* ── la leçon : le milieu et le bas ── */
    ['#scene, #cadre', 'Le dessin', scene],
    ['#vif', 'Où tu en es', 'Le nom de l’exercice, ou ce que tu es en train de régler.', {t:false}],
    ['#ask', 'La question', 'Lis-la, ou écoute-la avec le haut-parleur. Une phrase à la fois.'],
    ['#note', 'L’explication', 'Elle arrive après ta réponse. Elle dit pourquoi, en quelques mots.'],
    ['#outils', 'Le compteur', 'Touche − ou + pour changer le nombre. Le dessin suit.'],
    ['#ans .agir', el => mot(el), 'Quand ton dessin est prêt, touche ici pour le faire vérifier. Si ce n’est pas ça, tu réessaies.'],
    ['#ans button', 'Une réponse', 'Touche la réponse que tu penses juste. Une erreur ne bloque rien : l’explication arrive.'],
    ['#next', el => mot(el), 'Passe à la suite.'],
    /* ── régler la page ── */
    ['#reglFermer', 'Terminé', 'Referme les réglages. La page repart avec tes nombres.'],
    ['#reglDefaut', 'Valeurs de départ', 'Remet les nombres prévus au début.'],
    ['#reglCorps .rb button', el => /^Moins/.test(lab(el)) ? 'Moins' : 'Plus', el => (/^Moins/.test(lab(el)) ? 'Enlève 1 à ce nombre : « ' : 'Ajoute 1 à ce nombre : « ') + mot(el.closest('.rligne').querySelector('span') || el).slice(0, 40) + ' ».'],
    ['#reglCorps output', 'Le nombre choisi', 'Le nombre que tu as réglé. Change-le avec − et +.'],
    ['#reglCorps .rligne', el => 'Régler « ' + mot(el.querySelector('label, small, b, .rnom') || el).slice(0, 30) + ' »', 'Change ce nombre avec − et +. La page se redessine avec lui.'],
    ['#regl', 'Régler cette page', 'Ici, tu changes les nombres de l’exercice.', {t:false}],
    /* ── la fin d'un chapitre ── */
    ['#finTitre', 'Chapitre fini', 'Le chapitre est terminé. En dessous : ce que tu sais faire maintenant.', {t:false}],
    ['#finListe', 'Ce que tu sais', 'La liste de ce que tu sais faire maintenant. La dernière ligne : où ça sert dans ta vie.'],
    ['#finBtns button', el => mot(el), el => /suivant|Chapitre \d/i.test(mot(el)) ? 'Ouvre le chapitre d’après.' : /accueil/i.test(mot(el)) ? 'Revient à la liste des chapitres.' : /refai|rejou|encore|recommenc/i.test(mot(el)) ? 'Rejoue ce chapitre, avec d’autres nombres.' : 'Touche pour continuer.'],
    /* ── la boîte à outils ── */
    ['#tiroirFermer', 'Fermer', 'Referme la boîte à outils.'],
    ['#tliste .tout', el => { const o = OUTILS.find(o => o.id === el.dataset.outil); return o ? o.t : 'Un outil'; }, el => { const o = OUTILS.find(o => o.id === el.dataset.outil); return (o ? o.d + ' ' : '') + 'Touche pour l’ouvrir.'; }],
    ['#tliste > h3, #tliste > .rayon, #tliste > small', 'Un rayon', 'Les outils sont rangés par rayons. En haut : ceux qui vont avec ta page.', {t:false}],
    ['#lienOutils', 'Les outils suivent la leçon', 'Allumé : un outil prend tout seul les nombres de ta page. Éteint : tu le règles toi-même.'],
    ['#allerTable', 'Les outils seuls', 'Cache la leçon. Il ne reste que tes outils, côte à côte.'],
    ['#toutFermer', 'Tout fermer', 'Ferme tous les outils ouverts.'],
    ['#tableOutils', 'Outils', 'Ouvre la boîte à outils.'], ['#tableRetour', 'Revenir à la leçon', 'Remontre la leçon. Tes outils restent ouverts.'],
    ['#tablevide', 'La table des outils', 'Aucun outil ouvert. Ouvre la boîte à outils pour en poser un.', {t:false}],
    ['#tiroir', 'La boîte à outils', 'Tous les outils. Touche un outil : il s’ouvre.', {t:false}],
    /* ── une fenêtre d'outil ── */
    ['.fpoig', 'La poignée', 'Tire vers le haut pour agrandir les outils. Vers le bas pour les réduire.'],
    ['.fnom', el => 'L’onglet « ' + lab(el) + ' »', 'Un outil ouvert. Touche son onglet pour le voir.'],
    ['.fplus', 'Un autre outil', 'Ouvre la boîte pour ajouter un outil.'], ['.fhaut', 'Agrandir', 'Donne plus de place aux outils.'], ['.fbas', 'Réduire', 'Donne plus de place à la leçon.'],
    ['.fx, .ferme', 'Fermer l’outil', 'Ferme cet outil. Tu le retrouves dans la boîte à outils.'],
    ['.fbar button[data-mv]', 'Déplacer', 'Déplace cette fenêtre d’un cran, à gauche ou à droite.'],
    ['.fbar', el => { const o = outilDe(el); return o ? o.t : 'La leçon'; }, 'La barre de la fenêtre. Attrape-la pour déplacer la fenêtre.'],
    ['.fsuit', 'L’outil et la leçon', 'Dit si l’outil suit ta page. « Parie d’abord » : il attend ta réponse, pour ne pas la souffler.'],
    ['.octl .st', el => { const s2 = el.querySelector('small'); return 'Le compteur « ' + (s2 ? mot(s2) : '') + ' »'; }, el => { const s2 = el.querySelector('small'), k = s2 ? mot(s2) : '', o = outilDe(el); return 'Règle ' + (ST[(o ? o.id : '') + ':' + k] || ST[k] || 'ce nombre') + '. Touche − ou +. Le dessin suit.'; }],
    ['[aria-label^="Glisser le nombre du bas"]', el => lab(el).includes('gauche') ? 'Vers la gauche' : 'Vers la droite', 'Décale le nombre du bas d’une colonne. Pour mettre les virgules l’une sous l’autre.'],
    ['.octl .st button', el => /^Moins/.test(lab(el)) ? 'Moins' : 'Plus', el => { const k = lab(el).split(' : ').slice(1).join(' : '), o = outilDe(el); return (/^Moins/.test(lab(el)) ? 'Enlève 1. ' : 'Ajoute 1. ') + 'Ce compteur règle ' + (ST[(o ? o.id : '') + ':' + k] || ST[k] || 'ce nombre') + '.'; }],
    ['.octl input, .fen input, #feuille input', el => 'Écrire « ' + (lab(el) || 'un nombre') + ' »', 'Écris ton nombre ici, avec le clavier. Le dessin suit.'],
    ['.octl .seg button', el => '« ' + mot(el) + ' »', el => SEG[mot(el)] || 'Un choix. Touche-le : le dessin change.'],
    ['.octl .champ', el => 'Écrire « ' + mot(el).replace(/€$/, '').trim() + ' »', 'Écris ton nombre ici, avec le clavier. Le dessin suit.'],
    ['.octl button, .otxt button, .ob > button, .recol button', el => lab(el).split(' : ')[0], el => { const l = lab(el), m = PT.find(([r]) => r.test(l)); return m ? m[1] : null; }],
    ['.ovisu', el => { const o = outilDe(el); return o ? 'Le dessin de l’outil' : 'Le dessin'; }, el => { const o = outilDe(el); return (o && DES[o.id]) || 'Le dessin de l’outil. Il change quand tu changes les nombres.'; }],
    ['.otxt', 'Ce que dit l’outil', 'L’outil écrit ici, en chiffres, ce que montre son dessin.'],
    ['.fen[data-id]:not(#fenLecon)', el => { const o = outilDe(el); return o ? o.t : 'Un outil'; }, el => { const o = outilDe(el); return (o ? o.d + ' ' : '') + 'Change ses nombres : le dessin suit.'; }, {t:false}],
    ['#feuille', 'Les outils', 'Tes outils ouverts. La leçon reste au-dessus.', {t:false}],
    /* ── les grandes zones, en dernier recours ── */
    ['#home', 'L’accueil', 'Tous les chapitres, du plus simple au plus avancé. Touche un chapitre pour l’ouvrir.', {t:false, z:true}],
    ['#play', 'La leçon', 'En haut : le dessin. Au milieu : la question. En bas : les réponses.', {t:false, z:true}],
    ['#fin', 'La fin du chapitre', 'Ce que tu sais faire maintenant, et la suite.', {t:false, z:true}]
  ];
  const GEN = ['button, [role=button], a, input, select, summary', el => lab(el).slice(0, 40) || 'Un bouton', el => 'Ce bouton : ' + (lab(el) || 'une action') + '.', {g:true}];
  const txt = (v, el) => typeof v === 'function' ? v(el) : v;
  /* à qui appartient ce qu'on a touché ? */
  const resous = cible => { for(let el = cible; el && el.nodeType === 1 && el !== document.documentElement; el = el.parentElement){ if(el.closest && el.id === 'aideUI') return null;
      for(const L of REG){ if(el.matches(L[0])){ const t = txt(L[2], el); if(t) return {el, L, nom:txt(L[1], el), txt:t}; } }
      if(el.matches(GEN[0])) return {el, L:GEN, nom:txt(GEN[1], el), txt:txt(GEN[2], el)}; }
    return null; };

  /* ───────── l'interface : zones, anneau, bulle, barre ───────── */
  const zones = h('div', {id:'aideZones', 'aria-hidden':'true'}), anneau = h('div', {id:'aideAnneau', 'aria-hidden':'true'}), fleche = h('i', {id:'aideFleche', 'aria-hidden':'true'}),
    bNom = h('b', {id:'aideNom'}), bTxt = h('p', {id:'aideTxt'}), bNum = h('span', {id:'aideNum'}), bPrec = h('button', {id:'aidePrec', type:'button', 'aria-label':'Bulle précédente'}, '‹'), bSuiv = h('button', {id:'aideSuiv', type:'button'}, 'Suivant ›'),
    bOk = h('button', {id:'aideOk', type:'button'}, 'J’ai compris'), bEssai = h('button', {id:'aideEssai', type:'button'}, 'Montre-moi'),
    pTour = h('div', {id:'aidePas'}, bPrec, bNum, bSuiv), pIntro = h('div', {id:'aideIntro'}, bOk, bEssai),
    bulle = h('div', {id:'aideBulle', role:'status', 'aria-live':'polite'}, fleche, bNom, bTxt, pTour, pIntro),
    barTxt = h('span', {id:'aideDis'}, QUOI), barTour = h('button', {id:'aideTourB', type:'button'}, 'Le tour'), barFin = h('button', {id:'aideFin', type:'button', 'aria-label':'Fermer l’aide'}, 'Fermer'),
    barre2 = h('div', {id:'aideBarre'}, h('b', {class:'aidePt', 'aria-hidden':'true'}, '?'), barTxt, barTour, barFin), UI = h('div', {id:'aideUI', hidden:''}, zones, anneau, bulle, barre2);
  document.body.append(UI);
  const vp = () => ({w:document.documentElement.clientWidth, hh:window.innerHeight});
  const boite = el => { const r = el.getBoundingClientRect(), V = vp(), x = Math.max(4, r.left), y = Math.max(4, r.top); return {x, y, w:Math.max(8, Math.min(V.w - 4, r.right) - x), hh:Math.max(8, Math.min(V.hh - 4, r.bottom) - y), vide:r.width < 2 || r.height < 2 || r.bottom < 2 || r.top > V.hh - 2 || r.right < 2 || r.left > V.w - 2}; };
  /* visible, et pas caché sous une autre couche (un tiroir, une fenêtre) */
  const dessus = el => { const b = boite(el); if(b.vide) return false; const c = getComputedStyle(el); if(c.visibility === 'hidden' || c.display === 'none') return false;
    return [[.5, .5], [.2, .3], [.8, .7]].some(([fx, fy]) => { /* la bulle de l'aide ne compte pas : elle peut passer devant */ const t = document.elementsFromPoint(b.x + b.w*fx, b.y + b.hh*fy).find(x => !x.closest('#aideUI')); return t && (t === el || el.contains(t) || t.contains(el) && (el.disabled || resous(t) && resous(t).el === el)); }); };
  const dit = t => { if(!save.voix || !window.speechSynthesis || TEST && !location.search.includes('voix')) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(voixMots(t)); u.lang = 'fr-FR'; u.rate = .95; speechSynthesis.speak(u); } catch(e){} };
  const pose = (el, nom, t, mode) => { AIDE.el = el; bNom.textContent = nom; bTxt.innerHTML = typoT(t); pTour.hidden = mode !== 'tour'; pIntro.hidden = mode !== 'intro'; bulle.hidden = anneau.hidden = false; place(); dit(nom + '. ' + t); };
  const place = () => { const el = AIDE.el; if(!el || !el.isConnected){ bulle.hidden = anneau.hidden = true; return; } const b = boite(el), V = vp();
    anneau.style.transform = `translate(${b.x - 4}px, ${b.y - 4}px)`; anneau.style.width = b.w + 8 + 'px'; anneau.style.height = b.hh + 8 + 'px';
    bulle.style.maxWidth = Math.min(340, V.w - 16) + 'px'; const bw = bulle.offsetWidth, bh = bulle.offsetHeight, bas = barre2.classList.contains('haut') ? 0 : barre2.offsetHeight + 10, haut = barre2.classList.contains('haut') ? barre2.offsetHeight + 10 : 0;
    const sous = b.y + b.hh + 14 + bh <= V.hh - 8 - bas, sur = b.y - 14 - bh >= 8 + haut, y = sous ? b.y + b.hh + 14 : sur ? b.y - 14 - bh : Math.max(8 + haut, Math.min(V.hh - bh - 8 - bas, b.y + b.hh/2 - bh/2)),
      x = Math.max(8, Math.min(V.w - bw - 8, b.x + b.w/2 - bw/2));
    bulle.style.transform = `translate(${x}px, ${y}px)`; bulle.classList.toggle('sur', !sous && sur); bulle.classList.toggle('dans', !sous && !sur); fleche.style.left = Math.max(16, Math.min(bw - 30, b.x + b.w/2 - x - 7)) + 'px'; };
  /* la barre se met en haut quand la chose expliquée est tout en bas */
  const barreOu = () => {};
  /* toutes les choses expliquées, visibles en ce moment */
  const visibles = tour => { const R = [], vu = new Set(); for(const L of REG){ if(tour && L[3] && L[3].t === false) continue; let n = 0; /* dans le tour : une chose de chaque sorte. Mais le contenu d'un outil (son dessin, ses compteurs) est montré dans chaque outil ouvert. */ const parOutil = tour && /^\.(octl|ovisu|otxt)/.test(L[0]), faits = new Set();
      for(const el of document.querySelectorAll(L[0])){ if(vu.has(el) || el.closest('#aideUI') || !dessus(el)) continue; const r = resous(el); if(!r || r.el !== el) continue; if(parOutil){ const f = el.closest('.fen, #feuille'); if(faits.has(f)) continue; faits.add(f); } vu.add(el); R.push(r); if(!parOutil && ++n >= (tour ? 1 : 40)) break; } }
    return R; };
  /* Avec une souris : pas de traits partout. Un seul, sous le pointeur : il suit la souris. Au doigt : tout ce qui s'explique est entouré. */
  let survol = null;
  const dessine = () => { if(!AIDE.on) return; zones.textContent = '';
    if(souris){ if(survol && survol.isConnected && survol !== AIDE.el){ const b = boite(survol); if(!b.vide) zones.append(h('i', {class:'survol', style:`transform:translate(${b.x - 2}px, ${b.y - 2}px);width:${b.w + 4}px;height:${b.hh + 4}px`})); } if(AIDE.el) place(); return; }
    const V = visibles(false).filter(r => !(r.L[3] && r.L[3].z)); /* une boîte qui contient déjà des choses entourées n'est pas entourée : moins de traits, même aide */ for(const r of V){ if(V.some(x => x.el !== r.el && r.el.contains(x.el))) continue; const b = boite(r.el); zones.append(h('i', {style:`transform:translate(${b.x - 2}px, ${b.y - 2}px);width:${b.w + 4}px;height:${b.hh + 4}px`})); } if(AIDE.el) place(); };
  let rafD = 0; const redessine = () => { cancelAnimationFrame(rafD); rafD = requestAnimationFrame(dessine); };
  const explique = cible => { const r = resous(cible); if(!r) return; AIDE.tour = null; barreOu(r.el); pose(r.el, r.nom, r.txt, 'un'); };
  /* ───────── le tour : la bulle va d'une chose à l'autre, de haut en bas ───────── */
  const pas = k => { const T = AIDE.tour; if(!T) return; T.k = Math.max(0, Math.min(T.L.length - 1, k)); const r = T.L[T.k]; if(!r.el.isConnected || !dessus(r.el)){ if(T.k < T.L.length - 1) return pas(T.k + 1); return finTour(); }
    bNum.textContent = (T.k + 1) + ' sur ' + T.L.length; bPrec.disabled = T.k === 0; bSuiv.textContent = T.k === T.L.length - 1 ? 'Fini' : 'Suivant ›'; barreOu(r.el); pose(r.el, r.nom, r.txt, 'tour'); };
  const finTour = () => { AIDE.tour = null; AIDE.el = null; bulle.hidden = anneau.hidden = true; barre2.classList.remove('haut'); barTxt.textContent = QUOI; };
  const tour = () => { /* fenêtre par fenêtre (de gauche à droite, ou de haut en bas), et dans chaque fenêtre de haut en bas. Jusqu'au bout : pas de limite. */ const ou = el => { const c = el.closest('.fen, #feuille, #tiroir, #regl, #vGrand, #lieChoix'); return c ? boite(c) : {x:0, y:0}; }, ordre = (a, c) => Math.abs(a.y - c.y) > 18 ? a.y - c.y : a.x - c.x;
    const L = visibles(true).map(r => ({r, b:boite(r.el), g:ou(r.el)})).sort((a, c) => Math.abs(a.g.x - c.g.x) > 40 ? a.g.x - c.g.x : Math.abs(a.g.y - c.g.y) > 40 ? a.g.y - c.g.y : ordre(a.b, c.b)).map(x => x.r); if(!L.length) return; AIDE.tour = {L, k:0}; barTxt.textContent = 'Le tour de cet écran.'; pas(0); };
  bulle.onclick = e => { if(e.target.closest('button') || AIDE.intro) return; if(AIDE.tour) return; AIDE.el = null; bulle.hidden = anneau.hidden = true; };
  bSuiv.onclick = () => { const T = AIDE.tour; if(!T) return; T.k >= T.L.length - 1 ? finTour() : pas(T.k + 1); }; bPrec.onclick = () => AIDE.tour && pas(AIDE.tour.k - 1); barTour.onclick = tour; barFin.onclick = () => aideBascule(false);
  /* ───────── entrer, sortir ───────── */
  let horloge = 0;
  window.aideBascule = force => { const on = force === undefined ? !AIDE.on : !!force; if(AIDE.intro) finIntro(); if(on === AIDE.on) return; AIDE.on = on; UI.hidden = !on; document.documentElement.classList.toggle('aide', on); barre2.hidden = false;
    document.querySelectorAll('.aideB').forEach(b => b.setAttribute('aria-pressed', String(on))); AIDE.el = AIDE.tour = null; bulle.hidden = anneau.hidden = true; barre2.classList.remove('haut'); barTxt.textContent = QUOI;
    clearInterval(horloge); if(on){ if(window.speechSynthesis) speechSynthesis.cancel(); dessine(); horloge = setInterval(dessine, 700); dit(QUOI); } else { zones.textContent = ''; if(window.speechSynthesis) speechSynthesis.cancel(); } };
  /* En mode aide, rien ne se déclenche : on arrête le toucher avant qu'il arrive au bouton, et on explique à la place. (Faire défiler la page reste possible.) */
  const aMoi = e => e.target.closest && e.target.closest('#aideBulle, #aideBarre, .aideB');
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'dblclick', 'contextmenu'].forEach(ev => window.addEventListener(ev, e => { if(AIDE.intro && !aMoi(e) && ev === 'pointerdown') finIntro(); if(aMoi(e)){ /* toucher l'aide ne ferme pas un panneau ouvert dessous */ e.stopImmediatePropagation(); return; } if(!AIDE.on) return; e.stopImmediatePropagation(); if((ev === 'pointerdown' || ev === 'mousedown') && e.target.closest('input, select, textarea, label')) e.preventDefault(); }, true));
  window.addEventListener('pointermove', e => { if(!AIDE.on || !souris || e.pointerType === 'touch') return; const r = aMoi(e) ? null : resous(eteint(e) || e.target), el = r && !(r.L[3] && r.L[3].z) ? r.el : null; if(el !== survol){ survol = el; redessine(); } }, true);
  /* Un bouton éteint ne reçoit pas le toucher : on le retrouve sous le doigt. */
  const eteint = e => [...document.querySelectorAll('button:disabled, input:disabled')].find(b => { if(b.closest('#aideUI') || !e.target.contains(b)) return false; const r = b.getBoundingClientRect(); return r.width > 2 && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
  window.addEventListener('click', e => { if(!AIDE.on || aMoi(e)) return; e.preventDefault(); e.stopImmediatePropagation(); explique(eteint(e) || e.target); }, true);
  window.addEventListener('keydown', e => { if(e.key === 'Escape' && (AIDE.on || AIDE.intro)){ e.stopImmediatePropagation(); AIDE.intro ? finIntro() : aideBascule(false); return; } if(!AIDE.on) return;
    if(AIDE.tour && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')){ e.preventDefault(); e.stopPropagation(); e.key === 'ArrowRight' ? bSuiv.click() : bPrec.click(); return; }
    if((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement !== document.body && !aMoi({target:document.activeElement})){ e.preventDefault(); e.stopPropagation(); explique(document.activeElement); } }, true);
  window.addEventListener('resize', redessine); document.addEventListener('scroll', redessine, true);
  /* ───────── la première fois : une seule bulle, sur le bouton « ? » ───────── */
  const finIntro = () => { if(!AIDE.intro) return; AIDE.intro = false; document.documentElement.classList.remove('aideIntro'); if(!AIDE.on){ UI.hidden = true; AIDE.el = null; } barre2.hidden = false; };
  const intro = () => { const b = [...document.querySelectorAll('.aideB')].find(dessus); if(!b || AIDE.on) return false; AIDE.intro = true; UI.hidden = false; barre2.hidden = true; zones.textContent = ''; document.documentElement.classList.add('aideIntro');
    pose(b, 'Besoin d’aide ?', 'Touche ce bouton « ? ». Puis touche ce que tu veux comprendre : un bouton, un dessin, un outil.', 'intro'); return true; };
  bOk.onclick = finIntro; bEssai.onclick = () => { finIntro(); aideBascule(true); tour(); };
  /* ───────── poser les boutons « ? » et « Lecture facile » ───────── */
  $('home').prepend(aideBouton('coin')); $('tete').insertBefore(aideBouton(), $('voix')); $('fin').prepend(aideBouton('coin')); document.querySelector('#tiroir .ttete').insertBefore(aideBouton(), $('tiroirFermer')); $('tablebar').append(aideBouton());
  const lectB = h('button', {id:'lectB', class:'pilule', type:'button', 'aria-pressed':'false'}, h('b', {'aria-hidden':'true'}, 'Aa'), ' Lecture facile'), lect = () => { document.documentElement.classList.toggle('lectFacile', !!save.lect); lectB.setAttribute('aria-pressed', String(!!save.lect)); };
  lectB.onclick = () => { save.lect = !save.lect; garde(); lect(); }; document.querySelector('#home .ouvreBoite').after(lectB); lect();
  /* L'appareil garde-t-il quelque chose ? Sinon la bulle d'accueil reviendrait à chaque ouverture : à la place, le bouton de l'accueil porte son nom, « ? Aide ». */
  const memoire = (() => { try { const k = 'parts-virgules-essai'; localStorage.setItem(k, '1'); const ok = localStorage.getItem(k) === '1'; localStorage.removeItem(k); return ok; } catch(e){ return false; } })();
  if(!memoire){ const b = document.querySelector('#home .aideB'); b.classList.add('mot'); b.append(h('span', null, 'Aide')); document.documentElement.classList.add('sansMemoire'); }
  AIDE.depart = () => { if(!memoire) return; if(save.aideVue || TEST && !location.search.includes('intro')) return; setTimeout(() => { if(intro()){ save.aideVue = 1; garde(); } }, 700); };
  if(TEST) setTimeout(() => window.__P && Object.assign(window.__P, {AIDE, aide:{REG, resous, visibles, tour, intro, explique, gen:r => r.L === GEN, zone:r => !!(r.L[3] && r.L[3].z)}}), 0);
}
