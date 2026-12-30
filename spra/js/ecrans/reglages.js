/* Réglages : secteurs, photos hors-ligne, sauvegarde et partage entre collègues. */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone } = app;

  let avecPhotos = false; // export léger par défaut
  let photosPretes = null; // photos lues dès le choix « Complet » : le partage doit suivre aussitôt le geste (Safari)

  /* ---------- Photos : texte et barre partagés avec l'accueil ---------- */

  const nbEnCache = () => app.etat.especes.filter((e) => app.photos.aWiki(e.id)).length;
  app.texteSuiviPhotos = (defaut) => (app.photos.tache ? `${nbEnCache()} / ${app.etat.especes.length} photos en cache` : defaut);

  function suivrePhotos() {
    document.querySelectorAll('[data-suivi-photos]').forEach((p) => { p.textContent = `${nbEnCache()} / ${app.etat.especes.length} photos en cache`; });
    document.querySelectorAll('progress[data-photos]').forEach((b) => { b.value = nbEnCache(); });
  }

  app.actions['telecharger-photos'] = async function (bouton) {
    if (app.photos.tache) return;
    if (navigator.onLine === false) return app.message('Pas de réseau. Se connecter en Wi-Fi, puis réessayer.');
    bouton.disabled = true;
    let tache;
    try {
      const travail = app.photos.telecharger(app.etat.especes, suivrePhotos);
      if (app.ecranCourant() === 'reglages') app.rafraichir();
      tache = await travail;
    } catch (erreur) {
      console.warn(erreur);
      app.message('Wikipédia est injoignable. Vérifier le réseau, puis réessayer.', { type: 'erreur' });
    }
    if (tache) {
      const bilan = [`${app.pluriel(tache.fait, 'photo ajoutée', 'photos ajoutées')}`];
      if (tache.echecs) bilan.push(`${app.pluriel(tache.echecs, 'échec')}, à relancer`);
      if (tache.absentes.length) bilan.push(`sans photo sur Wikipédia : ${tache.absentes.join(', ')}`);
      app.message(bilan.join(' ; ') + '.', { duree: tache.echecs || tache.absentes.length ? 9000 : 3500 });
    }
    app.rafraichir();
  };
  app.actions['photos-arreter'] = function (bouton) {
    if (app.photos.tache) app.photos.tache.arretDemande = true;
    bouton.disabled = true;
  };
  app.actions['photos-vider'] = async function () {
    if (!(await app.confirmer('Vider le cache Wikipédia', 'Les photos Wikipédia seront retirées de ce téléphone. Les photos prises au téléphone sont conservées.', 'Vider le cache'))) return;
    await app.photos.viderWiki();
    app.rafraichir();
    app.message('Cache Wikipédia vidé.');
  };

  /* ---------- Blocs ---------- */

  const bloc = (cle, ico, titre, etat, contenu, alerte) => `<details class="guide" data-tiroir="r-${cle}">
    <summary><span class="guide-icone">${icone(ico)}</span><span>${titre}<small${alerte ? ' class="alerte"' : ''}>${etat}</small></span>${icone('chevron', 'fleche')}</summary><div class="guide-corps">${contenu}</div></details>`;

  function secteurs() {
    const { secteurs: liste, observations } = app.etat;
    const nb = (id) => observations.filter((o) => o.sectorId === id).length;
    const suivant = app.prochainSecteur(liste.map((s) => s.id));
    return bloc('secteurs', 'lieu', 'Mes secteurs LFKJ', app.pluriel(liste.length, 'secteur'), `
      <p>Le nom alternatif s’affiche partout à la place du nom de base. Le code (S01, S02…) ne change jamais : l’historique reste juste.</p>
      <ul class="secteurs">${liste.map((s) => `<li>${app.plaque(s.id)}<div>
          <p class="secteur-nom">${esc(s.nom)}</p>
          <label class="lecteur" for="alt-${esc(s.id)}">Nom alternatif de ${esc(s.id)}</label>
          <input id="alt-${esc(s.id)}" type="text" data-change="secteur-alternatif" data-id="${esc(s.id)}" value="${esc(s.nomAlternatif)}" placeholder="Nom alternatif" autocomplete="off">
        </div>${app.secteurDeBase(s.id) ? '' : `<button class="bouton-icone" data-action="secteur-supprimer" data-id="${esc(s.id)}" data-nb="${nb(s.id)}" aria-label="Supprimer ${esc(s.id)}">${icone('corbeille')}</button>`}</li>`).join('')}</ul>
      <div class="ajout"><h3>Ajouter un secteur</h3>
        <div class="champ"><label for="s-nom">Nom</label><input id="s-nom" type="text" autocomplete="off"></div>
        <div class="champ"><label for="s-milieu">Milieu <small>(facultatif)</small></label><input id="s-milieu" type="text" autocomplete="off" placeholder="Zone humide, friche, tarmac"></div>
        <button type="button" class="bouton" data-action="secteur-ajouter">${icone('plus')}Ajouter ${suivant}</button></div>`);
  }

  function photos() {
    const total = app.etat.especes.length;
    const n = nbEnCache();
    const enCours = !!app.photos.tache;
    return bloc('photos', 'galerie', 'Photos hors-ligne', `${n} / ${total} photos en cache`, `
      <p>Les photos viennent de Wikipédia et restent sur ce téléphone, visibles sans réseau. À lancer en Wi-Fi : environ 2 Mo.</p>
      <progress data-photos max="${total}" value="${n}" aria-label="Photos en cache"></progress>
      <p class="compte" data-suivi-photos>${n} / ${total} photos en cache</p>
      <div class="boutons boutons-pile">
        ${enCours ? '<button class="bouton" data-action="photos-arreter">Arrêter</button>'
          : `<button class="bouton bouton-principal" data-action="telecharger-photos"${n >= total ? ' disabled' : ''}>${icone('enregistrer')}${n >= total ? 'Toutes les photos sont là' : 'Mettre les photos en cache hors-ligne'}</button>`}
        ${n && !enCours ? '<button class="bouton" data-action="photos-vider">Vider le cache Wikipédia</button>' : ''}
      </div>`);
  }

  function sauvegarde() {
    const { derniereSauvegarde, modifNonSauvee } = app.etat;
    const nbPerso = app.photos.nbPerso();
    const etat = derniereSauvegarde ? `Dernier export le ${app.dateCourte(derniereSauvegarde)}` : 'Jamais exportée';
    const detail = !modifNonSauvee ? (derniereSauvegarde ? 'Tout est dans le dernier export.' : 'Rien de nouveau à sauvegarder pour l’instant.')
      : `Des saisies ne sont pas encore exportées. ${app.natif ? 'Téléphone perdu ou appli désinstallée : elles disparaissent.' : 'Un navigateur peut effacer ses données.'} Un export régulier les met à l’abri.`;
    const partage = !!(app.natif || navigator.share);
    return bloc('sauvegarde', 'partager', 'Sauvegarde & partage collègues', etat, `
      <p${modifNonSauvee ? ' class="rappel"' : ''}>${detail}</p>
      <h3>Exporter</h3>
      <div class="segments">${app.puceChoix('Léger', !avecPhotos, 'export-mode', 'leger')}${app.puceChoix('Complet avec photos', avecPhotos, 'export-mode', 'complet')}</div>
      <p class="aide">${avecPhotos ? `Fiches, secteurs, observations et ${app.pluriel(nbPerso, 'photo prise au téléphone', 'photos prises au téléphone')}.` : 'Fiches, secteurs et observations, sans photo. Idéal pour WhatsApp.'}</p>
      <div class="boutons boutons-pile">
        ${partage ? `<button class="bouton bouton-principal" data-action="exporter" data-valeur="partager">${icone('partager')}Partager avec un collègue</button>` : ''}
        <button class="bouton${partage ? '' : ' bouton-principal'}" data-action="exporter" data-valeur="fichier">${icone('enregistrer')}Enregistrer le fichier</button>
      </div>
      <h3>Importer</h3>
      <p>Ouvrir le fichier d’un collègue. L’appli montre ce qui va changer avant d’enregistrer quoi que ce soit.</p>
      <label class="bouton">${icone('importer')}Choisir un fichier<input type="file" data-change="import-fichier"></label>`, app.sauvegardeConseillee());
  }

  app.ecrans.reglages = {
    entete: () => ({ titre: 'Réglages' }),
    rendre: () => `<div class="page"><div class="guides">${secteurs()}${photos()}${sauvegarde()}</div>
      <p class="apropos">SPRA Ajaccio · LFKJ, version ${app.VERSION}. Aide-mémoire local non officiel. Les données restent sur ce téléphone. Photos : Wikipédia et Wikimedia Commons, auteurs crédités sur chaque fiche.</p></div>`
  };

  /* ---------- Secteurs ---------- */

  app.saisies['secteur-alternatif'] = async function (champ) {
    const s = app.secteur(champ.dataset.id);
    const nomAlternatif = champ.value.trim();
    if (nomAlternatif === s.nomAlternatif) return;
    await app.modifier([{ magasin: 'secteurs', ecrire: { ...s, nomAlternatif } }]);
    app.message(nomAlternatif ? `${s.id} s’affiche maintenant « ${nomAlternatif} ».` : `${s.id} reprend son nom de base.`);
  };
  app.actions['secteur-ajouter'] = async function () {
    const nom = document.getElementById('s-nom');
    if (!nom.value.trim()) { nom.focus(); return app.message('Donner un nom au secteur.'); }
    const id = app.prochainSecteur(app.etat.secteurs.map((s) => s.id));
    await app.modifier([{ magasin: 'secteurs', ecrire: { id, nom: nom.value.trim(), nomAlternatif: '', milieu: document.getElementById('s-milieu').value.trim() } }]);
    app.rafraichir();
    app.message(`Secteur ${id} ajouté.`);
  };
  app.actions['secteur-supprimer'] = async function (bouton) {
    const s = app.secteur(bouton.dataset.id);
    const nb = Number(bouton.dataset.nb);
    if (nb) return app.message(`${s.id} sert à ${app.pluriel(nb, 'observation')} : suppression impossible.`);
    await app.modifier([{ magasin: 'secteurs', supprimer: s.id }]);
    app.rafraichir();
    app.message(`Secteur ${s.id} supprimé.`, { action: { nom: 'Annuler', faire: async () => { await app.modifier([{ magasin: 'secteurs', ecrire: s }]); app.rafraichir(); } } });
  };

  /* ---------- Export ---------- */

  app.actions['export-mode'] = (bouton) => {
    avecPhotos = bouton.dataset.valeur === 'complet';
    photosPretes = avecPhotos ? app.echange.lirePhotos() : null;
    app.rafraichir();
  };

  app.actions.exporter = async function (bouton) {
    const partager = bouton.dataset.valeur === 'partager';
    bouton.disabled = true;
    try {
      const { nom, texte } = app.echange.exporter(avecPhotos ? await (photosPretes || app.echange.lirePhotos()) : null);
      if (app.natif) {
        // Panneau de partage refermé sans rien choisir : ce n'est pas une sauvegarde.
        if (partager && !(await app.natif.partager(nom + '.txt', texte))) return;
        if (!partager) await app.natif.enregistrer(nom + '.json', texte);
        await app.sauvegardeFaite();
        app.message(partager ? 'Export partagé.' : 'Fichier enregistré dans les téléchargements.');
        return;
      }
      if (partager) {
        // Chrome sur Android refuse de partager un .json : même contenu, extension .txt. L'import lit les deux.
        const fichier = new File([texte], nom + '.txt', { type: 'text/plain' });
        if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
          await navigator.share({ files: [fichier], title: 'Base SPRA Ajaccio' });
          await app.sauvegardeFaite();
          app.message('Export partagé.');
          return;
        }
      }
      const adresse = URL.createObjectURL(new Blob([texte], { type: 'application/json' }));
      const lien = document.createElement('a');
      lien.href = adresse;
      lien.download = nom + '.json';
      document.body.append(lien);
      lien.click();
      lien.remove();
      setTimeout(() => URL.revokeObjectURL(adresse), 60000);
      await app.sauvegardeFaite();
      app.message('Fichier enregistré dans les téléchargements.');
    } catch (erreur) {
      if (erreur.name !== 'AbortError') {
        console.error(erreur);
        app.message(`L’export a échoué. Essayer « ${partager ? 'Enregistrer le fichier' : 'Partager avec un collègue'} ».`, { type: 'erreur' });
      }
    } finally {
      bouton.disabled = false;
      photosPretes = null;
      if (app.ecranCourant() === 'reglages') app.rafraichir();
    }
  };

  app.saisies['import-fichier'] = async function (champ) {
    const fichier = champ.files[0];
    champ.value = '';
    if (!fichier) return;
    try {
      app.preparerImport(app.echange.analyser(await fichier.text(), app.etat), fichier.name);
      app.aller('/importer');
    } catch (erreur) {
      app.message(erreur.message, { type: 'erreur', duree: 7000 });
    }
  };
})();
