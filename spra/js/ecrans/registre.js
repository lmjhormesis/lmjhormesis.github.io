/* Onglet « Registre » : recherche, filtres rapides et module « Identifier un inconnu ». */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone, normaliser } = app;

  const vierge = () => ({ q: '', epinglees: false, aero: false, classe: '', milieux: new Set(), categorie: '', couleurs: new Set(), statuts: new Set() });
  app.etat.registre = vierge();

  /* ---------- Recherche ---------- */

  // Champs fouillés, du plus parlant au moins parlant. Les deux derniers affichent un extrait.
  const CHAMPS = [
    ['nom', 80], ['nomScientifique', 60], ['famille', 40], ['groupe', 40],
    ['reperesVisuels', 20, 'Repères'], ['alimentation', 20, 'Alimentation']
  ];
  const cache = new WeakMap();
  const textes = (e) => {
    if (!cache.has(e)) cache.set(e, CHAMPS.map(([cle]) => ' ' + normaliser(e[cle])));
    return cache.get(e);
  };

  /* Note de pertinence : chaque mot tapé doit se trouver quelque part. 0 = pas de résultat. */
  app.pertinence = function (espece, requete) {
    const mots = normaliser(requete).split(' ').filter(Boolean);
    let total = 0;
    for (const mot of mots) {
      let meilleur = 0;
      textes(espece).forEach((t, i) => {
        const debut = t.includes(' ' + mot);
        if (debut || (mot.length > 2 && t.includes(mot))) meilleur = Math.max(meilleur, CHAMPS[i][1] + (debut ? 10 : 0));
      });
      if (!meilleur) return 0;
      total += meilleur;
    }
    return total;
  };
  app.chercher = (requete, liste = app.etat.especes) => liste
    .map((e) => [app.pertinence(e, requete), e]).filter(([note]) => note > 0)
    .sort((a, b) => b[0] - a[0] || a[1].nom.localeCompare(b[1].nom, 'fr')).map(([, e]) => e);

  const surligner = (mot) => mot.replace(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u, (_, avant, coeur, apres) => `${esc(avant)}<mark>${esc(coeur)}</mark>${esc(apres)}`);

  /* Montre pourquoi une fiche sort quand le mot n'est ni dans le nom ni dans la famille. */
  function extrait(espece, requete) {
    const mots = normaliser(requete).split(' ').filter(Boolean);
    const t = textes(espece);
    if (!mots.length || mots.every((m) => t.slice(0, 4).some((x) => x.includes(m)))) return '';
    for (const i of [4, 5]) {
      const mot = mots.find((m) => t[i].includes(m) && !t.slice(0, 4).some((x) => x.includes(m)));
      if (!mot) continue;
      const suite = espece[CHAMPS[i][0]].split(/\s+/);
      const rang = suite.findIndex((m) => (' ' + normaliser(m)).includes(mot));
      if (rang < 0) continue;
      const debut = Math.max(0, rang - 3);
      return `<span class="extrait">${CHAMPS[i][2]} : ${debut ? '… ' : ''}${suite.slice(debut, rang).map(esc).join(' ')} ${surligner(suite[rang])} ${suite.slice(rang + 1, rang + 5).map(esc).join(' ')}${rang + 5 < suite.length ? ' …' : ''}</span>`;
    }
    return '';
  }

  /* ---------- Filtres ---------- */

  app.filtrerRegistre = function (f = app.etat.registre) {
    const { especes, epingles } = app.etat;
    const garde = especes.filter((e) =>
      (!f.epinglees || epingles.has(e.id)) &&
      (!f.aero || e.aeroBiodiversite) &&
      (!f.classe || (f.classe === 'oiseaux') === (e.categorie === 'Oiseau')) &&
      (!f.milieux.size || e.milieuxLFKJ.some((m) => f.milieux.has(m))) &&
      (!f.categorie || e.categorie === f.categorie) &&
      [...f.couleurs].every((c) => e.couleursCles.includes(c)) &&
      (!f.statuts.has('protegee') || app.statut(e) === 'Protégée') &&
      (!f.statuts.has('impact') || app.aImpact(e)) &&
      (!f.statuts.has('incomplete') || e.aCompleter)
    );
    if (f.q.trim()) return app.chercher(f.q, garde);
    return garde.sort((a, b) => epingles.has(b.id) - epingles.has(a.id) || a.nom.localeCompare(b.nom, 'fr'));
  };
  const nbCriteres = (f) => f.milieux.size + f.couleurs.size + f.statuts.size + (f.categorie ? 1 : 0);

  function resultats() {
    const f = app.etat.registre;
    const liste = app.filtrerRegistre();
    const mois = app.moisCourant();
    if (liste.length) {
      return `<p class="compte" role="status">${app.pluriel(liste.length, 'espèce')}</p><ul class="cartes">${liste.map((e) => {
        const absente = e.calendrierMois[mois] === 0 ? `<span class="extrait">Absente en ${app.MOIS[mois]}</span>` : '';
        return app.carte(e, { epingle: true, extra: extrait(e, f.q) || absente });
      }).join('')}</ul>`;
    }
    if (f.epinglees && !app.etat.epingles.size) return app.vide('Aucune espèce épinglée. Toucher le signet d’une fiche pour la garder en tête de liste.');
    if (f.q.trim()) return app.vide(`Aucune fiche pour « ${esc(f.q.trim())} ».`, `<button class="bouton bouton-principal" data-action="creer-depuis-recherche">${icone('plus')}Créer cette fiche</button>`);
    return app.vide('Aucune fiche ne réunit ces critères. En retirer un, ou noter l’animal comme inconnu.', `<button class="bouton bouton-principal" data-action="creer-depuis-criteres">${icone('plus')}Noter un inconnu</button>`);
  }

  function identifier() {
    const f = app.etat.registre;
    const n = nbCriteres(f);
    const groupe = (titre, contenu) => `<fieldset><legend>${titre}</legend><div class="choix-liste">${contenu}</div></fieldset>`;
    const couleurs = Object.keys(app.COULEURS);
    return `<details class="tiroir identifier" data-tiroir="identifier">
      <summary>${icone('filtres')}<span>Filtres & identifier un inconnu</span>${n ? `<span class="nombre">${n}</span>` : ''}${icone('chevron', 'fleche')}</summary>
      <div class="tiroir-corps">
        ${groupe('Où est-il ?', Object.entries(app.MILIEUX).map(([c, nom]) => app.puceChoix(nom, f.milieux.has(c), 'filtre-milieu', c)).join(''))}
        ${groupe('Quel animal ?', app.CATEGORIES.map((c) => app.puceChoix(c, f.categorie === c, 'filtre-categorie', c)).join(''))}
        ${groupe('Couleur clé', couleurs.map((c) => app.puceChoix(app.majuscule(c), f.couleurs.has(c), 'filtre-couleur', c, app.pastilleCouleur(c))).join(''))}
        ${groupe('Statut', [['protegee', 'Protégée'], ['impact', 'Historique Impact LFKJ'], ['incomplete', 'À compléter']].map(([c, nom]) => app.puceChoix(nom, f.statuts.has(c), 'filtre-statut', c)).join(''))}
        <div class="boutons">
          <button class="bouton" data-action="filtres-effacer"${n ? '' : ' disabled'}>Effacer</button>
          <button class="bouton bouton-principal" data-action="filtres-voir">Voir ${app.pluriel(app.filtrerRegistre().length, 'espèce')}</button>
        </div>
      </div></details>`;
  }

  app.ecrans.registre = {
    rendre() {
      const f = app.etat.registre;
      const rapide = (nom, actif, valeur, ico) => `<button class="rapide" data-action="filtre-rapide" data-valeur="${valeur}" aria-pressed="${actif}">${ico ? icone(ico) : ''}<span>${nom}</span></button>`;
      const classe = { '': 'Oiseaux / Mammifères', oiseaux: 'Oiseaux', mammiferes: 'Mammifères' }[f.classe];
      return `<div class="registre-outils">
          <div class="recherche">${icone('recherche')}
            <input type="search" data-saisie="registre-recherche" value="${esc(f.q)}" placeholder="Nom, famille, plumage, régime" aria-label="Chercher une espèce" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false">
            <button class="bouton-icone" data-action="recherche-effacer" aria-label="Effacer la recherche"${f.q ? '' : ' hidden'}>${icone('fermer')}</button></div>
          <div class="rapides">
            ${rapide('Épinglées', f.epinglees, 'epinglees', f.epinglees ? 'signet-plein' : 'signet')}
            ${rapide('Aéro Biodiversité', f.aero, 'aero')}
            ${rapide(classe, !!f.classe, 'classe')}
          </div>
          ${identifier()}
        </div>
        <div class="page page-flottant" id="resultats">${resultats()}</div>
        <a class="flottant" href="#/nouvelle"${app.etat.tiroirs.has('identifier') ? ' hidden' : ''}>${icone('plus')}Nouvelle espèce</a>`;
    },
    apres(vue) {
      const champ = vue.querySelector('input[type=search]');
      champ.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') champ.blur(); });
      // Le bouton flottant gênerait le choix des critères : il s'efface quand le tiroir est ouvert.
      const tiroir = vue.querySelector('.identifier');
      tiroir.addEventListener('toggle', () => { vue.querySelector('.flottant').hidden = tiroir.open; });
    }
  };

  function majResultats() {
    const hote = document.getElementById('resultats');
    hote.innerHTML = resultats();
    app.finaliser(hote);
    const voir = document.querySelector('[data-action="filtres-voir"]');
    if (voir) voir.textContent = `Voir ${app.pluriel(app.filtrerRegistre().length, 'espèce')}`;
  }

  app.saisies['registre-recherche'] = function (champ) {
    app.etat.registre.q = champ.value;
    champ.parentNode.querySelector('button').hidden = !champ.value;
    majResultats();
  };
  app.actions['recherche-effacer'] = function (bouton) {
    app.etat.registre.q = '';
    const champ = bouton.parentNode.querySelector('input');
    champ.value = '';
    bouton.hidden = true;
    champ.focus();
    majResultats();
  };

  const basculer = (ensemble, v) => (ensemble.has(v) ? ensemble.delete(v) : ensemble.add(v));
  const surFiltre = (action) => (bouton) => { action(app.etat.registre, bouton.dataset.valeur); app.rafraichir(); };
  app.actions['filtre-rapide'] = surFiltre((f, v) => {
    if (v === 'classe') f.classe = { '': 'oiseaux', oiseaux: 'mammiferes', mammiferes: '' }[f.classe];
    else f[v] = !f[v];
  });
  app.actions['filtre-milieu'] = surFiltre((f, v) => basculer(f.milieux, v));
  app.actions['filtre-couleur'] = surFiltre((f, v) => basculer(f.couleurs, v));
  app.actions['filtre-statut'] = surFiltre((f, v) => basculer(f.statuts, v));
  app.actions['filtre-categorie'] = surFiltre((f, v) => { f.categorie = f.categorie === v ? '' : v; });
  app.actions['filtres-effacer'] = () => {
    Object.assign(app.etat.registre, { milieux: new Set(), categorie: '', couleurs: new Set(), statuts: new Set() });
    app.rafraichir();
  };
  app.actions['filtres-voir'] = () => {
    app.etat.tiroirs.delete('identifier');
    app.rafraichir();
    window.scrollTo(0, 0);
  };

  app.actions['creer-depuis-recherche'] = () => {
    app.preparerNouvelle({ nom: app.etat.registre.q.trim() });
    app.aller('/nouvelle');
  };
  /* Les critères déjà choisis remplissent la nouvelle fiche. */
  app.actions['creer-depuis-criteres'] = () => {
    const f = app.etat.registre;
    app.preparerNouvelle({ categorie: f.categorie || 'Oiseau', milieuxLFKJ: [...f.milieux], couleursCles: [...f.couleurs] });
    app.aller('/nouvelle');
  };
})();
