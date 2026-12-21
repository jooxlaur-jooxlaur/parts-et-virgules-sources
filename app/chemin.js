/* Le chemin complet, rangé en parties. Un chapitre garde son nom : on peut en ajouter ou les déplacer sans rien perdre. */
const PARTIES = [
  ['Comprendre les fractions', ['part', 'parts', 'egal', 'comparer']],
  ['Les nombres à virgule', ['virgule', 'centimes', 'milliemes', 'fois10', 'arrondir']],
  ['Un nombre, plusieurs écritures', ['division', 'pourcent', 'quantite']],
  ['Calculer', ['addvirgule', 'addfrac', 'multiplier', 'diviser']],
  ['Plus loin', ['proportion', 'relatifs', 'puissances', 'brevet']],
  ['Le bilan', ['vie']]
];
CH.push(...PLUS);
{ const rang = {}; PARTIES.forEach(([, ids], g) => ids.forEach((id, k) => { rang[id] = [g, k]; }));
  CH.forEach(C => { C.g = rang[C.id] ? rang[C.id][0] : PARTIES.length - 1; C.k = rang[C.id] ? rang[C.id][1] : 99; });
  CH.sort((a, b) => a.g - b.g || a.k - b.k); }

/* ───────── la révision : les mêmes idées, quelques jours après, mélangées ─────────
   Chaque chapitre réussi a une boîte (0 à 4). Juste : il monte d'une boîte et revient plus tard (1, 3, 7, 21, 60 jours).
   Faux : il retombe dans la première boîte et revient demain. Tout reste sur l'appareil. */
const JOUR = 864e5, DELAIS = [1, 3, 7, 21, 60];
const maintenant = () => (TEST && window.__maintenant) || Date.now();
const revDe = C => save.rev[C.id] || {b:0, t:0};                    // un chapitre réussi avant l'arrivée de la révision : à revoir tout de suite
const suivis = () => CH.filter(C => C.id !== 'vie' && save.fait[C.id]);
const dus = () => suivis().filter(C => revDe(C).t <= maintenant()).sort((a, b) => revDe(a).t - revDe(b).t);
const quand = t => { const j = Math.max(0, Math.ceil((t - maintenant())/JOUR)); return j <= 0 ? 'aujourd’hui' : j === 1 ? 'demain' : 'dans ' + j + ' jours'; };

