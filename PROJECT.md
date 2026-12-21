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

## Cloud (opt-in)
- `cloud-sync.js`: Firebase Auth e Firestore, raccolta individuale sotto `/users/{uid}/amara-records`; collegamento al profilo locale con email coincidente. Chiave web configurata nella pagina test My Home, non nel repository.
- Record indipendenti, riconciliazione a tre vie, conflitti conservativi, archivio locale e backup JSON completo separati; foto, video, allegati binari e credenziali esclusi. Contenuti multimediali locali mantenuti nelle modifiche in arrivo; eliminazioni remote con media locali sospese.
- Sincronizzazione mentre l’app è aperta e online; modifiche offline riprese alla riapertura. Condivisione del backup tramite share sheet compatibile o download.

- Aggiornamento v182: foto interne in record cloud separati con impronta SHA-256 e payload limitato; la base locale conserva solo impronte delle foto. Video esclusi dal cloud, backup JSON completo resta disponibile. Tema sincronizzato; primo recupero del profilo in archivio senza eventi o piante consentito.

- v183: video brevi ottimizzati localmente con MediaRecorder se disponibile (480p, 24 fps, 900 kbps video + 48 kbps audio); manifesto con hash e blocchi binari 512 KiB nella raccolta amara-video-chunks. Limite 8 MiB per clip e 250 MiB di video attivi per account. Originale mantenuto se compressione fallisce; backup completo resta disponibile. Quote progetto condivise; blocchi non referenziati non ancora raccolti.

- v193: il profilo conserva `boarding.history` con inizio/fine e luogo delle permanenze concluse; l’ultimo intervallo legacy viene recuperato senza duplicati. La permanenza attiva è rappresentata fino all’ora corrente. I grafici temporali riutilizzano gli intervalli senza aggiungere eventi o modificare i conteggi.

- Riepilogo minimo in My Home (ultimo pasto, passeggiata, cure in scadenza), solo iframe same-origin verificato. Nessuna modifica agli archivi.

## Standard zoom My Home (08/12/2026)
- Niente pinch-to-zoom globale nelle schermate controllate dall'app; mantenere scroll, navigazione e gesti del sistema. Zoom contestuale solo nei contenuti dedicati (Ricordi e foto Amara, foto My Plants, mappa 2D/3D Smart Home); Budgeting, My Home e Calendar non prevedono zoom globale. Calendar esterno Google non è controllabile da My Home. Future app devono rispettare lo standard; verificare su Android e iOS, preservando le impostazioni di accessibilità del sistema.
- Amara v197 già implementa blocco pagina, griglia Ricordi e zoom foto; non modificare i gesti esistenti.

## Navigazione ad albero (v201)
- La Home è la radice della cronologia; selezionare una scheda principale riporta prima alla radice e sostituisce il ramo precedente. Dialoghi e collegamenti contestuali mantengono i livelli. Quando aperta da My Home, delega i soli stati di navigazione al contenitore same-origin; niente guardia con doppio Indietro, nessuna modifica a dati o archivi. La radice non genera un livello fittizio; l’uscita autonoma segue la normale cronologia. Il contenitore con versione precedente continua a ricevere il messaggio di uscita esplicita, ma l’aggiornamento coordinato alla v145 è richiesto. Collaudo Android ancora aperto.

## 2026-12-18 — Backup privato NAS
- Copia JSON completa nel NAS, separata per app e archivio locale/dispositivo, una al giorno quando l’app è aperta, online e i dati disponibili. Conserva le copie precedenti; attivazione con chiave dedicata di sola scrittura. Nessun cambiamento a Firebase, archivi o recupero esistente. Installazione servizio e collaudo Android da completare.

- Backup NAS condiviso v2: chiave locale esistente, una copia attuale e precedente per app; sincronizzazione cloud prima dell’invio, CAS lato NAS e protezione omissioni. Le vecchie copie v1 sono migrate in archivio iniziale.

## Versione globale My Home (v210)
Il footer confronta la build locale con il registro pubblico My Home e mostra il numero comune solo se la build coincide; offline segnala la verifica mancante. Nessuna modifica a dati, account, backup o notifiche. Vedi AGENTS.md.


### v215: promemoria condivisi
Dopo riconciliazione verificata delle cure, il calendario Amara invia soltanto scadenze e ID opachi al servizio privato My Home già collegato da My Plants (stesso account), con revisioni CAS. Nessun dettaglio sanitario trasmesso. Dipende da iscrizione push del dispositivo autorizzata.
