/* Applique le thème choisi avant le premier affichage : pas d'éclair blanc la nuit.
   (localStorage ne garde que ce réglage ; fiches et photos vivent dans IndexedDB.) */
(function () {
  'use strict';
  let sombre = false;
  try { sombre = localStorage.getItem('spra-theme') === 'sombre'; } catch (e) { /* stockage bloqué */ }
  const racine = document.documentElement;
  racine.dataset.theme = sombre ? 'sombre' : 'clair';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = sombre ? '#101713' : '#F7F6F2';
})();
