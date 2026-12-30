/* Onglet « Cohabitation » : six leviers, présentés comme des principes à adapter au plan de gestion local. */
(function () {
  'use strict';
  const app = window.SPRA;
  const { esc, icone } = app;

  const GUIDES = [
    {
      cle: 'fauche', titre: 'Fauche différenciée & prairies', icone: 'fauche',
      principe: 'Un compromis entre sécurité et biodiversité, à caler sur le plan de gestion local.',
      points: [
        ['Près du balisage et des instruments', 'Herbe courte, pour garder les balises et la radionavigation dégagées.'],
        ['Hors bande aménagée', 'Herbe plus haute : au-delà de 20–25 cm, ou 30–50 cm selon le plan local. Goélands, vanneaux et étourneaux cherchent l’herbe rase.'],
        ['Sens de fauche', 'Centrifuge, du centre vers l’extérieur : la faune peut fuir sans être blessée.'],
        ['Herbe coupée', 'À exporter : les tas de foin attirent les rongeurs, donc les rapaces.'],
        ['Horaire', 'Hors pics de trafic : la fauche attire aussitôt rapaces, hérons garde-bœufs et hirondelles.'],
        ['Zones refuges', 'Fauchées tard, mais au moins tous les 2 ans pour éviter l’installation de sangliers et de renards.']
      ],
      lien: 'Espèces que la fauche fait venir', especes: (e) => e.declencheurs.includes('fauche')
    },
    {
      cle: 'plantes', titre: 'Plantes attractives & invasives', icone: 'plantes',
      principe: 'Surveiller et retirer de façon ciblée ce qui pousse près des pistes.',
      points: [
        ['Chardons', 'Cause identifiée des bandes de chardonnerets en hiver. Retirer les taches en bord de piste ; une fauche trop rase favorise leur implantation.'],
        ['Plantes invasives (EEE)', 'Figuier de Barbarie, canne de Provence, pyracantha, raisin d’Amérique, renouée du Japon.'],
        ['Loin des axes', 'Garder des zones refuges fleuries : le retrait reste ciblé, pas général.']
      ],
      lien: 'Espèces attirées par graines et baies', especes: (e) => e.categorie === 'Oiseau' && /graine|baie|trefle|chardon/.test(app.normaliser(e.alimentation))
    },
    {
      cle: 'hangars', titre: 'Hangars & bâtiments', icone: 'hangar',
      principe: 'Empêcher l’installation plutôt que déloger.',
      points: [
        ['Accès', 'Filets anti-intrusion sur les charpentes, portes fermées.'],
        ['Rebords et poutrelles', 'Pics ou fils tendus contre les pigeons.'],
        ['Propreté', 'Déchets et poubelles fermés, aucun nourrissage.'],
        ['Nids protégés', 'Hirondelles et martinets : aucun nid ni site de nidification ne se détruit. Les cavités se bouchent hors période de nidification.'],
        ['Avant travaux', 'Vérifier l’absence de gîtes à chauves-souris.']
      ],
      lien: 'Espèces liées au bâti', especes: (e) => e.milieuxLFKJ.includes('bati_hangars')
    },
    {
      cle: 'eau', titre: 'Fossés, mares & points d’eau', icone: 'eau',
      principe: 'Moins d’eau stagnante près des axes, sans vider les fossés de leur vie d’un seul coup.',
      points: [
        ['Flaques et eaux stagnantes', 'À supprimer ou à drainer près des axes.'],
        ['Entretien et curage', 'En automne–hiver, hors période de nidification.'],
        ['Par tronçons', 'Pas de broyage total simultané : laisser des tronçons refuges.']
      ],
      lien: 'Espèces liées à l’eau et aux fossés', especes: (e) => e.milieuxLFKJ.includes('eau_fosses')
    },
    {
      cle: 'clotures', titre: 'Clôtures & mammifères', icone: 'cloture',
      principe: 'La clôture se joue au ras du sol.',
      points: [
        ['Bas de clôture', 'Bavette enterrée ou retour au sol, mailles serrées en partie basse.'],
        ['Points faibles', 'Grilles sur les buses de fossés, contrôle sous les portails.'],
        ['Abords', 'Bande dégagée le long du grillage, pour l’inspection.'],
        ['Chiens et chats errants', 'Capture douce et fourrière obligatoires. Jamais de destruction.'],
        ['Intrusion côté piste', 'Sanglier ou chien : alerte immédiate à la tour, puis sécurisation de la piste.']
      ],
      lien: 'Mammifères concernés', especes: (e) => e.categorie === 'Mammifère'
    },
    {
      cle: 'cris', titre: 'Cris de détresse SPRA', icone: 'cri',
      principe: 'Un outil d’effarouchement. Rien à voir avec l’écoute Xeno-canto, qui sert à reconnaître une espèce au casque.',
      points: [
        ['Portée', 'Environ 200 m.'],
        ['Mise en œuvre', 'Véhicule à l’arrêt, diffusion d’environ 45 s.'],
        ['Premier envol', 'Les oiseaux partent parfois vers le véhicule : s’y attendre.'],
        ['Accoutumance', '5 diffusions par jour au maximum. Changer d’emplacement et alterner avec la pyrotechnie.']
      ],
      lien: 'Espèces qui y réagissent', especes: (e) => e.criDeDetresse
    }
  ];

  app.ecrans.cohabitation = {
    rendre: () => `<div class="page">
      <p class="chapeau">Des principes à adapter au plan de gestion local, jamais une règle unique.</p>
      <div class="guides">${GUIDES.map((g) => {
        const especes = app.etat.especes.filter(g.especes);
        return `<details class="guide" data-tiroir="g-${g.cle}">
          <summary><span class="guide-icone">${icone(g.icone)}</span><span>${esc(g.titre)}</span>${icone('chevron', 'fleche')}</summary>
          <div class="guide-corps">
            <p class="guide-principe">${esc(g.principe)}</p>
            <dl>${g.points.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
            ${especes.length ? `<h3>${esc(g.lien)}</h3><div class="puces">${especes.map((e) => `<a class="puce puce-lien" href="${app.lienFiche(e)}">${esc(e.nom)}${icone('chevron')}</a>`).join('')}</div>` : ''}
          </div></details>`;
      }).join('')}</div></div>`
  };
})();
