/* Fiche espèce : le réflexe d'abord, le détail dans des accordéons. */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone } = app;

  const rubrique = (titre, valeur) => (valeur && valeur.trim() ? `<div class="rubrique"><h4>${titre}</h4><p>${esc(valeur)}</p></div>` : '');
  const bloc = (titre, contenu) => (contenu ? `<div class="rubrique"><h4>${titre}</h4>${contenu}</div>` : '');
  const puces = (noms) => (noms.length ? `<div class="puces">${noms.map((n) => `<span class="puce">${esc(n)}</span>`).join('')}</div>` : '');

  function accordeon(cle, titre, contenu, espece) {
    const corps = contenu.trim() ? contenu
      : `<p class="discret">Rien de noté pour l’instant. <a href="${app.lienFiche(espece)}/modifier">Compléter la fiche</a></p>`;
    return `<details class="accordeon" data-tiroir="${cle}"><summary><span>${titre}</span>${icone('chevron', 'fleche')}</summary><div class="accordeon-corps">${corps}</div></details>`;
  }

  function photo(e) {
    const source = app.photos.source(e.id);
    const adresse = app.photos.prete(e.id);
    return `<figure class="photo${source ? '' : ' photo-vide'}">
      ${source ? `<button class="photo-voir" data-action="photo-voir" data-id="${esc(e.id)}" aria-label="Agrandir la photo"><img data-photo="${esc(e.id)}" alt="${esc(e.nom)}"${adresse ? ` src="${adresse}"` : ''}></button>` : app.silhouette(e)}
      <figcaption id="credit"></figcaption>
      <button class="photo-changer" data-action="photo-options" data-id="${esc(e.id)}">${icone('photo')}${source ? 'Changer' : 'Ajouter une photo'}</button>
    </figure>`;
  }

  function reflexe(e) {
    if (!e.cohabitationReflexe.trim() && !e.moisVigilanceTexte.trim()) {
      return `<section class="reflexe"><h2>${icone('bouclier')}Cohabitation optimale</h2><p class="reflexe-mois">À compléter : quel est le bon réflexe avec cette espèce ?</p></section>`;
    }
    return `<section class="reflexe"><h2>${icone('bouclier')}Cohabitation optimale</h2>
      ${e.cohabitationReflexe.trim() ? `<p class="reflexe-texte">${esc(e.cohabitationReflexe)}</p>` : ''}
      ${e.moisVigilanceTexte.trim() ? `<p class="reflexe-mois">${esc(e.moisVigilanceTexte)}</p>` : ''}</section>`;
  }

  function audio(e) {
    const adresse = app.urlSure(e.xenoCantoUrl);
    if (!adresse) return '';
    return `<section class="audio">
      <a class="bouton" href="${esc(adresse)}" target="_blank" rel="noopener noreferrer" data-action="xeno">${icone('casque')}Écouter sur Xeno-canto${icone('externe', 'petit')}</a>
      <p>${icone('alerte')}<span>Écoute au casque ou volume bas uniquement — ne jamais diffuser en zone piste (risque de repasse qui attire l’oiseau).</span></p></section>`;
  }

  app.ecrans.fiche = {
    entete(id) {
      const e = app.espece(id);
      if (!e) return { titre: 'Fiche espèce' };
      const epinglee = app.etat.epingles.has(id);
      return {
        titre: 'Fiche espèce',
        action: `<button class="bouton-icone" data-action="epingler" data-id="${esc(id)}" aria-pressed="${epinglee}" aria-label="${epinglee ? 'Détacher' : 'Épingler'} cette espèce">${icone(epinglee ? 'signet-plein' : 'signet')}</button>`
      };
    },

    rendre(id) {
      const e = app.espece(id);
      if (!e) return `<div class="page">${app.vide('Cette fiche n’existe pas ou a été supprimée.', '<a class="bouton" href="#/registre">Ouvrir le registre</a>')}</div>`;
      const meta = [e.famille, e.poids, e.envergure, e.tailleRelative, e.frequenceLFKJ].filter((v) => v.trim() && v !== '—');
      const observations = app.etat.observations.filter((o) => o.speciesId === id);
      const noms = (l) => (l.length ? `<div class="puces">${l.map((n) => app.nomLie(n, id)).join('')}</div>` : '');
      const secteurs = e.secteursAssocies.filter((s) => app.secteur(s));
      const cri = e.criDeDetresseDetail.trim() || (e.criDeDetresse ? 'Oui' : 'Non connu.');

      const blocs = [
        ['f-identification', 'Identification & confusions',
          rubrique('Repères visuels', e.reperesVisuels) + rubrique('Confusions possibles', e.confusions) +
          bloc('Couleurs clés', e.couleursCles.length ? `<div class="puces">${e.couleursCles.map((c) => `<span class="puce">${app.pastilleCouleur(c)}${esc(app.majuscule(c))}</span>`).join('')}</div>` : '') +
          (e.reperesVisuels || e.criDeDetresse || e.criDeDetresseDetail ? rubrique('Cri de détresse', cri) : '')],
        ['f-alimentation', 'Alimentation, besoins & cadre de vie',
          rubrique('Alimentation', e.alimentation) + rubrique('Besoins vitaux', e.besoinsVitaux) + rubrique('Cadre de vie', e.cadreDeVie) +
          bloc('Milieux', puces(e.milieuxLFKJ.map((m) => app.MILIEUX[m] || m))) +
          bloc('Secteurs', secteurs.length ? `<div class="secteurs-lies">${secteurs.map(app.secteurComplet).join('')}</div>` : '')],
        ['f-habitudes', 'Habitudes & reproduction',
          rubrique('Présence', e.presenceSaisonniere) + rubrique('Reproduction', e.reproduction) + rubrique('Habitudes', e.habitudes) +
          bloc('Ce qui la fait bouger', puces(e.declencheurs.map((d) => app.DECLENCHEURS[d] || d)))],
        ['f-predateurs', 'Prédateurs & proies', bloc('Prédateurs', noms(e.predateurs)) + bloc('Proies et nourriture', noms(e.proies))],
        ['f-cohabitation', 'Cohabitation détaillée',
          rubrique('Prévention', e.cohabitationPrevention) + rubrique('Action', e.cohabitationAction) + rubrique('Statut', e.statutProtection)]
      ];

      return `${photo(e)}
        <div class="page page-flottant fiche">
          <h2 class="fiche-nom">${esc(e.nom)}</h2>
          ${e.nomScientifique ? `<p class="fiche-science"><i>${esc(e.nomScientifique)}</i></p>` : ''}
          ${meta.length ? `<p class="fiche-meta">${meta.map((x, i) => `<span>${esc(x)}${i < meta.length - 1 ? ' ·' : ''}</span>`).join(' ')}</p>` : ''}
          ${app.badgesFiche(e)}
          ${reflexe(e)}
          ${app.frise(e.calendrierMois)}
          ${audio(e)}
          <div class="accordeons">
            ${blocs.map(([cle, titre, contenu]) => accordeon(cle, titre, contenu, e)).join('')}
            <details class="accordeon" data-tiroir="f-carnet"><summary><span>Carnet terrain LFKJ</span>${observations.length ? `<span class="nombre">${observations.length}</span>` : ''}${icone('chevron', 'fleche')}</summary>
              <div class="accordeon-corps">
                ${observations.length ? app.listeObservations(observations, { nommer: false }) : '<p class="discret">Aucune observation notée pour cette espèce.</p>'}
                <button class="bouton" data-action="obs-nouvelle" data-id="${esc(id)}">${icone('plus')}Noter une obs</button>
                <div class="champ"><label for="notes">Notes terrain <span id="notes-etat" role="status"></span></label>
                  <textarea id="notes" rows="4" data-saisie="notes" data-change="notes" data-id="${esc(id)}" placeholder="Ce que le terrain apprend sur cette espèce">${esc(e.notesTerrain)}</textarea></div>
              </div></details>
          </div>
          <a class="bouton bouton-large" href="${app.lienFiche(e)}/modifier">${icone('crayon')}Modifier la fiche</a>
        </div>
        <button class="flottant" data-action="obs-nouvelle" data-id="${esc(id)}">${icone('plus')}Noter une obs</button>`;
    },

    /* Crédit des photos Wikipédia (auteur, licence), lu en base. */
    async apres(vue, id) {
      const legende = vue.querySelector('#credit');
      if (!legende || app.photos.source(id) !== 'wiki') return;
      const p = await app.photos.infos(id);
      if (!p || !legende.isConnected) return;
      const texte = ['Photo : ' + (p.auteur || 'Wikimedia Commons'), p.licence].filter(Boolean).join(', ');
      legende.innerHTML = p.page ? `<a href="${esc(app.urlSure(p.page))}" target="_blank" rel="noopener noreferrer">${esc(texte)}</a>` : esc(texte);
      app.typographier(legende);
    }
  };

  app.actions.xeno = function (lien, ev) {
    if (navigator.onLine === false) {
      ev.preventDefault();
      app.message('Xeno-canto a besoin du réseau.');
    }
  };

  /* ---------- Notes terrain : enregistrées toutes seules ---------- */

  const attentes = new Map(); // id → { minuteur, texte } pas encore enregistrés
  async function garderNotes(id, texte) {
    if (attentes.has(id)) clearTimeout(attentes.get(id).minuteur);
    attentes.delete(id);
    const e = app.espece(id);
    if (!e || e.notesTerrain === texte) return;
    await app.modifier([{ magasin: 'especes', ecrire: { ...e, notesTerrain: texte } }]);
    const etat = document.getElementById('notes-etat');
    if (etat) etat.textContent = 'Enregistré';
  }
  app.saisies.notes = function (champ, ev) {
    const { id } = champ.dataset;
    if (ev.type === 'change') return garderNotes(id, champ.value);
    const etat = document.getElementById('notes-etat');
    if (etat) etat.textContent = '';
    if (attentes.has(id)) clearTimeout(attentes.get(id).minuteur);
    attentes.set(id, { texte: champ.value, minuteur: setTimeout(() => garderNotes(id, champ.value), 900) });
  };
  // Appel reçu, écran verrouillé, appli quittée : on enregistre sans attendre.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) [...attentes].forEach(([id, a]) => garderNotes(id, a.texte));
  });

  /* ---------- Photo ---------- */

  const choisir = (id, action, attributs, ico, nom) => `<label class="option">${icone(ico)}<span>${nom}</span>
    <input type="file" accept="image/*" ${attributs} data-change="${action}" data-id="${esc(id)}"></label>`;
  app.boutonsPhoto = (id, action) => choisir(id, action, 'capture="environment"', 'photo', 'Prendre une photo') + choisir(id, action, '', 'galerie', 'Choisir dans la galerie');

  app.actions['photo-options'] = function (bouton) {
    const e = app.espece(bouton.dataset.id);
    const source = app.photos.source(e.id);
    app.ouvrirFeuille('Photo', `<div class="options">${app.boutonsPhoto(e.id, 'photo-perso')}
      ${!app.photos.aWiki(e.id) && app.photos.titreWiki(e) ? `<button class="option" data-action="photo-wiki" data-id="${esc(e.id)}">${icone('enregistrer')}<span>Télécharger depuis Wikipédia</span></button>` : ''}
      ${source === 'perso' ? `<button class="option option-danger" data-action="photo-retirer" data-id="${esc(e.id)}">${icone('corbeille')}<span>${app.photos.aWiki(e.id) ? 'Revenir à la photo Wikipédia' : 'Retirer la photo'}</span></button>` : ''}
    </div><p class="discret">Les photos prises ici sont réduites à 800 px, environ 100 Ko.</p>`);
  };

  app.saisies['photo-perso'] = async function (champ) {
    const fichier = champ.files[0];
    if (!fichier) return;
    const { id } = champ.dataset;
    await app.fermerFeuille();
    try {
      await app.photos.garderPerso(id, await app.photos.compresser(fichier));
      await app.modifier([]);
      app.rafraichir();
      app.message('Photo enregistrée.');
    } catch (erreur) {
      app.message(app.texteErreur(erreur, 'La photo n’a pas pu être enregistrée.'), { type: 'erreur', duree: 7000 });
    }
  };

  app.actions['photo-retirer'] = async function (bouton) {
    const { id } = bouton.dataset;
    const ancienne = await app.photos.infos(id);
    await app.fermerFeuille();
    await app.photos.retirerPerso(id);
    app.rafraichir();
    app.message('Photo retirée.', { action: { nom: 'Annuler', faire: async () => { await app.photos.garderPerso(id, ancienne); app.rafraichir(); } } });
  };

  app.actions['photo-wiki'] = async function (bouton) {
    const e = app.espece(bouton.dataset.id);
    await app.fermerFeuille();
    app.message('Recherche de la photo…', { duree: 0 });
    try {
      const tache = await app.photos.telecharger([e], () => {});
      app.rafraichir();
      app.message(tache.fait ? 'Photo enregistrée.' : tache.echecs ? 'La photo n’a pas pu être téléchargée. Réessayer avec un meilleur réseau.' : 'Pas de photo Wikipédia à ce nom. Vérifier le titre Wikipédia dans la fiche.');
    } catch (erreur) {
      app.message('Wikipédia est injoignable. Vérifier le réseau, puis réessayer.', { type: 'erreur' });
    }
  };

  app.actions['photo-voir'] = async function (bouton) {
    const e = app.espece(bouton.dataset.id);
    const adresse = await app.photos.adresse(e.id);
    app.ouvrirFeuille(e.nom, `<img class="photo-entiere" src="${adresse}" alt="${esc(e.nom)}">`);
  };
})();
