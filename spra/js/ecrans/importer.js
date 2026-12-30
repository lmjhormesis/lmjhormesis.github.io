/* Aperçu d'un import : ce qui s'ajoute, ce qui est en conflit, et un choix pour chaque conflit. */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone } = app;

  let plan = null;
  let nomFichier = '';
  app.preparerImport = (p, nom) => { plan = p; nomFichier = nom; };

  const CHOIX = [['fusionner', 'Fusionner les notes'], ['ignorer', 'Ignorer'], ['remplacer', 'Prendre sa fiche']];

  function conflit(c, i) {
    const noms = c.differences.map((d) => app.LIBELLES[d]);
    const montre = noms.slice(0, 5).join(', ') + (noms.length > 5 ? ` et ${noms.length - 5} autres` : '');
    const note = c.sienne.notesTerrain.trim() && c.differences.includes('notesTerrain') ? `<p class="conflit-note">« ${esc(c.sienne.notesTerrain.trim().slice(0, 160))}${c.sienne.notesTerrain.trim().length > 160 ? '…' : ''} »</p>` : '';
    return `<li class="conflit"><strong>${esc(c.nom)}</strong>
      <p>${c.memeId ? 'Diffère de la fiche de ce téléphone' : `Déjà dans la base${c.nomFichier !== c.nom ? ` (nom dans le fichier : ${esc(c.nomFichier)})` : ''}`} : ${esc(montre)}.</p>${note}
      <div class="segments" role="group" aria-label="Que faire pour ${esc(c.nom)}">${CHOIX.map(([v, nom]) => `<button type="button" class="choix" data-action="import-choix" data-id="${i}" data-valeur="${v}" aria-pressed="${c.choix === v}">${nom}</button>`).join('')}</div></li>`;
  }

  app.ecrans.importer = {
    entete: () => ({ titre: 'Importer' }),
    rendre() {
      if (!plan) return `<div class="page">${app.vide('Aucun fichier à importer. En choisir un dans les réglages.', '<a class="bouton" href="#/reglages">Ouvrir les réglages</a>')}</div>`;
      const { especes, secteurs, observations, photos } = plan;
      const nouvellesPhotos = photos.filter((p) => !p.dejaUne).length;
      const lignes = [
        [especes.nouvelles.length, 'nouvelle fiche', 'nouvelles fiches', especes.nouvelles.map((e) => e.nom).join(', ')],
        [observations.nouvelles.length, 'nouvelle observation', 'nouvelles observations', ''],
        [secteurs.nouveaux.length, 'nouveau secteur', 'nouveaux secteurs', secteurs.nouveaux.map((s) => `${s.id} ${s.nom}`).join(', ')],
        [nouvellesPhotos, 'photo prise au téléphone', 'photos prises au téléphone', '']
      ].filter(([n]) => n);
      const utiles = especes.conflits.filter((c) => c.change);
      const sansEffet = especes.conflits.filter((c) => !c.change);
      const indice = (c) => especes.conflits.indexOf(c);
      const rien = !lignes.length && !especes.conflits.length && !secteurs.alternatifs.length && !observations.modifiees.length;

      return `<div class="page page-pied">
        <p class="chapeau">${esc(nomFichier)}${plan.exporteLe ? `, exporté le ${app.dateCourte(plan.exporteLe)}` : ''}</p>
        ${rien ? app.vide('Tout ce fichier est déjà dans la base. Rien à importer.') : ''}
        ${lignes.length ? `<section class="panneau"><h2>S’ajoute à la base</h2><ul class="bilan">${lignes.map(([n, un, plusieurs, noms]) => `<li>${icone('plus')}<span><strong>${app.pluriel(n, un, plusieurs)}</strong>${noms ? `<small>${esc(noms)}</small>` : ''}</span></li>`).join('')}</ul></section>` : ''}
        ${utiles.length ? `<section><div class="titre-section"><h2>Fiches en double</h2><span class="compte">${app.pluriel(utiles.length, 'fiche')}</span></div>
          <p>« Fusionner les notes » garde les textes de ce téléphone, ajoute les notes du collègue et remplit les champs vides. « Prendre sa fiche » remplace les textes ; les notes des deux sont gardées.</p>
          <ul class="conflits">${utiles.map((c) => conflit(c, indice(c))).join('')}</ul></section>` : ''}
        ${sansEffet.length ? `<details class="tiroir" data-tiroir="i-sans-effet"><summary><span>Textes différents : version de ce téléphone gardée</span><span class="nombre">${sansEffet.length}</span>${icone('chevron', 'fleche')}</summary><ul class="conflits">${sansEffet.map((c) => conflit(c, indice(c))).join('')}</ul></details>` : ''}
        ${observations.modifiees.length ? `<label class="bascule"><span>Prendre sa version pour ${app.pluriel(observations.modifiees.length, 'observation modifiée', 'observations modifiées')} de son côté</span><input type="checkbox" data-change="import-observations"${plan.prendreObservations ? ' checked' : ''}></label>` : ''}
        ${secteurs.alternatifs.length || secteurs.nouveaux.some((s) => s.nomAlternatif) ? `<label class="bascule"><span>Importer aussi les noms alternatifs de secteurs du fichier<small>Décoché : les noms de ce téléphone sont gardés.</small></span><input type="checkbox" data-change="import-alternatifs"${plan.nomsAlternatifs ? ' checked' : ''}></label>` : ''}
      </div>
      <div class="pied-fixe">${rien ? '<button class="bouton bouton-large" data-action="retour">Retour aux réglages</button>' : '<button class="bouton bouton-principal bouton-large" data-action="import-valider">Importer</button>'}</div>`;
    }
  };

  app.actions['import-choix'] = (bouton) => { plan.especes.conflits[Number(bouton.dataset.id)].choix = bouton.dataset.valeur; app.rafraichir(); };
  app.saisies['import-observations'] = (c) => { plan.prendreObservations = c.checked; };
  app.saisies['import-alternatifs'] = (c) => { plan.nomsAlternatifs = c.checked; };

  app.actions['import-valider'] = async function (bouton) {
    bouton.disabled = true;
    const { faire, defaire, bilan } = await app.echange.operationsImport(plan, app.etat);
    const idsPhotos = plan.photos.map((p) => p.photo.id);
    if (!faire.length) {
      plan = null;
      app.retour('/reglages');
      return app.message('Rien n’a été importé.');
    }
    try {
      await app.modifier(faire);
    } catch (e) { bouton.disabled = false; return; }
    await app.photos.recharger(idsPhotos);
    plan = null;
    app.aller('/registre', { remplacer: true });
    const morceaux = [
      [bilan.fiches, 'fiche ajoutée', 'fiches ajoutées'], [bilan.fusions, 'fiche mise à jour', 'fiches mises à jour'], [bilan.observations, 'observation', 'observations'],
      [bilan.secteurs, 'secteur', 'secteurs'], [bilan.photos, 'photo', 'photos']
    ].filter(([n]) => n).map(([n, un, plusieurs]) => app.pluriel(n, un, plusieurs));
    app.message(`Importé : ${morceaux.join(', ') || 'noms de secteurs'}.`, {
      duree: 12000,
      action: { nom: 'Annuler', faire: async () => { await app.modifier(defaire); await app.photos.recharger(idsPhotos); app.rafraichir(); app.message('Import annulé.'); } }
    });
  };
})();
