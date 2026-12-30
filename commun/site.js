/* ==========================================================================
   LMJ Hormesis Gaming — Configuration facile, catalogue évolutif & bilingue FR/EN
   Aucun cookie, aucun pistage externe.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. PRÉSENTATION DU STUDIO (à modifier quand tu veux)
   Tu pourras ajouter ici une phrase sur Hormesis, LMJ ou toi plus tard.
   -------------------------------------------------------------------------- */
const STUDIO_CONFIG = {
  email: "lmj.hormesis@gmail.com",
  bio: {
    fr: "LMJ Hormesis Gaming est un studio indépendant de jeux pour téléphone. Son premier jeu, Mosalia, est un puzzle de blocs où chaque ligne effacée dévoile une image. On y joue à son rythme, sans chrono et sans connexion. Les achats prévus changent l’apparence du jeu ou retirent les pubs : aucun ne rend plus fort.",
    en: "LMJ Hormesis Gaming is an independent mobile game studio. Its first game, Mosalia, is a block puzzle where every cleared line uncovers part of a hidden picture. Play at your own pace, with no timer and no internet connection required. Planned purchases only change the look of the game or remove ads: nothing makes you stronger."
  }
};

/* --------------------------------------------------------------------------
   2. RÉGLAGES DE MOSALIA (pour passer facilement du test fermé à Google Play)
   - phase : "test_ferme" maintenant, puis "google_play" à la sortie publique.
   - lienInscriptionTest : colle ici le lien Google Play dès que le test ouvre
     (sinon le bouton ouvre un e-mail pré-rempli vers lmj.hormesis@gmail.com).
   - videoApercu : colle "images/apercu.mp4" (ou .webm) quand la boucle 6-8 s
     est prête, et le cadre principal l'affichera automatiquement.
   -------------------------------------------------------------------------- */
const MOSALIA_CONFIG = {
  phase: "test_ferme",
  lienInscriptionTest: "",
  lienGooglePlay: "https://play.google.com/store/apps/details?id=fr.lmjhormesis.mosalia",
  lienNavigateurDepuisMosalia: "jouer/",
  videoApercu: ""
};

/* --------------------------------------------------------------------------
   3. CATALOGUE DES JEUX (pour ajouter un 2e jeu plus tard, duplique le bloc)
   Dès qu'il y a 2 jeux dans ce tableau, la page d'accueil passe toute seule
   en grille multi-jeux.
   -------------------------------------------------------------------------- */
const CATALOGUE_JEUX = [
  {
    id: "mosalia",
    nom: "Mosalia",
    page: "mosalia/",
    jouer: "mosalia/jouer/",
    image: "mosalia/images/banniere.webp",
    alt: {
      fr: "Bannière de Mosalia : rosace, nom du jeu et grille de puzzle révélant un chien",
      en: "Mosalia banner: stained-glass rosette, game title, and puzzle board revealing a dog"
    },
    statut: {
      fr: "Test fermé · Android",
      en: "Closed test · Android"
    },
    accroche: {
      fr: "Pose les pièces, efface les lignes et dévoile l’image cachée dessous.",
      en: "Fit the pieces, clear the lines and uncover the picture hidden below."
    },
    pastilles: {
      fr: ["Puzzle de blocs", "Sans chrono", "Hors connexion", "Zéro pay-to-win"],
      en: ["Block puzzle", "No timer", "Offline", "Zero pay-to-win"]
    },
    ctaPrincipal: {
      fr: "Découvrir Mosalia",
      en: "Explore Mosalia"
    },
    ctaSecondaire: {
      fr: "Essayer dans le navigateur",
      en: "Try in your browser"
    }
  }
  /*
  // EXEMPLE POUR AJOUTER UN JEU PLUS TARD (retire les balises /* et * /):
  ,{
    id: "mon-prochain-jeu",
    nom: "Nom du jeu",
    page: "mon-prochain-jeu/",
    jouer: "", // Laisse vide s'il n'y a pas de version navigateur
    image: "mon-prochain-jeu/images/banniere.webp",
    alt: {
      fr: "Visuel du jeu",
      en: "Game artwork"
    },
    statut: {
      fr: "En préparation",
      en: "In development"
    },
    accroche: {
      fr: "Description courte en une phrase.",
      en: "Short one-sentence description."
    },
    pastilles: {
      fr: ["Genre", "Solo"],
      en: ["Genre", "Single-player"]
    },
    ctaPrincipal: {
      fr: "Voir le jeu",
      en: "View game"
    },
    ctaSecondaire: {
      fr: "Essayer dans le navigateur",
      en: "Try in your browser"
    }
  }
  */
];

