
# 7. 01/01 — Les phrases signalées par les lecteurs et laissées le 30/12, revues cette fois sur leur écran (photo de chaque page).
#    Réécrites : celles qui restent floues même avec le dessin. Laissées : celles que le dessin rend claires (« la ligne « après » », etc.).
# ch. 4 : dire ce qui est pareil ; « chemin » voulait dire « méthode » (et « trajet » au ch. 3)
rep("q:'Les mêmes parts. Le plus grand ?'", "q:`Les mêmes parts : des ${PL(b)}. Le plus grand ?`")
rep("q:'Autant de parts. Le plus grand ?'", "q:`Autant de parts : ${hh} et ${hh}. Le plus grand ?`")
rep("S.note('Mêmes parts ? Je compte. Autant de parts ? Les plus grosses gagnent. Une avant la moitié, l’autre après ? Ça suffit. Sinon, je recoupe.')",
    "S.note('Mêmes parts, comme des huitièmes ? Je compte. Autant de parts, comme 2 et 2 ? Les plus grosses parts gagnent. Une avant la moitié, l’autre après ? Celle d’après gagne. Sinon, je recoupe.')")
rep("tu connais quatre chemins.'", "tu connais quatre méthodes.'")
rep("q:'Le chemin le plus court ?', opts:CHEM", "q:'La méthode la plus rapide, ici ?', opts:CHEM")
rep("'Ton chemin marche, mais il est plus long. '", "'Ta méthode marche, mais elle est plus longue. '")
# ch. 5
rep("S.note('Nos nombres marchent par paquets de 10. Avec la virgule, on continue vers les petits. C’est pour ça qu’on coupe en 10 : pas en 4, pas en 8.')",
    "S.note('Nos nombres marchent par paquets de 10 : toujours 10 petits pour 1 grand. Voilà pourquoi, avec la virgule, on coupe en 10.')")
rep("but:`Sans les tablettes, sans le nombre écrit. Place ${dec(x2)}.`", "but:`Les tablettes sont parties. Le nombre ne s’affiche plus. Place ${dec(x2)}.`")
# ch. 8 : plus de « jamais » sur des gestes que personne n'a faits ; « règle » était aussi l'outil pour mesurer
rep("S.note('Le zéro n’est pas la règle. La règle : chaque chiffre glisse d’une colonne. On écrit un zéro seulement pour garder une place : une colonne vide entre les chiffres et la virgule.')",
    "S.note('Le truc de Tom marche avec 4. Il rate avec 2,5. Ce qui marche toujours : chaque chiffre glisse d’une colonne. On écrit un zéro seulement quand une colonne reste vide avant la virgule : il garde la place.')")
rep("Et dans chaque colonne vide entre les chiffres et la virgule. Jamais tout devant. Jamais tout au bout, après la virgule.')",
    "Et dans chaque colonne vide entre un chiffre et la virgule. Les autres colonnes restent vides.')")
rep("Le zéro garde la place des unités. Pas de zéro tout devant. Pas de zéro au bout, après la virgule.`", "Le zéro garde la place des unités. Après la virgule, les colonnes restent vides.`")
rep("Il sert aussi à partager. Donner 1 € à chacun des 10 amis, c’est prendre un paquet de 10 €.')", "Il sert aussi à partager en parts égales. C’est le même signe.')")
# ch. 9
rep("'Tu as choisi 4. Le 6 ne compte pas : il est trop petit. '", "'Tu as choisi 4. Le 6 ne décide pas : ce sont des centièmes, bien plus petits. '")
# ch. 10
rep("S.note('Au chapitre 3, ÷ faisait des paquets. Ici, ÷ partage. C’est le même signe. On partage 3 en 4 parts égales.')",
    "S.note('Le signe ÷ veut dire ici : on partage en parts égales. 3 ÷ 4 : on partage 3 en 4 parts égales.')")
