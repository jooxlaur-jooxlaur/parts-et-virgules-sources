# ───────── chapitre 2 : « Plusieurs parts » corrigé d'après l'audit élève (A02-01 à A02-38) ─────────
bloc("/* une page « Fabrique » : on règle le bas", "\n\n/* ═════════ OUTILS DES CHAPITRES 3 À 9 ═════════ */", lis('corr/ch02.js').rstrip('\n') + '\n')
rep(r"""{id:'parts', t:'Plusieurs parts', d:'Trois quarts, cinq quarts', scenes:C2, defi:D2, seuil:5,
    sait:[`${fr(3, 4)} : le bas dit <b>quelles parts</b> (des quarts). Le haut dit <b>combien</b> (3).`, `${fr(4, 4)} = 1 : toutes les parts, c’est l’objet entier.`, `${fr(5, 4)} : plus que 1. Il faut un deuxième objet.`, 'Les mots de l’école : en bas, le dé<b>nom</b>inateur. En haut, le <b>num</b>érateur.'],
    vie:'Dans ta vie : trois quarts d’heure, un litre et demi, deux tiers du trajet.'},""",
    r"""{id:'parts', t:'Plusieurs parts', d:'Trois quarts, cinq quarts', scenes:C2, defi:D2, seuil:6, titre:'Chapitre 2 réussi. Tu\u00a0sais\u00a0maintenant\u00a0:',
    sait:[`${fr(3, 4)} : on coupe en 4, on prend 3 parts. Ça se lit : trois quarts.` + c02_mini(3, 4), `${fr(4, 4)} = 1 : toutes les parts, c’est la tablette entière.` + c02_mini(4, 4), `${fr(5, 4)} : plus que 1. Chaque tablette est coupée en 4 : le bas reste 4.` + c02_mini(5, 4), 'En bas, le dé<b>nom</b>inateur : il donne le nom des parts. En haut, le <b>num</b>érateur : il compte les parts.', 'Sur la droite, une part devient un pas. On compte les pas depuis 0.'],
    vie:'Dans ta vie : trois quarts d’heure, c’est 45 minutes. 3 demi-litres, c’est 1 litre et demi.',
    mission:'Ce soir, coupe une pomme en 4 parts égales. Montre trois quarts à quelqu’un. Demande-lui : « Et cinq quarts, il faut combien de pommes ? »'},""")
# ───────── le pont et le Coup d'œil du chapitre 2 ─────────
bloc("  parts:[pont([\n", "  egal:[pont([\n", r"""  parts:[c02_pont([
    {ex:{type:'barre', a:3, b:5, c01:true}, cible:{type:'droite', libre:true, c02:true}, exact:true, dis:'Place la même quantité sur la droite. D’abord, coupe le chemin avec +. Puis touche l’endroit où tu t’arrêtes.',
      phrases:[{q:'Les 3 parts orange, sur la droite, ce sont', opts:['3 pas depuis 0', '5 pas depuis 0', '3 pas depuis 1'], non:{1:'5, ce sont toutes les parts : ça mène à 1. L’orange, c’est 3 parts : 3 pas.', 2:'On part toujours de 0. 3 parts : 3 pas depuis 0.'}},
        {q:'La tablette entière, sur la droite, c’est', opts:['de 0 à 1', 'de 0 à 5', 'de 0 à 3'], non:{1:'Il y a 5 pas, oui. Mais au bout, on est à 1 : 1 tablette entière.', 2:'De 0 à la fin de l’orange, ce n’est pas toute la tablette. La tablette entière va jusqu’à 1.'}}], fin:`Tablette ou droite : c’est ${F(3, 5)}.`},
    {ex:{type:'barre', a:5, b:3, c02:'pont'}, cible:{type:'droite', libre:true, U:2, c02:true}, exact:true, dis:'Plus qu’une tablette ! Place la quantité sur la droite. D’abord, coupe avec +. Puis touche l’endroit où tu t’arrêtes.', aide1:'Pas encore. Une seule tablette : combien de parts ? Et combien de parts orange en tout ?',
      phrases:[{q:'5 parts, quand une tablette en a 3, ça mène', opts:['après 1', 'avant 1', 'pile sur 1'], non:'3 parts font 1 tablette entière. Il y en a 5 : on dépasse 1.'},
        {q:'Sur la droite, de 0 à 1, il y a', opts:['3 pas', '6 pas', '5 pas'], non:{1:'6, c’est pour les 2 tablettes. De 0 à 1, il y a une seule tablette, coupée en 3 : 3 pas.', 2:'5, ce sont les parts orange. De 0 à 1, il y a une seule tablette, coupée en 3 : 3 pas.'}}], fin:`${F(5, 3)} : 1 tablette entière, et encore ${F(2, 3)}.`}]),
    oeil({q:'La même quantité ?', intro:'Deux cartes. La même quantité, ou pas ? Compte en combien on coupe, puis compte les parts prises.', paires:c02_paires()})],
""")