/* --------------------------------------------------------------------------
   4. DICTIONNAIRE BILINGUE FR / EN
   -------------------------------------------------------------------------- */
const TEXTES = {
  fr: {
    skip: "Aller au contenu principal",
    nav_home: "Accueil",
    nav_mosalia: "Mosalia",
    footer_privacy: "Confidentialité",
    footer_legal_note: "Mentions légales à venir",
    copy_email: "Copier lmj.hormesis@gmail.com",
    copied_email: "Adresse copiée",

    /* Accueil studio */
    studio_meta_title: "LMJ Hormesis Gaming — Studio indépendant de jeux mobile",
    studio_meta_desc: "Studio indépendant de jeux mobile pensés pour jouer à son rythme, hors connexion et sans pay-to-win. Premier jeu : Mosalia.",
    studio_eyebrow: "Studio indépendant · Jeux mobile",
    studio_h1: "Des jeux pensés pour jouer à ton rythme",
    studio_catalogue_eyebrow_one: "Premier jeu",
    studio_catalogue_eyebrow_many: "Nos jeux",
    studio_catalogue_h2_one: "Mosalia : puzzle de blocs sur Android",
    studio_catalogue_h2_many: "Le catalogue du studio",

    /* Page Mosalia */
    mosalia_meta_title: "Mosalia — Puzzle de blocs sur Android · LMJ Hormesis Gaming",
    mosalia_meta_desc: "Pose les pièces, efface les lignes et dévoile l’image cachée dessous. Sans chrono, hors connexion, zéro pay-to-win. Rejoins le test fermé sur Android ou essaie dans le navigateur.",
    mosalia_eyebrow: "Puzzle de blocs · Android · Test fermé",
    mosalia_eyebrow_live: "Puzzle de blocs · Android",
    mosalia_tagline: "Pose les pièces, efface les lignes et dévoile l’image cachée dessous.",
    mosalia_cta_tester: "Devenir testeur (Android)",
    mosalia_cta_playstore: "Télécharger sur Google Play",
    mosalia_cta_browser: "Essayer dans le navigateur",
    mosalia_reassurance: "Android 7.0+ · Gratuit en test fermé · Sans compte · Hors connexion",
    mosalia_reassurance_live: "Android 7.0+ · Sans compte · Hors connexion · Zéro pay-to-win",
    mosalia_mailto_help: "Ouvre un message pré-rempli pour recevoir ton invitation au test fermé sur Google Play.",
    mosalia_optin_help: "Ouvre la page officielle d’inscription au test fermé Google Play.",
    mosalia_zoom_hint: "Agrandir la capture d’écran",
    mosalia_zoom_close: "Fermer l’aperçu",

    /* Étapes */
    steps_eyebrow: "Comment on joue",
    steps_h2: "Un geste simple, une image qui apparaît case après case",
    step1_h3: "Glisse tes pièces sans chrono",
    step1_p: "Trois pièces t’attendent sous une grille de 8 × 8. Pose-les où tu veux : chaque rangée ou colonne pleine s’efface et découvre 8 cases de l’image cachée dessous.",
    step2_h3: "Vise la couleur pure ×4",
    step2_p: "Une ligne d’une seule couleur rapporte 4 fois plus de points, une ligne de deux couleurs 2 fois plus. Enchaîne les lignes pour faire monter le multiplicateur.",
    step3_h3: "Complète ton Atelier",
    step3_p: "Ce qui est découvert le reste, même d’une partie à l’autre. Finis une image pour l’ajouter à ta collection et commencer la suivante (8 animaux dans la première série).",

    /* Variété */
    variety_eyebrow: "À ton rythme, à ton goût",
    variety_h2: "Un défi quotidien et neuf matières d’atelier",
    var1_h3: "Mosaïque du jour",
    var1_p: "Chaque jour, les mêmes pièces pour tout le monde, avec un objectif de 1 500 points.",
    var2_h3: "Neuf décors et quatre fonds animés",
    var2_p: "Terre cuite, quartz rose, kintsugi, marbres antiques, verre de mer, vitrail, azulejos de Lisbonne, or de Byzance et nuit étoilée. Chacun change la matière des pièces, les sons et les effets, jamais les règles. Cinq décors sont inclus ou se débloquent en jouant ; les quatre autres seront proposés en achat facultatif à la sortie.",
    var3_h3: "Pensé pour le confort",
    var3_p: "Quatre paysages animés au rendu de peinture, un réglage daltonien qui ajoute un signe distinct sur chaque couleur, et sept langues intégrées.",

    /* Engagements */
    trust_eyebrow: "Un jeu qui respecte ton temps",
    trust_h2: "Règles claires, zéro pay-to-win",
    trust1_h3: "Pas de chrono, pas de vies à attendre",
    trust1_p: "Une partie dure le temps que tu lui donnes. Tu peux fermer le jeu et reprendre exactement là où tu l’avais laissé.",
    trust2_h3: "Un modèle économique annoncé sans détour",
    trust2_p: "Aujourd’hui en test fermé : gratuit, sans pub et sans achat. À la sortie publique, le jeu restera gratuit avec des pubs et des achats facultatifs (décors ou option sans pub imposée). Rien ne rend plus fort ; les éclats se gagnent uniquement en jouant.",
    trust3_h3: "Pratiques écartées",
    trust3_p: "Aucun compte requis, aucune donnée personnelle recueillie, pas de coffres payants au hasard, pas de faux comptes à rebours et pas de difficulté gonflée pour vendre une aide.",

    /* FAQ */
    faq_eyebrow: "Questions fréquentes",
    faq_h2: "Tout savoir avant de lancer une partie",
    faq1_q: "Faut-il créer un compte ?",
    faq1_a: "Non. Le jeu ne recueille aucune donnée personnelle.",
    faq2_q: "Est-ce difficile à prendre en main ?",
    faq2_a: "Il n’y a qu’un geste, faire glisser une pièce, et un doigt dessiné le montre dès la première partie.",
    faq3_q: "Ma progression est-elle gardée ?",
    faq3_a: "Oui, sur le téléphone, partie en cours comprise. Désinstaller le jeu l’efface du téléphone ; la sauvegarde Android peut en garder une copie.",
    faq4_q: "Faut-il une connexion ?",
    faq4_a: "Non. L’application fonctionne hors connexion et ne fait aucun appel réseau.",
    faq5_q: "Existe-t-il sur iPhone ?",
    faq5_a: "Non, l’application est sur Android seulement (7.0 ou plus récent). Tu peux tout de même essayer le jeu dans un navigateur.",
    faq6_q: "Et si je distingue mal certaines couleurs ?",
    faq6_a: "Un réglage dans le jeu ajoute un signe différent sur chaque couleur.",
    faq7_q: "Dans quelles langues ?",
    faq7_a: "Sept : français, anglais, allemand, espagnol, portugais du Brésil, japonais et chinois traditionnel.",

    /* CTA Final */
    final_eyebrow: "Test fermé Android",
    final_h2: "Envie d’essayer Mosalia avant sa sortie ?",
    final_p: "Mosalia prépare sa publication sur Google Play. Rejoins le test fermé sur Android pour aider à le finaliser, ou lance déjà une partie dans ton navigateur.",
    final_eyebrow_live: "Prêt à jouer",
    final_h2_live: "Prends tout ton temps sur Mosalia",
    final_p_live: "Installe Mosalia sur Android via Google Play ou lance une partie directement dans ton navigateur.",

    /* Mailto pré-rempli */
    mailto_subject: "Mosalia — Inscription au test fermé Android",
    mailto_body: "Bonjour,\n\nJe souhaite rejoindre le test fermé de Mosalia sur Android.\n\nAdresse Google Play (si différente de celle-ci) : \nModèle de téléphone (facultatif) : "
  },

  en: {
    skip: "Skip to main content",
    nav_home: "Home",
    nav_mosalia: "Mosalia",
    footer_privacy: "Privacy Policy",
    footer_legal_note: "Legal notice coming soon",
    copy_email: "Copy lmj.hormesis@gmail.com",
    copied_email: "Address copied",

    /* Studio Home */
    studio_meta_title: "LMJ Hormesis Gaming — Independent Mobile Game Studio",
    studio_meta_desc: "Independent mobile game studio making offline, zero pay-to-win games you can play at your own pace. First game: Mosalia.",
    studio_eyebrow: "Independent studio · Mobile games",
    studio_h1: "Mobile games made to play at your own pace",
    studio_catalogue_eyebrow_one: "First game",
    studio_catalogue_eyebrow_many: "Our games",
    studio_catalogue_h2_one: "Mosalia: Block Puzzle on Android",
    studio_catalogue_h2_many: "Studio catalog",

    /* Mosalia page */
    mosalia_meta_title: "Mosalia — Block Puzzle for Android · LMJ Hormesis Gaming",
    mosalia_meta_desc: "Fit the pieces, clear the lines and uncover the picture hidden below. No timer, offline, zero pay-to-win. Join the Android closed test or try it in your browser.",
    mosalia_eyebrow: "Block puzzle · Android · Closed test",
    mosalia_eyebrow_live: "Block puzzle · Android",
    mosalia_tagline: "Fit the pieces, clear the lines and uncover the picture hidden below.",
    mosalia_cta_tester: "Join Android closed test",
    mosalia_cta_playstore: "Get it on Google Play",
    mosalia_cta_browser: "Try in your browser",
    mosalia_reassurance: "Android 7.0+ · Free during closed test · No account · Offline",
    mosalia_reassurance_live: "Android 7.0+ · No account · Offline · Zero pay-to-win",
    mosalia_mailto_help: "Opens a pre-filled email so you can receive your Google Play closed test invite.",
    mosalia_optin_help: "Opens the official Google Play closed test opt-in page.",
    mosalia_zoom_hint: "Enlarge screenshot",
    mosalia_zoom_close: "Close preview",

    /* Steps */
    steps_eyebrow: "How it plays",
    steps_h2: "One simple gesture, a hidden picture revealed tile by tile",
    step1_h3: "Drag pieces with no timer",
    step1_p: "Three pieces wait below an 8 × 8 board. Drop them anywhere: every full row or column clears and uncovers 8 tiles of the picture underneath.",
    step2_h3: "Aim for pure-color ×4 lines",
    step2_p: "A single-color line scores 4× points, and a two-color line scores 2×. Chain cleared lines to build your multiplier.",
    step3_h3: "Fill your Workshop",
    step3_p: "Every uncovered tile stays revealed across games. Finish a picture to add it to your collection and start the next one (8 animals in the first series).",

    /* Variety */
    variety_eyebrow: "Your pace, your look",
    variety_h2: "A daily puzzle and nine workshop materials",
    var1_h3: "Daily Mosaic",
    var1_p: "Every day, the exact same sequence of pieces for everyone, with a 1,500-point goal.",
    var2_h3: "Nine themes and four animated backdrops",
    var2_p: "Terracotta, rose quartz, kintsugi, antique marble, sea glass, stained glass, Lisbon azulejos, Byzantine gold, and starry night. Each changes materials, sounds, and effects—never the rules. Five themes are included or unlocked by playing; four are planned as optional purchases at launch.",
    var3_h3: "Built for comfort",
    var3_p: "Four painted-style animated backdrops, a color-blind setting that adds a distinct symbol to every color, and seven built-in languages.",

    /* Commitments */
    trust_eyebrow: "A game that respects your time",
    trust_h2: "Clear rules, zero pay-to-win",
    trust1_h3: "No timers, no lives to wait for",
    trust1_p: "Each session lasts as long as you want. Close the app anytime and pick up right where you left off.",
    trust2_h3: "Upfront about how it’s funded",
    trust2_p: "During the closed test: free, with no ads and no purchases. At public release, the game stays free with ads and optional purchases (themes or removing forced ads). Nothing you can buy makes you stronger; shards are only earned by playing.",
    trust3_h3: "What we leave out",
    trust3_p: "No account required, no personal data collected, no random paid loot boxes, no fake countdowns, and no artificial difficulty spikes to sell power-ups.",

    /* FAQ */
    faq_eyebrow: "Frequently asked questions",
    faq_h2: "Quick answers before you play",
    faq1_q: "Do I need to create an account?",
    faq1_a: "No. The game collects no personal data.",
    faq2_q: "Is it easy to pick up?",
    faq2_a: "There is only one gesture—dragging a piece onto the board—and an illustrated hand guides you on your first game.",
    faq3_q: "Is my progress saved?",
    faq3_a: "Yes, locally on your phone, including your current game. Uninstalling removes local data, though Android Backup may keep a copy.",
    faq4_q: "Do I need an internet connection?",
    faq4_a: "No. The app works completely offline and makes no network requests.",
    faq5_q: "Is it available on iPhone?",
    faq5_a: "No, the app is Android only (Android 7.0 or newer). You can still try the game right in your browser.",
    faq6_q: "What if I have trouble telling some colors apart?",
    faq6_a: "A built-in setting adds a different symbol to each color.",
    faq7_q: "Which languages are supported?",
    faq7_a: "Seven: French, English, German, Spanish, Brazilian Portuguese, Japanese, and Traditional Chinese.",

    /* Final CTA */
    final_eyebrow: "Android closed test",
    final_h2: "Want to try Mosalia before launch?",
    final_p: "Mosalia is getting ready for Google Play. Join the Android closed test to help shape the release, or play a session right now in your browser.",
    final_eyebrow_live: "Ready to play",
    final_h2_live: "Take all the time you need in Mosalia",
    final_p_live: "Install Mosalia on Android via Google Play or launch a session directly in your browser.",

    /* Pre-filled Mailto */
    mailto_subject: "Mosalia — Android closed test sign-up",
    mailto_body: "Hello,\n\nI would like to join the Mosalia closed test on Android.\n\nGoogle Play email (if different from this one): \nPhone model (optional): "
  }
};