rep("Fabrique la part d’un ami, dans cette pizza : coupe, puis touche ses parts.'", "Montre la part d’un ami dans cette pizza : coupe-la avec +, puis touche les parts qu’il reçoit.'")
rep("Fabrique la part d’un seul : coupe, puis touche ses parts.`", "Montre la part d’un seul : coupe, puis touche les parts qu’il reçoit.`")
rep("Tombe-t-on pile sur 10 parts ? Appuie sur + jusqu’à 10 ou plus, puis valide.`", "Pour écrire avec une virgule, il faut 10 parts. Appuie sur + : chaque part se recoupe. Arrête-toi à 10 parts, ou dès que tu dépasses. Puis valide.`")
# ch. 11 : « gros nombres » voulait dire « grands nombres » au ch. 4
rep("est entre quels gros nombres ?`", "est entre quels nombres entiers ?`")
rep("est entre les gros nombres`", "est entre les nombres entiers`")
rep("if(/gros nombres/.test(html))", "if(/entre (quels|les) nombres entiers/.test(html))")
rep("J’ajoute les 2 en plus : 8.", "J’ajoute les 2 tiers en plus : 8.")
rep("q:`Sous la ligne : les septièmes, comptés par 7. ", "q:`Sous chaque nombre entier : son nombre de septièmes. ")
# ch. 12
rep("Coupe le prix en parts égales : une part doit faire ${pc} %.`,", "Coupe le prix en parts égales, avec + : une part doit faire ${pc} %.`,")
rep("Règle le nombre. En tout, il faut ${N} €.`", "Règle le nombre avec +. Toutes les parts ensemble : ${N} €.`")
rep("q:`${fr(x, y)} ou ${p2} % ? D’abord, la même écriture. ", "q:`Le plus grand : ${fr(x, y)} ou ${p2} % ? D’abord, écris-les pareil, en %. ")
rep("Coupe la droite en morceaux égaux. Puis place 40 %.'", "Coupe la droite en morceaux égaux, autant que de colonnes. Puis place 40 %.'")
# ch. 13 : le mot « le tout » vient après la chose
rep("'Avant, le tout, c’était une tablette ou une pizza. Ici, le tout, ce sont les 20 € ensemble.'", "'Avant, tu coupais une tablette ou une pizza. Ici, tu partages 20 € ensemble. Ce qu’on partage, on l’appelle le tout.'")
rep("C’est la même assiette. Seul le tout change : 3 pizzas, ou une seule.`", "C’est la même assiette : ${fr(3, 4)} d’une seule pizza, et ${fr(1, 4)} des 3 pizzas ensemble.`")
# ch. 14
rep("q:`Sans l’appli, comment voir que 0,${t} est faux ?`", "q:`Un élève écrit 0,${t}. Sans l’appli, comment voir que c’est faux ?`")
rep("q:'Sans calculer juste : à peu près combien ? Ce total est…'", "q:'Ne calcule pas : pense « à peu près ». Le total de Sam est…'")
rep("Très loin de « à peu près » : impossible.')", "Un total très loin de ton « à peu près » : impossible aussi.')")
rep("Saut 1 : des petites pièces, pour finir par un 0.", "Saut 1 : des petites pièces, jusqu’à un prix qui finit par 0.")
rep("Enlève 0,8 : place le résultat sur la droite.'", "Enlève 0,8 : place le résultat sur la ligne du bas.'")
# ch. 15
rep("Un bas est dans la liste de l’autre : j’en recoupe une.", "Un bas est dans la liste de l’autre, comme 4 dans la liste de 2 : je recoupe une seule tablette.")
rep("but:'Cherche une coupe qui tombe juste dans les deux tablettes : chaque trait noir doit tomber sur un trait de coupe.'",
    "but:'Recoupe les deux tablettes avec +. Cherche un nombre de parts qui tombe juste : chaque gros trait noir doit être sur un trait de coupe.'")
