const CACHE = 'haandbold-my4te5ml'
const FILES = ["./","./assets/index-DR8Pck-I.js","./assets/Board-dgBOO_af.js","./assets/CalendarPage-BWLSzg6y.js","./assets/CollectionView-CUa_Lo6c.js","./assets/Collections-Brm-PF8J.js","./assets/DiagramEditor-CU9YVseq.js","./assets/DrillEditor-BSpE9dRa.js","./assets/DrillLibrary-C7k_lC-I.js","./assets/DrillView-B6Sh-UuJ.js","./assets/Knowledge-DAXGgtgI.js","./assets/KnowledgeEditor-CVvTzm-f.js","./assets/Legend-Do4U0Edp.js","./assets/LiveMatch-DhI0KeAl.js","./assets/MatchEditor-Z5i48-Ef.js","./assets/PlayerApp-DzW87L9u.js","./assets/PlayerForm-J0aOuNmw.js","./assets/PlayerView-C4ednm02.js","./assets/RatingInput-B_wT3WXF.js","./assets/ReplyTag-DYv3ZlK-.js","./assets/SessionEditor-CXPMTUi7.js","./assets/SettingsPage-BAkK6zeY.js","./assets/ShotMap-DOVR6H0e.js","./assets/Symbols-BFhZMsa3.js","./assets/SystemEditor-s263G7yg.js","./assets/SystemTester-7uXPpn0W.js","./assets/TeamView-BvZNi85K.js","./assets/TrainingMode-DPBBdm7O.js","./assets/VideoAnalysis-BE06JxEK.js","./assets/arrow-left-CHUcaAVa.js","./assets/arrow-up-Tp1b2YYi.js","./assets/chevron-down-DsPiHw95.js","./assets/coffee-Gi1oKWq7.js","./assets/copy-DvpztbVG.js","./assets/crosshair-psr51mAY.js","./assets/download-DUPYR0DU.js","./assets/eraser-DlvHtVS_.js","./assets/exportPng-CDJTs-wL.js","./assets/film-CxrEIhZy.js","./assets/fromDrill-BTx7QKK3.js","./assets/jsx-runtime-27EGJwTL.js","./assets/matchPlayers-_XDyZYDN.js","./assets/maximize-BOrtqrVO.js","./assets/medal-CKMFMOm3.js","./assets/model-CxRu7oqt.js","./assets/pdf-YwugTw7Y.js","./assets/pdf.worker.min-BPK52Uye.js","./assets/pen-line-BuCxNQ6-.js","./assets/pencil-5x9_T7_f.js","./assets/printer-DFyXee7R.js","./assets/react-dom-CXgk43Rr.js","./assets/rules-DVuCIafr.js","./assets/shield-6cMkR2Cm.js","./assets/star-BXhdjjBE.js","./assets/stats-BeMQdxMX.js","./assets/trash-muuljqud.js","./assets/undo-2-BfPmiKwP.js","./assets/upload-CPyGkRbh.js","./assets/user-plus-DncL_6aZ.js","./assets/index-DcuKbrO0.css","./assets/pdf.worker.min-CIqJB0yW.mjs","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./favicon.svg"]
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)))
  self.skipWaiting()
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  if (req.mode === 'navigate') {
    // siden selv: prøv nettet først (nyeste version), ellers den gemte
    e.respondWith(fetch(req).catch(() => caches.match('./')))
    return
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)))
})
