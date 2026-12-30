/* Accès à IndexedDB. Si le stockage est bloqué (navigation privée), l'appli tourne en mémoire et le signale. */
(function () {
  'use strict';
  const app = (window.SPRA = window.SPRA || {});

  const NOM = 'spra-ajaccio';
  const MAGASINS = { especes: 'id', secteurs: 'id', observations: 'id', photosPerso: 'id', photosWiki: 'id', reglages: 'cle' };

  let connexion = null;
  let memoire = null;

  function ouvrir() {
    return new Promise((ok, ko) => {
      if (!window.indexedDB) return ko(new Error('IndexedDB absent'));
      const demande = indexedDB.open(NOM, 1);
      demande.onupgradeneeded = () => {
        for (const [magasin, cle] of Object.entries(MAGASINS)) {
          if (!demande.result.objectStoreNames.contains(magasin)) demande.result.createObjectStore(magasin, { keyPath: cle });
        }
      };
      demande.onsuccess = () => ok(demande.result);
      demande.onerror = () => ko(demande.error);
    });
  }

  function lire(magasin, action) {
    return new Promise((ok, ko) => {
      const demande = action(connexion.transaction(magasin, 'readonly').objectStore(magasin));
      demande.onsuccess = () => ok(demande.result);
      demande.onerror = () => ko(demande.error);
    });
  }

  app.base = {
    persistante: false,

    async demarrer() {
      try {
        connexion = await ouvrir();
        connexion.onversionchange = () => connexion.close();
        this.persistante = true;
      } catch (erreur) {
        console.warn('Stockage indisponible, mode mémoire', erreur);
        memoire = {};
        for (const magasin of Object.keys(MAGASINS)) memoire[magasin] = new Map();
      }
    },

    tout: (magasin) => (memoire ? Promise.resolve([...memoire[magasin].values()]) : lire(magasin, (m) => m.getAll())),
    cles: (magasin) => (memoire ? Promise.resolve([...memoire[magasin].keys()]) : lire(magasin, (m) => m.getAllKeys())),
    un: (magasin, cle) => (memoire ? Promise.resolve(memoire[magasin].get(cle)) : lire(magasin, (m) => m.get(cle))),

    /* Écrit un lot d'opérations d'un seul bloc : soit tout passe, soit rien.
       operations : [{ magasin, ecrire: objet } | { magasin, supprimer: cle } | { magasin, vider: true }] */
    lot(operations) {
      if (!operations.length) return Promise.resolve();
      if (memoire) {
        for (const o of operations) {
          const m = memoire[o.magasin];
          if (o.vider) m.clear();
          else if (o.ecrire) m.set(o.ecrire[MAGASINS[o.magasin]], o.ecrire);
          else m.delete(o.supprimer);
        }
        return Promise.resolve();
      }
      return new Promise((ok, ko) => {
        const magasins = [...new Set(operations.map((o) => o.magasin))];
        const transaction = connexion.transaction(magasins, 'readwrite');
        transaction.oncomplete = () => ok();
        transaction.onerror = () => ko(transaction.error);
        transaction.onabort = () => ko(transaction.error || new Error('Écriture annulée'));
        for (const o of operations) {
          const m = transaction.objectStore(o.magasin);
          if (o.vider) m.clear();
          else if (o.ecrire) m.put(o.ecrire);
          else m.delete(o.supprimer);
        }
      });
    },

    ecrire(magasin, objet) { return this.lot([{ magasin, ecrire: objet }]); },
    supprimer(magasin, cle) { return this.lot([{ magasin, supprimer: cle }]); },

    async reglage(cle, defaut) {
      const r = await this.un('reglages', cle);
      return r ? r.valeur : defaut;
    },
    regler(cle, valeur) { return this.ecrire('reglages', { cle, valeur }); }
  };
})();
