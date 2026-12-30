/* Cœur de l'appli : état en mémoire, navigation, messages, démarrage. */
(function () {
  'use strict';
  const app = (window.SPRA = window.SPRA || {});
  const { esc, icone, base } = app;
  const q = (selecteur, racine) => (racine || document).querySelector(selecteur);

  app.etat = {
    especes: [], secteurs: [], observations: [],
    epingles: new Set(),
    contextes: new Set(),
    tiroirs: new Set(),        // accordéons laissés ouverts, d'une fiche à l'autre
    accueilMasque: false,
    derniereSauvegarde: null,
    modifNonSauvee: null,      // date de la première modification pas encore exportée
    installation: null         // invite d'installation d'Android
  };
  app.ecrans = {};
  app.actions = {};
  app.saisies = {};

  /* ---------- Données ---------- */

  const BASE = window.SPRA_BASE;
  const idsSecteursDeBase = new Set(BASE.sectors.map((s) => s.id));
  const rangDeBase = new Map(BASE.species.map((e, i) => [e.id, i]));
  let parNom = new Map();

  app.secteurDeBase = (id) => idsSecteursDeBase.has(id);
  app.ficheDeBase = (id) => BASE.species.find((e) => e.id === id) || null;
  app.espece = (id) => app.etat.especes.find((e) => e.id === id) || null;
  app.estInconnu = (nom) => /^(inconnue?\b.*)?$/.test(app.normaliser(nom));

  /* Tous les noms sous lesquels une fiche peut être reconnue. « Chat errant / haret » répond à « Chat errant ». */
  app.nomsDe = function (espece) {
    const court = espece.nom.replace(/\([^)]*\)/g, ' ');
    const noms = app.estInconnu(espece.nom) ? [] : [espece.nom, court, court.split('/')[0]];
    return [...new Set([...noms, espece.nomScientifique].map(app.normaliser).filter(Boolean))];
  };
  app.trouver = function (texte, exact) {
    const direct = parNom.get(app.normaliser(texte));
    return direct || (exact ? null : parNom.get(app.normaliser(texte.replace(/\([^)]*\)/g, ' '))) || null);
  };

  app.prochainSecteur = function (pris) {
    const numeros = [...pris].map((id) => Number((/^S(\d+)$/.exec(id) || [])[1]) || 0);
    return 'S' + String(Math.max(0, ...numeros) + 1).padStart(2, '0');
  };

  function ranger() {
    const rang = (e) => (rangDeBase.has(e.id) ? rangDeBase.get(e.id) : 1000);
    app.etat.especes.sort((a, b) => rang(a) - rang(b) || a.nom.localeCompare(b.nom, 'fr'));
    app.etat.secteurs.sort((a, b) => a.id.localeCompare(b.id, 'fr', { numeric: true }));
    app.etat.observations.sort((a, b) => new Date(b.date) - new Date(a.date));
    parNom = new Map();
    for (const e of app.etat.especes) for (const nom of app.nomsDe(e)) if (!parNom.has(nom)) parNom.set(nom, e);
  }

  /* Premier lancement, ou nouvelle version de la base livrée : ajoute ce qui manque, ne remplace rien. */
  async function semer() {
    if ((await base.reglage('baseLivree', null)) === BASE.exportedAt) return;
    const supprimees = new Set(await base.reglage('supprimees', []));
    const operations = [];
    for (const [magasin, liste, nettoyer] of [
      ['especes', BASE.species, app.nettoyerEspece], ['secteurs', BASE.sectors, app.nettoyerSecteur], ['observations', BASE.observations, app.nettoyerObservation]
    ]) {
      const presentes = new Set(await base.cles(magasin));
      for (const brut of liste) if (!presentes.has(brut.id) && !supprimees.has(brut.id)) operations.push({ magasin, ecrire: nettoyer(brut) });
    }
    operations.push({ magasin: 'reglages', ecrire: { cle: 'baseLivree', valeur: BASE.exportedAt } });
    await base.lot(operations);
  }

  app.charger = async function () {
    const e = app.etat;
    [e.especes, e.secteurs, e.observations] = await Promise.all([base.tout('especes'), base.tout('secteurs'), base.tout('observations')]);
    e.epingles = new Set(await base.reglage('epingles', []));
    e.accueilMasque = await base.reglage('accueilMasque', false);
    e.derniereSauvegarde = await base.reglage('derniereSauvegarde', null);
    e.modifNonSauvee = await base.reglage('modifNonSauvee', null);
    ranger();
  };

  app.texteErreur = (erreur, defaut) => (erreur && erreur.name === 'QuotaExceededError'
    ? 'Mémoire du téléphone pleine : rien n’a été enregistré. Libérer de la place, puis réessayer.'
    : erreur && erreur.pourUtilisateur ? erreur.message : defaut);

  /* Toute écriture passe par ici : base d'abord, mémoire ensuite, et la sauvegarde devient « à refaire ». */
  app.modifier = async function (operations) {
    try {
      await base.lot(operations);
    } catch (erreur) {
      console.error(erreur);
      app.message(app.texteErreur(erreur, 'L’enregistrement a échoué. Réessayer.'), { type: 'erreur', duree: 7000 });
      throw erreur;
    }
    const listes = { especes: 'especes', secteurs: 'secteurs', observations: 'observations' };
    for (const o of operations) {
      const nom = listes[o.magasin];
      if (!nom) continue;
      const id = o.ecrire ? o.ecrire.id : o.supprimer;
      app.etat[nom] = app.etat[nom].filter((x) => x.id !== id);
      if (o.ecrire) app.etat[nom].push(o.ecrire);
    }
    ranger();
    if (!app.etat.modifNonSauvee) {
      app.etat.modifNonSauvee = app.maintenant();
      base.regler('modifNonSauvee', app.etat.modifNonSauvee);
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    }
  };

  app.sauvegardeFaite = async function () {
    app.etat.derniereSauvegarde = app.maintenant();
    app.etat.modifNonSauvee = null;
    await base.lot([
      { magasin: 'reglages', ecrire: { cle: 'derniereSauvegarde', valeur: app.etat.derniereSauvegarde } },
      { magasin: 'reglages', ecrire: { cle: 'modifNonSauvee', valeur: null } }
    ]);
  };
  /* Rappel discret après deux semaines de saisies non exportées. */
  app.sauvegardeConseillee = () => !!app.etat.modifNonSauvee && Date.now() - new Date(app.etat.modifNonSauvee) > 14 * 864e5;

  /* Un élément de la base livrée supprimé ici ne doit pas revenir à la prochaine mise à jour. */
  app.noterSuppression = async function (id, annuler) {
    if (!BASE.observations.some((o) => o.id === id)) return;
    const ids = new Set(await base.reglage('supprimees', []));
    if (annuler) ids.delete(id); else ids.add(id);
    await base.regler('supprimees', [...ids]);
  };

  app.actions.epingler = async function (bouton) {
    const { epingles } = app.etat;
    const id = bouton.dataset.id;
    if (epingles.has(id)) epingles.delete(id); else epingles.add(id);
    await base.regler('epingles', [...epingles]);
    app.rafraichir();
  };

  /* ---------- Navigation ---------- */

  const ROUTES = [
    [/^\/actuel$/, 'actuel', 'actuel'],
    [/^\/registre$/, 'registre', 'registre'],
    [/^\/registre\/([^/]+)$/, 'fiche', 'registre'],
    [/^\/registre\/([^/]+)\/modifier$/, 'edition', 'registre'],
    [/^\/nouvelle$/, 'nouvelle', 'registre'],
    [/^\/cohabitation$/, 'cohabitation', 'cohabitation'],
    [/^\/carnet$/, 'carnet', 'carnet'],
    [/^\/reglages$/, 'reglages', ''],
    [/^\/importer$/, 'importer', '']
  ];
  const RACINES = ['/actuel', '/registre', '/cohabitation', '/carnet'];
  const defilements = new Map();
  let courant = null;

  const rang = () => (history.state && history.state.n) || 0;
  const avant = () => (history.state && history.state.avant) || '';
  const chemin = () => location.hash.replace(/^#/, '') || '/actuel';

  function lireRoute() {
    const c = chemin();
    for (const [motif, nom, onglet] of ROUTES) {
      const m = motif.exec(c);
      if (m) return { chemin: c, nom, onglet, param: m[1] ? decodeURIComponent(m[1]) : null };
    }
    return { chemin: '/actuel', nom: 'actuel', onglet: 'actuel', param: null };
  }

  app.aller = function (cible, { remplacer = false } = {}) {
    if (cible === chemin()) return window.scrollTo(0, 0);
    if (remplacer) history.replaceState({ n: rang(), avant: avant() }, '', '#' + cible);
    else history.pushState({ n: rang() + 1, avant: chemin() }, '', '#' + cible);
    afficher(false);
  };

  /* Entre onglets, le bouton Retour ramène à « Actuel », sans rejouer tout le parcours. */
  function changerOnglet(cible) {
    const ici = chemin();
    if (cible === ici) return window.scrollTo({ top: 0, behavior: 'smooth' });
    if (RACINES.includes(ici) && rang() > 0) {
      if (cible === '/actuel' && avant() === '/actuel') return history.back();
      return app.aller(cible, { remplacer: true });
    }
    app.aller(cible);
  }

  app.retour = function (secours = '/registre') {
    if (rang() > 0) history.back();
    else app.aller(secours, { remplacer: true });
  };
  /* Bouton Retour du téléphone dans l'appli Android : rend false quand il n'y a plus rien à fermer. */
  app.reculer = function () {
    if (rang() === 0) return false;
    history.back();
    return true;
  };
  app.actions.retour = () => app.retour(courant && courant.onglet === '' ? '/actuel' : '/registre');

  function dessinerEntete(entete) {
    const sombre = document.documentElement.dataset.theme === 'sombre';
    if (entete) {
      return `<div class="barre">
        <button class="bouton-icone" data-action="retour" aria-label="Retour">${icone('retour')}</button>
        <h1 class="barre-titre">${esc(entete.titre)}</h1>${entete.action || '<span class="bouton-icone"></span>'}
      </div>`;
    }
    const m = app.moisCourant();
    return `<div class="entete">
      <div><h1>SPRA Ajaccio · LFKJ</h1>
        <p class="saison">${icone('calendrier')}${app.majuscule(app.MOIS[m])} · ${app.SAISONS[m]}</p></div>
      <div class="entete-boutons">
        <button class="bouton-icone" data-action="theme" aria-label="${sombre ? 'Passer en mode clair' : 'Passer en mode sombre'}">${icone(sombre ? 'soleil' : 'lune')}</button>
        <a class="bouton-icone${app.sauvegardeConseillee() ? ' a-rappel' : ''}" href="#/reglages" aria-label="Réglages${app.sauvegardeConseillee() ? ' (sauvegarde conseillée)' : ''}">${icone('engrenage')}</a>
      </div>
    </div>`;
  }

  function dessiner() {
    const ecran = app.ecrans[courant.nom];
    const vue = q('#vue');
    const entete = ecran.entete ? ecran.entete(courant.param) : null;
    q('#entete').innerHTML = dessinerEntete(entete);
    q('#entete').className = entete ? 'collant' : '';
    vue.innerHTML = ecran.rendre(courant.param);
    vue.className = 'ecran-' + courant.nom;
    app.finaliser(vue);
    if (ecran.apres) ecran.apres(vue, courant.param);
    document.title = (entete ? entete.titre + ' · ' : '') + 'SPRA Ajaccio';
  }

  /* À appeler après avoir injecté du HTML : typographie, photos, accordéons rouverts. */
  app.finaliser = function (racine) {
    app.typographier(racine);
    racine.querySelectorAll('details[data-tiroir]').forEach((d) => { d.open = app.etat.tiroirs.has(d.dataset.tiroir); });
    app.photos.afficher(racine);
  };

  function afficher(retour) {
    if (courant) defilements.set(courant.chemin, window.scrollY);
    // Un message d'un autre écran ne doit pas recouvrir les boutons de celui-ci.
    if (Date.now() - messageDepuis > 800) q('#messages').innerHTML = '';
    const suivant = lireRoute();
    courant = suivant;
    dessiner();
    document.querySelectorAll('#onglets a').forEach((a) => {
      const actif = a.dataset.onglet === suivant.onglet;
      if (actif) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      q('.ico', a).outerHTML = icone(a.dataset.onglet + (actif ? '-plein' : ''));
    });
    const conserver = retour || RACINES.includes(suivant.chemin);
    window.scrollTo(0, conserver ? defilements.get(suivant.chemin) || 0 : 0);
    q('#vue').focus({ preventScroll: true });
  }

  app.rafraichir = function () {
    if (!courant) return;
    const y = window.scrollY;
    const { action, valeur, id } = (document.activeElement && document.activeElement.dataset) || {};
    dessiner();
    window.scrollTo(0, y);
    if (!action) return;
    const meme = [...document.querySelectorAll(`[data-action="${action}"]`)].find((b) => b.dataset.valeur === valeur && b.dataset.id === id);
    if (meme) meme.focus({ preventScroll: true });
  };
  app.ecranCourant = () => (courant ? courant.nom : '');

  /* ---------- Feuille (panneau qui monte du bas) ---------- */

  let feuille = null; // { fermee: Promise, terminer }

  app.ouvrirFeuille = function (titre, contenu, { surFermeture } = {}) {
    const hote = q('#feuille');
    hote.innerHTML = `<div class="voile" data-action="fermer-feuille"></div>
      <section class="feuille" role="dialog" aria-modal="true" aria-label="${esc(titre)}" tabindex="-1">
        <header class="feuille-tete"><h2>${esc(titre)}</h2>
          <button class="bouton-icone" data-action="fermer-feuille" aria-label="Fermer">${icone('fermer')}</button></header>
        <div class="feuille-corps">${contenu}</div>
      </section>`;
    document.body.classList.add('feuille-ouverte');
    app.finaliser(hote);
    if (!feuille) history.pushState({ n: rang() + 1, feuille: true }, '', location.hash || '#/actuel');
    feuille = { surFermeture };
    q('.feuille', hote).focus({ preventScroll: true });
    return q('.feuille-corps', hote);
  };

  function retirerFeuille() {
    const f = feuille;
    feuille = null;
    q('#feuille').innerHTML = '';
    document.body.classList.remove('feuille-ouverte');
    if (f && f.surFermeture) f.surFermeture();
  }

  /* Ferme la feuille puis attend que l'historique soit revenu en place. */
  app.fermerFeuille = function () {
    if (!feuille) return Promise.resolve();
    return new Promise((ok) => {
      window.addEventListener('popstate', () => setTimeout(ok, 0), { once: true });
      history.back();
    });
  };
  app.actions['fermer-feuille'] = () => app.fermerFeuille();

  app.confirmer = function (titre, texte, oui) {
    return new Promise((repondre) => {
      let reponse = false;
      app.ouvrirFeuille(titre, `<p class="feuille-texte">${esc(texte)}</p>
        <div class="boutons"><button class="bouton" data-action="fermer-feuille">Annuler</button>
        <button class="bouton bouton-danger" data-action="confirmer-oui">${esc(oui)}</button></div>`,
        { surFermeture: () => setTimeout(() => repondre(reponse), 0) });
      app.actions['confirmer-oui'] = () => { reponse = true; app.fermerFeuille(); };
    });
  };

  window.addEventListener('popstate', () => {
    if (feuille) return retirerFeuille();
    afficher(true);
  });

  /* ---------- Messages ---------- */

  let effacement = null;
  let messageDepuis = 0;
  app.message = function (texte, { action, duree = action ? 7000 : 3500, type = '' } = {}) {
    clearTimeout(effacement);
    const hote = q('#messages');
    hote.innerHTML = `<div class="message ${type ? 'message-' + type : ''}"><span>${esc(texte)}</span>
      ${action ? `<button data-action="message-action">${esc(action.nom)}</button>` : ''}</div>`;
    app.typographier(hote);
    const vider = () => { hote.innerHTML = ''; };
    messageDepuis = duree ? Date.now() : Infinity; // un message sans durée reste jusqu'à la réponse
    app.actions['message-action'] = () => { vider(); if (action) action.faire(); };
    if (duree) effacement = setTimeout(vider, duree);
  };

  /* ---------- Thème ---------- */

  app.actions.theme = function () {
    const sombre = document.documentElement.dataset.theme !== 'sombre';
    document.documentElement.dataset.theme = sombre ? 'sombre' : 'clair';
    q('meta[name="theme-color"]').content = sombre ? '#101713' : '#F7F6F2';
    try { localStorage.setItem('spra-theme', sombre ? 'sombre' : 'clair'); } catch (e) { /* réglage non mémorisé */ }
    q('#entete').innerHTML = dessinerEntete(null);
    if (app.natif) app.natif.theme(sombre);
  };

  /* ---------- Événements : un seul écouteur par type, relayé par data-action / data-saisie ---------- */

  document.addEventListener('click', (ev) => {
    const lien = ev.target.closest('a[href^="#/"]');
    if (lien) {
      ev.preventDefault();
      const cible = lien.getAttribute('href').slice(1);
      if (lien.dataset.onglet) return feuille ? app.fermerFeuille().then(() => changerOnglet(cible)) : changerOnglet(cible);
      return feuille ? app.fermerFeuille().then(() => app.aller(cible)) : app.aller(cible);
    }
    const cible = ev.target.closest('[data-action]');
    if (!cible || cible.disabled) return;
    const action = app.actions[cible.dataset.action];
    if (action) action(cible, ev);
  });
  for (const type of ['input', 'change']) {
    document.addEventListener(type, (ev) => {
      const nom = ev.target.dataset && ev.target.dataset[type === 'input' ? 'saisie' : 'change'];
      if (nom && app.saisies[nom]) app.saisies[nom](ev.target, ev);
    });
  }
  document.addEventListener('toggle', (ev) => {
    const cle = ev.target.dataset && ev.target.dataset.tiroir;
    if (!cle) return;
    if (ev.target.open) app.etat.tiroirs.add(cle); else app.etat.tiroirs.delete(cle);
  }, true);

  /* ---------- Installation et mises à jour ---------- */

  window.addEventListener('beforeinstallprompt', (ev) => {
    ev.preventDefault();
    app.etat.installation = ev;
    if (app.ecranCourant() === 'actuel') app.rafraichir();
  });
  window.addEventListener('appinstalled', () => {
    app.etat.installation = null;
    if (app.ecranCourant() === 'actuel') app.rafraichir();
  });

  function activerHorsLigne() {
    if (app.natif || !('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    const dejaActif = !!navigator.serviceWorker.controller;
    let recharge = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!dejaActif || recharge) return;
      recharge = true;
      location.reload();
    });
    navigator.serviceWorker.register('sw.js').then((enregistrement) => {
      if (!enregistrement) return;
      const proposer = (sw) => app.message('Nouvelle version prête.', { duree: 0, action: { nom: 'Recharger', faire: () => sw.postMessage('ACTIVER') } });
      if (enregistrement.waiting && dejaActif) proposer(enregistrement.waiting);
      enregistrement.addEventListener('updatefound', () => {
        const sw = enregistrement.installing;
        sw.addEventListener('statechange', () => {
          if (sw.state === 'installed' && navigator.serviceWorker.controller) proposer(sw);
        });
      });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) enregistrement.update().catch(() => {}); });
    }).catch((erreur) => console.warn('Mode hors-ligne indisponible', erreur));
  }

  /* ---------- Démarrage ---------- */

  async function demarrer() {
    history.scrollRestoration = 'manual';
    await base.demarrer();
    await semer();
    await app.charger();
    await app.photos.demarrer();
    if (!location.hash) history.replaceState({ n: 0 }, '', '#/actuel');
    afficher(false);
    document.documentElement.classList.add('prete');
    if (!base.persistante) app.message('Stockage bloqué (navigation privée ?) : les saisies seront perdues à la fermeture.', { duree: 0, type: 'erreur', action: { nom: 'Compris', faire: () => {} } });
    activerHorsLigne();
    if (app.natif) app.natif.demarrer();

    // L'appli reste souvent ouverte plusieurs jours : le mois affiché doit suivre.
    let jour = new Date().toDateString();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || new Date().toDateString() === jour) return;
      jour = new Date().toDateString();
      if (app.ecranCourant() === 'actuel') app.rafraichir();
    });
  }

  document.addEventListener('DOMContentLoaded', () => demarrer().catch((erreur) => {
    console.error(erreur);
    q('#vue').innerHTML = app.vide('L’appli n’a pas pu démarrer. Fermer puis rouvrir l’appli.' + (app.natif ? '' : ' Si le problème reste, vider les données du site dans le navigateur.'));
  }));
})();
