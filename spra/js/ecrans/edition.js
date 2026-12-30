/* Création (express ou complète) et modification d'une fiche. Les 40 champs du schéma sont éditables. */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone } = app;

  /* [clé, type, libellé, options] */
  const SECTIONS = [
    ['Identité', [
      ['nom', 'texte', 'Nom'], ['nomScientifique', 'texte', 'Nom scientifique'],
      ['categorie', 'unique', 'Catégorie', { valeurs: app.CATEGORIES }], ['famille', 'texte', 'Famille', { suggestions: true }],
      ['groupe', 'texte', 'Groupe', { suggestions: true }], ['poids', 'texte', 'Poids'], ['envergure', 'texte', 'Envergure'],
      ['tailleRelative', 'texte', 'Taille relative', { exemple: 'Pigeon fin' }], ['frequenceLFKJ', 'liste', 'Fréquence à LFKJ', { valeurs: app.FREQUENCES }]
    ]],
    ['Statut & vigilance', [
      ['statutProtection', 'long', 'Statut de protection'], ['protegee', 'bascule', 'Protégée'], ['aeroBiodiversite', 'bascule', 'Aéro Biodiversité'],
      ['historiqueImpactLFKJ', 'bascule', 'Historique d’impact à LFKJ'], ['vigilanceGlobale', 'liste', 'Vigilance globale', { valeurs: app.VIGILANCES }],
      ['calendrierMois', 'calendrier', 'Calendrier'], ['moisVigilanceTexte', 'long', 'Vigilance au fil des mois'],
      ['presenceSaisonniere', 'texte', 'Présence saisonnière'], ['declencheurs', 'puces', 'Déclencheurs', { noms: app.DECLENCHEURS }]
    ]],
    ['Identification & confusions', [
      ['milieuxLFKJ', 'puces', 'Milieux à LFKJ', { noms: app.MILIEUX }], ['couleursCles', 'puces', 'Couleurs clés', { noms: Object.fromEntries(Object.keys(app.COULEURS).map((c) => [c, app.majuscule(c)])), couleur: true }],
      ['reperesVisuels', 'long', 'Repères visuels'], ['confusions', 'long', 'Confusions possibles'],
      ['criDeDetresse', 'bascule', 'Réagit au cri de détresse'], ['criDeDetresseDetail', 'long', 'Détail du cri de détresse']
    ]],
    ['Alimentation, besoins & cadre de vie', [
      ['alimentation', 'long', 'Alimentation'], ['besoinsVitaux', 'long', 'Besoins vitaux'], ['cadreDeVie', 'long', 'Cadre de vie'], ['secteursAssocies', 'secteurs', 'Secteurs associés']
    ]],
    ['Habitudes & reproduction', [['reproduction', 'long', 'Reproduction'], ['habitudes', 'long', 'Habitudes']]],
    ['Prédateurs & proies', [
      ['predateurs', 'noms', 'Prédateurs', { aide: 'Un nom par ligne. Un nom qui a sa fiche devient un lien.' }], ['proies', 'noms', 'Proies et nourriture', { aide: 'Un nom par ligne.' }]
    ]],
    ['Cohabitation', [
      ['cohabitationReflexe', 'long', 'Réflexe (encadré en haut de fiche)'], ['cohabitationPrevention', 'long', 'Prévention'], ['cohabitationAction', 'long', 'Action']
    ]],
    ['Notes & liens', [
      ['notesTerrain', 'long', 'Notes terrain'], ['wikiTitle', 'texte', 'Titre de l’article Wikipédia', { aide: 'Sert à trouver la photo.' }],
      ['xenoCantoUrl', 'texte', 'Lien Xeno-canto', { exemple: 'https://xeno-canto.org/…', clavier: 'url' }]
    ]]
  ];

  let brouillon = null; // { id | null, mode, fiche, touche, photo }

  /* ---------- Champs ---------- */

  function champ([cle, type, libelle, o = {}], fiche) {
    const v = fiche[cle];
    const id = 'ch-' + cle;
    const texteAide = o.aide || (cle === 'nom' && !brouillon.id ? 'Laisser vide si l’espèce n’est pas reconnue.' : '');
    const aide = texteAide ? `<p class="aide">${texteAide}</p>` : '';
    const entete = `<label for="${id}">${libelle}</label>`;
    const groupe = (contenu) => `<fieldset class="champ"><legend>${libelle}</legend>${contenu}${aide}</fieldset>`;
    if (type === 'texte') {
      const liste = o.suggestions ? [...new Set(app.etat.especes.map((e) => e[cle]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr')) : null;
      return `<div class="champ">${entete}<input id="${id}" type="text" data-saisie="champ" data-cle="${cle}" value="${esc(v)}" placeholder="${esc(cle === 'nom' ? app.NOM_INCONNU : o.exemple || '')}"${o.clavier ? ` inputmode="${o.clavier}" autocapitalize="off"` : ''} autocomplete="off"${liste ? ` list="${id}-l"` : ''}>
        ${liste ? `<datalist id="${id}-l">${liste.map((x) => `<option value="${esc(x)}">`).join('')}</datalist>` : ''}${aide}<p class="erreur" id="${id}-erreur" hidden></p></div>`;
    }
    if (type === 'long') return `<div class="champ">${entete}<textarea id="${id}" rows="${Math.min(8, Math.max(2, Math.ceil(v.length / 38)))}" data-saisie="champ" data-cle="${cle}">${esc(v)}</textarea>${aide}</div>`;
    if (type === 'noms') return `<div class="champ">${entete}<textarea id="${id}" rows="${Math.min(12, Math.max(3, v.length + 1))}" data-saisie="champ" data-cle="${cle}" data-forme="noms">${esc(v.join('\n'))}</textarea>${aide}</div>`;
    if (type === 'liste') {
      const valeurs = v && !o.valeurs.includes(v) ? [v, ...o.valeurs] : o.valeurs;
      return `<div class="champ">${entete}<select id="${id}" data-change="champ" data-cle="${cle}"><option value="">Non précisé</option>${valeurs.map((x) => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>${aide}</div>`;
    }
    if (type === 'bascule') return `<label class="bascule"><span>${libelle}</span><input type="checkbox" role="switch" data-change="champ" data-cle="${cle}"${v ? ' checked' : ''}></label>`;
    if (type === 'unique') return groupe(`<div class="segments" data-cle="${cle}">${o.valeurs.map((x) => app.puceChoix(x, v === x, 'champ-unique', x)).join('')}</div>`);
    if (type === 'puces') {
      const inconnues = v.filter((x) => !(x in o.noms));
      return groupe(`<div class="choix-liste" data-cle="${cle}">${[...Object.entries(o.noms), ...inconnues.map((x) => [x, x])].map(([c, nom]) => app.puceChoix(nom, v.includes(c), 'champ-puce', c, o.couleur ? app.pastilleCouleur(c) : '')).join('')}</div>`);
    }
    if (type === 'secteurs') return groupe(app.grilleSecteurs(v, 'champ-puce', cle));
    if (type === 'calendrier') {
      return groupe(`<div class="frise frise-edition" data-cle="${cle}">${v.map((n, i) => `<button type="button" class="mois mois-${n}" data-action="champ-mois" data-valeur="${i}" aria-label="${app.MOIS[i]} : ${app.NIVEAUX[n].toLowerCase()}"><span>${app.INITIALES[i]}</span><span class="points">${'<i></i>'.repeat(n)}</span></button>`).join('')}</div>
        <p class="aide">Toucher un mois pour changer son niveau : absente, calme, modérée, pic.</p>`);
    }
    return '';
  }

  /* Grille des secteurs, partagée avec la saisie d'une observation. */
  app.grilleSecteurs = (choisis, action, cle = '') => `<div class="grille-secteurs"${cle ? ` data-cle="${cle}"` : ''}>${app.etat.secteurs.map((s) => `
    <button type="button" class="choix-secteur" data-action="${action}" data-valeur="${esc(s.id)}" aria-pressed="${choisis.includes(s.id)}">${app.plaque(s.id)}<span>${esc(s.nomAlternatif || s.nom)}${s.nomAlternatif ? `<small>${esc(s.nom)}</small>` : ''}</span></button>`).join('')}</div>`;

  const formulaire = (fiche) => `<div class="accordeon en-tete-formulaire">${champ(['aCompleter', 'bascule', 'Fiche encore à compléter'], fiche)}</div>` + SECTIONS.map(([titre, champs], i) => `<details class="accordeon" data-tiroir="e-${i}"><summary><span>${titre}</span>${icone('chevron', 'fleche')}</summary><div class="accordeon-corps">${champs.map((c) => champ(c, fiche)).join('')}</div></details>`).join('');
  const enregistrer = (nom) => `<div class="pied-fixe"><button class="bouton bouton-principal bouton-large" data-action="fiche-enregistrer">${nom}</button></div>`;

  function blocPhoto() {
    const p = brouillon.photo;
    return `<fieldset class="champ"><legend>Photo</legend>
      ${p ? `<div class="apercu"><img src="${p.adresse}" alt="Aperçu"><div><p>Photo prête (${Math.max(1, Math.round(p.donnees.byteLength / 1024))} Ko)</p><button class="lien" type="button" data-action="photo-brouillon-retirer">Retirer</button></div></div>`
        : `<div class="options options-cote">${app.boutonsPhoto('', 'photo-brouillon')}</div>`}</fieldset>`;
  }

  /* ---------- Nouvelle espèce ---------- */

  const nouveau = (valeurs = {}) => ({ id: null, mode: 'express', touche: false, photo: null, fiche: app.nettoyerEspece({ categorie: 'Oiseau', aCompleter: true, ...valeurs }) });
  app.preparerNouvelle = (valeurs) => { brouillon = nouveau(valeurs); };

  function dejaConnue() {
    const e = brouillon.fiche.nom.trim() && app.trouver(brouillon.fiche.nom, true);
    return e ? `Cette espèce a déjà sa fiche : <a href="${app.lienFiche(e)}">${esc(e.nom)}</a>` : '';
  }

  app.ecrans.nouvelle = {
    entete: () => ({ titre: 'Nouvelle espèce' }),
    rendre() {
      if (!brouillon || brouillon.id) brouillon = nouveau();
      const { fiche, mode } = brouillon;
      const onglet = (valeur, nom) => app.puceChoix(nom, mode === valeur, 'mode-saisie', valeur);
      const express = `
        <div class="champ"><label for="ch-nom">Nom</label>
          <input id="ch-nom" type="text" data-saisie="champ" data-cle="nom" value="${esc(fiche.nom)}" placeholder="${app.NOM_INCONNU}" autocomplete="off">
          <p class="aide" id="deja">${dejaConnue() || 'Laisser vide si l’espèce n’est pas reconnue.'}</p></div>
        ${champ(['categorie', 'unique', 'Catégorie', { valeurs: app.CATEGORIES }], fiche)}
        ${blocPhoto()}
        <fieldset class="champ"><legend>Secteur</legend>${app.grilleSecteurs(fiche.secteursAssocies, 'express-secteur')}</fieldset>
        <div class="champ"><label for="ch-notesTerrain">Note courte</label><textarea id="ch-notesTerrain" rows="2" data-saisie="champ" data-cle="notesTerrain" placeholder="Comportement, taille, cri, direction">${esc(fiche.notesTerrain)}</textarea></div>`;
      return `<div class="page page-pied">
        <div class="segments">${onglet('express', 'Express (15 s)')}${onglet('complet', 'Complet')}</div>
        ${mode === 'express' ? express : blocPhoto() + `<div class="accordeons">${formulaire(fiche)}</div>`}
      </div>${enregistrer('Enregistrer la fiche')}`;
    },
    apres() { if (brouillon.mode === 'complet' && !app.etat.tiroirs.has('e-0')) document.querySelector('[data-tiroir="e-0"]').open = true; }
  };

  /* ---------- Modifier une fiche ---------- */

  app.ecrans.edition = {
    entete: () => ({ titre: 'Modifier la fiche' }),
    rendre(id) {
      const e = app.espece(id);
      if (!e) return `<div class="page">${app.vide('Cette fiche n’existe pas ou a été supprimée.', '<a class="bouton" href="#/registre">Ouvrir le registre</a>')}</div>`;
      const reprise = brouillon && brouillon.id === id && brouillon.touche;
      if (!reprise) brouillon = { id, mode: 'complet', touche: false, photo: null, fiche: app.copie(e) };
      const origine = app.ficheDeBase(id);
      const modifiee = origine && app.CLES_ESPECE.some((c) => c !== 'notesTerrain' && !app.identiques(app.nettoyerEspece(origine)[c], e[c]));
      return `<div class="page page-pied">
        <h2 class="fiche-nom">${esc(e.nom)}</h2>
        ${reprise ? '<p class="bandeau">Modifications non enregistrées reprises. <button class="lien" data-action="edition-abandonner">Tout annuler</button></p>' : ''}
        <div class="accordeons">${formulaire(brouillon.fiche)}</div>
        ${modifiee ? `<button class="bouton bouton-large" data-action="fiche-origine">Rétablir le texte d’origine</button>` : ''}
        ${origine ? '' : `<button class="bouton bouton-large bouton-danger-doux" data-action="fiche-supprimer">${icone('corbeille')}Supprimer la fiche</button>`}
      </div>${enregistrer('Enregistrer la fiche')}`;
    },
    apres(vue) { const d = vue.querySelector('details'); if (d && !vue.querySelector('details[open]')) d.open = true; }
  };

  /* ---------- Saisie ---------- */

  app.saisies.champ = function (el) {
    const { cle, forme } = el.dataset;
    brouillon.touche = true;
    brouillon.fiche[cle] = el.type === 'checkbox' ? el.checked : forme === 'noms' ? el.value.split('\n').map((x) => x.trim()).filter(Boolean) : el.value;
    const deja = document.getElementById('deja');
    if (cle === 'nom' && deja) deja.innerHTML = dejaConnue() || 'Laisser vide si l’espèce n’est pas reconnue.';
    const erreur = document.getElementById(`ch-${cle}-erreur`);
    if (erreur) erreur.hidden = true;
  };
  app.actions['champ-unique'] = function (bouton) {
    brouillon.touche = true;
    brouillon.fiche[bouton.parentNode.dataset.cle] = bouton.dataset.valeur;
    [...bouton.parentNode.children].forEach((b) => b.setAttribute('aria-pressed', b === bouton));
  };
  app.actions['champ-puce'] = function (bouton) {
    brouillon.touche = true;
    const liste = brouillon.fiche[bouton.parentNode.dataset.cle];
    const { valeur } = bouton.dataset;
    const i = liste.indexOf(valeur);
    if (i < 0) liste.push(valeur); else liste.splice(i, 1);
    bouton.setAttribute('aria-pressed', i < 0);
  };
  app.actions['champ-mois'] = function (bouton) {
    brouillon.touche = true;
    const i = Number(bouton.dataset.valeur);
    const n = (brouillon.fiche.calendrierMois[i] + 1) % 4;
    brouillon.fiche.calendrierMois[i] = n;
    bouton.className = 'mois mois-' + n;
    bouton.querySelector('.points').innerHTML = '<i></i>'.repeat(n);
    bouton.setAttribute('aria-label', `${app.MOIS[i]} : ${app.NIVEAUX[n].toLowerCase()}`);
  };
  /* En express, un seul secteur : celui où l'animal vient d'être vu. */
  app.actions['express-secteur'] = function (bouton) {
    const { valeur } = bouton.dataset;
    const deja = brouillon.fiche.secteursAssocies[0] === valeur;
    brouillon.fiche.secteursAssocies = deja ? [] : [valeur];
    [...bouton.parentNode.children].forEach((b) => b.setAttribute('aria-pressed', !deja && b === bouton));
  };
  app.actions['mode-saisie'] = (bouton) => { brouillon.mode = bouton.dataset.valeur; app.rafraichir(); };

  app.saisies['photo-brouillon'] = async function (el) {
    const fichier = el.files[0];
    if (!fichier) return;
    try {
      const p = await app.photos.compresser(fichier);
      brouillon.photo = { ...p, adresse: URL.createObjectURL(new Blob([p.donnees], { type: p.type })) };
      app.rafraichir();
    } catch (erreur) {
      app.message(app.texteErreur(erreur, 'La photo n’a pas pu être lue.'), { type: 'erreur', duree: 7000 });
    }
  };
  app.actions['photo-brouillon-retirer'] = () => { brouillon.photo = null; app.rafraichir(); };

  /* ---------- Enregistrement ---------- */

  function nomInconnuLibre() {
    const pris = new Set(app.etat.especes.map((e) => e.nom));
    let nom = app.NOM_INCONNU;
    for (let i = 2; pris.has(nom); i++) nom = `${app.NOM_INCONNU} ${i}`;
    return nom;
  }
  function signaler(cle, texte) {
    const p = document.getElementById(`ch-${cle}-erreur`);
    const el = document.getElementById(`ch-${cle}`);
    p.textContent = texte;
    p.hidden = false;
    el.closest('details').open = true;
    el.focus();
  }

  app.actions['fiche-enregistrer'] = async function () {
    const fiche = app.nettoyerEspece(brouillon.fiche);
    for (const cle of app.CLES_ESPECE) if (typeof fiche[cle] === 'string') fiche[cle] = fiche[cle].trim();
    if (fiche.xenoCantoUrl && !app.urlSure(fiche.xenoCantoUrl)) return signaler('xenoCantoUrl', 'Ce lien doit commencer par https://');
    if (!fiche.nom) fiche.nom = nomInconnuLibre();

    const creation = !brouillon.id;
    if (creation) {
      fiche.id = 'sp-' + app.uuid();
      if (brouillon.mode === 'express') {
        const mois = app.moisCourant(); // vue aujourd'hui, donc présente ce mois-ci
        fiche.calendrierMois[mois] = Math.max(1, fiche.calendrierMois[mois]);
        if (fiche.notesTerrain) fiche.notesTerrain = `${new Date().toLocaleDateString('fr-FR')} : ${fiche.notesTerrain}`;
      }
    }
    const { photo } = brouillon;
    // Fiche et photo partent ensemble : soit les deux sont gardées, soit aucune, et le formulaire reste rempli.
    const operations = [{ magasin: 'especes', ecrire: fiche }];
    if (photo) {
      const { adresse, ...aGarder } = photo;
      operations.push({ magasin: 'photosPerso', ecrire: { id: fiche.id, ...aGarder } });
    }
    try { await app.modifier(operations); } catch (e) { return; }
    if (photo) {
      URL.revokeObjectURL(photo.adresse);
      await app.photos.recharger([fiche.id]);
    }
    brouillon = null;
    if (creation) app.aller(`/registre/${encodeURIComponent(fiche.id)}`, { remplacer: true });
    else app.retour(`/registre/${encodeURIComponent(fiche.id)}`);
    app.message(creation && fiche.aCompleter ? 'Fiche enregistrée. Elle reste marquée « À compléter ».' : 'Fiche enregistrée.');
  };

  app.actions['edition-abandonner'] = () => { brouillon = null; app.rafraichir(); };

  app.actions['fiche-origine'] = async function () {
    const { id } = brouillon;
    if (!(await app.confirmer('Rétablir le texte d’origine', 'Tous les champs reprennent la version livrée avec l’appli. Les notes terrain et les observations sont conservées.', 'Rétablir'))) return;
    const e = app.espece(id);
    const ancienne = app.copie(e);
    await app.modifier([{ magasin: 'especes', ecrire: { ...app.nettoyerEspece(app.ficheDeBase(id)), notesTerrain: e.notesTerrain || app.ficheDeBase(id).notesTerrain } }]);
    brouillon = null;
    app.rafraichir();
    app.message('Texte d’origine rétabli.', { action: { nom: 'Annuler', faire: async () => { await app.modifier([{ magasin: 'especes', ecrire: ancienne }]); brouillon = null; app.rafraichir(); } } });
  };

  app.actions['fiche-supprimer'] = async function () {
    const e = app.espece(brouillon.id);
    if (!(await app.confirmer('Supprimer la fiche', `« ${e.nom} » et sa photo seront supprimées de ce téléphone. Les observations déjà notées restent dans le carnet.`, 'Supprimer'))) return;
    await app.modifier([{ magasin: 'especes', supprimer: e.id }]);
    await app.photos.retirerTout(e.id);
    app.etat.epingles.delete(e.id);
    await app.base.regler('epingles', [...app.etat.epingles]);
    brouillon = null;
    // On saute la fiche disparue dans l'historique.
    if (history.state && history.state.n >= 2) history.go(-2); else app.aller('/registre', { remplacer: true });
    app.message('Fiche supprimée.');
  };
})();
