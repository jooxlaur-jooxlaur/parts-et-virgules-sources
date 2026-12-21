/* les petits dessins des boutons : des traits, jamais des émojis (un téléphone les colorie à sa façon) */
const ICO = {
  barre:'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M9 7v10M15 7v10"/>',
  pizza:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',
  bouteille:'<path d="M10 2.5h4V6l2.5 3.5V20.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V9.5L10 6z"/><path d="M7.5 14h9"/>',
  droite:'<path d="M2 16h20M4 13v6M12 13v6M20 13v6"/><path d="M15 10.5l-2.2-4.5h4.4z" fill="currentColor"/>',
  carre:'<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
  tableau:'<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M2.5 10.5h19M8.8 6v12M15.2 6v12"/>',
  ecrit:'<path d="M5 9.5h14M5 14.5h14"/>',
  pieces:'<circle cx="9" cy="14" r="6"/><path d="M13.5 6.4A6 6 0 1 1 17 17.3"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', moins:'<path d="M5 12h14"/>',
  lien:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  delie:'<path d="M13.8 6.5l1.2-1.2a4 4 0 0 1 5.7 5.7l-1.2 1.2M10.2 17.5L9 18.7A4 4 0 0 1 3.3 13l1.2-1.2M4 4l16 16"/>',
  gauche:'<path d="M14.5 5l-7 7 7 7"/>', versDroite:'<path d="M9.5 5l7 7-7 7"/>', haut:'<path d="M5 14.5l7-7 7 7"/>', bas:'<path d="M5 9.5l7 7 7-7"/>',
  retour:'<path d="M4 9h10a5 5 0 0 1 0 10H9"/><path d="M8 5L4 9l4 4"/>',
  croix:'<path d="M6 6l12 12M18 6L6 18"/>',
  roue:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  refaire:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.8 4v4.2h-4.2"/>',
  outils:'<rect x="3" y="8" width="18" height="11.5" rx="2"/><path d="M9 8V6.2a1.2 1.2 0 0 1 1.2-1.2h3.6A1.2 1.2 0 0 1 15 6.2V8M3 13h7M14 13h7M10 11.5h4v3h-4z"/>',
  son:'<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',
  muet:'<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  loupe:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',
  joue:'<path d="M8.5 5.5v13l10-6.5z" fill="currentColor"/>',
  grand:'<path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/>',
  unite:'<path d="M3 8h18v8H3zM7 8v3.5M11 8v5M15 8v3.5M19 8v5"/>'
};
const ico = (k, cls) => { const e = s('svg', {viewBox:'0 0 24 24', class:'ic' + (cls ? ' ' + cls : ''), 'aria-hidden':'true'}); e.innerHTML = ICO[k] || ''; return e; };
