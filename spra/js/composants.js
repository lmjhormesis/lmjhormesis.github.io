/* Morceaux d'interface réutilisés par plusieurs écrans. Tous renvoient du HTML déjà échappé. */
(function () {
  'use strict';
  const app = (window.SPRA = window.SPRA || {});
  const { esc, icone } = app;

  /* ---------- Fiches ---------- */

  app.vignette = function (espece) {
    const adresse = app.photos.prete(espece.id);
    const contenu = app.photos.source(espece.id)
      ? `<img data-photo="${esc(espece.id)}" alt="" decoding="async"${adresse ? ` src="${adresse}"` : ''}>`
      : app.silhouette(espece);
    return `<span class="vignette">${contenu}</span>`;
  };

  /* « Protégée » seulement si le statut le dit. Chien, chat ou lièvre corse, notés protegee: true
     sans être des espèces protégées, passent en « Réglementée ». */
  app.statut = function (espece) {
    const t = app.normaliser(espece.statutProtection);
    if (espece.protegee && (!t || /\bprotege/.test(t))) return 'Protégée';
    if (espece.protegee || /gibier|chassable|regul|encadree|derogation|domestique|esod/.test(t)) return 'Réglementée';
    return '';
  };

  app.aImpact = (espece) => espece.historiqueImpactLFKJ || app.etat.observations.some((o) => o.impact && o.speciesId === espece.id);

  const badge = (nom, type) => `<span class="badge badge-${type}">${esc(nom)}</span>`;

  app.badgesCarte = function (espece) {
    const b = [];
    if (app.aImpact(espece)) b.push(badge('Impact LFKJ', 'impact'));
    if (espece.vigilanceGlobale === 'Forte') b.push(badge('Vigilance forte', 'vigilance'));
    if (/^critique/i.test(espece.vigilanceGlobale)) b.push(badge('Critique si intrusion', 'vigilance'));
    if (app.statut(espece) === 'Protégée') b.push(badge('Protégée', 'protegee'));
    if (espece.aCompleter) b.push(badge('À compléter', 'incomplete'));
    return b.length ? `<span class="badges">${b.join('')}</span>` : '';
  };

  app.badgesFiche = function (espece) {
    const b = [];
    const statut = app.statut(espece);
    if (statut) b.push(badge(statut, statut === 'Protégée' ? 'protegee' : 'reglementee'));
    if (espece.aeroBiodiversite) b.push(badge('Aéro Biodiversité', 'aero'));
    if (app.aImpact(espece)) b.push(badge('Impact LFKJ', 'impact'));
    if (espece.aCompleter) b.push(badge('À compléter', 'incomplete'));
    return b.length ? `<div class="badges">${b.join('')}</div>` : '';
  };

  app.lienFiche = (espece) => `#/registre/${encodeURIComponent(espece.id)}`;

  /* Carte de liste. extra : HTML sous les badges ; coin : HTML à droite du nom ; epingle : montre le signet. */
  app.carte = function (espece, { extra = '', epingle = false, coin = '' } = {}) {
    const epinglee = app.etat.epingles.has(espece.id);
    return `<li class="carte${epingle ? ' carte-avec-signet' : ''}">
      <a class="carte-lien" href="${app.lienFiche(espece)}">
        ${app.vignette(espece)}
        <span class="carte-texte">
          <span class="carte-titre"><span class="carte-nom">${esc(espece.nom)}</span>${coin}</span>
          ${espece.nomScientifique ? `<i class="carte-science">${esc(espece.nomScientifique)}</i>` : ''}
          ${app.badgesCarte(espece)}${extra}
        </span>
      </a>
      ${epingle ? `<button class="carte-epingle" data-action="epingler" data-id="${esc(espece.id)}" aria-pressed="${epinglee}"
        aria-label="${epinglee ? 'Détacher' : 'Épingler'} ${esc(espece.nom)}">${icone(epinglee ? 'signet-plein' : 'signet')}</button>` : ''}
    </li>`;
  };

  /* Ligne compacte, pour le tiroir « Autres espèces présentes ». */
  app.ligne = function (espece, mois) {
    const niveau = espece.calendrierMois[mois];
    return `<li><a class="ligne" href="${app.lienFiche(espece)}">
      ${app.vignette(espece)}
      <span class="ligne-nom">${esc(espece.nom)}</span>
      <span class="ligne-niveau niveau-${niveau}">${['', 'Calme', 'Modérée', 'Pic'][niveau]}</span>
    </a></li>`;
  };

  /* Frise des 12 mois : la couleur dit le niveau, les points le confirment en plein soleil. */
  app.frise = function (calendrier) {
    const courant = app.moisCourant();
    const cases = calendrier.map((n, i) => `<li class="mois mois-${n}${i === courant ? ' mois-courant' : ''}"${i === courant ? ' aria-current="date"' : ''}>
        <span aria-hidden="true">${app.INITIALES[i]}</span><span class="points" aria-hidden="true">${'<i></i>'.repeat(n)}</span>
        <span class="lecteur">${app.MOIS[i]} : ${app.NIVEAUX[n].toLowerCase()}</span></li>`).join('');
    return `<ol class="frise">${cases}</ol>
      <p class="legende"><span class="cle mois-0"></span>Absente <span class="cle mois-1"></span>Calme <span class="cle mois-2"></span>Modérée <span class="cle mois-3"></span>Pic</p>`;
  };

  /* Prédateurs et proies : lien uniquement si la fiche existe, sinon simple texte. */
  app.nomLie = function (texte, saufId) {
    const lien = (espece, libelle) => `<a class="puce puce-lien" href="${app.lienFiche(espece)}">${esc(libelle)}${icone('chevron')}</a>`;
    const direct = app.trouver(texte);
    if (direct && direct.id !== saufId) return lien(direct, texte);
    // « Nids au sol (Busard des roseaux) » : seul le nom entre parenthèses devient un lien.
    const m = /^(.*)\(([^)]+)\)\s*$/.exec(texte);
    const dedans = m && app.trouver(m[2], true);
    if (dedans && dedans.id !== saufId) return `<span class="puce puce-mixte">${esc(m[1].trim())} ${lien(dedans, m[2])}</span>`;
    return `<span class="puce">${esc(texte)}</span>`;
  };

  /* ---------- Secteurs ---------- */

  app.plaque = (id) => `<span class="plaque">${esc(id)}</span>`;
  app.secteur = (id) => app.etat.secteurs.find((s) => s.id === id) || null;
  /* Le nom alternatif passe devant ; le nom de base reste lisible à côté. */
  app.nomSecteur = function (id) {
    const s = app.secteur(id);
    if (!s) return 'Secteur inconnu';
    return s.nomAlternatif || s.nom;
  };
  app.secteurComplet = function (id) {
    const s = app.secteur(id);
    const base = s && s.nomAlternatif ? `<span class="secteur-base">${esc(s.nom)}</span>` : '';
    return `<span class="secteur-ligne">${app.plaque(id)}<span><span class="secteur-nom">${esc(app.nomSecteur(id))}</span>${base}</span></span>`;
  };

  /* ---------- Contrôles ---------- */

  /* Bouton à bascule (puce). attributs : données transmises à l'action. */
  app.puceChoix = function (libelle, actif, action, valeur, plus = '') {
    return `<button type="button" class="choix" data-action="${action}" data-valeur="${esc(valeur)}" aria-pressed="${!!actif}">${plus}${esc(libelle)}</button>`;
  };
  app.pastilleCouleur = (couleur) => `<span class="couleur" data-couleur="${esc(couleur)}"></span>`;

  app.vide = (texte, bouton = '') => `<div class="vide"><p>${texte}</p>${bouton}</div>`;
})();
