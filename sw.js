const CACHE = 'haandbold-mxacczfz'
const FILES = ["./","./assets/index-_Kbs6C0-.js","./assets/Board-DjRGR_Tx.js","./assets/CalendarPage-CySS56fm.js","./assets/CollectionView-BSAttBlr.js","./assets/Collections-6PgRInxo.js","./assets/DiagramEditor-CcxzkPbt.js","./assets/DrillEditor-CFd995Oo.js","./assets/DrillLibrary-DMrKLTDf.js","./assets/DrillView-DKjYCZJX.js","./assets/Knowledge-C3z7LBGv.js","./assets/KnowledgeEditor-BlOYAkNX.js","./assets/Legend-CGLBiOoL.js","./assets/LiveMatch-C7GaJ8J7.js","./assets/MatchEditor-dsh4p3oS.js","./assets/PlayerApp-BWmTLuvW.js","./assets/PlayerForm-Bqg4jTrO.js","./assets/PlayerView-3Azmky_g.js","./assets/RatingInput-B2gFE9op.js","./assets/ReplyTag-DoikHIRU.js","./assets/SessionEditor-d_89kOo8.js","./assets/SettingsPage-DP86ur6X.js","./assets/ShotMap-Cqq0WT7I.js","./assets/Symbols-DWKMPNhu.js","./assets/SystemEditor-DKYu4S8g.js","./assets/SystemTester-BrZ_7ccA.js","./assets/TeamView-DY-hBWvF.js","./assets/TrainingMode-FDjf8uVu.js","./assets/VideoAnalysis-CVZHU3ML.js","./assets/arrow-left-CHUcaAVa.js","./assets/arrow-up-Tp1b2YYi.js","./assets/chevron-down-DsPiHw95.js","./assets/chevron-right-okMKs6gz.js","./assets/coffee-Gi1oKWq7.js","./assets/copy-DvpztbVG.js","./assets/crosshair-psr51mAY.js","./assets/dexie-react-hooks-BsxLMYEO.js","./assets/download-DUPYR0DU.js","./assets/eraser-DlvHtVS_.js","./assets/exportPng-DI3uDbWS.js","./assets/film-CxrEIhZy.js","./assets/format-D_oXJNc2.js","./assets/fromDrill-BTx7QKK3.js","./assets/jsx-runtime-27EGJwTL.js","./assets/matchPlayers-p3hqO0Pv.js","./assets/maximize-BOrtqrVO.js","./assets/medal-CKMFMOm3.js","./assets/model-CxRu7oqt.js","./assets/pdf-YwugTw7Y.js","./assets/pdf.worker.min-BPK52Uye.js","./assets/pen-line-BuCxNQ6-.js","./assets/pencil-5x9_T7_f.js","./assets/plus-CmE-znP_.js","./assets/printer-DFyXee7R.js","./assets/react-dom-CXgk43Rr.js","./assets/rules-DVuCIafr.js","./assets/shield-6cMkR2Cm.js","./assets/star-BXhdjjBE.js","./assets/stats-DsaSFUaa.js","./assets/trash-muuljqud.js","./assets/ui-p806ITPG.js","./assets/undo-2-BfPmiKwP.js","./assets/upload-CPyGkRbh.js","./assets/user-plus-DncL_6aZ.js","./assets/users-B8hn_CYB.js","./assets/index-pW94U-ly.css","./assets/pdf.worker.min-CIqJB0yW.mjs","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./favicon.svg"]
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
