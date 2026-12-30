/* Onglet « Carnet » : saisie rapide en haut, historique filtrable dessous. */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone } = app;

  const PAS = 60; // observations affichées d'un coup
  app.etat.carnet = { espece: '', secteur: '', impact: false, limite: PAS };

  function historique() {
    const { observations } = app.etat;
    const f = app.etat.carnet;
    if (!observations.length) return `<div class="titre-section"><h2>Historique</h2></div>${app.vide('Aucune observation pour l’instant. Choisir une espèce ci-dessus pour noter la première.')}`;

    const visibles = observations.filter((o) => (!f.espece || o.speciesId === f.espece) && (!f.secteur || o.sectorId === f.secteur) && (!f.impact || o.impact));
    const nomDe = (o) => (app.espece(o.speciesId) || { nom: o.speciesName }).nom;
    const especes = [...new Map(observations.map((o) => [o.speciesId, nomDe(o)]))].sort((a, b) => a[1].localeCompare(b[1], 'fr'));
    const secteurs = [...new Set(observations.map((o) => o.sectorId))].sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }));
    const choix = (cle, tous, liste) => `<select data-change="carnet-filtre" data-cle="${cle}" aria-label="Filtrer par ${tous.toLowerCase()}" class="${f[cle] ? 'actif' : ''}"><option value="">${tous}</option>${liste.map(([v, nom]) => `<option value="${esc(v)}"${v === f[cle] ? ' selected' : ''}>${esc(nom)}</option>`).join('')}</select>`;

    return `<div class="titre-section"><h2>Historique</h2><span class="compte">${app.pluriel(visibles.length, 'observation')}</span></div>
      <div class="carnet-filtres">
        ${choix('espece', 'Espèce', especes)}
        ${choix('secteur', 'Secteur', secteurs.map((s) => [s, `${s} ${app.nomSecteur(s)}`]))}
        <button class="choix choix-impact" data-action="carnet-impact" aria-pressed="${f.impact}">${icone('impact')}Impacts</button>
      </div>
      ${visibles.length ? app.listeObservations(visibles.slice(0, f.limite)) : app.vide('Aucune observation avec ces filtres.')}
      ${visibles.length > f.limite ? `<button class="bouton bouton-large" data-action="carnet-suite">Voir les ${visibles.length - f.limite} plus anciennes</button>` : ''}`;
  }

  app.ecrans.carnet = {
    rendre: () => `<p class="bandeau-officiel">Aide-mémoire local non officiel — ne remplace pas les déclarations réglementaires (fiche de rencontre, ASR, PICA)</p>
      <div class="page">
        <section class="panneau"><h2>Nouvelle observation</h2>${app.saisiePage()}</section>
        <section>${historique()}</section>
      </div>`,
    apres: () => app.dessinerSaisie('page')
  };

  app.saisies['carnet-filtre'] = function (liste) {
    app.etat.carnet[liste.dataset.cle] = liste.value;
    app.etat.carnet.limite = PAS;
    app.rafraichir();
  };
  app.actions['carnet-impact'] = () => { app.etat.carnet.impact = !app.etat.carnet.impact; app.rafraichir(); };
  app.actions['carnet-suite'] = () => { app.etat.carnet.limite += PAS; app.rafraichir(); };
})();
