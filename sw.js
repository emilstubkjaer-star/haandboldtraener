const CACHE = 'haandbold-mxt9xyin'
const FILES = ["./","./assets/index-DumGTF_z.js","./assets/Board-DrzDIbca.js","./assets/CalendarPage-DYz4DTks.js","./assets/CollectionView-C8vjt6sp.js","./assets/Collections-C45fq0qv.js","./assets/DiagramEditor-BZE5qwAJ.js","./assets/DrillEditor-ccki3LN2.js","./assets/DrillLibrary-B3WRKKzL.js","./assets/DrillView-CNIc6lFQ.js","./assets/Knowledge-DY5dGTsG.js","./assets/KnowledgeEditor-DBbxW9EF.js","./assets/Legend-BZZ2iRce.js","./assets/LiveMatch-Cao9s03V.js","./assets/MatchEditor-BVFFmBf7.js","./assets/PlayerApp-11wNXzBX.js","./assets/PlayerForm-Ctl2eMiV.js","./assets/PlayerView-BKKRfwGa.js","./assets/RatingInput-B_wT3WXF.js","./assets/ReplyTag-DoikHIRU.js","./assets/SessionEditor-AcAhNLco.js","./assets/SettingsPage-C-nTORYy.js","./assets/ShotMap-Ds4OZcYD.js","./assets/Symbols-CUFTPP01.js","./assets/SystemEditor-BGeswnmY.js","./assets/SystemTester-zghlbaAU.js","./assets/TeamView-Dm9Bit4I.js","./assets/TrainingMode-DVH7OKEH.js","./assets/VideoAnalysis-DFsjAnIM.js","./assets/arrow-left-CHUcaAVa.js","./assets/arrow-up-Tp1b2YYi.js","./assets/chevron-down-DsPiHw95.js","./assets/chevron-right-okMKs6gz.js","./assets/coffee-Gi1oKWq7.js","./assets/copy-DvpztbVG.js","./assets/crosshair-psr51mAY.js","./assets/dexie-react-hooks-BsxLMYEO.js","./assets/download-DUPYR0DU.js","./assets/eraser-DlvHtVS_.js","./assets/exportPng-dMX-hqI9.js","./assets/film-CxrEIhZy.js","./assets/format-D_oXJNc2.js","./assets/fromDrill-BTx7QKK3.js","./assets/jsx-runtime-27EGJwTL.js","./assets/matchPlayers-p3hqO0Pv.js","./assets/maximize-BOrtqrVO.js","./assets/medal-CKMFMOm3.js","./assets/model-CxRu7oqt.js","./assets/pdf-YwugTw7Y.js","./assets/pdf.worker.min-BPK52Uye.js","./assets/pen-line-BuCxNQ6-.js","./assets/pencil-5x9_T7_f.js","./assets/plus-CmE-znP_.js","./assets/printer-DFyXee7R.js","./assets/react-dom-CXgk43Rr.js","./assets/rules-DVuCIafr.js","./assets/shield-6cMkR2Cm.js","./assets/star-BXhdjjBE.js","./assets/stats-BeMQdxMX.js","./assets/trash-muuljqud.js","./assets/ui-p806ITPG.js","./assets/undo-2-BfPmiKwP.js","./assets/upload-CPyGkRbh.js","./assets/user-plus-DncL_6aZ.js","./assets/users-B8hn_CYB.js","./assets/index-6FJ1LhAY.css","./assets/pdf.worker.min-CIqJB0yW.mjs","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./favicon.svg"]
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