/* --------------------------------------------------------------------------
   Espaces insécables, posées toutes seules dans les textes ci-dessus : un « ? »,
   un « : » ou un nombre (1 500, 8 × 8) ne se retrouve jamais seul à la ligne.
   -------------------------------------------------------------------------- */
(function () {
  "use strict";
  function typo(texte) {
    return texte
      .replace(/ ([:;?!»×])/g, "\u00a0$1")
      .replace(/([«×]) /g, "$1\u00a0")
      .replace(/(\d) (\d{3})/g, "$1\u00a0$2");
  }
  function passer(objet) {
    Object.keys(objet).forEach(function (cle) {
      if (typeof objet[cle] === "string") objet[cle] = typo(objet[cle]);
      else if (objet[cle] && typeof objet[cle] === "object") passer(objet[cle]);
    });
  }
  passer(TEXTES);
  passer(STUDIO_CONFIG.bio);
  passer(CATALOGUE_JEUX);
})();

/* --------------------------------------------------------------------------
   5. MOTEUR DU SITE (langue sans cookie, catalogue, CTA, copie, zoom)
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    if (urlLang === "fr" || urlLang === "en") {
      return urlLang;
    }
    var navLang = (navigator.language || "fr").toLowerCase();
    return navLang.indexOf("fr") === 0 ? "fr" : "en";
  }

  function buildMailto(lang) {
    var dict = TEXTES[lang];
    return (
      "mailto:" +
      STUDIO_CONFIG.email +
      "?subject=" +
      encodeURIComponent(dict.mailto_subject) +
      "&body=" +
      encodeURIComponent(dict.mailto_body)
    );
  }

  function withLang(url, lang) {
    if (!url || url.indexOf("http") === 0 || url.indexOf("mailto:") === 0) {
      return url;
    }
    var parts = url.split("#");
    var base = parts[0].split("?")[0];
    var hash = parts[1] ? "#" + parts[1] : "";
    if (lang === "en") {
      return base + "?lang=en" + hash;
    }
    return base + hash;
  }

  function renderStudioCatalogue(lang) {
    var container = document.getElementById("catalogue-jeux");
    if (!container) return;

    var isMultiple = CATALOGUE_JEUX.length > 1;
    container.className = "catalogue-liste " + (isMultiple ? "plusieurs-jeux" : "un-jeu");

    var eyebrow = document.getElementById("catalogue-eyebrow");
    var heading = document.getElementById("catalogue-heading");
    if (eyebrow) {
      eyebrow.textContent = isMultiple
        ? TEXTES[lang].studio_catalogue_eyebrow_many
        : TEXTES[lang].studio_catalogue_eyebrow_one;
    }
    if (heading) {
      heading.textContent = isMultiple
        ? TEXTES[lang].studio_catalogue_h2_many
        : TEXTES[lang].studio_catalogue_h2_one;
    }

    container.textContent = "";

    CATALOGUE_JEUX.forEach(function (jeu) {
      var article = document.createElement("article");
      article.className = "carte-jeu";

      var imgLink = document.createElement("a");
      imgLink.className = "carte-jeu-visuel";
      imgLink.href = withLang(jeu.page, lang);

      var img = document.createElement("img");
      img.src = jeu.image;
      img.alt = jeu.alt[lang];
      img.width = 1024;
      img.height = 500;
      imgLink.appendChild(img);

      var body = document.createElement("div");
      body.className = "carte-jeu-corps";

      var status = document.createElement("span");
      status.className = "pastille pastille-statut";
      status.textContent = jeu.statut[lang];
      body.appendChild(status);

      var title = document.createElement("h3");
      title.textContent = jeu.nom;
      body.appendChild(title);

      var desc = document.createElement("p");
      desc.textContent = jeu.accroche[lang];
      body.appendChild(desc);

      if (jeu.pastilles && jeu.pastilles[lang] && jeu.pastilles[lang].length) {
        var ul = document.createElement("ul");
        ul.className = "pastilles";
        jeu.pastilles[lang].forEach(function (label) {
          var li = document.createElement("li");
          li.className = "pastille";
          li.textContent = label;
          ul.appendChild(li);
        });
        body.appendChild(ul);
      }

      var actions = document.createElement("div");
      actions.className = "actions";

      var primary = document.createElement("a");
      primary.className = "principal";
      primary.href = withLang(jeu.page, lang);
      primary.textContent = jeu.ctaPrincipal[lang];
      actions.appendChild(primary);

      if (jeu.jouer) {
        var secondary = document.createElement("a");
        secondary.className = "secondaire";
        secondary.href = jeu.jouer;
        secondary.textContent = jeu.ctaSecondaire[lang];
        actions.appendChild(secondary);
      }

      body.appendChild(actions);
      article.appendChild(imgLink);
      article.appendChild(body);
      container.appendChild(article);
    });
  }

  function updateMosaliaCTA(lang) {
    var dict = TEXTES[lang];
    var isLive = MOSALIA_CONFIG.phase === "google_play";
    var hasOptInLink = !isLive && Boolean(MOSALIA_CONFIG.lienInscriptionTest);

    var primaryHref = isLive
      ? MOSALIA_CONFIG.lienGooglePlay
      : hasOptInLink
      ? MOSALIA_CONFIG.lienInscriptionTest
      : buildMailto(lang);

    var primaryLabel = isLive ? dict.mosalia_cta_playstore : dict.mosalia_cta_tester;

    document.querySelectorAll("[data-cta-mosalia-primary]").forEach(function (el) {
      el.href = primaryHref;
      el.textContent = primaryLabel;
      if (isLive || hasOptInLink) {
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else {
        el.removeAttribute("target");
        el.removeAttribute("rel");
      }
    });

    document.querySelectorAll("[data-cta-mosalia-browser]").forEach(function (el) {
      el.href = MOSALIA_CONFIG.lienNavigateurDepuisMosalia;
      el.textContent = dict.mosalia_cta_browser;
    });

    var heroEyebrow = document.getElementById("mosalia-hero-eyebrow");
    if (heroEyebrow) {
      heroEyebrow.textContent = isLive ? dict.mosalia_eyebrow_live : dict.mosalia_eyebrow;
    }

    var reassurance = document.getElementById("mosalia-hero-reassurance");
    if (reassurance) {
      reassurance.textContent = isLive ? dict.mosalia_reassurance_live : dict.mosalia_reassurance;
    }

    var help = document.getElementById("mosalia-cta-help");
    if (help) {
      if (isLive) {
        help.hidden = true;
      } else {
        help.hidden = false;
        help.textContent = hasOptInLink ? dict.mosalia_optin_help : dict.mosalia_mailto_help;
      }
    }

    var finalEyebrow = document.getElementById("mosalia-final-eyebrow");
    var finalH2 = document.getElementById("mosalia-final-h2");
    var finalP = document.getElementById("mosalia-final-p");
    if (finalEyebrow && finalH2 && finalP) {
      finalEyebrow.textContent = isLive ? dict.final_eyebrow_live : dict.final_eyebrow;
      finalH2.textContent = isLive ? dict.final_h2_live : dict.final_h2;
      finalP.textContent = isLive ? dict.final_p_live : dict.final_p;
    }

    /* Vidéo boucle 6-8 s optionnelle dès qu'elle est prête */
    var heroFrame = document.getElementById("mosalia-hero-frame");
    if (heroFrame && MOSALIA_CONFIG.videoApercu && !heroFrame.dataset.videoMounted) {
      var video = document.createElement("video");
      video.src = MOSALIA_CONFIG.videoApercu;
      video.poster = lang === "en" ? "images/en/partie.webp" : "images/fr/partie.webp";
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      heroFrame.textContent = "";
      heroFrame.appendChild(video);
      heroFrame.dataset.videoMounted = "1";
    }
  }

  function applyLanguage(lang, updateUrl) {
    var dict = TEXTES[lang] || TEXTES.fr;
    var page = document.body.dataset.page || "studio";
    document.documentElement.lang = lang;

    /* Meta title & description */
    if (page === "mosalia") {
      document.title = dict.mosalia_meta_title;
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", dict.mosalia_meta_desc);
    } else {
      document.title = dict.studio_meta_title;
      var sd = document.querySelector('meta[name="description"]');
      if (sd) sd.setAttribute("content", dict.studio_meta_desc);
    }

    /* Textes statiques */
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    /* Attributs alt & aria-label */
    document.querySelectorAll("[data-alt-fr]").forEach(function (el) {
      el.setAttribute("alt", lang === "en" ? el.getAttribute("data-alt-en") : el.getAttribute("data-alt-fr"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    /* Captures localisées (fr/*.webp <-> en/*.webp) */
    document.querySelectorAll("[data-img-fr]").forEach(function (el) {
      el.setAttribute("src", lang === "en" ? el.getAttribute("data-img-en") : el.getAttribute("data-img-fr"));
    });

    /* Bio du studio depuis STUDIO_CONFIG */
    var bioEl = document.getElementById("studio-bio-text");
    if (bioEl) {
      bioEl.textContent = STUDIO_CONFIG.bio[lang];
    }

    /* Liens internes avec conservation de langue sans cookie */
    document.querySelectorAll("[data-nav-href]").forEach(function (el) {
      el.setAttribute("href", withLang(el.getAttribute("data-nav-href"), lang));
    });

    /* Liens de confidentialité avec ancre #fr ou #en */
    document.querySelectorAll("[data-privacy-base]").forEach(function (el) {
      el.setAttribute("href", el.getAttribute("data-privacy-base") + "#" + lang);
    });

    /* Boutons de langue */
    document.querySelectorAll(".btn-langue").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.setLang === lang ? "true" : "false");
    });

    if (page === "studio") {
      renderStudioCatalogue(lang);
    } else if (page === "mosalia") {
      updateMosaliaCTA(lang);
    }

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      if (lang === "en") {
        url.searchParams.set("lang", "en");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", url.toString());
    }

    document.body.dataset.lang = lang;
  }

  function setupCopyButtons() {
    document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = document.body.dataset.lang || "fr";
        var doneText = TEXTES[lang].copied_email;
        var defaultText = TEXTES[lang].copy_email;

        function confirmCopy() {
          btn.textContent = doneText + " ✓";
          window.setTimeout(function () {
            btn.textContent = TEXTES[document.body.dataset.lang || "fr"].copy_email;
          }, 2200);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(STUDIO_CONFIG.email).then(confirmCopy, function () {
            window.prompt(defaultText, STUDIO_CONFIG.email);
          });
        } else {
          window.prompt(defaultText, STUDIO_CONFIG.email);
        }
      });
    });
  }

  function setupLightbox() {
    var modal = document.getElementById("voile-zoom");
    var modalImg = document.getElementById("image-zoom");
    var closeBtn = document.getElementById("fermer-zoom");
    if (!modal || !modalImg || !closeBtn) return;

    var lastTrigger = null;

    function openZoom(imgEl, trigger) {
      modalImg.src = imgEl.currentSrc || imgEl.src;
      modalImg.alt = imgEl.alt || "";
      lastTrigger = trigger;
      modal.hidden = false;
      closeBtn.focus();
    }

    function closeZoom() {
      modal.hidden = true;
      modalImg.removeAttribute("src");
      if (lastTrigger) {
        lastTrigger.focus();
      }
    }

    document.querySelectorAll(".declencheur-zoom").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        if (img) openZoom(img, btn);
      });
    });

    closeBtn.addEventListener("click", closeZoom);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeZoom();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeZoom();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var initialLang = detectInitialLang();
    applyLanguage(initialLang, false);

    document.querySelectorAll(".btn-langue").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.dataset.setLang, true);
      });
    });

    setupCopyButtons();
    setupLightbox();
  });
})();
