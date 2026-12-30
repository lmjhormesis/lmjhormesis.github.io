/* Onglet « Actuel » : les pics du mois et ce que le contexte du moment déclenche. Le reste est replié. */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone } = app;

  const RANG_VIGILANCE = { 'Critique si intrusion': 4, Forte: 4, 'Variable selon saison': 3, Modérée: 2, Faible: 1 };
  const RANG_FREQUENCE = { 'Très fréquente': 3, Fréquente: 2, Saisonnière: 2, Ponctuelle: 1 };
  app.priorite = (e) => (app.aImpact(e) ? 100 : 0) + (RANG_VIGILANCE[e.vigilanceGlobale] || 0) * 10 + (RANG_FREQUENCE[e.frequenceLFKJ] || 0);

  /* Répartit les espèces du mois : liées au contexte actif, autres pics, puis le calme. */
  app.repartir = function (especes, mois, contextesActifs) {
    const presentes = especes.filter((e) => e.calendrierMois[mois] > 0);
    const actifs = app.CONTEXTES.filter((c) => contextesActifs.has(c.id));
    const liens = new Map(presentes.map((e) => [e.id, actifs.filter((c) => c.valeurs.some((v) => e.declencheurs.includes(v)))]));
    const nb = (e) => liens.get(e.id).length;
    const niveau = (e) => e.calendrierMois[mois];
    const tri = (a, b) => nb(b) - nb(a) || niveau(b) - niveau(a) || app.priorite(b) - app.priorite(a);
    return {
      liees: presentes.filter((e) => nb(e)).sort(tri),
      pics: presentes.filter((e) => !nb(e) && niveau(e) === 3).sort(tri),
      calmes: presentes.filter((e) => !nb(e) && niveau(e) < 3).sort(tri),
      absentes: especes.filter((e) => e.calendrierMois[mois] === 0),
      liens, actifs
    };
  };

  function boutonsContexte() {
    return `<div class="contextes" role="group" aria-label="Contexte du moment">${app.CONTEXTES.map((c) => `
      <button class="contexte" data-action="contexte" data-valeur="${c.id}" aria-pressed="${app.etat.contextes.has(c.id)}">${icone(c.icone)}<span>${c.nom}</span></button>`).join('')}</div>`;
  }

  /* Deux gestes utiles avant la première sortie : installer l'appli, télécharger les photos. */
  function premiereSortie() {
    if (app.etat.accueilMasque) return '';
    const installee = app.estInstallee();
    const etapes = [];
    if (!installee) {
      const bouton = app.etat.installation ? '<button class="bouton bouton-principal" data-action="installer">Installer</button>' : '';
      const aide = app.estIOS()
        ? 'Dans Safari : Partager, puis « Sur l’écran d’accueil ». Ouvrir ensuite l’appli par son icône.'
        : bouton ? 'Elle s’ouvrira comme une appli, même en mode avion.' : 'Menu du navigateur, puis « Ajouter à l’écran d’accueil ».';
      etapes.push(`<li><div><strong>Installer l’appli</strong><p>${aide}</p></div>${bouton}</li>`);
    }
    const sansPhoto = app.etat.especes.filter((e) => !app.photos.aWiki(e.id)).length;
    if (sansPhoto === app.etat.especes.length && (installee || !app.estIOS())) {
      etapes.push(`<li><div><strong>Télécharger les photos</strong><p data-suivi-photos>${app.texteSuiviPhotos('En Wi-Fi : environ 2 Mo, puis visibles sans réseau.')}</p></div>
        <button class="bouton${etapes.length ? '' : ' bouton-principal'}" data-action="telecharger-photos"${app.photos.tache ? ' disabled' : ''}>Télécharger</button></li>`);
    }
    if (!etapes.length) return '';
    return `<section class="premiere"><header><h2>Avant la première sortie</h2>
      <button class="bouton-icone" data-action="masquer-accueil" aria-label="Masquer">${icone('fermer')}</button></header><ul>${etapes.join('')}</ul></section>`;
  }

  const enumerer = (noms) => (noms.length < 2 ? noms.join('') : noms.slice(0, -1).join(', ') + ' et ' + noms[noms.length - 1]);

  app.ecrans.actuel = {
    rendre() {
      const mois = app.moisCourant();
      const nomMois = app.MOIS[mois];
      const r = app.repartir(app.etat.especes, mois, app.etat.contextes);
      const compte = (l) => `<span class="compte">${app.pluriel(l.length, 'espèce')}</span>`;

      const reagitA = (e) => (r.actifs.length > 1
        ? `<span class="reagit">${r.liens.get(e.id).map((c) => `<span title="${c.nom}">${icone(c.icone)}<span class="lecteur">${c.nom}</span></span>`).join('')}</span>` : '');

      const blocContexte = r.actifs.length ? `<section>
          <div class="titre-section"><h2>Contexte : ${esc(enumerer(r.actifs.map((c) => c.nom.toLowerCase())))}</h2>${compte(r.liees)}</div>
          ${r.liees.length ? `<ul class="cartes">${r.liees.map((e) => app.carte(e, { coin: reagitA(e) })).join('')}</ul>` : app.vide('Aucune espèce présente ce mois-ci ne réagit à ce contexte.')}
        </section>` : '';

      const blocPics = r.pics.length || !r.actifs.length ? `<section>
          <div class="titre-section"><h2>${r.actifs.length ? 'Autres pics du mois' : `Pic de vigilance en ${nomMois}`}</h2>${compte(r.pics)}</div>
          ${r.pics.length ? `<ul class="cartes">${r.pics.map((e) => app.carte(e)).join('')}</ul>` : app.vide(`Aucun pic de vigilance en ${nomMois}.`)}
        </section>` : '';

      const tiroir = r.calmes.length ? `<details class="tiroir" data-tiroir="calmes">
          <summary><span>Autres espèces présentes <small>(vigilance calme)</small></span><span class="nombre">${r.calmes.length}</span>${icone('chevron', 'fleche')}</summary>
          <ul class="lignes">${r.calmes.map((e) => app.ligne(e, mois)).join('')}</ul>
          ${r.absentes.length ? `<p class="absentes">Absentes en ${nomMois} : ${r.absentes.map((e) => esc(e.nom)).join(', ')}.</p>` : ''}
        </details>` : '';

      return boutonsContexte() + `<div class="page">${premiereSortie()}${blocContexte}${blocPics}${tiroir}</div>`;
    }
  };

  app.actions.contexte = function (bouton) {
    const { contextes } = app.etat;
    const id = bouton.dataset.valeur;
    if (contextes.has(id)) contextes.delete(id); else contextes.add(id);
    app.rafraichir();
  };
  app.actions['masquer-accueil'] = async function () {
    app.etat.accueilMasque = true;
    await app.base.regler('accueilMasque', true);
    app.rafraichir();
    app.message('Photos et sauvegarde restent dans les réglages.');
  };
  app.actions.installer = async function () {
    const invite = app.etat.installation;
    if (!invite) return;
    invite.prompt();
    await invite.userChoice;
    app.etat.installation = null;
    app.rafraichir();
  };
})();
