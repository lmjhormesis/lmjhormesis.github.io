/* Base livrée avec l'appli : 33 fiches, 10 secteurs, 1 observation (spra_ajaccio_33_fiches.json, repris à l'identique).
   Chargée au premier lancement, puis tout vit dans IndexedDB. */
window.SPRA_BASE = {
 "app": "SPRA Ajaccio LFKJ",
 "schemaVersion": 1,
 "exportedAt": "2026-12-30T11:00:00Z",
 "description": "Pack de départ : 34 fiches, 10 secteurs LFKJ, carnet vide.",
 "audioDisclaimer": "Écoute Xeno-canto au casque ou volume bas uniquement — ne jamais diffuser de cris/chants sur haut-parleur en zone piste (risque de repasse).",
 "officialDisclaimer": "Aide-mémoire local SPRA non officiel — ne remplace pas les déclarations réglementaires (fiche de rencontre, ASR, base PICA).",
 "species": [
  {
   "id": "sp-01-goeland-leucophee",
   "nom": "Goéland leucophée",
   "nomScientifique": "Larus michahellis",
   "wikiTitle": "Goéland leucophée",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Larus+michahellis",
   "famille": "Laridés",
   "categorie": "Oiseau",
   "groupe": "Laridés",
   "poids": "900–1 200 g",
   "envergure": "140 cm",
   "tailleRelative": "Goéland",
   "statutProtection": "Protégée (régulation uniquement sous dérogation préfectorale)",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Très fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    3,
    3,
    3,
    2,
    2,
    3,
    3,
    3,
    2,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte toute l'année ; pics par gros temps en mer, après pluie et à l'envol des jeunes (juin–août).",
   "declencheurs": [
    "pluie",
    "vent_marin",
    "fauche"
   ],
   "milieuxLFKJ": [
    "tarmac",
    "herbe_rase",
    "en_vol"
   ],
   "couleursCles": [
    "blanc",
    "gris",
    "jaune"
   ],
   "reperesVisuels": "Grand goéland blanc, dos gris soutenu, bout des ailes noir à taches blanches, pattes jaunes et tache rouge sur le bec. Juvéniles bruns mouchetés.",
   "confusions": "Goéland d'Audouin (bec rouge sombre cerclé de noir, pattes gris-vert, allure plus fine).",
   "criDeDetresse": true,
   "criDeDetresseDetail": "Oui — très efficace (à limiter à 5 diffusions/jour max et varier pour éviter l'accoutumance).",
   "alimentation": "Omnivore opportuniste : poissons, invertébrés, déchets organiques, œufs et oisillons.",
   "besoinsVitaux": "Grandes zones dégagées en remise, eau douce pour le bain, surfaces dures (tarmac) pour casser coquillages ou oursins.",
   "cadreDeVie": "Littoral du golfe d'Ajaccio ; sur plateforme : piste, taxiways, herbe très rase (< 15 cm), Seuil 02.",
   "reproduction": "Nidifie en colonies (îlots, falaises, toits plats) de mars à juillet.",
   "habitudes": "Grégaire et très mobile ; se replie sur le tarmac par mauvais temps marin et s'habitue rapidement aux dispositifs répétitifs.",
   "predateurs": [
    "Renard roux",
    "Corneille mantelée",
    "Faucon pèlerin (rare)"
   ],
   "proies": [
    "Poissons",
    "Invertébrés",
    "Oisillons",
    "Micromammifères"
   ],
   "cohabitationReflexe": "Limiter l'herbe rase hors bande aménagée et supprimer flaques/déchets ; varier cris de détresse et pyrotechnie.",
   "cohabitationPrevention": "Selon le plan de gestion local, privilégier une herbe plus haute (> 20–25 cm) hors bande aménagée (il évite le couvert qui masque la vue), supprimer flaques et déchets.",
   "cohabitationAction": "Alterner cris de détresse laridés et pyrotechnie variée pour éviter toute accoutumance.",
   "secteursAssocies": [
    "S01",
    "S03",
    "S04",
    "S06"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-02-faucon-crecerelle",
   "nom": "Faucon crécerelle",
   "nomScientifique": "Falco tinnunculus",
   "wikiTitle": "Faucon crécerelle",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Falco+tinnunculus",
   "famille": "Falconidés",
   "categorie": "Oiseau",
   "groupe": "Rapaces diurnes",
   "poids": "180–250 g",
   "envergure": "75 cm",
   "tailleRelative": "Pigeon fin",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Très fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    2,
    2,
    2,
    2
   ],
   "moisVigilanceTexte": "Vigilance modérée à forte toute l'année ; pic pendant/après la fauche et à l'émancipation des jeunes (juillet–août).",
   "declencheurs": [
    "fauche"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "prairie_haute",
    "clotures_maquis",
    "en_vol"
   ],
   "couleursCles": [
    "roux",
    "brun",
    "gris"
   ],
   "reperesVisuels": "Dos roux tacheté de noir, longues ailes pointues, longue queue barrée à bande terminale noire ; mâle à tête et queue gris-bleu. Vol sur place (« Saint-Esprit ») typique.",
   "confusions": "Épervier d'Europe (ailes courtes arrondies, vol rasant) ; Faucon hobereau (plus sombre, vol d'hirondelle).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Rongeurs (campagnols, mulots), gros insectes (criquets, coléoptères), lézards, petits passereaux.",
   "besoinsVitaux": "Perchoirs d'affût dominants (balises, clôtures, panneaux, piquets) et proies accessibles au sol.",
   "cadreDeVie": "Milieux ouverts ; sur plateforme : accotements de piste, bandes enherbées, clôtures et zones instruments.",
   "reproduction": "Niche d'avril à juillet dans des cavités (bâtiments, vieux nids de corvidés, falaises).",
   "habitudes": "Solitaire ou en couple, très fidèle à ses postes de chasse et fortement concentré sur sa proie en piqué.",
   "predateurs": [
    "Autour des palombes",
    "Faucon pèlerin",
    "Effraie des clochers"
   ],
   "proies": [
    "Campagnols et mulots",
    "Criquets et coléoptères",
    "Lézards",
    "Chardonneret élégant",
    "Moineau cisalpin",
    "Tarier pâtre",
    "Cisticole des joncs",
    "Bruant proyer"
   ],
   "cohabitationReflexe": "Limiter les perchoirs en bord de piste et casser l'action de chasse à la pyrotechnie si besoin.",
   "cohabitationPrevention": "Limiter les perchoirs sur balises/poteaux critiques, adapter la hauteur de fauche selon le plan local pour réduire l'accessibilité aux rongeurs près de l'axe, exporter l'herbe coupée.",
   "cohabitationAction": "Pyrotechnie ciblée pour interrompre l'affût ou la poursuite dans la bande de piste (destruction interdite).",
   "secteursAssocies": [
    "S03",
    "S04",
    "S05",
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-03-corneille-mantelee",
   "nom": "Corneille mantelée",
   "nomScientifique": "Corvus cornix",
   "wikiTitle": "Corneille mantelée",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Corvus+cornix",
   "famille": "Corvidés",
   "categorie": "Oiseau",
   "groupe": "Corvidés",
   "poids": "530 g",
   "envergure": "95 cm",
   "tailleRelative": "Corbeau",
   "statutProtection": "Non protégée (gestion encadrée selon arrêtés locaux)",
   "protegee": false,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Très fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    2,
    2,
    2,
    2,
    2
   ],
   "moisVigilanceTexte": "Vigilance constante toute l'année ; renforcée après fauches, après pluies et près de déchets ou pâturages.",
   "declencheurs": [
    "pluie",
    "fauche"
   ],
   "milieuxLFKJ": [
    "tarmac",
    "herbe_rase",
    "bati_hangars",
    "clotures_maquis"
   ],
   "couleursCles": [
    "gris",
    "noir"
   ],
   "reperesVisuels": "Inconfondable en Corse : corps gris cendré, tête, gorge, ailes et queue noires (remplace la Corneille noire). Croassement rauque.",
   "confusions": "Aucune réelle en Corse (seul grand corvidé bicolore gris et noir en plaine).",
   "criDeDetresse": true,
   "criDeDetresseDetail": "Oui — très efficace (alterner les emplacements pour contrer son intelligence).",
   "alimentation": "Omnivore opportuniste : vers, insectes, graines, fruits, charognes, œufs, restes alimentaires.",
   "besoinsVitaux": "Surfaces dures (tarmac) pour casser noix ou coquillages ; arbres périphériques pour dormir et nicher.",
   "cadreDeVie": "Tous milieux ouverts et périurbains ; sur plateforme : pelouses fauchées, abords de piste, zones bâties, clôtures.",
   "reproduction": "Nid en haut d'arbres ou pylônes de mars à juin.",
   "habitudes": "Souvent seule ou en couple (petits groupes hors reproduction), très intelligente et méfiante : reconnaît vite le véhicule SPRA.",
   "predateurs": [
    "Autour des palombes",
    "Rapaces forestiers (rare)"
   ],
   "proies": [
    "Vers et insectes",
    "Œufs et poussins au sol",
    "Bruant proyer",
    "Chardonneret élégant",
    "Tourterelle turque",
    "Pigeon ramier"
   ],
   "cohabitationReflexe": "Retirer déchets et charognes sans délai ; alterner cri de détresse corvidés et pyrotechnie.",
   "cohabitationPrevention": "Éliminer immédiatement cadavres et déchets, maintenir tout pâturage à distance des pistes, adapter la fauche hors bande pour réduire l'attractivité.",
   "cohabitationAction": "Alterner cris de détresse corvidés et pyrotechnie variée pour éviter l'accoutumance.",
   "secteursAssocies": [
    "S02",
    "S03",
    "S04",
    "S06",
    "S07",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-04-tourterelle-turque",
   "nom": "Tourterelle turque",
   "nomScientifique": "Streptopelia decaocto",
   "wikiTitle": "Tourterelle turque",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Streptopelia+decaocto",
   "famille": "Colombidés",
   "categorie": "Oiseau",
   "groupe": "Colombidés",
   "poids": "180–220 g",
   "envergure": "50 cm",
   "tailleRelative": "Petit pigeon",
   "statutProtection": "Non protégée (chassable)",
   "protegee": false,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Très fréquente",
   "vigilanceGlobale": "Modérée",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    2
   ],
   "moisVigilanceTexte": "Vigilance régulière toute l'année (traversées matin/soir) ; rassemblements plus marqués en automne–hiver.",
   "declencheurs": [
    "aube_crepuscule"
   ],
   "milieuxLFKJ": [
    "bati_hangars",
    "tarmac",
    "clotures_maquis",
    "en_vol"
   ],
   "couleursCles": [
    "beige",
    "gris",
    "noir"
   ],
   "reperesVisuels": "Plumage beige sable uniforme, demi-collier noir net sur la nuque, bout de la queue blanc visible en vol. Chant répété « kou-kouuu-kou ».",
   "confusions": "Tourterelle des bois (été uniquement, dos écailleux roux et noir, plus petite et farouche).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non — aucun cri de détresse connu chez les Colombidés.",
   "alimentation": "Granivore : graines de graminées, céréales, bourgeons.",
   "besoinsVitaux": "Eau douce quotidienne, grit (petits graviers sur bordures de tarmac) et perchoirs/bâtiments abrités.",
   "cadreDeVie": "Zones bâties et bocages ; sur plateforme : hangars, aérogare, aviation générale, bosquets périphériques, accotements graveleux.",
   "reproduction": "Niche presque toute l'année (pic mars–octobre) dans les arbres, haies ou charpentes de hangars.",
   "habitudes": "Couples ou petits groupes ; traversées rapides et droites à faible hauteur entre bâtiments et zones de gagnage.",
   "predateurs": [
    "Épervier d'Europe",
    "Faucon pèlerin",
    "Chat errant",
    "Corneille mantelée"
   ],
   "proies": [
    "Graines"
   ],
   "cohabitationReflexe": "Protéger les charpentes de hangars (filets/grilles) et harceler par pyrotechnie régulière sur les axes.",
   "cohabitationPrevention": "Poser filets/grilles sur poutres de hangars, éviter flaques persistantes et montée en graine près des pistes.",
   "cohabitationAction": "Sensible à la pyrotechnie régulière (sans cri de détresse exploitable).",
   "secteursAssocies": [
    "S04",
    "S06",
    "S07",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-05-etourneau-unicolore",
   "nom": "Étourneau unicolore",
   "nomScientifique": "Sturnus unicolor",
   "wikiTitle": "Étourneau unicolore",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Sturnus+unicolor",
   "famille": "Sturnidés",
   "categorie": "Oiseau",
   "groupe": "Passereaux grégaires",
   "poids": "80–100 g",
   "envergure": "40 cm",
   "tailleRelative": "Merle trapu",
   "statutProtection": "Protégée en France (contrairement à l'Étourneau sansonnet)",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Sédentaire corse toute l'année (J–D)",
   "calendrierMois": [
    3,
    2,
    2,
    1,
    1,
    2,
    3,
    3,
    3,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte de l'été à l'hiver lors des rassemblements en bandes et trajets dortoirs ↔ gagnage (matin et soir).",
   "declencheurs": [
    "aube_crepuscule",
    "pluie",
    "fauche"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "bati_hangars",
    "clotures_maquis",
    "en_vol"
   ],
   "couleursCles": [
    "noir",
    "jaune"
   ],
   "reperesVisuels": "Noir uni velouté à reflets pourprés sans taches blanches au printemps (légèrement moucheté en hiver), bec jaune au printemps, ailes triangulaires et queue courte en vol.",
   "confusions": "Étourneau sansonnet (fortement moucheté de blanc en hiver, non protégé) ; Merle noir (queue longue, vol moins direct).",
   "criDeDetresse": true,
   "criDeDetresseDetail": "Oui — réagit bien au cri de détresse de l'étourneau.",
   "alimentation": "Insectes et larves du sol (printemps–été), baies, olives, fruits et graines (automne–hiver).",
   "besoinsVitaux": "Dortoirs collectifs (arbres denses, roseaux, bâtiments), cavités de nidification et eau douce.",
   "cadreDeVie": "Plaines et zones bâties corses ; sur plateforme : pelouses rases (< 15 cm), toitures/hangars, haies périphériques.",
   "reproduction": "Niche d'avril à juillet dans des cavités de bâtiments, sous tuiles ou trous d'arbres.",
   "habitudes": "Très grégaire, se mêle parfois aux Étourneaux sansonnets en hiver ; vols serrés entre dortoir et gagnage.",
   "predateurs": [
    "Épervier d'Europe",
    "Faucon pèlerin",
    "Faucon crécerelle",
    "Chat errant"
   ],
   "proies": [
    "Larves et insectes du sol"
   ],
   "cohabitationReflexe": "Espèce PROTÉGÉE (ne pas confondre avec le sansonnet) ; empêcher les dortoirs tôt avec cris de détresse + pyrotechnie.",
   "cohabitationPrevention": "Boucher les cavités des hangars hors nidification, maintenir une herbe plus haute hors bande aménagée selon le plan local, empêcher l'installation de dortoirs dès le début.",
   "cohabitationAction": "Cris de détresse étourneau + pyrotechnie (intervenir 3 soirs consécutifs sur un dortoir naissant ; aucune destruction sans cadre légal).",
   "secteursAssocies": [
    "S03",
    "S06",
    "S07",
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-06-bruant-proyer",
   "nom": "Bruant proyer",
   "nomScientifique": "Emberiza calandra",
   "wikiTitle": "Bruant proyer",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Emberiza+calandra",
   "famille": "Embérizidés",
   "categorie": "Oiseau",
   "groupe": "Passereaux prairiaux",
   "poids": "45–55 g",
   "envergure": "28 cm",
   "tailleRelative": "Gros moineau trapu",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Variable selon saison",
   "presenceSaisonniere": "Sédentaire en plaine corse (J–D)",
   "calendrierMois": [
    2,
    2,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    2,
    2,
    2
   ],
   "moisVigilanceTexte": "Vigilance faible au printemps–été (territorial en prairie) ; faible à modérée en automne–hiver (petits groupes erratiques).",
   "declencheurs": [
    "fauche"
   ],
   "milieuxLFKJ": [
    "prairie_haute",
    "clotures_maquis"
   ],
   "couleursCles": [
    "brun",
    "beige"
   ],
   "reperesVisuels": "Plumage brun-gris entièrement strié, gros bec conique pâle, pas de blanc sur la queue. Vole souvent pattes pendantes. Chant métallique en « trousseau de clés ».",
   "confusions": "Alouette des champs (bord arrière de l'aile blanc visible en vol, allure plus fine).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Graines de graminées et plantes prairiales ; insectes pour nourrir les jeunes.",
   "besoinsVitaux": "Herbes hautes pour nicher au sol ; tiges hautes, buissons et clôtures comme postes de chant.",
   "cadreDeVie": "Prairies ouvertes et friches ; sur plateforme : prairies périphériques hautes, bandes refuges, clôtures.",
   "reproduction": "Niche au sol dans l'herbe haute d'avril à juillet.",
   "habitudes": "Territorial au printemps, forme de petits groupes mobiles en hiver. Excellent indicateur de la qualité des prairies.",
   "predateurs": [
    "Busard des roseaux",
    "Faucon crécerelle",
    "Épervier d'Europe",
    "Renard roux",
    "Chat errant",
    "Corneille mantelée"
   ],
   "proies": [
    "Graines prairiales",
    "Insectes"
   ],
   "cohabitationReflexe": "Indicateur biodiversité à préserver loin des pistes via les zones refuges à fauche tardive.",
   "cohabitationPrevention": "Conserver des zones refuges périphériques fauchées tardivement (après juillet) et pratiquer une fauche centrifuge.",
   "cohabitationAction": "Aucune intervention nécessaire hors bande de piste ; simple vigilance si un petit groupe hivernal approche de l'axe.",
   "secteursAssocies": [
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-07-moineau-cisalpin",
   "nom": "Moineau cisalpin",
   "nomScientifique": "Passer italiae",
   "wikiTitle": "Moineau cisalpin",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Passer+italiae",
   "famille": "Passéridés",
   "categorie": "Oiseau",
   "groupe": "Passereaux du bâti",
   "poids": "25–30 g",
   "envergure": "23 cm",
   "tailleRelative": "Moineau",
   "statutProtection": "Protégée en France",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Très fréquente",
   "vigilanceGlobale": "Faible",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1
   ],
   "moisVigilanceTexte": "Vigilance faible toute l'année : reste collé aux bâtiments, parkings et zones techniques.",
   "declencheurs": [],
   "milieuxLFKJ": [
    "bati_hangars"
   ],
   "couleursCles": [
    "brun",
    "blanc",
    "noir"
   ],
   "reperesVisuels": "Remplace le Moineau domestique en Corse. Mâle à calotte entièrement marron-châtain (sans gris au sommet), joues très blanches, bavette noire. Femelle brun-beige.",
   "confusions": "Moineau friquet (tache noire ronde sur la joue blanche).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Graines, miettes/restes humains, insectes au printemps pour les nichées.",
   "besoinsVitaux": "Cavités bâties (toitures, coffrets, hangars) et points d'eau proches.",
   "cadreDeVie": "Zones habitées corses ; sur plateforme : aérogare, parkings, hangars, zones techniques côté ville.",
   "reproduction": "Niche en petites colonies sous toitures, avant-toits et coffrets de mars à août.",
   "habitudes": "Sédentaire, grégaire et bruyant autour des zones humaines ; s'aventure rarement sur la piste.",
   "predateurs": [
    "Épervier d'Europe",
    "Faucon crécerelle",
    "Effraie des clochers",
    "Chat errant"
   ],
   "proies": [
    "Graines",
    "Insectes"
   ],
   "cohabitationReflexe": "Propreté autour des zones poubelles et obturation préventive des hangars sensibles hors nidification.",
   "cohabitationPrevention": "Gestion rigoureuse des déchets alimentaires côté aérogare et obturation hors saison de reproduction des entrées dans les hangars techniques.",
   "cohabitationAction": "Pas d'enjeu majeur sur piste ; simple surveillance.",
   "secteursAssocies": [
    "S06",
    "S07"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-08-chardonneret-elegant",
   "nom": "Chardonneret élégant",
   "nomScientifique": "Carduelis carduelis",
   "wikiTitle": "Chardonneret élégant",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Carduelis+carduelis",
   "famille": "Fringillidés",
   "categorie": "Oiseau",
   "groupe": "Passereaux granivores",
   "poids": "14–18 g",
   "envergure": "23 cm",
   "tailleRelative": "Petit moineau",
   "statutProtection": "Protégée (population en déclin)",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": true,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Variable selon saison",
   "presenceSaisonniere": "Présent toute l'année (J–D) — bandes mobiles oct. à mars",
   "calendrierMois": [
    3,
    3,
    3,
    1,
    1,
    1,
    1,
    2,
    2,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance faible au printemps–été → Vigilance bandes en automne–hiver (oct.–mars) près des chardons en bord de piste.",
   "declencheurs": [
    "fauche"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "prairie_haute",
    "clotures_maquis"
   ],
   "couleursCles": [
    "rouge",
    "jaune",
    "noir",
    "blanc"
   ],
   "reperesVisuels": "Inconfondable : masque facial rouge vif encadré de blanc et noir, large barre alaire jaune vif sur aile noire, croupion blanc. Juvénile sans masque rouge mais garde la barre jaune.",
   "confusions": "Tarin des aulnes ou Verdier d'Europe (plumage nettement plus jaune-vert, sans masque rouge).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu chez les petits fringilles.",
   "alimentation": "Granivore spécialisé : chardons, cardères, composées et graminées ; insectes au nid.",
   "besoinsVitaux": "Plantes à graines (chardons), points d'eau et dortoirs arborés.",
   "cadreDeVie": "Lisières, vergers et friches ; sur plateforme : bordures colonisées par les chardons, friches et lisières.",
   "reproduction": "Niche dans les arbres et arbustes d'avril à août.",
   "habitudes": "Forme des bandes vagabondes de l'automne au printemps ; très nerveux, décolle brusquement en groupe au passage d'un avion ou véhicule.",
   "predateurs": [
    "Épervier d'Europe",
    "Faucon crécerelle",
    "Chat errant",
    "Corneille mantelée"
   ],
   "proies": [
    "Graines de chardons et composées"
   ],
   "cohabitationReflexe": "Retirer les taches de chardons en bord de piste ; vigilance bandes d'octobre à mars.",
   "cohabitationPrevention": "Supprimer de façon ciblée les chardons et plantes à graines invasives aux abords immédiats de la piste/taxiways (éviter la fauche trop rase qui favorise leur implantation), tout en laissant des zones refuges fleuries loin des axes.",
   "cohabitationAction": "Si une bande est posée sur l'axe en hiver : déplacement ponctuel par pyrotechnie douce (espèce protégée, destruction interdite).",
   "secteursAssocies": [
    "S03",
    "S04",
    "S08",
    "S10"
   ],
   "notesTerrain": "Impact avéré en décembre à LFKJ en bord de piste (contexte : bandes hivernales sur chardons).",
   "aCompleter": false
  },
  {
   "id": "sp-09-tarier-patre",
   "nom": "Tarier pâtre",
   "nomScientifique": "Saxicola rubicola",
   "wikiTitle": "Tarier pâtre",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Saxicola+rubicola",
   "famille": "Muscicapidés",
   "categorie": "Oiseau",
   "groupe": "Passereaux prairiaux",
   "poids": "14–17 g",
   "envergure": "20 cm",
   "tailleRelative": "Petit moineau rond",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Faible",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1
   ],
   "moisVigilanceTexte": "Vigilance très faible toute l'année (solitaire ou en couple sur les friches et clôtures).",
   "declencheurs": [],
   "milieuxLFKJ": [
    "prairie_haute",
    "clotures_maquis"
   ],
   "couleursCles": [
    "noir",
    "roux",
    "blanc"
   ],
   "reperesVisuels": "Mâle à tête noire, demi-collier blanc net et poitrine roux-orangé ; femelle plus terne. Très visible perché au sommet d'une tige, d'un buisson ou d'une clôture.",
   "confusions": "Tarier des prés (passage migratoire, sourcil blanc net et absence de tête entièrement noire).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Insectivore : coléoptères, criquets, araignées et larves capturés au sol depuis son perchoir.",
   "besoinsVitaux": "Perchoirs bas dominants (piquets, tiges sèches, fils de clôture) et friches riches en insectes.",
   "cadreDeVie": "Landes, friches et talus ; sur plateforme : prairies hautes avec arbustes épars, clôture périphérique, talus.",
   "reproduction": "Niche au sol au pied d'un buisson de mars à juillet.",
   "habitudes": "Solitaire ou en couple territorial, vif et remuant mais reste bas en périphérie, loin des pistes revêtues.",
   "predateurs": [
    "Faucon crécerelle",
    "Épervier d'Europe",
    "Chat errant",
    "Renard roux",
    "Couleuvres"
   ],
   "proies": [
    "Insectes",
    "Criquets",
    "Araignées"
   ],
   "cohabitationReflexe": "Espèce indicatrice à préserver en périphérie (bandes refuges et lisières) ; aucun effarouchement requis.",
   "cohabitationPrevention": "Maintenir des bandes refuges et lisières périphériques fauchées en rotation loin des pistes.",
   "cohabitationAction": "Aucune action d'effarouchement nécessaire.",
   "secteursAssocies": [
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-10-fauvette-melanocephale",
   "nom": "Fauvette mélanocéphale",
   "nomScientifique": "Curruca melanocephala",
   "wikiTitle": "Fauvette mélanocéphale",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Curruca+melanocephala",
   "famille": "Sylviidés",
   "categorie": "Oiseau",
   "groupe": "Passereaux du maquis",
   "poids": "11–14 g",
   "envergure": "18 cm",
   "tailleRelative": "Petit passereau élancé",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Très fréquente",
   "vigilanceGlobale": "Faible",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1
   ],
   "moisVigilanceTexte": "Vigilance quasi nulle toute l'année (reste dans les buissons bas et ne traverse pas la piste).",
   "declencheurs": [],
   "milieuxLFKJ": [
    "clotures_maquis"
   ],
   "couleursCles": [
    "noir",
    "gris",
    "blanc",
    "rouge"
   ],
   "reperesVisuels": "Mâle à capuchon noir brillant descendant sous l'œil, gorge blanche, dos gris foncé et cercle oculaire rouge vif. Femelle gris-brun. Cri en crécelle sèche typique du maquis.",
   "confusions": "Fauvette à tête noire (calotte limitée au sommet du crâne, pas de cercle oculaire rouge).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Insectes et araignées au printemps–été ; baies méditerranéennes (lentisque, ronce, myrte) en automne–hiver.",
   "besoinsVitaux": "Fourrés bas denses et arbustes à baies méditerranéens.",
   "cadreDeVie": "Maquis bas corse ; sur plateforme : haies et fourrés le long des clôtures périphériques.",
   "reproduction": "Niche bas dans un buisson dense de mars à juillet.",
   "habitudes": "Très active mais discrète, se faufile dans le couvert ligneux sans s'exposer sur les espaces ouverts.",
   "predateurs": [
    "Épervier d'Europe",
    "Chat errant",
    "Renard roux",
    "Couleuvres"
   ],
   "proies": [
    "Insectes",
    "Araignées"
   ],
   "cohabitationReflexe": "Maintenir la clôture dégagée côté sûreté tout en tolérant le maquis extérieur ; aucun effarouchement.",
   "cohabitationPrevention": "Dégager uniquement la bande immédiate de clôture pour l'inspection intrusion, en préservant les lisières extérieures hors période de nidification.",
   "cohabitationAction": "Aucun besoin d'effarouchement.",
   "secteursAssocies": [
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-11-bouscarle-de-cetti",
   "nom": "Bouscarle de Cetti",
   "nomScientifique": "Cettia cetti",
   "wikiTitle": "Bouscarle de Cetti",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Cettia+cetti",
   "famille": "Céttiidés",
   "categorie": "Oiseau",
   "groupe": "Passereaux des zones humides",
   "poids": "12–16 g",
   "envergure": "17 cm",
   "tailleRelative": "Moineau fin",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Faible",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1
   ],
   "moisVigilanceTexte": "Vigilance nulle sur les aires de mouvement (strictement confinée aux berges et ronciers humides).",
   "declencheurs": [],
   "milieuxLFKJ": [
    "eau_fosses",
    "clotures_maquis"
   ],
   "couleursCles": [
    "brun",
    "roux"
   ],
   "reperesVisuels": "Plumage brun-roux sombre uni dessus, queue large arrondie souvent relevée. S'entend bien plus qu'elle ne se voit : chant explosif, bref et très sonore lancé depuis les fourrés humides.",
   "confusions": "Rousserolle effarvatte (plus claire, chant continu gratté, migratrice d'été).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Insectes aquatiques, larves, araignées et petits mollusques des berges.",
   "besoinsVitaux": "Eau permanente ou fossés humides bordés de végétation dense (ronciers, roseaux).",
   "cadreDeVie": "Zones humides buissonnantes ; sur plateforme : fossés de drainage en eau, ronciers humides, abords Gravona/Prunelli.",
   "reproduction": "Niche près du sol dans les ronciers/roseaux d'avril à juillet.",
   "habitudes": "Sédentaire et très furtive, vole au ras de la végétation sur quelques mètres seulement.",
   "predateurs": [
    "Chat errant",
    "Renard roux",
    "Busard des roseaux",
    "Couleuvres"
   ],
   "proies": [
    "Insectes aquatiques",
    "Larves",
    "Araignées"
   ],
   "cohabitationReflexe": "Entretenir les fossés de drainage hors période de nidification (automne–hiver) sans broyage total simultané.",
   "cohabitationPrevention": "Planifier le curage et l'entretien des berges de fossés en automne–hiver en conservant des tronçons refuges non critiques.",
   "cohabitationAction": "Aucune intervention SPRA requise.",
   "secteursAssocies": [
    "S09",
    "S02"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-12-cisticole-des-joncs",
   "nom": "Cisticole des joncs",
   "nomScientifique": "Cisticola juncidis",
   "wikiTitle": "Cisticole des joncs",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Cisticola+juncidis",
   "famille": "Cisticolidés",
   "categorie": "Oiseau",
   "groupe": "Passereaux prairiaux",
   "poids": "8–10 g",
   "envergure": "13 cm",
   "tailleRelative": "Très petit passereau",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": true,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Faible",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1
   ],
   "moisVigilanceTexte": "Vigilance très faible toute l'année (poids minuscule, vole bas au-dessus des herbes hautes).",
   "declencheurs": [
    "fauche"
   ],
   "milieuxLFKJ": [
    "prairie_haute",
    "eau_fosses"
   ],
   "couleursCles": [
    "brun",
    "beige",
    "roux"
   ],
   "reperesVisuels": "Minuscule oiseau brun roussâtre fortement strié dessus, queue courte bordée de blanc. Très repérable au vol ondulant saccadé rythmé d'un « tzip… tzip… tzip » régulier.",
   "confusions": "Jeunes fauvettes ou pipits (aucun n'a ce vol rebondissant rythmé d'un cri régulier).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Petits insectes, pucerons et araignées des graminées et joncs.",
   "besoinsVitaux": "Touffes d'herbes hautes et joncs pour coudre son nid en bourse.",
   "cadreDeVie": "Prairies littorales et friches ; sur plateforme : prairies hautes sèches ou humides, friches à joncs, bandes refuges.",
   "reproduction": "Tisse un nid en bourse dans les touffes d'herbes de mars à septembre (plusieurs nichées).",
   "habitudes": "Discrète au sol, très démonstrative en vol chanté au-dessus des herbes hautes ; sensible aux fauches précoces.",
   "predateurs": [
    "Faucon crécerelle",
    "Busard des roseaux",
    "Chat errant",
    "Corneille mantelée"
   ],
   "proies": [
    "Petits insectes",
    "Pucerons",
    "Araignées"
   ],
   "cohabitationReflexe": "Favorisée par les zones refuges à fauche tardive loin des pistes ; aucun enjeu aérien.",
   "cohabitationPrevention": "Maintenir des zones refuges fauchées tardivement (fin d'été/automne) à distance de la bande aménagée.",
   "cohabitationAction": "Aucune intervention d'effarouchement nécessaire.",
   "secteursAssocies": [
    "S08",
    "S09"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-13-milan-royal",
   "nom": "Milan royal",
   "nomScientifique": "Milvus milvus",
   "wikiTitle": "Milan royal",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Milvus+milvus",
   "famille": "Accipitridés",
   "categorie": "Oiseau",
   "groupe": "Rapaces diurnes",
   "poids": "800–1 200 g",
   "envergure": "155–175 cm",
   "tailleRelative": "Grand rapace",
   "statutProtection": "Protégée (enjeu patrimonial majeur en Corse)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Sédentaire corse toute l'année (J–D)",
   "calendrierMois": [
    3,
    3,
    2,
    2,
    2,
    3,
    3,
    3,
    2,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte toute l'année ; pics majeurs pendant/après la fauche, par chaleur (thermiques) et en automne–hiver.",
   "declencheurs": [
    "fauche",
    "chaleur_thermiques"
   ],
   "milieuxLFKJ": [
    "tarmac",
    "herbe_rase",
    "prairie_haute",
    "en_vol"
   ],
   "couleursCles": [
    "roux",
    "blanc",
    "brun"
   ],
   "reperesVisuels": "Queue rousse très profondément échancrée en V, grandes taches blanches sous les ailes (poignets), vol plané souple et lent.",
   "confusions": "Milan noir (queue nettement moins échancrée, plumage brun sombre uniforme, rare en Corse).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Charognard et chasseur opportuniste : rongeurs, reptiles, gros insectes, animaux écrasés, déchets organiques.",
   "besoinsVitaux": "Courants thermiques (pistes chauffées), cadavres/proies à découvert et grands arbres pour nicher/dortoirs.",
   "cadreDeVie": "Vallées et plaines corses ; sur plateforme : prairies fraîchement fauchées, pistes, abords vallée de la Gravona.",
   "reproduction": "Niche dans de grands arbres de mars à juillet.",
   "habitudes": "Vol lent à basse ou moyenne altitude très exposé aux avions ; dortoirs collectifs en hiver.",
   "predateurs": [
    "Aucun prédateur adulte notable en Corse (concurrence avec Goéland leucophée et Corneille mantelée)"
   ],
   "proies": [
    "Rongeurs",
    "Reptiles",
    "Charognes",
    "Lièvre corse",
    "Lapin de garenne"
   ],
   "cohabitationReflexe": "Retirer immédiatement tout cadavre sur la plateforme ; faucher hors pics de trafic et éloigner à la pyrotechnie.",
   "cohabitationPrevention": "Ramasser immédiatement tout animal mort sur la plateforme, programmer la fauche aux heures creuses et exporter l'herbe coupée si possible, adapter la hauteur d'herbe selon le plan local.",
   "cohabitationAction": "Pyrotechnie ferme pour le faire décrocher des axes et thermiques (destruction strictement interdite).",
   "secteursAssocies": [
    "S02",
    "S03",
    "S05",
    "S08"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-14-busard-des-roseaux",
   "nom": "Busard des roseaux",
   "nomScientifique": "Circus aeruginosus",
   "wikiTitle": "Busard des roseaux",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Circus+aeruginosus",
   "famille": "Accipitridés",
   "categorie": "Oiseau",
   "groupe": "Rapaces diurnes",
   "poids": "500–750 g",
   "envergure": "125 cm",
   "tailleRelative": "Rapace moyen-grand",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Présent toute l'année (J–D) avec renfort hivernal",
   "calendrierMois": [
    3,
    3,
    3,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance modérée à forte toute l'année ; pics en automne–hiver et passages migratoires lors des survols bas.",
   "declencheurs": [
    "aube_crepuscule",
    "fauche",
    "pluie"
   ],
   "milieuxLFKJ": [
    "eau_fosses",
    "prairie_haute",
    "en_vol"
   ],
   "couleursCles": [
    "brun",
    "jaune",
    "gris"
   ],
   "reperesVisuels": "Ailes longues et étroites tenues en V aplati, vol lent et chaloupé au ras de la végétation. Femelle/jeune brun chocolat à calotte et gorge jaune crème ; mâle tricolore.",
   "confusions": "Busard Saint-Martin (croupion blanc très visible, plus svelte) ; Milan noir (queue échancrée).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Rongeurs, amphibiens, reptiles, oiseaux d'eau/prairies et gros insectes.",
   "besoinsVitaux": "Zones humides et roselières pour nicher et former des dortoirs collectifs.",
   "cadreDeVie": "Zones humides littorales et estuaires ; sur plateforme : fossés humides, prairies hautes, axe Gravona/Prunelli (Seuil 20).",
   "reproduction": "Niche au sol dans les roselières d'avril à juillet.",
   "habitudes": "Dort en groupe dans des dortoirs hivernaux ; très actif silencieusement à l'aube et en fin d'après-midi au ras de l'herbe.",
   "predateurs": [
    "Renard roux (nids)",
    "Sanglier (nids)"
   ],
   "proies": [
    "Rongeurs",
    "Amphibiens et reptiles",
    "Vanneau huppé",
    "Étourneau sansonnet",
    "Bruant proyer",
    "Bouscarle de Cetti",
    "Cisticole des joncs"
   ],
   "cohabitationReflexe": "Limiter l'eau stagnante et les roselières près de l'axe ; pyrotechnie dès qu'il chasse dans la bande.",
   "cohabitationPrevention": "Limiter l'embroussaillement des fossés proches des pistes et supprimer les zones d'eau stagnante près de l'axe.",
   "cohabitationAction": "Pyrotechnie dès qu'il chasse à basse hauteur dans la bande aménagée (destruction interdite).",
   "secteursAssocies": [
    "S02",
    "S08",
    "S09"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-15-buse-variable",
   "nom": "Buse variable",
   "nomScientifique": "Buteo buteo",
   "wikiTitle": "Buse variable",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Buteo+buteo",
   "famille": "Accipitridés",
   "categorie": "Oiseau",
   "groupe": "Rapaces diurnes",
   "poids": "700–1 100 g",
   "envergure": "120 cm",
   "tailleRelative": "Rapace moyen-grand",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Présente toute l'année (J–D), renfort automne–hiver",
   "calendrierMois": [
    3,
    2,
    2,
    2,
    2,
    3,
    3,
    2,
    2,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte après les fauches, par journées chaudes (ascendances thermiques) et en automne–hiver.",
   "declencheurs": [
    "fauche",
    "chaleur_thermiques",
    "pluie"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "prairie_haute",
    "clotures_maquis",
    "en_vol"
   ],
   "couleursCles": [
    "brun",
    "beige",
    "blanc"
   ],
   "reperesVisuels": "Silhouette trapue, ailes larges arrondies, queue courte en éventail finement barrée. Plumage très variable (du brun sombre au très clair). Plane en cercles ou guette sur un poteau.",
   "confusions": "Milan royal (ailes plus longues coudées, queue rousse très échancrée).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Petits mammifères (campagnols, lapereaux), reptiles, vers de terre après pluie, charognes.",
   "besoinsVitaux": "Perchoirs dominants (poteaux, clôtures, arbres de lisière) et courants thermiques.",
   "cadreDeVie": "Bocages et plaines boisées ; sur plateforme : clôtures, prairies fauchées, accotements, lisières périphériques.",
   "reproduction": "Niche en arbre de mars à juillet.",
   "habitudes": "Chasse immobile à l'affût puis fond sur sa proie avec un décollage lourd ; souvent harcelée par les corneilles.",
   "predateurs": [
    "Peu de prédateurs naturels adultes en Corse"
   ],
   "proies": [
    "Campagnols et mulots",
    "Reptiles",
    "Vers de terre",
    "Lapin de garenne",
    "Lièvre corse"
   ],
   "cohabitationReflexe": "Réduire les perchoirs en zone critique, retirer les charognes et casser l'affût à la pyrotechnie.",
   "cohabitationPrevention": "Limiter les perchoirs en bord de piste, éliminer les charognes et adapter la hauteur d'herbe selon le plan de gestion local pour réduire l'accessibilité aux proies.",
   "cohabitationAction": "Pyrotechnie pour rompre l'affût ou la faire quitter les thermiques au-dessus de l'axe (destruction interdite).",
   "secteursAssocies": [
    "S02",
    "S03",
    "S05",
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-16-balbuzard-pecheur",
   "nom": "Balbuzard pêcheur",
   "nomScientifique": "Pandion haliaetus",
   "wikiTitle": "Balbuzard pêcheur",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Pandion+haliaetus",
   "famille": "Pandionidés",
   "categorie": "Oiseau",
   "groupe": "Rapaces diurnes",
   "poids": "1 400–1 900 g",
   "envergure": "160 cm",
   "tailleRelative": "Grand rapace",
   "statutProtection": "Protégée (enjeu patrimonial très fort en Corse)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Saisonnière",
   "vigilanceGlobale": "Variable selon saison",
   "presenceSaisonniere": "Printemps–automne (mars à octobre, rare en hiver)",
   "calendrierMois": [
    0,
    0,
    2,
    3,
    3,
    3,
    3,
    3,
    3,
    2,
    0,
    0
   ],
   "moisVigilanceTexte": "Présent mars–octobre : vigilance ponctuelle mais forte (masse élevée) lors des traversées littoral ↔ estuaires.",
   "declencheurs": [
    "vent_marin"
   ],
   "milieuxLFKJ": [
    "en_vol",
    "tarmac"
   ],
   "couleursCles": [
    "blanc",
    "brun",
    "noir"
   ],
   "reperesVisuels": "Dessous très blanc, dos brun sombre, bandeau noir traversant l'œil, longues ailes coudées en M en vol avec taches noires aux poignets.",
   "confusions": "Goéland leucophée de très loin (vol et silhouette bien différents, ailes sans tache noire au poignet).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "100 % piscivore : poissons capturés en plongeant dans le golfe ou les estuaires.",
   "besoinsVitaux": "Zones de pêche côtières/estuariennes et perchoirs ou espaces dégagés pour dépecer ses prises.",
   "cadreDeVie": "Littoral corse ; sur plateforme : survols Seuil 02 (littoral) et Seuil 20 (embouchures), rares poses sur piste ou balises.",
   "reproduction": "Niche sur les falaises côtières corses d'avril à août.",
   "habitudes": "Solitaire, trajectoires directes entre zones de pêche et nid ; se pose parfois sur une zone dégagée pour consommer un poisson.",
   "predateurs": [
    "Aucun prédateur adulte en Corse (parfois kleptoparasité par le Goéland leucophée)"
   ],
   "proies": [
    "Poissons marins et d'estuaire"
   ],
   "cohabitationReflexe": "Aucune attractivité alimentaire sur site ; si posé en zone piste, éloignement mesuré sans risque de blessure.",
   "cohabitationPrevention": "Éviter tout plan d'eau poissonneux dans l'emprise et limiter les perchoirs en bord d'axe.",
   "cohabitationAction": "Si posé sur piste pour dépecer un poisson : éloignement très mesuré à la pyrotechnie (espèce à enjeu patrimonial majeur, priorité absolue à la non-blessure).",
   "secteursAssocies": [
    "S01",
    "S02",
    "S03"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-17-mouette-rieuse",
   "nom": "Mouette rieuse",
   "nomScientifique": "Chroicocephalus ridibundus",
   "wikiTitle": "Mouette rieuse",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Chroicocephalus+ridibundus",
   "famille": "Laridés",
   "categorie": "Oiseau",
   "groupe": "Laridés",
   "poids": "250–320 g",
   "envergure": "100 cm",
   "tailleRelative": "Petit laridé",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Saisonnière",
   "vigilanceGlobale": "Variable selon saison",
   "presenceSaisonniere": "Surtout juillet–mars (pic octobre–février)",
   "calendrierMois": [
    3,
    3,
    2,
    1,
    0,
    0,
    2,
    2,
    2,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte d'octobre à février, surtout après la pluie (vers de terre) et lors des transits matin/soir.",
   "declencheurs": [
    "pluie",
    "vent_marin",
    "aube_crepuscule"
   ],
   "milieuxLFKJ": [
    "tarmac",
    "herbe_rase",
    "eau_fosses",
    "en_vol"
   ],
   "couleursCles": [
    "blanc",
    "gris",
    "rouge"
   ],
   "reperesVisuels": "Beaucoup plus petite et fine que le Goéland leucophée, bord antérieur de l'aile blanc brillant en vol, bec et pattes rouges. Tête blanche à tache sombre derrière l'œil en hiver (capuchon chocolat dès mars).",
   "confusions": "Mouette mélanocéphale (pas de noir au bout des ailes chez l'adulte).",
   "criDeDetresse": true,
   "criDeDetresseDetail": "Oui — très efficace (cri de détresse laridés).",
   "alimentation": "Vers de terre, insectes aquatiques et terrestres, petits poissons, déchets.",
   "besoinsVitaux": "Dortoirs sécurisés sur l'eau (golfe, étangs) et pelouses rases ou pistes mouillées en remise/gagnage.",
   "cadreDeVie": "Zones humides et littoral ; sur plateforme : pistes mouillées, prairies rases détrempées, flaques, Seuil 02.",
   "reproduction": "Niche principalement hors de Corse ; présente à Ajaccio en migration et hivernage.",
   "habitudes": "Très grégaire (bandes serrées), afflux rapide sur le tarmac dès que les vers sortent après la pluie.",
   "predateurs": [
    "Faucon pèlerin",
    "Goéland leucophée",
    "Renard roux"
   ],
   "proies": [
    "Vers de terre",
    "Insectes",
    "Petits poissons"
   ],
   "cohabitationReflexe": "Supprimer les flaques et agir dès l'arrivée des bandes avec cris de détresse + fusées crépitantes.",
   "cohabitationPrevention": "Drainer flaques et zones de stagnation d'eau, maintenir une herbe plus haute hors bande aménagée selon le plan local.",
   "cohabitationAction": "Cris de détresse laridés + fusées crépitantes avant que la bande ne prenne ses habitudes.",
   "secteursAssocies": [
    "S01",
    "S03",
    "S04",
    "S09"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-18-etourneau-sansonnet",
   "nom": "Étourneau sansonnet",
   "nomScientifique": "Sturnus vulgaris",
   "wikiTitle": "Étourneau sansonnet",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Sturnus+vulgaris",
   "famille": "Sturnidés",
   "categorie": "Oiseau",
   "groupe": "Passereaux grégaires",
   "poids": "75–100 g",
   "envergure": "40 cm",
   "tailleRelative": "Merle trapu",
   "statutProtection": "Non protégée (chassable / ESOD selon cadre)",
   "protegee": false,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Saisonnière",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Hivernant massif d'octobre à mars",
   "calendrierMois": [
    3,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    1,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance très forte d'octobre à mars : risque majeur d'impact multiple en nuées denses, surtout à l'aube et au crépuscule.",
   "declencheurs": [
    "aube_crepuscule",
    "pluie",
    "fauche"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "clotures_maquis",
    "en_vol"
   ],
   "couleursCles": [
    "noir",
    "blanc"
   ],
   "reperesVisuels": "En hiver, plumage noir brillant fortement moucheté de points blancs/beiges, bec sombre, silhouette triangulaire et vol rapide en nuées serrées.",
   "confusions": "Étourneau unicolore (protégé en France — noir beaucoup plus uni et sédentaire corse) ; vérifier systématiquement avant toute régulation.",
   "criDeDetresse": true,
   "criDeDetresseDetail": "Oui — très efficace, y compris sur les dortoirs (intervenir 3 nuits consécutives).",
   "alimentation": "Larves (tipules), vers et insectes dans l'herbe rase ; olives, baies et graines en hiver.",
   "besoinsVitaux": "Dortoirs collectifs immenses (arbres denses, roselières, bâtiments) et vastes prairies rases.",
   "cadreDeVie": "Plaines et vergers d'hiver ; sur plateforme : pelouses rases (< 15 cm), arbres/haies périphériques, survols d'axes matin et soir.",
   "reproduction": "Principalement hivernant en Corse (niche surtout sur le continent).",
   "habitudes": "Grégarisme extrême formant des nuées denses (murmurations) à l'aube et au crépuscule.",
   "predateurs": [
    "Épervier d'Europe",
    "Faucon pèlerin",
    "Faucon crécerelle",
    "Busard des roseaux"
   ],
   "proies": [
    "Larves et vers du sol"
   ],
   "cohabitationReflexe": "Empêcher l'installation des dortoirs dès octobre (cris de détresse 3 soirs de suite) et surveiller aube/crépuscule.",
   "cohabitationPrevention": "Maintenir une herbe plus haute hors bande aménagée selon le plan local, élaguer ou gérer les arbres-dortoirs proches des axes.",
   "cohabitationAction": "Cris de détresse étourneau + pyrotechnie dès les premiers rassemblements (toujours distinguer de l'Étourneau unicolore protégé).",
   "secteursAssocies": [
    "S02",
    "S03",
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-19-pigeon-ramier",
   "nom": "Pigeon ramier",
   "nomScientifique": "Columba palumbus",
   "wikiTitle": "Pigeon ramier",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Columba+palumbus",
   "famille": "Colombidés",
   "categorie": "Oiseau",
   "groupe": "Colombidés",
   "poids": "450–550 g",
   "envergure": "75 cm",
   "tailleRelative": "Gros pigeon",
   "statutProtection": "Non protégée (chassable)",
   "protegee": false,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Présent toute l'année (gros afflux octobre–mars)",
   "calendrierMois": [
    3,
    3,
    3,
    2,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte (masse élevée + vol en bandes rapides traversant les axes), pics en automne–hiver.",
   "declencheurs": [
    "aube_crepuscule"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "prairie_haute",
    "clotures_maquis",
    "en_vol"
   ],
   "couleursCles": [
    "gris",
    "blanc"
   ],
   "reperesVisuels": "Le plus gros pigeon, gris-bleu avec tache blanche sur les côtés du cou et large barre blanche sur le dessus des ailes en vol. Envol bruyant en claquement d'ailes.",
   "confusions": "Pigeon domestique/biset (plus petit, pas de barre blanche sur l'aile, croupion souvent blanc).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non — aucun cri de détresse connu.",
   "alimentation": "Trèfles, graines, jeunes pousses, glands, baies.",
   "besoinsVitaux": "Eau douce pour boire et boisements/arbres élevés pour les dortoirs.",
   "cadreDeVie": "Bois et plaines ; sur plateforme : prairies riches en trèfles/graines, mares, lisières arborées côté Gravona.",
   "reproduction": "Niche dans les arbres d'avril à septembre.",
   "habitudes": "Farouche mais tenace sur les zones de gagnage ; déplacements réguliers en bandes matin et soir.",
   "predateurs": [
    "Autour des palombes",
    "Faucon pèlerin",
    "Corneille mantelée"
   ],
   "proies": [
    "Trèfles et graines"
   ],
   "cohabitationReflexe": "Limiter trèfles et mares ; harcèlement quotidien régulier à la pyrotechnie sur les zones de gagnage.",
   "cohabitationPrevention": "Limiter les plantes attractives (trèfles, mise à graine) selon le plan de gestion local, supprimer les mares proches des pistes.",
   "cohabitationAction": "Harcèlement pyrotechnique quotidien et régulier (plus efficace que des actions ponctuelles espacées).",
   "secteursAssocies": [
    "S02",
    "S03",
    "S08",
    "S09",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-20-pigeon-domestique",
   "nom": "Pigeon domestique (biset)",
   "nomScientifique": "Columba livia",
   "wikiTitle": "Pigeon biset",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Columba+livia",
   "famille": "Colombidés",
   "categorie": "Oiseau",
   "groupe": "Colombidés",
   "poids": "300–400 g",
   "envergure": "65 cm",
   "tailleRelative": "Pigeon",
   "statutProtection": "Non protégée",
   "protegee": false,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Sédentaire toute l'année (J–D)",
   "calendrierMois": [
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte toute l'année : traversées répétées matin et soir à basse hauteur autour des hangars et pistes.",
   "declencheurs": [
    "aube_crepuscule"
   ],
   "milieuxLFKJ": [
    "bati_hangars",
    "tarmac",
    "en_vol"
   ],
   "couleursCles": [
    "gris",
    "blanc",
    "noir"
   ],
   "reperesVisuels": "Plumages très variés, souvent gris-bleu avec deux barres alaires noires et croupion blanc. Vol rapide et direct en petits groupes.",
   "confusions": "Pigeon ramier (nettement plus grand, barre blanche sur l'aile).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non — aucun cri de détresse connu.",
   "alimentation": "Graines, déchets alimentaires, grit (graviers sur parkings et pistes).",
   "besoinsVitaux": "Rebords, poutrelles et cavités abritées de hangars pour nicher et dormir ; eau douce et grit.",
   "cadreDeVie": "Infrastructures bâties ; sur plateforme : hangars (aviation générale/aéroclub), aérogare, parkings, accotements de piste.",
   "reproduction": "Se reproduit toute l'année en colonies dans les hangars et bâtiments.",
   "habitudes": "Très fidèle à son gîte, s'habitue très vite au bruit des avions.",
   "predateurs": [
    "Faucon pèlerin",
    "Épervier d'Europe",
    "Chat errant",
    "Goéland leucophée"
   ],
   "proies": [
    "Graines"
   ],
   "cohabitationReflexe": "Priorité absolue sur le bâti (filets, pics, fermeture des hangars) + harcèlement pyrotechnique régulier.",
   "cohabitationPrevention": "Poser des filets anti-intrusion dans les hangars, pics ou fils tendus sur rebords, fermer les portes et supprimer toute source de nourriture/graines.",
   "cohabitationAction": "Harcèlement pyrotechnique régulier sur les axes (pas de cri de détresse).",
   "secteursAssocies": [
    "S04",
    "S06",
    "S07"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-21-heron-garde-boeufs",
   "nom": "Héron garde-bœufs",
   "nomScientifique": "Bubulcus ibis",
   "wikiTitle": "Héron garde-bœufs",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Bubulcus+ibis",
   "famille": "Ardéidés",
   "categorie": "Oiseau",
   "groupe": "Échassiers",
   "poids": "345 g",
   "envergure": "90 cm",
   "tailleRelative": "Petit héron trapu",
   "statutProtection": "Protégée (dérogation préfectorale requise pour prélèvement)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Présent toute l'année (J–D)",
   "calendrierMois": [
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    3,
    3,
    2,
    2,
    2
   ],
   "moisVigilanceTexte": "Vigilance forte pendant les fauches, après les pluies et lors des trajets matin/soir en petits groupes.",
   "declencheurs": [
    "fauche",
    "pluie",
    "aube_crepuscule"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "eau_fosses",
    "en_vol"
   ],
   "couleursCles": [
    "blanc",
    "jaune",
    "orange"
   ],
   "reperesVisuels": "Paraît tout blanc de loin, cou court, bec jaune-orangé (plumes rousses sur la tête et le dos au printemps). Vole cou replié.",
   "confusions": "Aigrette garzette (plus élancée, bec noir fin, pattes noires à doigts jaunes).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Insectes (criquets, sauterelles, mouches), vers, amphibiens, petits lézards.",
   "besoinsVitaux": "Engins de fauche ou troupeaux qui dérangent les insectes ; arbres près de l'eau pour les dortoirs collectifs.",
   "cadreDeVie": "Prairies et zones humides ; sur plateforme : prairies fraîchement fauchées, fossés, abords pâturés côté vallée.",
   "reproduction": "Niche en colonies dans les arbres près de l'eau d'avril à juillet.",
   "habitudes": "Grégaire, suit activement les tracteurs de fauche ; déplacements groupés entre dortoirs et gagnage matin/soir.",
   "predateurs": [
    "Busard des roseaux (jeunes)",
    "Renard roux (jeunes)"
   ],
   "proies": [
    "Criquets et sauterelles",
    "Vers",
    "Amphibiens",
    "Lézards"
   ],
   "cohabitationReflexe": "Éviter tout pâturage près des pistes, faucher hors pics de trafic et éloigner les groupes à la pyrotechnie.",
   "cohabitationPrevention": "Proscrire le pacage d'ovins/bovins à proximité des aires de mouvement, planifier les fauches hors pics de trafic et entretenir les fossés.",
   "cohabitationAction": "Pyrotechnie dès qu'un groupe se pose ou s'approche des axes de piste.",
   "secteursAssocies": [
    "S02",
    "S03",
    "S08",
    "S09"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-22-heron-cendre",
   "nom": "Héron cendré",
   "nomScientifique": "Ardea cinerea",
   "wikiTitle": "Héron cendré",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Ardea+cinerea",
   "famille": "Ardéidés",
   "categorie": "Oiseau",
   "groupe": "Échassiers",
   "poids": "1 500 g",
   "envergure": "180 cm",
   "tailleRelative": "Très grand échassier",
   "statutProtection": "Protégée (dérogation préfectorale requise)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Présent toute l'année (pics automne–hiver)",
   "calendrierMois": [
    3,
    3,
    2,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte toute l'année (masse très élevée et décollage lent), accrue à l'aube/crépuscule et par temps humide.",
   "declencheurs": [
    "pluie",
    "aube_crepuscule",
    "fauche"
   ],
   "milieuxLFKJ": [
    "eau_fosses",
    "herbe_rase",
    "prairie_haute",
    "en_vol"
   ],
   "couleursCles": [
    "gris",
    "blanc"
   ],
   "reperesVisuels": "Grand oiseau gris et blanc, long bec jaunâtre en poignard. En vol : cou replié en S, ailes très amples arquées, pattes dépassant largement la queue.",
   "confusions": "Cigogne blanche ou Grue cendrée (volent cou tendu, rares de passage).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Poissons, amphibiens, gros insectes, reptiles et campagnols (chasse aussi en prairie sèche loin de l'eau).",
   "besoinsVitaux": "Fossés de drainage, bassins, estuaires et prairies à campagnols.",
   "cadreDeVie": "Zones humides et prairies ; sur plateforme : fossés de drainage, bassins, prairies humides ou fauchées, axe Gravona/Prunelli.",
   "reproduction": "Niche en colonies arborées hors emprise (printemps).",
   "habitudes": "Solitaire à l'affût immobile ; traverse les pistes seul à basse altitude entre gagnage et remises.",
   "predateurs": [
    "Aucun prédateur naturel majeur adulte en Corse"
   ],
   "proies": [
    "Poissons",
    "Amphibiens",
    "Campagnols",
    "Reptiles"
   ],
   "cohabitationReflexe": "Limiter les retenues d'eau près des axes et harceler systématiquement à la pyrotechnie dès qu'il se pose.",
   "cohabitationPrevention": "Supprimer les retenues d'eau stagnante proches des pistes, poser des fils/grilles sur bassins techniques si besoin, faucher hors pics de trafic.",
   "cohabitationAction": "Harcèlement pyrotechnique systématique dès qu'il est posé dans l'emprise ou en approche d'axe.",
   "secteursAssocies": [
    "S02",
    "S03",
    "S08",
    "S09"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-23-vanneau-huppe",
   "nom": "Vanneau huppé",
   "nomScientifique": "Vanellus vanellus",
   "wikiTitle": "Vanneau huppé",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Vanellus+vanellus",
   "famille": "Charadriidés",
   "categorie": "Oiseau",
   "groupe": "Limicoles",
   "poids": "200–250 g",
   "envergure": "70 cm",
   "tailleRelative": "Pigeon fin",
   "statutProtection": "Non protégée (chassable — espèce en déclin, vigilance réglementaire)",
   "protegee": false,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Saisonnière",
   "vigilanceGlobale": "Variable selon saison",
   "presenceSaisonniere": "Automne–hiver (octobre à mars), pics lors des coups de froid",
   "calendrierMois": [
    3,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance forte d'octobre à mars : arrive brutalement en bandes sur les pelouses humides et peut voler de nuit.",
   "declencheurs": [
    "pluie",
    "nuit"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "tarmac",
    "en_vol"
   ],
   "couleursCles": [
    "noir",
    "blanc",
    "vert"
   ],
   "reperesVisuels": "Plumage contrasté noir/vert métallique dessus et ventre blanc, longue huppe fine. En vol : ailes très larges aux bouts arrondis, battements lents et papillonnants.",
   "confusions": "Pluvier doré (ailes pointues, vol rapide et direct, pas de huppe).",
   "criDeDetresse": true,
   "criDeDetresseDetail": "Oui — très efficace (cri de détresse Vanneau).",
   "alimentation": "Vers de terre, larves et insectes du sol.",
   "besoinsVitaux": "Visibilité parfaitement dégagée au sol (herbe très rase, sol nu ou humide).",
   "cadreDeVie": "Prairies humides et plaines ; sur plateforme : pelouses rases (< 15 cm), zones détrempées après pluie, abords de piste.",
   "reproduction": "Hivernant et migrateur en Corse.",
   "habitudes": "Grégaire, se pose en groupes serrés, décolle en nuage désordonné ; activité fréquente la nuit.",
   "predateurs": [
    "Faucon pèlerin",
    "Busard des roseaux",
    "Renard roux",
    "Goéland leucophée"
   ],
   "proies": [
    "Vers de terre",
    "Larves du sol"
   ],
   "cohabitationReflexe": "L'herbe haute hors bande aménagée le dissuade naturellement ; sur le moment, cri de détresse + fusée crépitante.",
   "cohabitationPrevention": "Maintenir une hauteur d'herbe > 20–25 cm hors bande aménagée selon le plan local (il évite les herbes hautes) et drainer les flaques.",
   "cohabitationAction": "Cri de détresse Vanneau huppé associé aux fusées crépitantes (excellents résultats).",
   "secteursAssocies": [
    "S02",
    "S03",
    "S04",
    "S08"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-24-hirondelle-rustique",
   "nom": "Hirondelle de cheminée (rustique)",
   "nomScientifique": "Hirundo rustica",
   "wikiTitle": "Hirondelle rustique",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Hirundo+rustica",
   "famille": "Hirundinidés",
   "categorie": "Oiseau",
   "groupe": "Insectivores aériens",
   "poids": "15–25 g",
   "envergure": "33 cm",
   "tailleRelative": "Petit oiseau élancé",
   "statutProtection": "Strictement protégée (oiseaux ET nids)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Saisonnière",
   "vigilanceGlobale": "Faible",
   "presenceSaisonniere": "Printemps–automne (mars à octobre)",
   "calendrierMois": [
    0,
    0,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    2,
    0,
    0
   ],
   "moisVigilanceTexte": "Vigilance faible (très agile), mais pics au ras du tarmac par temps froid/pluvieux, pendant la fauche et lors des rassemblements fin août–septembre.",
   "declencheurs": [
    "pluie",
    "fauche"
   ],
   "milieuxLFKJ": [
    "en_vol",
    "tarmac",
    "bati_hangars"
   ],
   "couleursCles": [
    "bleu",
    "rouge",
    "blanc"
   ],
   "reperesVisuels": "Dos bleu-noir métallique, gorge rouge brique, longue queue très fourchue à filets. Peut se poser sur le tarmac (pour se chauffer) ou les fils.",
   "confusions": "Hirondelle de fenêtre (Delichon urbicum : croupion blanc pur, nid fermé sous avant-toits) ; Hirondelle de rochers (brun-gris, présente en hiver en Corse) ; Martinet noir (ne se pose jamais au sol).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "100 % insectes volants (plancton aérien).",
   "besoinsVitaux": "Flaques de boue pour bâtir le nid, poutres/avant-toits de hangars et insectes en vol.",
   "cadreDeVie": "Milieux ouverts et bâtiments ; sur plateforme : espace aérien au-dessus des pistes/prairies, hangars et fils périphériques.",
   "reproduction": "Nid ouvert en boue collé dans les hangars ou sous avant-toits d'avril à août.",
   "habitudes": "Hauteur de vol dictée par celle des insectes (descend au ras du sol par pluie ou fauche) ; rassemblements pré-migratoires fin été.",
   "predateurs": [
    "Faucon hobereau",
    "Épervier d'Europe",
    "Faucon crécerelle",
    "Chat errant"
   ],
   "proies": [
    "Insectes volants"
   ],
   "cohabitationReflexe": "Destruction des nids interdite ; planifier les fauches hors pics de trafic et privilégier les planchettes anti-salissures.",
   "cohabitationPrevention": "Respecter strictement les nids existants (planchettes anti-salissures hors zones critiques ; aménagements préventifs lisses uniquement hors saison et dans le cadre légal). Faucher aux heures creuses pour limiter les nuées sur piste.",
   "cohabitationAction": "Pyrotechnie peu efficace et rarement nécessaire (faible poids, grande agilité ; destruction strictement interdite).",
   "secteursAssocies": [
    "S03",
    "S04",
    "S06",
    "S07",
    "S08"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-34-hirondelle-de-fenetre",
   "nom": "Hirondelle de fenêtre",
   "nomScientifique": "Delichon urbicum",
   "wikiTitle": "Hirondelle de fenêtre",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Delichon+urbicum",
   "famille": "Hirundinidés",
   "categorie": "Oiseau",
   "groupe": "Insectivores aériens",
   "poids": "15–21 g",
   "envergure": "26–29 cm",
   "tailleRelative": "Petite hirondelle compacte",
   "statutProtection": "Strictement protégée (oiseaux ET nids) — dérogation préfectorale requise pour toute intervention",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": true,
   "frequenceLFKJ": "Saisonnière",
   "vigilanceGlobale": "Forte",
   "presenceSaisonniere": "Printemps–automne (mars à octobre), passages en avril–mai et de mi-août à mi-octobre",
   "calendrierMois": [
    0,
    0,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    1,
    0,
    0
   ],
   "moisVigilanceTexte": "Pic d'août à septembre. Créneau sensible : 8 h 30 – 10 h 30.",
   "declencheurs": [
    "fauche",
    "pluie",
    "chaleur_thermiques"
   ],
   "milieuxLFKJ": [
    "en_vol",
    "tarmac",
    "bati_hangars"
   ],
   "couleursCles": [
    "noir",
    "bleu",
    "blanc"
   ],
   "reperesVisuels": "Dessus noir à reflets bleus, croupion blanc pur très visible en vol, dessous entièrement blanc. Queue courte, peu fourchue et sans filets. Vol plus plané et plus lent que l'Hirondelle rustique.",
   "confusions": "Hirondelle de cheminée (rustique) : gorge rouge, longs filets. Hirondelle rousseline : croupion roussâtre. Hirondelle de rochers : brun-gris, sans croupion blanc. Martinet noir : tout sombre, ailes en faux.",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu (le STAC ne cite que la pyrotechnie, aux résultats aléatoires).",
   "alimentation": "100 % insectes volants : surtout mouches, moucherons et pucerons.",
   "besoinsVitaux": "Nuées d'insectes volants, boue humide pour bâtir le nid, avant-toits pour la colonie ; chasse volontiers près des zones humides.",
   "cadreDeVie": "Villes et villages, en colonies ; sur plateforme : au-dessus de la piste et des prairies, parfois posée sur la piste. Colonie connue à côté de la tour de contrôle (bâtiment des Moyens Généraux).",
   "reproduction": "Nid de boue fermé, avec une petite entrée en haut, collé sous un avant-toit. Colonies d'avril à fin septembre ; en Corse, pontes surtout en mai, puis fin juin pour environ un nid sur deux.",
   "habitudes": "Grégaire, chasse à la hauteur des insectes : au ras du sol par temps froid ou pluvieux et pendant la fauche. À LFKJ en août : très agitée autour de la piste entre 8 h 30 et 10 h 30.",
   "predateurs": [
    "Faucon hobereau",
    "Épervier d'Europe",
    "Faucon crécerelle"
   ],
   "proies": [
    "Insectes volants",
    "Mouches et moucherons",
    "Pucerons"
   ],
   "cohabitationReflexe": "Surveillance renforcée de 8 h à 10 h 30 en août–septembre ; agir sur les insectes (eau stagnante, fauche), jamais sur les nids.",
   "cohabitationPrevention": "Supprimer flaques et eaux stagnantes près de la piste, où se développent les moucherons. Faucher hors pics de trafic et hors du créneau 8 h 30 – 10 h 30. Ne toucher à aucun nid, même artificiel, sans dérogation préfectorale.",
   "cohabitationAction": "Pyrotechnie seulement, au résultat aléatoire : elles reviennent tant que les insectes sont là. Miser sur la présence au bon créneau (destruction interdite).",
   "secteursAssocies": [
    "S03"
   ],
   "notesTerrain": "Hypothèse à vérifier : le bitume chauffe le matin et fait lever les insectes.\nColonie à côté de la tour : 86 nids comptés en 2020 (55 occupés au printemps). Travaux prévus en 2021–2022, avec 100 nids artificiels en compensation (note DGAC du 2 mars 2021). Occupation actuelle à vérifier.",
   "aCompleter": false
  },
  {
   "id": "sp-25-martinet-noir",
   "nom": "Martinet noir",
   "nomScientifique": "Apus apus",
   "wikiTitle": "Martinet noir",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Apus+apus",
   "famille": "Apodidés",
   "categorie": "Oiseau",
   "groupe": "Insectivores aériens",
   "poids": "35–48 g",
   "envergure": "39–44 cm",
   "tailleRelative": "Petit oiseau en faux",
   "statutProtection": "Strictement protégée (oiseaux ET sites de nidification)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Saisonnière",
   "vigilanceGlobale": "Faible",
   "presenceSaisonniere": "Printemps–été (avril à août/septembre)",
   "calendrierMois": [
    0,
    0,
    0,
    2,
    2,
    2,
    3,
    2,
    1,
    0,
    0,
    0
   ],
   "moisVigilanceTexte": "Vigilance faible (uniquement en vol), accrue lors des passages bas par temps pluvieux ou lors de la fauche.",
   "declencheurs": [
    "pluie",
    "fauche"
   ],
   "milieuxLFKJ": [
    "en_vol",
    "bati_hangars"
   ],
   "couleursCles": [
    "noir",
    "brun"
   ],
   "reperesVisuels": "Entièrement brun-noir (petite gorge claire), longues ailes étroites courbées en faux, cris stridents en carrousels aériens. Ne se pose JAMAIS au sol ni sur les fils.",
   "confusions": "Martinet à ventre blanc (Tachymarptis melba : plus grand, ventre blanc très net, fréquent en Corse) ; Hirondelles (se posent au sol/fils, vol plus souple).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "100 % insectes volants capturés exclusivement en vol.",
   "besoinsVitaux": "Cavités élevées sous toitures/bardages (sans rebord encombré pour plonger au départ) et plancton aérien.",
   "cadreDeVie": "Espace aérien et bâtiments hauts ; sur plateforme : survols rapides au-dessus des pistes et prairies, fentes de toitures.",
   "reproduction": "Niche en colonies dans les anfractuosités de bâtiments ou falaises de mai à juillet.",
   "habitudes": "Vit quasi exclusivement en vol (dort même en l'air) ; descend près du sol lorsque la pluie ou la fauche concentre les insectes bas.",
   "predateurs": [
    "Faucon hobereau",
    "Faucon pèlerin",
    "Épervier d'Europe"
   ],
   "proies": [
    "Insectes volants"
   ],
   "cohabitationReflexe": "Ne se pose jamais au sol ; préserver les cavités de nidification hors zones sensibles et faucher hors pics de trafic.",
   "cohabitationPrevention": "Vérifier l'absence de colonies avant travaux sur toitures/bardages ; programmer la fauche aux créneaux de moindre trafic.",
   "cohabitationAction": "Moyens au sol peu efficaces sur des oiseaux en vol rapide ; vigilance passive lors des épisodes pluvieux ou de fauche (destruction interdite).",
   "secteursAssocies": [
    "S03",
    "S06",
    "S07",
    "S08"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-26-effraie-des-clochers",
   "nom": "Effraie des clochers",
   "nomScientifique": "Tyto alba",
   "wikiTitle": "Effraie des clochers",
   "xenoCantoUrl": "https://xeno-canto.org/explore?query=Tyto+alba",
   "famille": "Tytonidés",
   "categorie": "Oiseau",
   "groupe": "Rapaces nocturnes",
   "poids": "280–350 g",
   "envergure": "90 cm",
   "tailleRelative": "Pigeon ample",
   "statutProtection": "Protégée",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Modérée",
   "presenceSaisonniere": "Sédentaire toute l'année (activité crépusculaire et nocturne)",
   "calendrierMois": [
    2,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    2,
    2
   ],
   "moisVigilanceTexte": "Vigilance crépusculaire et nocturne toute l'année ; pic été–automne à l'émancipation des jeunes le long des pistes.",
   "declencheurs": [
    "nuit",
    "aube_crepuscule",
    "fauche"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "prairie_haute",
    "bati_hangars",
    "en_vol"
   ],
   "couleursCles": [
    "blanc",
    "beige",
    "roux"
   ],
   "reperesVisuels": "Silhouette très blanche et dorée dans les phares, masque facial en forme de cœur, vol silencieux, lent et flottant au ras des accotements. Cri chuintant rauque.",
   "confusions": "Chevêche d'Athéna (beaucoup plus petite, trapue, brune mouchetée, souvent visible de jour).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non connu.",
   "alimentation": "Petits rongeurs (mulots, souris, musaraignes, rats) et gros insectes.",
   "besoinsVitaux": "Cavités obscures (vieux hangars, bâtiments agricoles voisins) pour le repos diurne et postes d'affût nocturne.",
   "cadreDeVie": "Plaines et bâti rural ; sur plateforme : accotements de piste, prairies, balises, hangars.",
   "reproduction": "Niche en bâtiment ou cavité de mars à septembre.",
   "habitudes": "Nocturne ; chasse bas le long des pistes et peut être éblouie ou figée par les phares d'avions ou véhicules.",
   "predateurs": [
    "Autour des palombes",
    "Chat errant (jeunes)",
    "Renard roux (jeunes)"
   ],
   "proies": [
    "Mulots et souris",
    "Musaraignes",
    "Moineau cisalpin",
    "Pipistrelle de Kuhl"
   ],
   "cohabitationReflexe": "Limiter les tas de foin/rongeurs près des pistes et éloigner en douceur de nuit (véhicule/laser/pyrotechnie).",
   "cohabitationPrevention": "Ne pas stocker de foin ou déchets attirant les rongeurs en bord de piste, poser des anti-perchoirs sur balises sensibles, sécuriser les accès aux hangars actifs.",
   "cohabitationAction": "Éloignement doux au véhicule, laser ou pyrotechnie ponctuelle la nuit (espèce protégée, auxiliaire précieux contre les rongeurs).",
   "secteursAssocies": [
    "S03",
    "S05",
    "S07",
    "S08"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-27-sanglier",
   "nom": "Sanglier",
   "nomScientifique": "Sus scrofa",
   "wikiTitle": "Sanglier",
   "xenoCantoUrl": "",
   "famille": "Suidés",
   "categorie": "Mammifère",
   "groupe": "Mammifères terrestres",
   "poids": "30–90 kg (Corse)",
   "envergure": "—",
   "tailleRelative": "Grand mammifère massif",
   "statutProtection": "Gibier / régulable sous cadre préfectoral",
   "protegee": false,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Critique si intrusion",
   "presenceSaisonniere": "Présent aux abords toute l'année (pics automne–hiver)",
   "calendrierMois": [
    3,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance critique en cas d'intrusion ; pics en automne–hiver et par nuits humides (sol meuble propice au fouissage).",
   "declencheurs": [
    "nuit",
    "aube_crepuscule",
    "pluie"
   ],
   "milieuxLFKJ": [
    "clotures_maquis",
    "prairie_haute",
    "eau_fosses"
   ],
   "couleursCles": [
    "noir",
    "brun",
    "gris"
   ],
   "reperesVisuels": "Corps massif sombre, groin fouisseur. Indices typiques : empreintes à 4 doigts (avec gardes), coulées sous grillages et vermillières (terre retournée dans l'herbe).",
   "confusions": "Porcs en divagation aux abords de la plaine (à signaler pour capture/propriétaire).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non applicable.",
   "alimentation": "Omnivore fouisseur : vers de terre, racines, bulbes, glands, insectes.",
   "besoinsVitaux": "Eau/souilles boueuses et couverts denses (friches non fauchées, ronciers, maquis) pour la remise diurne.",
   "cadreDeVie": "Maquis et plaines humides ; sur plateforme : clôtures périphériques (points bas, buses de fossés), prairies humides, friches.",
   "reproduction": "Naissances surtout au printemps (marcassins rayés) ; déplacements en compagnies (laies + jeunes) ou mâles solitaires.",
   "habitudes": "Crépusculaire et nocturne ; force très facilement un grillage non enterré ou mal tendu.",
   "predateurs": [
    "Aucun prédateur naturel en Corse (hors régulation humaine)"
   ],
   "proies": [
    "Vers et racines",
    "Nids au sol (Busard des roseaux)"
   ],
   "cohabitationReflexe": "Priorité #1 = intégrité de la clôture enterrée + fauche des friches au moins tous les 2 ans.",
   "cohabitationPrevention": "Inspecter régulièrement les bas de clôtures (bavette enterrée/retour au sol) et grilles de buses de fossés ; faucher les zones refuges au moins tous les 2 ans pour éviter l'installation durable de gîtes.",
   "cohabitationAction": "En cas d'intrusion : alerte immédiate tour, sécurisation piste, éloignement encadré ou procédure de prélèvement sous accord préfectoral.",
   "secteursAssocies": [
    "S02",
    "S08",
    "S09",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-28-renard-roux",
   "nom": "Renard roux",
   "nomScientifique": "Vulpes vulpes",
   "wikiTitle": "Renard roux",
   "xenoCantoUrl": "",
   "famille": "Canidés",
   "categorie": "Mammifère",
   "groupe": "Mammifères terrestres",
   "poids": "5–7 kg",
   "envergure": "—",
   "tailleRelative": "Chien moyen fin",
   "statutProtection": "Chassable / régulable sous cadre préfectoral",
   "protegee": false,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Modérée",
   "presenceSaisonniere": "Présent toute l'année (J–D)",
   "calendrierMois": [
    3,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance crépusculaire et nocturne ; pics en automne–hiver (dispersion des jeunes) et après les fauches.",
   "declencheurs": [
    "nuit",
    "aube_crepuscule",
    "fauche"
   ],
   "milieuxLFKJ": [
    "prairie_haute",
    "clotures_maquis",
    "tarmac",
    "eau_fosses"
   ],
   "couleursCles": [
    "roux",
    "gris",
    "blanc"
   ],
   "reperesVisuels": "Pelage roux-gris, grande queue touffue souvent terminée de blanc, oreilles triangulaires noires derrière. Yeux très réfléchissants dans les phares.",
   "confusions": "Chien errant de petite/moyenne taille (allure et queue différentes).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non applicable.",
   "alimentation": "Opportuniste : campagnols, mulots, lapins, insectes, fruits (figues), charognes, déchets.",
   "besoinsVitaux": "Talus ou maquis pour le terrier, passages sous clôtures/portails et prairies à rongeurs.",
   "cadreDeVie": "Maquis, friches et lisières ; sur plateforme : prairies hautes, bordures de piste la nuit, zones refuges, clôtures/portails, fossés.",
   "reproduction": "Mise bas au printemps dans un terrier en talus ou maquis voisin.",
   "habitudes": "Solitaire, curieux et discret ; creuse volontiers sous un grillage non enterré et traverse les pistes de nuit.",
   "predateurs": [
    "Aucun prédateur naturel adulte en Corse"
   ],
   "proies": [
    "Campagnols et mulots",
    "Lapin de garenne",
    "Lièvre corse",
    "Bruant proyer",
    "Vanneau huppé",
    "Mouette rieuse",
    "Goéland leucophée (poussins)"
   ],
   "cohabitationReflexe": "Vérifier les bas de clôtures et sous-portails ; retirer déchets et cadavres ; contrôler l'embroussaillement.",
   "cohabitationPrevention": "Contrôle des passages sous portails et bas de clôtures, élimination rapide des déchets/cadavres et entretien périodique des friches.",
   "cohabitationAction": "En cas de présence intra-muros près des pistes : effarouchement au véhicule/pyrotechnie, ou capture/régulation sous cadre préfectoral.",
   "secteursAssocies": [
    "S03",
    "S08",
    "S09",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-29-lievre-corse",
   "nom": "Lièvre corse",
   "nomScientifique": "Lepus corsicanus",
   "wikiTitle": "Lièvre corse",
   "xenoCantoUrl": "",
   "famille": "Léporidés",
   "categorie": "Mammifère",
   "groupe": "Mammifères terrestres",
   "poids": "2–2,5 kg",
   "envergure": "—",
   "tailleRelative": "Grand lapin élancé",
   "statutProtection": "Espèce patrimoniale endémique / Vulnérable (gestion très encadrée en Corse)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Ponctuelle",
   "vigilanceGlobale": "Modérée",
   "presenceSaisonniere": "Présent toute l'année (pics printemps–été avec jeunes)",
   "calendrierMois": [
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    2,
    2,
    2,
    2,
    2
   ],
   "moisVigilanceTexte": "Vigilance aube, crépuscule et nuit ; risque direct de traversée + risque indirect (attire rapaces et renards).",
   "declencheurs": [
    "nuit",
    "aube_crepuscule",
    "fauche"
   ],
   "milieuxLFKJ": [
    "prairie_haute",
    "herbe_rase",
    "clotures_maquis"
   ],
   "couleursCles": [
    "brun",
    "roux",
    "blanc"
   ],
   "reperesVisuels": "Plus grand et élancé que le lapin, longues pattes arrière, très longues oreilles à bout noir, dessus de la queue noir. Ne creuse pas de terrier (gîte à même le sol).",
   "confusions": "Lapin de garenne (plus petit, oreilles plus courtes, queue en pompon blanc, vit en terriers et colonies).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non applicable.",
   "alimentation": "Herbivore : graminées, herbes sauvages, jeunes pousses et plantes du maquis bas.",
   "besoinsVitaux": "Couverts herbacés ou buissonnants pour se gîter au sol le jour et prairies ouvertes la nuit.",
   "cadreDeVie": "Maquis clairs et prairies corses ; sur plateforme : zones refuges, prairies périphériques, talus de clôture.",
   "reproduction": "Naissances surtout au printemps–été (levrauts au sol dans l'herbe).",
   "habitudes": "Crépusculaire et nocturne ; reste figé dans les phares avant de détaler brusquement en traversant la piste.",
   "predateurs": [
    "Renard roux",
    "Chien errant",
    "Chat errant",
    "Buse variable",
    "Milan royal"
   ],
   "proies": [
    "Graminées et pousses"
   ],
   "cohabitationReflexe": "Toujours le distinguer du Lapin (enjeu patrimonial corse) ; clôtures serrées en bas et fauche centrifuge.",
   "cohabitationPrevention": "Clôtures à mailles serrées en partie basse pour empêcher les intrusions, fauche centrifuge (du centre vers l'extérieur) pour faire fuir sans blesser.",
   "cohabitationAction": "Éloignement doux vers l'extérieur des axes ; jamais de destruction sans cadre réglementaire strict spécifique.",
   "secteursAssocies": [
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-30-lapin-de-garenne",
   "nom": "Lapin de garenne",
   "nomScientifique": "Oryctolagus cuniculus",
   "wikiTitle": "Lapin de garenne",
   "xenoCantoUrl": "",
   "famille": "Léporidés",
   "categorie": "Mammifère",
   "groupe": "Mammifères terrestres",
   "poids": "1,2–1,8 kg",
   "envergure": "—",
   "tailleRelative": "Petit mammifère rond",
   "statutProtection": "Gibier (gestion encadrée / dérogation selon cadre local)",
   "protegee": false,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Modérée",
   "presenceSaisonniere": "Présent toute l'année (pics printemps–été)",
   "calendrierMois": [
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    2,
    2,
    2,
    2,
    2
   ],
   "moisVigilanceTexte": "Vigilance aube, crépuscule et nuit ; risque indirect majeur car ses colonies attirent rapaces et renards près des pistes.",
   "declencheurs": [
    "nuit",
    "aube_crepuscule",
    "fauche"
   ],
   "milieuxLFKJ": [
    "herbe_rase",
    "prairie_haute",
    "clotures_maquis"
   ],
   "couleursCles": [
    "gris",
    "brun",
    "blanc"
   ],
   "reperesVisuels": "Plus petit et compact que le lièvre, oreilles plus courtes sans bout noir marqué, dessous de la queue blanc très visible en fuite. Vit en colonies et creuse des terriers.",
   "confusions": "Lièvre corse (plus grand, très longues oreilles à pointe noire, espèce patrimoniale à ne pas confondre).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non applicable.",
   "alimentation": "Herbivore : graminées tendres, trèfles, jeunes pousses.",
   "besoinsVitaux": "Sols meubles et talus/ronciers pour creuser ses terriers (garennes), bordures herbeuses rases.",
   "cadreDeVie": "Talus, lisières et pelouses ; sur plateforme : bandes enherbées, talus, bordures de clôtures et ronciers.",
   "reproduction": "Reproduction rapide au printemps–été dans des terriers souterrains.",
   "habitudes": "Grégaire autour de ses terriers, actif à l'aube, au crépuscule et la nuit ; crée des galeries sous les clôtures qui servent ensuite aux renards.",
   "predateurs": [
    "Renard roux",
    "Chien errant",
    "Chat errant",
    "Buse variable",
    "Milan royal"
   ],
   "proies": [
    "Graminées et trèfles"
   ],
   "cohabitationReflexe": "Surveiller les terriers en bordure et sous clôture ; toujours distinguer du Lièvre corse avant toute action.",
   "cohabitationPrevention": "Clôtures enterrées à mailles fines, suppression des ronciers et rebouchage des terriers situés près des axes ou sous les grillages.",
   "cohabitationAction": "Éloignement / capture ou gestion encadrée selon le programme de la plateforme (vérifier formellement l'espèce).",
   "secteursAssocies": [
    "S03",
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-31-chien-errant",
   "nom": "Chien errant / divagant",
   "nomScientifique": "Canis lupus familiaris",
   "wikiTitle": "Chien",
   "xenoCantoUrl": "",
   "famille": "Canidés",
   "categorie": "Mammifère",
   "groupe": "Animaux domestiques",
   "poids": "5–35 kg",
   "envergure": "—",
   "tailleRelative": "Chien",
   "statutProtection": "Animal domestique — capture douce / fourrière / lecture puce obligatoire (jamais de destruction)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Ponctuelle",
   "vigilanceGlobale": "Critique si intrusion",
   "presenceSaisonniere": "Ponctuel toute l'année (pics période de chasse automne–hiver et été)",
   "calendrierMois": [
    3,
    2,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    3,
    3
   ],
   "moisVigilanceTexte": "Vigilance critique à toute heure en cas d'intrusion : danger direct de collision et comportement imprévisible.",
   "declencheurs": [
    "aube_crepuscule",
    "nuit"
   ],
   "milieuxLFKJ": [
    "tarmac",
    "clotures_maquis",
    "bati_hangars"
   ],
   "couleursCles": [
    "brun",
    "noir",
    "blanc",
    "roux"
   ],
   "reperesVisuels": "Chien de chasse (souvent muni d'un collier ou grelot) suivant une piste de gibier, ou chien de riverain passé par un portail ou une brèche.",
   "confusions": "Renard roux à grande distance de nuit.",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non applicable.",
   "alimentation": "Attiré par une piste de gibier (sanglier, lièvre, lapin), des déchets ou un accès laissé ouvert.",
   "besoinsVitaux": "Aucun sur plateforme — entrée accidentelle ou poursuite de gibier.",
   "cadreDeVie": "Accès véhicules/portails, brèches de clôtures, abords aérogare, aviation générale, pistes.",
   "reproduction": "Non applicable sur plateforme.",
   "habitudes": "Un chien de chasse sur une voie ignore totalement le bruit et la trajectoire des avions.",
   "predateurs": [
    "Aucun"
   ],
   "proies": [
    "Lièvre corse",
    "Lapin de garenne"
   ],
   "cohabitationReflexe": "Alerte tour immédiate si airside ; procédure de capture douce et identification propriétaire (fourrière).",
   "cohabitationPrevention": "Contrôle strict de la fermeture des portails véhicules, inspection des bas de clôtures et réparation immédiate des brèches.",
   "cohabitationAction": "Informer la tour, sécuriser la zone piste et mettre en œuvre la capture douce (laisse/cage-trappe, lecture de puce / fourrière) — destruction proscrite.",
   "secteursAssocies": [
    "S03",
    "S04",
    "S06",
    "S07",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-32-chat-errant",
   "nom": "Chat errant / haret",
   "nomScientifique": "Felis catus",
   "wikiTitle": "Chat domestique",
   "xenoCantoUrl": "",
   "famille": "Félidés",
   "categorie": "Mammifère",
   "groupe": "Animaux domestiques",
   "poids": "3–5 kg",
   "envergure": "—",
   "tailleRelative": "Chat",
   "statutProtection": "Animal domestique — capture douce / fourrière / identification obligatoire (jamais de destruction)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Ponctuelle",
   "vigilanceGlobale": "Modérée",
   "presenceSaisonniere": "Présent toute l'année (surtout crépusculaire et nocturne)",
   "calendrierMois": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2
   ],
   "moisVigilanceTexte": "Vigilance surtout crépusculaire et nocturne près des hangars et bordures ; forte pression de prédation sur les petits passereaux.",
   "declencheurs": [
    "nuit",
    "aube_crepuscule"
   ],
   "milieuxLFKJ": [
    "bati_hangars",
    "clotures_maquis",
    "prairie_haute"
   ],
   "couleursCles": [
    "noir",
    "gris",
    "roux",
    "blanc"
   ],
   "reperesVisuels": "Chat domestique ou haret chassant à l'affût près des hangars, parkings et lisières de clôtures ; franchit aisément les grillages.",
   "confusions": "Aucune réelle sur la plateforme.",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non applicable.",
   "alimentation": "Rongeurs, petits passereaux, lézards, nichées et points de nourrissage humains.",
   "besoinsVitaux": "Abris dans les hangars/locaux techniques et points de nourrissage ou proies faciles.",
   "cadreDeVie": "Zones bâties et bordures ; sur plateforme : aviation générale, hangars, aérogare, clôtures et friches.",
   "reproduction": "Forte prolificité en absence de stérilisation.",
   "habitudes": "Discret, actif au crépuscule et la nuit ; prédateur majeur de la petite faune protégée (passereaux, reptiles, chauves-souris aux gîtes).",
   "predateurs": [
    "Aucun sur la plateforme"
   ],
   "proies": [
    "Chardonneret élégant",
    "Moineau cisalpin",
    "Bruant proyer",
    "Tarier pâtre",
    "Fauvette mélanocéphale",
    "Bouscarle de Cetti",
    "Cisticole des joncs",
    "Tourterelle turque",
    "Pigeon domestique (biset)",
    "Hirondelle de cheminée (rustique)",
    "Pipistrelle de Kuhl",
    "Lapin de garenne",
    "Lièvre corse"
   ],
   "cohabitationReflexe": "Interdiction stricte du nourrissage sur site et capture douce (cage-trappe / fourrière / identification).",
   "cohabitationPrevention": "Sensibiliser le personnel contre tout nourrissage sur la plateforme, fermer les poubelles et sécuriser les accès aux hangars.",
   "cohabitationAction": "Capture douce par cage-trappe et remise aux services compétents / fourrière pour lecture de puce (jamais de destruction).",
   "secteursAssocies": [
    "S06",
    "S07",
    "S08",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  },
  {
   "id": "sp-33-pipistrelle-de-kuhl",
   "nom": "Pipistrelle de Kuhl (et Chiroptères)",
   "nomScientifique": "Pipistrellus kuhlii",
   "wikiTitle": "Pipistrelle de Kuhl",
   "xenoCantoUrl": "",
   "famille": "Vespertilionidés",
   "categorie": "Chiroptère",
   "groupe": "Chiroptères",
   "poids": "5–10 g",
   "envergure": "22 cm",
   "tailleRelative": "Très petit mammifère volant",
   "statutProtection": "Strictement protégée en France (toutes chauves-souris ET gîtes)",
   "protegee": true,
   "aeroBiodiversite": false,
   "historiqueImpactLFKJ": false,
   "frequenceLFKJ": "Fréquente",
   "vigilanceGlobale": "Faible",
   "presenceSaisonniere": "Active mars–novembre (activité réduite en hiver doux corse)",
   "calendrierMois": [
    1,
    1,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    1,
    1
   ],
   "moisVigilanceTexte": "Vigilance aérienne très faible (écholocation très précise, masse infime) ; fort enjeu réglementaire et biodiversité de nuit.",
   "declencheurs": [
    "nuit",
    "aube_crepuscule"
   ],
   "milieuxLFKJ": [
    "en_vol",
    "bati_hangars",
    "eau_fosses",
    "clotures_maquis"
   ],
   "couleursCles": [
    "brun",
    "noir"
   ],
   "reperesVisuels": "Vol nocturne rapide, saccadé et acrobatique autour des éclairages et prairies dès le crépuscule. La Pipistrelle de Kuhl (très commune sur le littoral corse) possède une fine bordure blanche à l'arrière de l'aile.",
   "confusions": "Autres pipistrelles ou petits chiroptères nocturnes (identification fine par détecteur d'ultrasons).",
   "criDeDetresse": false,
   "criDeDetresseDetail": "Non applicable (ultrasons).",
   "alimentation": "100 % insectivore nocturne : moustiques, papillons de nuit, coléoptères.",
   "besoinsVitaux": "Gîtes en fissures de bâtiments/volets ou arbres creux, points d'eau, haies (corridors de chasse) ; attirée par les lampadaires blancs/UV qui concentrent les insectes.",
   "cadreDeVie": "Littoral et zones périurbaines ; sur plateforme : éclairages de parkings/hangars, fossés, lisières arborées, fissures de vieux bâtiments.",
   "reproduction": "Colonies de mise bas dans des fissures ou cavités de mai à juillet (un seul jeune par an).",
   "habitudes": "Active du crépuscule à l'aube ; torpeur hivernale entrecoupée de sorties par nuits douces en Corse.",
   "predateurs": [
    "Effraie des clochers",
    "Chat errant (sorties de gîtes)",
    "Faucon crécerelle (crépuscule)"
   ],
   "proies": [
    "Moustiques",
    "Papillons de nuit",
    "Insectes nocturnes"
   ],
   "cohabitationReflexe": "Limiter les éclairages blancs/UV vers les pistes et vérifier l'absence de gîtes avant travaux sur hangars.",
   "cohabitationPrevention": "Privilégier des éclairages dirigés vers le sol en teinte chaude/ambrée (attirent bien moins les insectes), vérifier l'absence de gîtes avant travaux sur vieux bâtiments ou abattages d'arbres.",
   "cohabitationAction": "Aucune intervention d'effarouchement nécessaire (espèces toutes strictement protégées).",
   "secteursAssocies": [
    "S06",
    "S07",
    "S09",
    "S10"
   ],
   "notesTerrain": "",
   "aCompleter": false
  }
 ],
 "sectors": [
  {
   "id": "S01",
   "nom": "Seuil 02 / Côté mer (Ricanto)",
   "nomAlternatif": "",
   "milieu": "Bande de piste / Littoral"
  },
  {
   "id": "S02",
   "nom": "Seuil 20 / Côté Gravona",
   "nomAlternatif": "",
   "milieu": "Bande de piste / Vallée"
  },
  {
   "id": "S03",
   "nom": "Bande de piste & balisage",
   "nomAlternatif": "",
   "milieu": "Herbe rase / Balisage"
  },
  {
   "id": "S04",
   "nom": "Taxiways & bretelles",
   "nomAlternatif": "",
   "milieu": "Aire de mouvement / Accotements"
  },
  {
   "id": "S05",
   "nom": "Zones instruments (Localizer / VOR-DME / Météo)",
   "nomAlternatif": "",
   "milieu": "Prairie entretenue / Radionavigation"
  },
  {
   "id": "S06",
   "nom": "Parking commercial & Aérogare",
   "nomAlternatif": "",
   "milieu": "Zone bâtie / Tarmac"
  },
  {
   "id": "S07",
   "nom": "Aviation générale / Hangars / Aéroclub",
   "nomAlternatif": "",
   "milieu": "Hangars / Bâtiments"
  },
  {
   "id": "S08",
   "nom": "Prairies périphériques & zones refuges",
   "nomAlternatif": "",
   "milieu": "Herbes hautes / Friches"
  },
  {
   "id": "S09",
   "nom": "Fossés de drainage & points d'eau",
   "nomAlternatif": "",
   "milieu": "Zone humide"
  },
  {
   "id": "S10",
   "nom": "Clôture périphérique & accès",
   "nomAlternatif": "",
   "milieu": "Clôture / Lisière maquis"
  }
 ],
 "observations": []
};
