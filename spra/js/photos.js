/* Photos : prises au téléphone (compressées ici) et photos Wikipédia mises en cache.
   Les deux sont rangées dans IndexedDB ; la photo perso passe toujours devant. */
(function () {
  'use strict';
  const app = (window.SPRA = window.SPRA || {});

  const COTE_MAX = 800;        // px, plus grand côté d'une photo perso
  const QUALITE = 0.75;        // JPEG
  const LARGEUR_WIKI = 500;    // px : taille standard chez Wikimedia (les autres largeurs sont refusées)
  const EN_PARALLELE = 3;      // téléchargements simultanés
  const API = 'https://fr.wikipedia.org/w/api.php';

  const cles = { perso: new Set(), wiki: new Set() };
  const urls = new Map();      // id de fiche → adresse blob: déjà prête

  // Erreur dont le texte peut être montré tel quel.
  const probleme = (texte) => Object.assign(new Error(texte), { pourUtilisateur: true });

  const oublier = (id) => {
    if (urls.has(id)) URL.revokeObjectURL(urls.get(id));
    urls.delete(id);
  };

  /* ---------- Photo perso ---------- */

  function ouvrirImage(fichier) {
    return new Promise((ok, ko) => {
      const adresse = URL.createObjectURL(fichier);
      const image = new Image();
      image.onload = () => ok({ image, liberer: () => URL.revokeObjectURL(adresse) });
      image.onerror = () => {
        URL.revokeObjectURL(adresse);
        ko(probleme('Photo illisible. Régler l’appareil photo en JPEG (pas en HEIC/HEIF), puis reprendre la photo.'));
      };
      image.src = adresse;
    });
  }

  async function compresser(fichier) {
    const { image, liberer } = await ouvrirImage(fichier);
    try {
      const echelle = Math.min(1, COTE_MAX / Math.max(image.naturalWidth, image.naturalHeight));
      const largeur = Math.max(1, Math.round(image.naturalWidth * echelle));
      const hauteur = Math.max(1, Math.round(image.naturalHeight * echelle));
      const toile = document.createElement('canvas');
      toile.width = largeur;
      toile.height = hauteur;
      const dessin = toile.getContext('2d');
      dessin.imageSmoothingQuality = 'high';
      dessin.fillStyle = '#fff';
      dessin.fillRect(0, 0, largeur, hauteur);
      dessin.drawImage(image, 0, 0, largeur, hauteur);
      const blob = await new Promise((ok) => toile.toBlob(ok, 'image/jpeg', QUALITE));
      if (!blob) throw probleme('La photo n’a pas pu être compressée.');
      return { donnees: await blob.arrayBuffer(), type: 'image/jpeg', largeur, hauteur, date: app.maintenant() };
    } finally {
      liberer();
      if (app.natif) app.natif.oublierOriginaux();
    }
  }

  /* ---------- Wikipédia ---------- */

  async function demander(adresse) {
    const minuteur = new AbortController();
    const arret = setTimeout(() => minuteur.abort(), 25000);
    try {
      const reponse = await fetch(adresse, { signal: minuteur.signal, credentials: 'omit' });
      if (!reponse.ok) throw new Error('Réponse ' + reponse.status);
      return reponse;
    } finally {
      clearTimeout(arret);
    }
  }

  const interroger = async (parametres) => {
    const q = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', origin: '*', ...parametres });
    return (await (await demander(`${API}?${q}`)).json()).query || {};
  };

  const parPaquets = (tableau, taille) => {
    const paquets = [];
    for (let i = 0; i < tableau.length; i += taille) paquets.push(tableau.slice(i, i + taille));
    return paquets;
  };

  /* Titres d'articles → miniatures. Une seule requête pour 50 titres, redirections comprises. */
  async function chercherMiniatures(titres) {
    const trouvees = new Map();
    for (const paquet of parPaquets([...new Set(titres)], 50)) {
      const q = await interroger({
        redirects: '1', prop: 'pageimages', piprop: 'thumbnail|name', pithumbsize: String(LARGEUR_WIKI),
        pilimit: '50', titles: paquet.join('|')
      });
      const suite = new Map([...(q.normalized || []), ...(q.redirects || [])].map((r) => [r.from, r.to]));
      const pages = new Map((q.pages || []).map((p) => [p.title, p]));
      for (const titre of paquet) {
        let t = titre;
        for (let i = 0; i < 4 && suite.has(t); i++) t = suite.get(t);
        const page = pages.get(t);
        if (page && page.thumbnail) trouvees.set(titre, { adresse: page.thumbnail.source, fichier: page.pageimage || '' });
      }
    }
    return trouvees;
  }

  /* Auteur et licence, à afficher sous la photo (les licences Creative Commons le demandent). */
  async function chercherCredits(fichiers) {
    const credits = new Map();
    const cle = (nom) => nom.replace(/^[^:]+:/, '').replace(/_/g, ' ');
    const sansBalises = (html) => new DOMParser().parseFromString(html || '', 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
    for (const paquet of parPaquets([...new Set(fichiers)].filter(Boolean), 50)) {
      const q = await interroger({
        prop: 'imageinfo', iiprop: 'extmetadata|url', iiextmetadatafilter: 'Artist|LicenseShortName',
        titles: paquet.map((f) => 'File:' + f).join('|')
      });
      for (const page of q.pages || []) {
        const info = page.imageinfo && page.imageinfo[0];
        if (!info) continue;
        const meta = info.extmetadata || {};
        credits.set(cle(page.title), {
          auteur: sansBalises(meta.Artist && meta.Artist.value).slice(0, 60),
          licence: sansBalises(meta.LicenseShortName && meta.LicenseShortName.value),
          page: app.urlSure(info.descriptionurl)
        });
      }
    }
    return { de: (fichier) => credits.get(cle('File:' + fichier)) || {} };
  }

  async function telechargerImage(adresse) {
    // L'ancien serveur d'images reste une solution de secours.
    const essais = [adresse, adresse.replace('//thumb.wikimedia.org/', '//upload.wikimedia.org/')];
    let erreur;
    for (const essai of [...new Set(essais)]) {
      try {
        const reponse = await demander(essai);
        const type = (reponse.headers.get('content-type') || 'image/jpeg').split(';')[0];
        if (!type.startsWith('image/')) throw new Error('Ce n’est pas une image');
        return { donnees: await reponse.arrayBuffer(), type };
      } catch (e) { erreur = e; }
    }
    throw erreur;
  }

  /* ---------- Conversions pour l'export JSON ---------- */

  function versBase64(tampon) {
    const octets = new Uint8Array(tampon);
    let s = '';
    for (let i = 0; i < octets.length; i += 0x8000) s += String.fromCharCode.apply(null, octets.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function depuisBase64(chaine) {
    const s = atob(chaine);
    const octets = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) octets[i] = s.charCodeAt(i);
    return octets.buffer;
  }

  app.photos = {
    compresser, versBase64, depuisBase64,
    tache: null, // { fait, total, erreurs, arretDemande } pendant un téléchargement

    async demarrer() {
      const [perso, wiki] = await Promise.all([app.base.cles('photosPerso'), app.base.cles('photosWiki')]);
      cles.perso = new Set(perso);
      cles.wiki = new Set(wiki);
    },

    source: (id) => (cles.perso.has(id) ? 'perso' : cles.wiki.has(id) ? 'wiki' : null),
    aWiki: (id) => cles.wiki.has(id),
    aPerso: (id) => cles.perso.has(id),
    nbPerso: () => cles.perso.size,
    prete: (id) => urls.get(id) || null,

    infos(id) {
      const source = this.source(id);
      return source ? app.base.un(source === 'perso' ? 'photosPerso' : 'photosWiki', id) : Promise.resolve(null);
    },

    async adresse(id) {
      if (urls.has(id)) return urls.get(id);
      const photo = await this.infos(id);
      if (!photo) return null;
      if (!urls.has(id)) urls.set(id, URL.createObjectURL(new Blob([photo.donnees], { type: photo.type })));
      return urls.get(id);
    },

    /* Remplit chaque emplacement [data-photo] présent à l'écran. */
    async afficher(racine) {
      await Promise.all([...racine.querySelectorAll('img[data-photo]')].map(async (img) => {
        const cadrer = () => img.classList.toggle('haute', img.naturalHeight > img.naturalWidth * 1.05);
        if (img.complete && img.naturalWidth) cadrer(); else img.addEventListener('load', cadrer, { once: true });
        if (img.hasAttribute('src')) return;
        const adresse = await this.adresse(img.dataset.photo);
        if (adresse) img.src = adresse;
      }));
    },

    async garderPerso(id, photo) {
      await app.base.ecrire('photosPerso', { id, ...photo });
      oublier(id);
      cles.perso.add(id);
    },
    async retirerPerso(id) {
      await app.base.supprimer('photosPerso', id);
      oublier(id);
      cles.perso.delete(id);
    },
    /* Après un import ou une annulation, faits par lots directement en base. */
    async recharger(ids) {
      ids.forEach(oublier);
      await this.demarrer();
    },
    async retirerTout(id) {
      await app.base.lot([{ magasin: 'photosPerso', supprimer: id }, { magasin: 'photosWiki', supprimer: id }]);
      oublier(id);
      cles.perso.delete(id);
      cles.wiki.delete(id);
    },
    async viderWiki() {
      await app.base.lot([{ magasin: 'photosWiki', vider: true }]);
      for (const id of cles.wiki) if (!cles.perso.has(id)) oublier(id);
      cles.wiki.clear();
    },

    titreWiki: (e) => (e.wikiTitle || e.nomScientifique || (app.estInconnu(e.nom) ? '' : e.nom)).trim(),

    /* Télécharge les photos manquantes. suivi() est appelé à chaque étape. */
    async telecharger(especes, suivi) {
      if (this.tache) return this.tache;
      const aFaire = especes.filter((e) => !cles.wiki.has(e.id) && this.titreWiki(e));
      const tache = (this.tache = { fait: 0, total: aFaire.length, absentes: [], echecs: 0, arretDemande: false });
      suivi(tache);
      try {
        const miniatures = await chercherMiniatures(aFaire.map((e) => this.titreWiki(e)));
        // Deuxième chance avec le nom scientifique.
        const restantes = aFaire.filter((e) => !miniatures.has(this.titreWiki(e)) && e.nomScientifique.trim());
        const secours = restantes.length ? await chercherMiniatures(restantes.map((e) => e.nomScientifique.trim())) : new Map();
        const file = [];
        for (const espece of aFaire) {
          const miniature = miniatures.get(this.titreWiki(espece)) || secours.get(espece.nomScientifique.trim());
          if (miniature) file.push({ espece, miniature });
          else tache.absentes.push(espece.nom);
        }
        let credits = { de: () => ({}) };
        try { credits = await chercherCredits(file.map((f) => f.miniature.fichier)); } catch (e) { /* photo sans crédit détaillé */ }

        const ouvrier = async () => {
          while (file.length && !tache.arretDemande) {
            const { espece, miniature } = file.shift();
            try {
              const image = await telechargerImage(miniature.adresse);
              await app.base.ecrire('photosWiki', { id: espece.id, ...image, ...credits.de(miniature.fichier), date: app.maintenant() });
              if (!cles.perso.has(espece.id)) oublier(espece.id);
              cles.wiki.add(espece.id);
              tache.fait++;
            } catch (e) {
              tache.echecs++;
            }
            suivi(tache);
          }
        };
        await Promise.all(Array.from({ length: EN_PARALLELE }, ouvrier));
        return tache;
      } finally {
        this.tache = null;
      }
    }
  };
})();
