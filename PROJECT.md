# Vita di Amara — memoria tecnica
Repository: Nenes92/amara; ramo main. Baseline osservata: d8c7a4f4b1eb2b2eb88f1ee933d37b2d309d0fe6 (4 dicembre 2026).
## Struttura osservata
- index.html: applicazione web italiana, interfaccia e logica principale.
- sw.js: service worker, cache e ricezione media tramite inbox IndexedDB.
- manifest.webmanifest: riferimento in index.html; PWA e nome personalizzabile tramite service worker.
- Funzioni rilevate in index.html: renderHome, renderCare, renderStats, renderGallery, renderSettings, accountReq, enterAccount, backupSnapshot, writeAutoBackup, protectStorage, handleSharedImport.
## Funzionalità e preferenze
- Diario del cane: contatori routine, pasti, passeggiate, cure, storico, statistiche, galleria, account locali, backup e protezione storage. Home con mascotte/fumetto e progressi giornalieri.
- PWA, tema chiaro/scuro, interfaccia italiana mobile-first.
- I simboli e i comportamenti esistenti vanno preservati salvo richiesta.
## Verifica
Questa mappa deriva da file e commit osservati, non da test funzionali. Consultare TODO.md per verifiche aperte. Git è la fonte autorevole dello stato implementato.