# ch. 16
rep("q:'Sans le carré. 3 fois 4, puis demande-toi : 12 quoi ?'", "q:'Sans le carré : 0,3 × 0,4. Fais 3 fois 4, puis demande-toi : 12 quoi ?'")
# ch. 17
tous("La réponse n’est pas toujours le nombre du bas.", "Tout à l’heure, la réponse était 4, comme le bas : un hasard.", 2)
rep("q:'Avec la règle : 1,5 ÷ 0,25. Il y a un trait tous les demi-litres.", "q:'Maintenant avec la règle de calcul : 1,5 ÷ 0,25. Sur la bouteille, il y a un trait tous les demi-litres.")
rep("'8 tiers : 3, 6, et il en reste 2.", "'8 tiers de verre : 3 tiers font 1 verre, 6 tiers font 2 verres, et il reste 2 tiers.")
rep("'Regarde la taille du morceau, à côté de 1.'", "'Regarde le nombre après ÷ : c’est la taille du morceau. Compare-le à 1.'")
# ch. 18 : « en face » désigne plutôt la même colonne ; on dit « les deux voisins du ? »
rep("On multiplie les deux nombres en face, en croix. Puis on divise", "On multiplie les deux voisins du nombre cherché, en croix. Puis on divise")
rep("on a multiplié les deux nombres en face, en croix : 5 × 6.'", "on a multiplié les deux voisins du « ? », en croix : 5 × 6.'")
rep("oui:'3 et 8 sont en face, en croix. ", "oui:'3 et 8 sont les deux voisins du « ? ». On les multiplie en croix. ")
rep("' En croix, en face du « ? » : 3 et 8.", "' En croix, on prend les deux voisins du « ? » : 3 et 8.")
rep("'On empile 5 rangées de 3 kg. Pourquoi 5 ? Parce que chaque colonne aura 5 kg. Et c’est 5 kg qu’on cherche.'",
    "'On empile 5 rangées de 3 kg dans une caisse. Ensuite, on regardera la caisse debout : chaque colonne fera 5 kg. Et c’est 5 kg qu’on cherche.'")
rep("'Cette échelle ne sert pas à grimper. C’est la règle du plan : elle dit combien vaut 1 cm.'", "'L’échelle du plan, c’est cette phrase : « 1 cm pour 2 m ». Elle dit combien vaut 1 cm du plan.'")
# ch. 19
rep("Compare le violet et le marron.'", "Compare le violet (ajouté) et le marron (enlevé).'")
# ch. 21
rep("On t’enlève 4 fois ce nombre, et tu gagnes 3 €.", "On t’enlève 4 fois le nombre caché « ? », et tu gagnes 3 €.")
tous("On compte des cases, pas des euros à rendre", "Une part se compte en cases", 3)
rep("q:`Pourquoi le « − » reste ? Un nombre fois son inverse doit faire 1. Essaie <b>sans</b> le « − » :", "q:`Pourquoi l’inverse garde le « − » ? Un nombre fois son inverse doit faire 1. Essaie avec ${frp(3, 2, ',')} <b>sans</b> « − » :")
# ch. 23
rep("18 partagé en 3. Avec 18 − 3 = 15 € la place, 3 places feraient 45 €. Beaucoup trop !'", "18 partagé en 3, ça fait 6. Vérifie : 6 + 6 + 6 = 18 €.'")
# ch. 24
rep("`Sans calculatrice, comment savoir ? Coupe 1 en 10 morceaux : 10 dixièmes. Partage-les entre 3 amis. Donne à chacun le plus possible.`",
    "`Sans calculatrice : est-ce que ${fr(1, 3)} s’arrête ? Voici 1, coupé en 10 dixièmes. Partage-les entre 3 amis : donne à chacun le plus possible, avec +.`")
rep("Tu connais la croix du chapitre 18. Ici, on ne divise pas : on compare les deux résultats.'", "Au chapitre 18, après la croix, on divisait. Ici, on s’arrête avant : on compare les deux résultats.'")
# ch. 25
rep("Sinon : pour acheter assez, l’entier du dessus. Pour fabriquer avec ce que j’ai, l’entier du dessous.'",
    "Sinon : pour acheter assez, le nombre entier au-dessus, comme 3 pizzas. Pour fabriquer avec ce que j’ai, le nombre entier en dessous, comme 2 bracelets.'")
