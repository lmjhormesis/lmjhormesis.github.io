/* Constantes métier et petites fonctions partagées. */
(function () {
  'use strict';
  const app = (window.SPRA = window.SPRA || {});

  app.VERSION = '1.1.0'; // à garder identique à VERSION dans sw.js

  /* ---------- Vocabulaire ---------- */

  app.MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  app.INITIALES = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  app.SAISONS = ['Hiver', 'Hiver', 'Printemps', 'Printemps', 'Printemps', 'Été', 'Été', 'Été', 'Automne', 'Automne', 'Automne', 'Hiver'];
  app.NIVEAUX = ['Absente', 'Présence calme', 'Vigilance modérée', 'Pic de vigilance'];

  // Les 4 boutons de contexte. « Nuit » couvre aussi l'aube et le crépuscule.
  app.CONTEXTES = [
    { id: 'pluie', nom: 'Pluie', icone: 'pluie', valeurs: ['pluie'] },
    { id: 'vent_marin', nom: 'Vent marin', icone: 'vent', valeurs: ['vent_marin'] },
    { id: 'fauche', nom: 'Fauche', icone: 'fauche', valeurs: ['fauche'] },
    { id: 'nuit', nom: 'Nuit', icone: 'nuit', valeurs: ['nuit', 'aube_crepuscule'] }
  ];

  app.DECLENCHEURS = {
    pluie: 'Pluie', vent_marin: 'Vent marin', fauche: 'Fauche', nuit: 'Nuit',
    aube_crepuscule: 'Aube et crépuscule', chaleur_thermiques: 'Chaleur, thermiques'
  };
  app.MILIEUX = {
    tarmac: 'Tarmac', herbe_rase: 'Herbe rase', prairie_haute: 'Prairie haute', eau_fosses: 'Eau, fossés',
    bati_hangars: 'Bâti, hangars', clotures_maquis: 'Clôtures, maquis', en_vol: 'En vol'
  };
  app.COULEURS = {
    blanc: '#FFFFFF', gris: '#9AA3A8', noir: '#1C1F1E', brun: '#7A5434', beige: '#D9C29A', roux: '#B9622A',
    jaune: '#F0C52E', orange: '#EE8A2A', rouge: '#CF3A2C', vert: '#4C8C57', bleu: '#3C6EA8'
  };
  app.CATEGORIES = ['Oiseau', 'Mammifère', 'Chiroptère'];
  app.VIGILANCES = ['Critique si intrusion', 'Forte', 'Variable selon saison', 'Modérée', 'Faible'];
  app.FREQUENCES = ['Très fréquente', 'Fréquente', 'Saisonnière', 'Ponctuelle'];
  app.EFFECTIFS = ['1', '2–5', '6–20', '20+', '100+'];
  app.NOM_INCONNU = 'Inconnu à identifier';

  /* ---------- Schéma d'une fiche (ordre et types du fichier JSON d'origine) ---------- */

  app.MODELE_ESPECE = {
    id: '', nom: '', nomScientifique: '', wikiTitle: '', xenoCantoUrl: '', famille: '', categorie: 'Oiseau',
    groupe: '', poids: '', envergure: '', tailleRelative: '', statutProtection: '', protegee: false,
    aeroBiodiversite: false, historiqueImpactLFKJ: false, frequenceLFKJ: '', vigilanceGlobale: '',
    presenceSaisonniere: '', calendrierMois: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], moisVigilanceTexte: '',
    declencheurs: [], milieuxLFKJ: [], couleursCles: [], reperesVisuels: '', confusions: '',
    criDeDetresse: false, criDeDetresseDetail: '', alimentation: '', besoinsVitaux: '', cadreDeVie: '',
    reproduction: '', habitudes: '', predateurs: [], proies: [], cohabitationReflexe: '',
    cohabitationPrevention: '', cohabitationAction: '', secteursAssocies: [], notesTerrain: '', aCompleter: false
  };
  app.CLES_ESPECE = Object.keys(app.MODELE_ESPECE);

  app.LIBELLES = {
    nom: 'nom', nomScientifique: 'nom scientifique', wikiTitle: 'titre Wikipédia', xenoCantoUrl: 'lien Xeno-canto',
    famille: 'famille', categorie: 'catégorie', groupe: 'groupe', poids: 'poids', envergure: 'envergure',
    tailleRelative: 'taille relative', statutProtection: 'statut', protegee: 'protégée', aeroBiodiversite: 'Aéro Biodiversité',
    historiqueImpactLFKJ: 'historique d’impact', frequenceLFKJ: 'fréquence', vigilanceGlobale: 'vigilance',
    presenceSaisonniere: 'présence', calendrierMois: 'calendrier', moisVigilanceTexte: 'texte de vigilance',
    declencheurs: 'déclencheurs', milieuxLFKJ: 'milieux', couleursCles: 'couleurs', reperesVisuels: 'repères visuels',
    confusions: 'confusions', criDeDetresse: 'cri de détresse', criDeDetresseDetail: 'détail du cri', alimentation: 'alimentation',
    besoinsVitaux: 'besoins vitaux', cadreDeVie: 'cadre de vie', reproduction: 'reproduction', habitudes: 'habitudes',
    predateurs: 'prédateurs', proies: 'proies', cohabitationReflexe: 'réflexe', cohabitationPrevention: 'prévention',
    cohabitationAction: 'action', secteursAssocies: 'secteurs', notesTerrain: 'notes terrain', aCompleter: 'à compléter'
  };

  const texte = (v) => (typeof v === 'string' ? v : v === undefined || v === null ? '' : String(v));
  const liste = (v) => (Array.isArray(v) ? v.map(texte).map((s) => s.trim()).filter(Boolean) : []);

  /* Remet n'importe quelle fiche au schéma exact : toutes les clés, dans l'ordre, au bon type. */
  app.nettoyerEspece = function (brut) {
    const propre = {};
    for (const cle of app.CLES_ESPECE) {
      const modele = app.MODELE_ESPECE[cle];
      const v = brut ? brut[cle] : undefined;
      if (cle === 'calendrierMois') {
        propre[cle] = modele.map((_, i) => {
          const n = Array.isArray(v) ? Math.round(Number(v[i])) : 0;
          return n >= 0 && n <= 3 ? n : 0;
        });
      } else if (Array.isArray(modele)) propre[cle] = liste(v);
      else if (typeof modele === 'boolean') propre[cle] = v === true;
      else propre[cle] = texte(v);
    }
    if (!app.CATEGORIES.includes(propre.categorie)) propre.categorie = 'Oiseau';
    return propre;
  };

  app.nettoyerSecteur = (brut) => ({
    id: texte(brut && brut.id).trim(), nom: texte(brut && brut.nom).trim(),
    nomAlternatif: texte(brut && brut.nomAlternatif).trim(), milieu: texte(brut && brut.milieu).trim()
  });

  app.nettoyerObservation = function (brut) {
    const date = new Date(brut && brut.date);
    return {
      id: texte(brut && brut.id).trim(), speciesId: texte(brut && brut.speciesId), speciesName: texte(brut && brut.speciesName),
      sectorId: texte(brut && brut.sectorId), date: isNaN(date) ? app.maintenant() : texte(brut.date),
      effectif: texte(brut && brut.effectif) || '1', contexte: liste(brut && brut.contexte),
      impact: !!(brut && brut.impact === true), note: texte(brut && brut.note)
    };
  };

  /* ---------- Texte ---------- */

  const ENTITES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  app.esc = (v) => texte(v).replace(/[&<>"']/g, (c) => ENTITES[c]);

  /* « Héron garde-bœufs » devient « heron garde boeufs » : sert à chercher et à dédoublonner. */
  app.normaliser = (v) => texte(v)
    .replace(/[œŒ]/g, 'oe').replace(/[æÆ]/g, 'ae')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

  app.pluriel = (n, mot, motPluriel) => `${n} ${n > 1 ? motPluriel || mot + 's' : mot}`;

  /* Espaces insécables françaises, posées à l'affichage seulement : les données ne changent pas. */
  app.typographier = function (racine) {
    const marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    while (marcheur.nextNode()) {
      const n = marcheur.currentNode;
      if (n.parentNode.nodeName === 'TEXTAREA' || !/ [:;?!»%]|« /.test(n.data)) continue;
      n.data = n.data.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
    }
  };

  /* Seules les adresses web sont acceptées dans un lien venu d'une fiche ou d'un import. */
  app.urlSure = (v) => (/^https?:\/\//i.test(texte(v).trim()) ? texte(v).trim() : '');

  /* ---------- Dates ---------- */

  app.maintenant = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const majuscule = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  app.majuscule = majuscule;
  app.dateLongue = (iso) => majuscule(new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  app.dateCourte = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  app.heure = (iso) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  /* Valeur attendue par <input type="datetime-local">, à l'heure du téléphone. */
  app.pourChampDate = function (iso) {
    const d = new Date(iso);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
  };
  app.moisCourant = () => new Date().getMonth();

  /* ---------- Divers ---------- */

  app.uuid = function () {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    const o = crypto.getRandomValues(new Uint8Array(16));
    o[6] = (o[6] & 0x0f) | 0x40;
    o[8] = (o[8] & 0x3f) | 0x80;
    const h = Array.from(o, (b) => b.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  };
  app.copie = (v) => JSON.parse(JSON.stringify(v));
  app.identiques = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  app.estInstallee = () => !!app.natif || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  app.estIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
})();
