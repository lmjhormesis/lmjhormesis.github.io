/* Saisie d'une observation : espèce, secteur, Enregistrer. Trois gestes ; tout le reste est facultatif.
   Le même formulaire sert dans le Carnet (« page ») et dans une feuille ouverte depuis une fiche (« feuille »). */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone } = app;

  const brouillons = {};
  const vierge = (valeurs = {}) => ({ id: null, speciesId: '', speciesName: '', sectorId: '', effectif: '1', contexte: new Set(), impact: false, note: '', date: null, q: '', heure: false, ...valeurs });
  const lieu = (el) => el.closest('[data-brouillon]').dataset.brouillon;

  /* ---------- Étape 1 : l'espèce ---------- */

  /* Six propositions : les dernières notées, les épinglées, puis les pics du mois. */
  function propositions() {
    const { especes, observations, epingles } = app.etat;
    const mois = app.moisCourant();
    const ids = new Set();
    for (const o of observations) { if (ids.size >= 3) break; if (app.espece(o.speciesId)) ids.add(o.speciesId); }
    especes.filter((e) => epingles.has(e.id)).forEach((e) => ids.add(e.id));
    especes.filter((e) => e.calendrierMois[mois] === 3).sort((a, b) => app.priorite(b) - app.priorite(a)).forEach((e) => ids.add(e.id));
    return [...ids].slice(0, 6).map(app.espece);
  }
  function listeEspeces(b) {
    const trouvees = b.q.trim() ? app.chercher(b.q).slice(0, 8) : propositions();
    const boutons = trouvees.map((e) => `<button type="button" class="proposition" data-action="obs-espece" data-id="${esc(e.id)}">${app.vignette(e)}<span>${esc(e.nom)}</span></button>`).join('');
    if (boutons) return boutons;
    return `<div class="vide"><p>Aucune fiche pour « ${esc(b.q.trim())} ».</p><button type="button" class="bouton" data-action="obs-creer">${icone('plus')}Créer cette fiche</button></div>`;
  }
  const etapeEspece = (b) => `<div class="recherche">${icone('recherche')}<input type="search" data-saisie="obs-recherche" value="${esc(b.q)}" placeholder="Quelle espèce ?" aria-label="Chercher une espèce" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
    <div class="propositions">${listeEspeces(b)}</div>`;

  /* ---------- Étapes suivantes ---------- */

  function options(b) {
    const quand = b.heure || b.id
      ? `<div class="champ"><label for="obs-date">Date et heure</label><input id="obs-date" type="datetime-local" data-change="obs-date" value="${app.pourChampDate(b.date || app.maintenant())}" max="${app.pourChampDate(app.maintenant())}"></div>`
      : `<p class="quand">${icone('horloge')}Maintenant. <button type="button" class="lien" data-action="obs-heure">Changer l’heure</button></p>`;
    return `<fieldset class="champ"><legend>Effectif</legend><div class="segments">${app.EFFECTIFS.map((x) => app.puceChoix(x, b.effectif === x, 'obs-effectif', x)).join('')}</div></fieldset>
      <fieldset class="champ"><legend>Contexte</legend><div class="segments segments-contexte">${app.CONTEXTES.map((c) => app.puceChoix(c.nom, b.contexte.has(c.id), 'obs-contexte', c.id, icone(c.icone))).join('')}</div></fieldset>
      <label class="bascule bascule-impact${b.impact ? ' actif' : ''}"><span>${icone('impact')}Impact / Collision</span><input type="checkbox" role="switch" data-change="obs-impact"${b.impact ? ' checked' : ''}></label>
      <div class="champ"><label for="obs-note">Note <small>(facultatif)</small></label><textarea id="obs-note" rows="2" data-saisie="obs-note">${esc(b.note)}</textarea></div>
      ${quand}`;
  }

  function html(b) {
    const espece = app.espece(b.speciesId);
    if (!b.speciesId) return etapeEspece(b);
    const choisie = `<div class="choisi">${espece ? app.vignette(espece) : ''}<strong>${esc(espece ? espece.nom : b.speciesName)}</strong><button type="button" class="lien" data-action="obs-changer-espece">Changer</button></div>`;
    if (!b.sectorId) return `${choisie}<p class="etape">Dans quel secteur ?</p>${app.grilleSecteurs([], 'obs-secteur')}`;
    return `${choisie}<div class="choisi">${app.secteurComplet(b.sectorId)}<button type="button" class="lien" data-action="obs-changer-secteur">Changer</button></div>
      ${options(b)}
      <div class="saisie-pied">${b.id ? `<button type="button" class="bouton bouton-danger-doux" data-action="obs-supprimer" aria-label="Supprimer l’observation">${icone('corbeille')}</button>` : ''}
        <button type="button" class="bouton bouton-principal bouton-large" data-action="obs-enregistrer">Enregistrer</button></div>`;
  }

  function dessiner(ou) {
    const hote = document.querySelector(`[data-brouillon="${ou}"]`);
    if (!hote) return;
    hote.innerHTML = html(brouillons[ou]);
    app.finaliser(hote);
  }
  const hote = (ou) => `<div class="saisie" data-brouillon="${ou}"></div>`;

  /* ---------- Entrées ---------- */

  app.saisiePage = function () {
    if (!brouillons.page) brouillons.page = vierge();
    return hote('page');
  };
  app.dessinerSaisie = dessiner;

  const ouvrir = (titre, b) => {
    brouillons.feuille = b;
    app.ouvrirFeuille(titre, hote('feuille'));
    dessiner('feuille');
  };
  app.actions['obs-nouvelle'] = (bouton) => ouvrir('Nouvelle observation', vierge({ speciesId: bouton.dataset.id }));
  app.actions['obs-modifier'] = function (bouton) {
    const o = app.etat.observations.find((x) => x.id === bouton.dataset.id);
    if (o) ouvrir('Modifier l’observation', vierge({ ...o, contexte: new Set(o.contexte) }));
  };

  /* ---------- Gestes ---------- */

  const geste = (nom, faire) => { app.actions['obs-' + nom] = (bouton) => { const ou = lieu(bouton); faire(brouillons[ou], bouton.dataset, bouton); dessiner(ou); }; };
  geste('espece', (b, d) => { b.speciesId = d.id; b.q = ''; });
  geste('secteur', (b, d) => { b.sectorId = d.valeur; });
  geste('changer-espece', (b) => { b.speciesId = ''; b.q = ''; });
  geste('changer-secteur', (b) => { b.sectorId = ''; });
  geste('effectif', (b, d) => { b.effectif = d.valeur; });
  geste('contexte', (b, d) => { if (!b.contexte.delete(d.valeur)) b.contexte.add(d.valeur); });
  geste('heure', (b) => { b.heure = true; b.date = app.maintenant(); });

  app.saisies['obs-recherche'] = function (champ) {
    const b = brouillons[lieu(champ)];
    b.q = champ.value;
    const liste = champ.closest('[data-brouillon]').querySelector('.propositions');
    liste.innerHTML = listeEspeces(b);
    app.finaliser(liste);
  };
  app.saisies['obs-note'] = (champ) => { brouillons[lieu(champ)].note = champ.value; };
  app.saisies['obs-impact'] = (champ) => {
    brouillons[lieu(champ)].impact = champ.checked;
    champ.closest('.bascule').classList.toggle('actif', champ.checked);
  };
  app.saisies['obs-date'] = function (champ) {
    const d = new Date(champ.value);
    if (!isNaN(d)) brouillons[lieu(champ)].date = new Date(Math.min(d, Date.now())).toISOString().replace(/\.\d{3}Z$/, 'Z');
  };
  app.actions['obs-creer'] = async function (bouton) {
    const nom = brouillons[lieu(bouton)].q.trim();
    await app.fermerFeuille();
    app.preparerNouvelle({ nom });
    app.aller('/nouvelle');
  };

  app.actions['obs-enregistrer'] = async function (bouton) {
    const ou = lieu(bouton);
    const b = brouillons[ou];
    bouton.disabled = true; // un double appui ne crée pas deux observations
    const espece = app.espece(b.speciesId);
    const observation = app.nettoyerObservation({
      id: b.id || 'obs-' + app.uuid(), speciesId: b.speciesId, speciesName: espece ? espece.nom : b.speciesName, sectorId: b.sectorId,
      date: b.date || app.maintenant(), effectif: b.effectif, contexte: app.CONTEXTES.map((c) => c.id).filter((c) => b.contexte.has(c)), impact: b.impact, note: b.note.trim()
    });
    const ancienne = b.id ? app.copie(app.etat.observations.find((o) => o.id === b.id)) : null;
    // Un contexte venu d'un import et inconnu des 4 boutons est conservé tel quel.
    if (ancienne) observation.contexte.push(...ancienne.contexte.filter((c) => !app.CONTEXTES.some((x) => x.id === c)));
    try {
      await app.modifier([{ magasin: 'observations', ecrire: observation }]);
    } catch (e) { bouton.disabled = false; return; }
    if (ou === 'page') brouillons.page = vierge();
    else await app.fermerFeuille();
    app.rafraichir();
    app.message(ancienne ? 'Observation modifiée.' : observation.impact ? 'Impact enregistré.' : 'Observation enregistrée.', {
      action: { nom: 'Annuler', faire: async () => {
        await app.modifier([ancienne ? { magasin: 'observations', ecrire: ancienne } : { magasin: 'observations', supprimer: observation.id }]);
        app.rafraichir();
      } }
    });
  };

  app.actions['obs-supprimer'] = async function (bouton) {
    const o = app.copie(app.etat.observations.find((x) => x.id === brouillons[lieu(bouton)].id));
    await app.fermerFeuille();
    await app.modifier([{ magasin: 'observations', supprimer: o.id }]);
    await app.noterSuppression(o.id);
    app.rafraichir();
    app.message('Observation supprimée.', {
      action: { nom: 'Annuler', faire: async () => { await app.modifier([{ magasin: 'observations', ecrire: o }]); await app.noterSuppression(o.id, true); app.rafraichir(); } }
    });
  };

  /* ---------- Liste, partagée entre le Carnet et les fiches ---------- */

  app.listeObservations = function (observations, { nommer = true } = {}) {
    let jour = '';
    return `<ul class="observations">${observations.map((o) => {
      const j = app.dateLongue(o.date);
      const titre = j !== jour ? `<li class="jour">${j}</li>` : '';
      jour = j;
      const espece = app.espece(o.speciesId);
      const contexte = o.contexte.map((c) => app.DECLENCHEURS[c] || c).join(', ');
      return `${titre}<li><button class="observation" data-action="obs-modifier" data-id="${esc(o.id)}">
        <span class="obs-heure">${app.heure(o.date)}</span>
        <span class="obs-corps">
          ${nommer || o.impact ? `<span class="obs-tete">${nommer ? `<strong>${esc(espece ? espece.nom : o.speciesName || 'Espèce inconnue')}</strong>` : ''}${o.impact ? '<span class="badge badge-impact">Impact</span>' : ''}</span>` : ''}
          <span class="obs-lieu">${app.secteurComplet(o.sectorId)}</span>
          <span class="obs-details">Effectif ${esc(o.effectif)}${contexte ? `, ${esc(contexte.toLowerCase())}` : ''}</span>
          ${o.note ? `<span class="obs-note">${esc(o.note)}</span>` : ''}
        </span></button></li>`;
    }).join('')}</ul>`;
  };
})();
