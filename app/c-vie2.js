/* ═════════ DANS LA VRAIE VIE : 50 situations de plus ═════════
   Aucun dessin, aucun indice de chapitre : il faut reconnaître soi-même de quoi il s'agit (fraction, virgule, pourcentage, proportion, négatif).
   th = le thème (argent, cuisine, temps, mesures, gens, tech) : le tirage en mélange plusieurs. La première réponse est la bonne ; les autres sont les erreurs connues. */
VIE.push(
  {th:'argent', ico:'🧾', q:'L’addition : 36 €. Vous êtes 4. Chacun paie…', opts:['9 €', '32 €', '4 €'], dit:'Un quart de 36 € : 36 ÷ 4 = 9 €.'},
  {th:'argent', ico:'🛍️', q:'Un article à 40 €. Le mieux : −30 % ou −15 € ?', opts:['−15 €', '−30 %', 'Pareil'], dit:'30 % de 40 € : 12 €. C’est moins que 15 €.'},
  {th:'argent', ico:'🏷️', q:'« 2 achetés, le 3e offert ». La réduction, c’est…', opts:['Un tiers', 'La moitié', 'Un quart'], dit:'Tu paies 2 articles sur 3. Un sur 3 est offert : un tiers.'},
  {th:'argent', ico:'🧴', q:'250 mL à 2 €, ou 500 mL à 3,50 €. Le moins cher au litre :', opts:['Le 500 mL', 'Le 250 mL', 'Pareil'], dit:'Deux petits : 500 mL pour 4 €. Le grand : 3,50 €.'},
  {th:'argent', ico:'💼', q:'Commission de 10 % sur une vente de 2 000 €.', opts:['200 €', '20 €', '1 990 €'], dit:'10 % : un dixième. 2 000 ÷ 10 = 200 €.'},
  {th:'argent', ico:'🏠', q:'Salaire : 1 500 €. Le loyer en prend un tiers.', opts:['500 €', '300 €', '1 497 €'], dit:'1 500 partagés en 3 : 500 €.'},
  {th:'argent', ico:'🪙', q:'Tu paies 3,60 € avec un billet de 5 €. On te rend…', opts:['1,40 €', '2,40 €', '1,60 €'], dit:'De 3,60 à 4 : 0,40. De 4 à 5 : 1. En tout 1,40 €.'},
  {th:'argent', ico:'🧮', q:'Prix hors taxe : 100 €. TVA de 20 %. Prix à payer :', opts:['120 €', '102 €', '80 €'], dit:'20 % de 100 € : 20 €. 100 + 20 = 120 €.'},
  {th:'argent', ico:'📈', q:'Un abonnement passe de 20 € à 25 €. Il a augmenté de…', opts:['25 %', '5 %', '20 %'], dit:'Hausse : 5 €. 5 sur 20 : un quart. 25 %.'},
  {th:'argent', ico:'🎟️', q:'Tarif réduit : moitié prix. Le billet vaut 9 €. Tu paies…', opts:['4,50 €', '4,05 €', '18 €'], dit:'La moitié de 9 € : 4,50 €.'},
  {th:'argent', ico:'🐖', q:'Tu mets 2,50 € de côté par semaine. En 4 semaines :', opts:['10 €', '8,50 €', '6,50 €'], dit:'4 fois 2,50 € : 10 €.'},
  {th:'argent', ico:'💳', q:'Un téléphone à 300 €, payé en 4 fois. Chaque fois :', opts:['75 €', '296 €', '1 200 €'], dit:'300 partagés en 4 : 75 €.'},
  {th:'argent', ico:'⛽', q:'Tu mets 20 L d’essence à 1,80 € le litre.', opts:['36 €', '21,80 €', '3,60 €'], dit:'20 fois 1,80 € : 2 fois 18 €. 36 €.'},
  {th:'argent', ico:'🎮', q:'Jeu à 60 €, −20 %. Puis encore −10 € en caisse.', opts:['38 €', '30 €', '42 €'], dit:'20 % de 60 € : 12 €. 60 − 12 = 48. Puis 48 − 10 = 38 €.'},
  {th:'argent', ico:'🏦', q:'Ton compte est à −12,50 €. Tu reçois 50 €.', opts:['37,50 €', '62,50 €', '−37,50 €'], dit:'12,50 € pour revenir à zéro. Il reste 37,50 €.'},
  {th:'argent', ico:'📒', q:'3 cahiers coûtent 4,50 €. 5 cahiers :', opts:['7,50 €', '6,50 €', '22,50 €'], dit:'Un cahier : 1,50 €. 5 cahiers : 7,50 €.'},
  {th:'cuisine', ico:'🥛', q:`Recette : ${fr(3, 4)} de litre de lait. Tu doubles la recette.`, opts:['1,5 L', fr(6, 8) + ' de litre', fr(3, 8) + ' de litre'], dit:'2 fois 3 quarts : 6 quarts. Un litre et demi.'},
  {th:'cuisine', ico:'🍰', q:'Gâteau pour 8. Vous êtes 4. Les 250 g de farine deviennent…', opts:['125 g', '246 g', '500 g'], dit:'Moitié de monde : moitié de farine. 125 g.'},
  {th:'cuisine', ico:'🥄', q:'Une demi-cuillère de sel, 3 fois. En tout :', opts:['Une cuillère et demie', '3 cuillères et demie', 'Un sixième de cuillère'], dit:'3 demis : 1 entier et 1 demi.'},
  {th:'cuisine', ico:'🧃', q:'Brique de 1 L. Tu sers 4 verres de 0,2 L. Il reste…', opts:['0,2 L', '0,8 L', '0,6 L'], dit:'4 fois 0,2 : 0,8 L servis. 1 − 0,8 = 0,2 L.'},
  {th:'cuisine', ico:'🍫', q:'Tablette de 200 g, à 70 % de cacao. Cacao :', opts:['140 g', '70 g', '130 g'], dit:'10 % de 200 g : 20 g. 7 fois : 140 g.'},
  {th:'cuisine', ico:'🍗', q:'Poulet : 12 € le kilo. Tu en prends 0,5 kg.', opts:['6 €', '60 €', '12,50 €'], dit:'0,5 kg : un demi-kilo. La moitié de 12 € : 6 €.'},
  {th:'cuisine', ico:'🥤', q:'Une bouteille de 1,5 L remplit combien de verres de 0,25 L ?', opts:['6', '4', '15'], dit:'4 verres dans 1 litre. 2 dans un demi-litre. 6 verres.'},
  {th:'cuisine', ico:'🍕', q:'Il reste 3 huitièmes de pizza. Tu en manges 1 huitième. Il reste…', opts:['Un quart', 'Un huitième', 'La moitié'], dit:'3 huitièmes moins 1 huitième : 2 huitièmes. C’est un quart.'},
  {th:'temps', ico:'⏱️', q:'1,5 heure, c’est…', opts:['1 h 30', '1 h 50', '1 h 05'], dit:'0,5 heure : une demi-heure. 30 minutes.'},
  {th:'temps', ico:'🚗', q:'Le GPS annonce 2,25 heures de route. C’est…', opts:['2 h 15', '2 h 25', '2 h 45'], dit:'0,25 heure : un quart d’heure. 15 minutes.'},
  {th:'temps', ico:'📺', q:'4 épisodes de trois quarts d’heure. En tout :', opts:['3 heures', '4 h 45', '1 heure'], dit:'4 fois 3 quarts : 12 quarts. 3 heures.'},
  {th:'temps', ico:'🕐', q:'20 minutes, c’est quelle part d’une heure ?', opts:['Un tiers', 'Un cinquième', '0,20 heure'], dit:'3 fois 20 minutes : 60 minutes. Donc un tiers.'},
  {th:'temps', ico:'😴', q:'Tu dors 8 heures par jour. Quelle part de la journée ?', opts:['Un tiers', 'Un huitième', 'La moitié'], dit:'24 heures partagées en 3 : 8 heures.'},
  {th:'temps', ico:'⏳', q:'Un quart d’heure, puis une demi-heure. En tout :', opts:['45 minutes', '40 minutes', '1 heure'], dit:'15 minutes + 30 minutes : 45 minutes. Trois quarts d’heure.'},
  {th:'temps', ico:'🚶', q:'Tu marches 4 km en 1 heure. En 1 h 30 :', opts:['6 km', '5,30 km', '4,5 km'], dit:'Une demi-heure : 2 km de plus. 6 km.'},
  {th:'mesures', ico:'📏', q:'Tu mesures 1,6 m. Ton frère 1,58 m. Le plus grand :', opts:['Toi', 'Ton frère', 'Pareil'], dit:'1,6, c’est 1,60. Plus que 1,58.'},
  {th:'mesures', ico:'🏊', q:'Record : 25,3 s. Ton temps : 25,28 s. Record battu ?', opts:['Oui', 'Non'], dit:'25,3, c’est 25,30. 25,28 est plus petit : tu es plus rapide.'},
  {th:'mesures', ico:'🚴', q:'3 tours de 2,5 km. En tout :', opts:['7,5 km', '6,5 km', '5,5 km'], dit:'3 fois 2 : 6. 3 fois 0,5 : 1,5. En tout 7,5 km.'},
  {th:'mesures', ico:'🗺️', q:'Sur une carte, 1 cm vaut 2 km. 3,5 cm valent…', opts:['7 km', '5,5 km', '1,75 km'], dit:'3,5 fois 2 : 7 km.'},
  {th:'mesures', ico:'💊', q:'Un demi-comprimé matin et soir, pendant 4 jours.', opts:['4 comprimés', '8 comprimés', '2 comprimés'], dit:'2 demis par jour : 1 comprimé. En 4 jours : 4.'},
  {th:'mesures', ico:'🌡️', q:'Ce matin : −2,5 °C. Cet après-midi : 4 °C. L’écart :', opts:['6,5 degrés', '1,5 degré', '2,5 degrés'], dit:'De −2,5 à 0 : 2,5. De 0 à 4 : 4. En tout 6,5.'},
  {th:'mesures', ico:'🚙', q:'Voiture : 6 L pour 100 km. Pour 250 km :', opts:['15 L', '12 L', '8,5 L'], dit:'100 km : 6 L. 50 km : 3 L. 250 km : 6 + 6 + 3 = 15 L.'},
  {th:'mesures', ico:'🎨', q:'Peinture : 1 pot pour 10 m². Pour un mur de 25 m², tu achètes…', opts:['3 pots', '2 pots', '25 pots'], dit:'25 ÷ 10 = 2,5. On n’achète pas un demi-pot : 3 pots.'},
  {th:'mesures', ico:'📄', q:'Un cheveu : 0,07 mm. Une feuille : 0,1 mm. Le plus épais :', opts:['La feuille', 'Le cheveu', 'Pareil'], dit:'0,1, c’est 0,10. Plus que 0,07.'},
  {th:'gens', ico:'🚌', q:'1 élève sur 5 vient en bus. Sur 30 élèves :', opts:['6', '5', '25'], dit:'30 partagés en 5 : 6.'},
  {th:'gens', ico:'⚽', q:'12 élèves sur 24 veulent du foot. C’est…', opts:['50 %', '12 %', '24 %'], dit:'12 sur 24 : la moitié. 50 %.'},
  {th:'gens', ico:'📝', q:'Ta note : 15 sur 20. En pourcentage :', opts:['75 %', '15 %', '35 %'], dit:'15 sur 20 : 3 quarts. 75 %.'},
  {th:'gens', ico:'🌧️', q:'« Risque de pluie : 20 % ». Ça veut dire…', opts:['1 chance sur 5', '1 chance sur 20', '20 jours de pluie'], dit:'20 sur 100 : un cinquième. 1 fois sur 5.'},
  {th:'gens', ico:'📊', q:'3 personnes sur 4 ont un téléphone. Sur 100 personnes :', opts:['75', '34', '25'], dit:'3 quarts de 100 : 75.'},
  {th:'gens', ico:'🎯', q:'Tu marques 4 tirs sur 10. Ton ami, 2 sur 4. Le plus adroit :', opts:['Ton ami', 'Toi', 'Pareil'], dit:'4 sur 10 : 40 %. 2 sur 4 : 50 %.'},
  {th:'gens', ico:'🌍', q:'8 milliards d’humains. Un sur 4 a moins de 15 ans :', opts:['2 milliards', '4 milliards', '32 milliards'], dit:'Un quart de 8 : 2.'},
  {th:'tech', ico:'📶', q:'Forfait de 20 Go. Tu en as utilisé les trois quarts. Il reste…', opts:['5 Go', '15 Go', '17 Go'], dit:'Un quart de 20 Go : 5 Go. C’est ce qui reste.'},
  {th:'tech', ico:'🔋', q:'Batterie : 40 %. En fraction :', opts:[fr(2, 5), fr(1, 40), fr(4, 100)], dit:'40 sur 100 : 4 sur 10. Donc 2 sur 5.'},
  {th:'tech', ico:'💾', q:'Clé de 64 Go, à moitié pleine. Tu ajoutes 16 Go. Elle est pleine…', opts:['aux trois quarts', 'à la moitié', 'en entier'], dit:'32 + 16 = 48 Go. 48 sur 64 : 3 quarts.'}
);
/* Le tirage du bilan : 8 situations, pas plus de 2 du même thème, et pas celles de la fois d'avant. */
let vieVu = [];
const tireVie = () => { if(TEST && window.__vie) return window.__vie(VIE); const T = {}, out = [], pioche = shuffle(VIE.filter(q => !vieVu.includes(q))).concat(shuffle(vieVu));
  for(const q of pioche){ if(out.length === 8) break; if(q.th){ if((T[q.th] || 0) >= 2) continue; T[q.th] = (T[q.th] || 0) + 1; } out.push(q); }
  for(const q of pioche){ if(out.length === 8) break; if(!out.includes(q)) out.push(q); }
  vieVu = out; return shuffle(out); };
