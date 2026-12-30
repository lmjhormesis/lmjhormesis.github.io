/* Export, import et fusion entre collègues, sans serveur.
   Rien n'est écrit pendant l'analyse : l'utilisateur voit d'abord ce qui va changer. */
(function () {
  'use strict';
  const app = (window.SPRA = window.SPRA || {});

  /* ---------- Export ---------- */

  const lirePhotos = async () => (await app.base.tout('photosPerso')).map((p) => ({
    speciesId: p.id, type: p.type, largeur: p.largeur, hauteur: p.hauteur, date: p.date, data: app.photos.versBase64(p.donnees)
  }));

  /* photos : liste préparée par lirePhotos() pour un export complet, rien pour un export léger. */
  function exporter(photos) {
    const { especes, secteurs, observations } = app.etat;
    const contenu = {
      app: 'SPRA Ajaccio LFKJ',
      schemaVersion: 1,
      exportedAt: app.maintenant(),
      species: especes.map(app.nettoyerEspece),
      sectors: secteurs.map(app.nettoyerSecteur),
      observations: observations.map((o) => app.nettoyerObservation({ ...o, speciesName: (app.espece(o.speciesId) || { nom: o.speciesName }).nom }))
    };
    if (photos) contenu.photos = photos;
    const jour = app.pourChampDate(contenu.exportedAt).slice(0, 10);
    return { nom: `spra-ajaccio_${photos ? 'complet' : 'leger'}_${jour}`, texte: JSON.stringify(contenu) };
  }

  /* ---------- Fusion d'une fiche ---------- */

  const vide = (v) => (Array.isArray(v) ? !v.length || v.every((x) => x === 0) : v === '' || v === false);

  function fusionnerNotes(miennes, siennes, jour) {
    const a = miennes.trim();
    const b = siennes.trim();
    if (!b || a.includes(b)) return miennes;
    if (!a || b.includes(a)) return siennes;
    return `${a}\n[Import ${jour}] ${b}`;
  }

  /* Ma fiche garde ses textes ; elle reçoit les notes du collègue et ce qui lui manquait.
     Si la mienne est encore « à compléter » et pas la sienne, c'est la sienne qui sert de base. */
  function fusionner(mienne, sienne, jour) {
    const siennePlusComplete = mienne.aCompleter && !sienne.aCompleter;
    const [a, b] = siennePlusComplete ? [sienne, mienne] : [mienne, sienne];
    const r = {};
    for (const cle of app.CLES_ESPECE) {
      if (cle === 'id') r.id = mienne.id;
      else if (cle === 'notesTerrain') r[cle] = fusionnerNotes(mienne[cle], sienne[cle], jour);
      else if (cle === 'historiqueImpactLFKJ') r[cle] = a[cle] || b[cle];
      else if (cle === 'aCompleter') r[cle] = a[cle] && b[cle];
      else if (typeof a[cle] === 'boolean') r[cle] = a[cle];
      else r[cle] = vide(a[cle]) ? b[cle] : a[cle];
    }
    return r;
  }

  /* Choix explicite : ses textes remplacent les miens, mais aucune note n'est perdue. */
  function remplacer(mienne, sienne, jour) {
    return app.nettoyerEspece({ ...sienne, id: mienne.id, notesTerrain: fusionnerNotes(mienne.notesTerrain, sienne.notesTerrain, jour) });
  }

  /* ---------- Analyse d'un fichier ---------- */

  /* Un identifiant tiré au sort (UUID) ne se répète jamais par hasard. Pour les autres, un nom commun est exigé. */
  function memeEspece(a, b) {
    if (/-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab]/.test(b.id) || app.estInconnu(a.nom) || app.estInconnu(b.nom)) return true;
    const noms = new Set(app.nomsDe(a));
    return app.nomsDe(b).some((n) => noms.has(n));
  }

  function analyser(texte, etat) {
    let brut;
    try {
      brut = JSON.parse(texte.replace(/^\uFEFF/, ''));
    } catch (e) {
      throw new Error('Ce fichier n’est pas un export de l’appli : son contenu est illisible.');
    }
    if (!brut || typeof brut !== 'object' || !['species', 'sectors', 'observations'].some((c) => Array.isArray(brut[c]))) {
      throw new Error('Ce fichier ne contient ni fiches, ni secteurs, ni observations SPRA.');
    }
    if (Number(brut.schemaVersion) > 1) {
      throw new Error('Ce fichier vient d’une version plus récente de l’appli. Mettre l’appli à jour, puis réessayer.');
    }

    const jour = new Date().toLocaleDateString('fr-FR');
    const plan = {
      exporteLe: isNaN(new Date(brut.exportedAt)) ? '' : brut.exportedAt,
      especes: { nouvelles: [], identiques: 0, conflits: [] },
      secteurs: { nouveaux: [], alternatifs: [] },
      observations: { nouvelles: [], identiques: 0, modifiees: [] },
      photos: [],
      nomsAlternatifs: false,      // case décochée par défaut
      prendreObservations: false   // idem pour les observations modifiées chez le collègue
    };

    /* Secteurs. S11 chez moi et S11 chez lui peuvent désigner deux lieux différents :
       dans ce cas le sien reçoit un numéro libre et ses observations suivent. */
    const versSecteur = new Map();
    const secteursParId = new Map(etat.secteurs.map((s) => [s.id, s]));
    const secteursParNom = new Map(etat.secteurs.map((s) => [app.normaliser(s.nom), s]));
    const pris = new Set(secteursParId.keys());
    for (const b of brut.sectors || []) {
      const s = app.nettoyerSecteur(b);
      if (!s.id || !s.nom) continue;
      const memeId = secteursParId.get(s.id);
      const memeNom = secteursParNom.get(app.normaliser(s.nom));
      const mien = memeId && (memeId === memeNom || app.secteurDeBase(s.id)) ? memeId : memeNom;
      if (mien) {
        versSecteur.set(s.id, mien.id);
        if (s.nomAlternatif && s.nomAlternatif !== mien.nomAlternatif) plan.secteurs.alternatifs.push({ id: mien.id, nom: mien.nom, actuel: mien.nomAlternatif, propose: s.nomAlternatif });
      } else {
        const id = pris.has(s.id) ? app.prochainSecteur(pris) : s.id;
        pris.add(id);
        versSecteur.set(s.id, id);
        plan.secteurs.nouveaux.push({ ...s, id });
      }
    }
    const secteurLocal = (id) => versSecteur.get(id) || id;

    /* Fiches : d'abord par identifiant, puis par nom ou nom scientifique. */
    const versEspece = new Map();
    const parId = new Map(etat.especes.map((e) => [e.id, e]));
    const parNom = new Map();
    for (const e of etat.especes) for (const nom of app.nomsDe(e)) if (!parNom.has(nom)) parNom.set(nom, e);
    const vus = new Set();
    for (const b of brut.species || []) {
      const s = app.nettoyerEspece(b);
      if (!s.nom.trim()) continue;
      if (!s.id) s.id = 'sp-' + app.uuid();
      if (vus.has(s.id)) continue;
      vus.add(s.id);
      s.secteursAssocies = [...new Set(s.secteursAssocies.map(secteurLocal))];

      let memeId = parId.get(s.id);
      if (memeId && !memeEspece(memeId, s)) { // même identifiant fait main (« sp-34 »), mais deux espèces différentes
        memeId = null;
        const ancien = s.id;
        s.id = 'sp-' + app.uuid();
        versEspece.set(ancien, s.id);
      }
      const mienne = memeId || app.nomsDe(s).map((n) => parNom.get(n)).find(Boolean);
      if (!mienne) {
        plan.especes.nouvelles.push(s);
        continue;
      }
      for (const [a, b] of versEspece) if (b === s.id) versEspece.set(a, mienne.id);
      versEspece.set(s.id, mienne.id);
      const locale = app.nettoyerEspece(mienne);
      const sienne = { ...s, id: locale.id };
      const differences = app.CLES_ESPECE.filter((c) => !app.identiques(locale[c], sienne[c]));
      if (!differences.length) {
        plan.especes.identiques++;
        continue;
      }
      const fusion = fusionner(locale, sienne, jour);
      const change = !app.identiques(fusion, locale);
      if (!change && differences.every((c) => c === 'notesTerrain' || c === 'aCompleter' || vide(sienne[c]))) {
        plan.especes.identiques++; // ses notes sont déjà chez moi
        continue;
      }
      plan.especes.conflits.push({
        id: locale.id, nom: locale.nom, nomFichier: s.nom, memeId: !!memeId, differences, change,
        locale, sienne, fusion, choix: change ? 'fusionner' : 'ignorer'
      });
    }

    /* Observations. */
    const obsParId = new Map(etat.observations.map((o) => [o.id, app.nettoyerObservation(o)]));
    const nomsEspeces = new Map([...etat.especes, ...plan.especes.nouvelles].map((e) => [e.id, e.nom]));
    for (const b of brut.observations || []) {
      const o = app.nettoyerObservation(b);
      if (!o.speciesId && !o.speciesName) continue;
      if (!o.id) o.id = 'obs-' + app.uuid();
      o.sectorId = secteurLocal(o.sectorId);
      o.speciesId = versEspece.get(o.speciesId) || o.speciesId;
      o.speciesName = nomsEspeces.get(o.speciesId) || o.speciesName;
      const mienne = obsParId.get(o.id);
      if (!mienne) {
        obsParId.set(o.id, o);
        plan.observations.nouvelles.push(o);
      } else if (app.identiques({ ...mienne, speciesName: '' }, { ...o, speciesName: '' })) plan.observations.identiques++;
      else plan.observations.modifiees.push(o);
    }

    /* Photos perso du fichier complet : jamais par-dessus une photo que j'ai déjà. */
    for (const p of Array.isArray(brut.photos) ? brut.photos : []) {
      const type = /^image\/(jpeg|png|webp)$/.test(p && p.type) ? p.type : '';
      if (!type || typeof p.data !== 'string' || p.data.length > 6e6) continue;
      const id = versEspece.get(p.speciesId) || p.speciesId;
      if (!nomsEspeces.has(id)) continue;
      try {
        plan.photos.push({
          dejaUne: app.photos.aPerso(id),
          photo: { id, type, largeur: Number(p.largeur) || 0, hauteur: Number(p.hauteur) || 0, date: String(p.date || ''), donnees: app.photos.depuisBase64(p.data) }
        });
      } catch (e) { /* photo abîmée : on la laisse de côté */ }
    }
    return plan;
  }

  /* ---------- Application du plan ---------- */

  /* Traduit le plan et les choix en écritures. Retourne aussi de quoi tout annuler. */
  async function operationsImport(plan, etat) {
    const jour = new Date().toLocaleDateString('fr-FR');
    const faire = [];
    const defaire = [];
    const bilan = { fiches: 0, fusions: 0, observations: 0, secteurs: 0, photos: 0 };
    const ecrire = (magasin, nouveau, ancien) => {
      faire.push({ magasin, ecrire: nouveau });
      defaire.push(ancien ? { magasin, ecrire: ancien } : { magasin, supprimer: nouveau.id });
    };

    for (const e of plan.especes.nouvelles) { ecrire('especes', e, null); bilan.fiches++; }
    const remplacees = new Set();
    for (const c of plan.especes.conflits) {
      if (c.choix === 'ignorer') continue;
      const resultat = c.choix === 'remplacer' ? remplacer(c.locale, c.sienne, jour) : c.fusion;
      if (c.choix === 'remplacer') remplacees.add(c.id);
      if (app.identiques(resultat, c.locale)) continue;
      ecrire('especes', resultat, c.locale);
      bilan.fusions++;
    }

    for (const s of plan.secteurs.nouveaux) {
      ecrire('secteurs', plan.nomsAlternatifs ? s : { ...s, nomAlternatif: '' }, null);
      bilan.secteurs++;
    }
    if (plan.nomsAlternatifs) {
      for (const a of plan.secteurs.alternatifs) {
        const mien = etat.secteurs.find((s) => s.id === a.id);
        ecrire('secteurs', { ...mien, nomAlternatif: a.propose }, app.copie(mien));
      }
    }

    for (const o of plan.observations.nouvelles) { ecrire('observations', o, null); bilan.observations++; }
    if (plan.prendreObservations) {
      for (const o of plan.observations.modifiees) {
        ecrire('observations', o, app.copie(etat.observations.find((x) => x.id === o.id)));
        bilan.observations++;
      }
    }

    for (const { photo, dejaUne } of plan.photos) {
      if (dejaUne && !remplacees.has(photo.id)) continue;
      faire.push({ magasin: 'photosPerso', ecrire: photo });
      defaire.push(dejaUne
        ? { magasin: 'photosPerso', ecrire: await app.base.un('photosPerso', photo.id) }
        : { magasin: 'photosPerso', supprimer: photo.id });
      bilan.photos++;
    }
    return { faire, defaire, bilan };
  }

  app.echange = { exporter, lirePhotos, analyser, fusionner, remplacer, fusionnerNotes, operationsImport };
})();
