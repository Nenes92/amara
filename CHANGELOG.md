# Registro modifiche

## 2026-12-31 — Amara più discreta nel prato (v248)
- Su conferma positiva dell'utente della resa v247, ridotta la larghezza delle illustrazioni di circa il 10% e diradata la loro frequenza obiettivo del 17–20% (arrotondamento per cronologie brevi). Stesse tre pose e posizionamento libero senza sovrapposizioni; nessuna modifica ai dati.
- Test geometrici simulati da 320 a 560 px, anche con 600 eventi, superati; nuova resa sul dispositivo da confermare.

## 2026-12-31 — Amara illustrata nel prato (v247)
- Sostituite le sagome SVG con tre vere illustrazioni PNG ottimizzate in WebP trasparente, ispirate al rendering approvato: Amara annusa in pose diverse, con pelo nero, petto bianco e piccoli ciuffi d’erba.
- Posizioni pseudo-casuali stabili negli spazi liberi di Home, Diario, Prossime scadenze e Storico salute; misura delle geometrie effettive e margine dai testi e dai comandi, nessuna riga aggiunta. Asset inclusi nella cache offline.
- Sintassi e test geometrici con scenari simulati da 320 a 560 px superati; browser locale indisponibile, prova visiva su Android da completare.

## 2026-12-28 — Amara stilizzata nella scia (v217)
- Ridisegnata l'illustrazione: sagoma canina più riconoscibile, mantello nero, petto e dita bianche, orecchie morbide e muso basso mentre annusa.
- Le piccole figure sono inserite nel flusso della scia con posizioni orizzontali variate e spazi propri, così non si sovrappongono alle descrizioni degli eventi né restano fissate ai bordi.

## 2026-12-28 — Amara annusa lungo le scie (v216)
- Piccole illustrazioni originali di Amara che annusa, distribuite con moderazione negli spazi delle scie del diario/Home e del riepilogo delle cure. Posa specchiata per alternare la direzione; nessuna modifica a eventi, dati o conteggi.
- Verifica automatica e resa su Android ancora da completare.

## 2026-12-21 — Calendario notifiche condiviso (v215)
- Scadenze essenziali confermate dal cloud, con identificatori opachi e orari; antiparassitario il giorno precedente e il giorno previsto, altri programmi alla scadenza, controlli con anticipo. Nessun nome, dose, foto o nota al servizio notifiche. Iscrizione condivisa di My Home/My Plants, dopo consenso del dispositivo. Test su Android ancora necessari.

## 2026-12-20 — Passeggiata completa (v213)
- Uniformato il nome del pulsante, del feedback e della cronologia. Passeggiata e pasto restano record separati e atomici; vista unica quando entrambi sono nella stessa cronologia, dettagli con pasto associato e accesso alla sua scheda. Nuove registrazioni web esplicitamente collegate; widget e record legacy riconosciuti solo con un abbinamento univoco allo stesso istante. Nessuna riscrittura dello storico, nessun cambio dei conteggi.
- Test Node e browser Chromium con dati fittizi superati; sincronizzazione effettiva e resa sul telefono da verificare.

## 2026-12-20 — Versione comune My Home (v210)
- Numero di rilascio condiviso nel footer, controllo build locale e fallback offline. Cache shell aggiornata per il nuovo client; dati, sincronizzazione, backup e notifiche invariati. Test del contratto centralizzato eseguiti; verifica su dispositivo da completare.

## 2026-12-19 — Riepilogo My Home sincronizzato (v209)
- L’anteprima in background sincronizza i record essenziali senza elaborare foto o video, mantenendo la riconciliazione conservativa esistente; invia lo stato confermato soltanto a sincronizzazione completata. Offline e profili non collegati riportano l’ultimo dato locale. Gli archivi e il formato dei backup restano invariati. Verifica Android su due dispositivi ancora necessaria.

## 2026-12-18 — Backup NAS condiviso (v208)
- Una copia attuale e una precedente per app sul NAS, condivise tra dispositivi. Invio solo dopo una sincronizzazione completata; il NAS protegge i record mancanti e le scritture concorrenti.

## 2026-12-18 — Navigazione in basso anche su tablet (v207)
- Le sei schede restano fisse in basso anche oltre 650 px e in orizzontale, con icone sopra le etichette, margine per l’area sicura e spazio al contenuto. Stile su telefono e comportamento delle schede, account, cloud e backup invariati.
- Regole CSS verificate alle larghezze 360–1600 px con parser PostCSS; resa reale da confermare (browser locale indisponibile).

## 2026-12-18 — Backup privato NAS (v206)
- Copia JSON completa nel NAS, separata per app e archivio locale/dispositivo, una al giorno quando l’app è aperta, online e i dati disponibili. Conserva le copie precedenti; attivazione con chiave dedicata di sola scrittura. Nessun cambiamento a Firebase, archivi o recupero esistente. Installazione servizio e collaudo Android da completare.

## 2026-12-16 — Programmi più leggibili, scorciatoie al bordo (v205)
- Acquisto e Gioco ancorati al margine destro dell'intera sezione, indipendenti dalla larghezza della zampa; conservati simboli e azioni.
- Programma: righe illustrate compatte con altezza naturale, nome/dose insieme, inizio e frequenza in evidenza, fine e note affiancate; aperture richiudibili senza coprire i comandi. Calendario diretto conservato, frequenze rapide più chiare e opzione 12 ore. Eliminazione con icona accessibile e conferma invariata.
- Test Node e sintassi verificati; collaudo visivo Android aperto.

## 2026-12-16 — Programmi e calendario a meno tocchi (v204)
- Nome e dose del programma riuniti in una tessera; frequenza riunita in una sola tessera con scelte rapide e intervallo personalizzabile. Campi e logica di salvataggio conservati.
- Calendario condiviso: selezione immediata del giorno e dell’ora (quando prevista), mese e anno navigabili, possibilità di annullare o svuotare le date facoltative. Rimosso il passaggio intermedio della data negli eventi.
- Scorciatoie Acquisto e Gioco allineate più a destra; ripristinata l’illustrazione Kong e corda, anche nella conferma.
- Test Node e sintassi verificati; prova visiva Android da confermare.

## 2026-12-16 — Moduli più compatti e conferme più visibili (v203)
- Conferme animate prolungate a 2,6 secondi, permanenza più lunga prima della dissolvenza; logica delle registrazioni invariata.
- Acquisto e Gioco isolati sul bordo destro, senza didascalia visiva, con nomi accessibili e pallina illustrata.
- Programmi di cura e moduli evento/profilo: tessere illustrate colorate con valori sintetici, campo e descrizione completa solo all’apertura. Cadenze e opzioni richiudibili, campi originali e validazione invariati.
- Verificati sintassi e test Node; resa su Android da confermare.

## 2026-12-16 — Conferme animate, scorciatoie e moduli (v202)
- Conferma illustrata di 1,4 secondi per tutte le categorie dopo la riuscita della transazione locale, comprese registrazioni rapide, Giro completo e prima somministrazione già effettuata. Sincronizzazione e ripristini non generano celebrazioni. Supporto movimento ridotto.
- Acquisto e Gioco in alto nella zampa, Medicina / cura tra i Preferiti nel gruppo rosa; disposizione 4+3 per sei cure e un altro preferito. Tutti gli eventi a colori e accessibili; preferenze modificabili.
- Modifica/Nuovo programma con sezioni illustrate e spiegazione scadenze espandibile; stile dei campi condiviso nei moduli. Logica di salvataggio e campi invariati.
- Test Node mirati e sintassi verificati; resa e funzionamento su Android da confermare.

## 2026-12-16 — Navigazione ad albero (v201)
- La Home è la radice della cronologia; selezionare una scheda principale riporta prima alla radice e sostituisce il ramo precedente. Dialoghi e collegamenti contestuali mantengono i livelli. Quando aperta da My Home, delega i soli stati di navigazione al contenitore same-origin; niente guardia con doppio Indietro, nessuna modifica a dati o archivi.
- Sintassi e test mirati Node sui cambi di scheda e sul reset della radice superati; prova reale Android da confermare.

## 2026-12-15 — Scorciatoia crocchette nella Home (v200)
- Il sacchetto rosso e blu accanto al nome del cane apre direttamente lo stesso link impostato in «Scorte di crocchette».

## 2026-12-15 — Link per comprare crocchette (v199)
- In «Scorte di crocchette», il pulsante «Compra crocchette» apre una pagina vuota finché non viene impostato un indirizzo. La matita apre il campo di modifica; il link viene salvato nel profilo e incluso nel backup.

## 2026-12-09 — Ritorno esplicito a My Home (v198)
- Freccia dell’intestazione e secondo Indietro richiamano la stessa uscita: messaggio confermato al contenitore My Home same-origin oppure navigazione esplicita alla dashboard in apertura autonoma. Il primo Indietro a fine cronologia avvisa anche il contenitore, come My Plants. Corretto il marcatore di uscita dopo un ricaricamento e annullata la conferma in sospeso quando si riprende la navigazione interna.
- Sintassi e percorsi simulati verificati (freccia, doppio Indietro, scadenza, stato precedente e ritorno interno); prova Android reale ancora aperta. Dati e grafica invariati.

## 2026-12-08 — Ricordi e informazioni illustrate (v197)
- Galleria a tre colonne iniziali, regolabile da due a quattro con pinch o pulsanti. Didascalie sfumate; foto aperta con zoom interno e swipe a scala normale. Zoom della pagina disabilitato; controlli espliciti per la griglia. Fumetti e schede complete degli eventi con icone e tessere colorate, dati invariati.
- Sintassi e simulazione direzione/limiti del pinch verificate; grafica e gesti fisici Android/iOS da provare.

## 2026-12-08 — Giro completo con pasto (v196)
- Un tocco registra passeggiata, cacca normale, pipì e pasto di crocchette standard. Passeggiata e pasto sono eventi distinti, salvati e annullati insieme in una transazione. Cure invariate; sintassi e simulazione salvataggio/annullamento verificate. Prova Android aperta.

## 2026-12-08 — Riepilogo My Home (v195)
- Riepilogo minimo in My Home (ultimo pasto, passeggiata, cure in scadenza), solo iframe same-origin verificato. Nessuna modifica agli archivi. Sintassi helper verificata, test Android aperto.

## 2026-12-07 — Gestione permanenze in pensione (v194)
- Legenda dei grafici e guida del ranch aprono lo storico delle permanenze concluse con rimozione individuale e conferma. Rimozione anche dei campi legacy relativi all’intervallo eliminato; luogo, stato corrente e altri dati preservati. Sintassi e regressione legacy simulate; prova Android aperta.

## 2026-12-07 — Periodi in pensione nei grafici (v193)
- Fasce verde salvia semitrasparenti dietro le curve nei grafici temporali, con legenda. Storico delle permanenze conservato nel profilo, recupero dell’ultimo intervallo precedente disponibile e visualizzazione della permanenza attiva. Conteggi invariati; grafico spese per singolo acquisto non alterato.
- Sintassi e simulazione di migrazione, intervalli multipli e filtro verificati; resa Android aperta.

## 2026-12-07 — Pensione con un tocco (v192)
- Configurazione e spiegazione solo se il luogo non è ancora salvato; poi attivazione e rientro immediati. Piccolo «?» accanto al ranch inattivo per rivedere la guida e cambiare il luogo.
- Sintassi e sequenza primo avvio/rientro/riattivazione verificate in simulazione; prova Android aperta.

## 2026-12-07 — Ranch in evidenza (v191)
- Ranch inattivo più in basso a sinistra, in posizione assoluta; attivo al centro, più grande e con alone caldo. Esempio generico «dai nonni»; riutilizzo del luogo già salvato nel profilo invariato. Sintassi verificata; resa Android aperta.

## 2026-12-07 — Ranch della pensione (v190)
- Casetta sostituita da ranch illustrato con staccionata, in basso a sinistra della Home, più distante dalla data. Stato attivo ancora evidenziato; comportamento invariato. Sintassi verificata, resa Android aperta.

## 2026-12-07 — Giro completo e modalità pensione (v189)
- Scorciatoia separata dalla zampa: un evento passeggiata con cacca normale e pipì, annullabile in blocco.
- Icona pensione nella Home; luogo personalizzabile, stato persistente nel profilo, promemoria e obiettivi cure sospesi fino al rientro. Nessuna dose o attività presunta viene registrata; programmi invariati.
- Sintassi verificata; prova Android e sincronizzazione reale aperte.

## 2026-12-07 — Ritorno My Home (v185)
- Piccola freccia nell’intestazione verso My Home; dati e navigazione interna invariati. Prova Android aperta.

## 2026-12-06 — Dimensione backup (v184)
- Indicatore del peso del backup e scelta conserva/non inserire se la compressione di un nuovo video fallisce; ottimizzazione automatica dei video esistenti mantenuta. Sintassi verificata; prova Android aperta.

## 2026-12-06 — Video brevi nel cloud (v183)
- Compressione quando supportata, upload a blocchi con verifica integrità al recupero, limiti prudenziali e conservazione locale in caso di errore. Sintassi verificata; compressione, audio e trasferimento reali da testare su Android.

## 2026-12-06 — Foto e aspetto nel cloud (v182)
- Foto interne sincronizzate in documenti indipendenti, copie fino a 150 KiB, impronte SHA-256 per riconciliazione, originali locali preservati; video esclusi. Aspetto e tema inclusi; profilo remoto recuperabile in archivio nuovo senza dati. Sintassi e quattro casi di confronto verificati; prova reale su due dispositivi aperta.

## 2026-12-06 — Cloud senza comandi superflui (v180)
- Stato automatico, account collegato e scaricamento backup; importazione visibile solo senza collegamento cloud. Rimossi dalla schermata i controlli manuali ridondanti; backup già configurati e dati conservati. Foto ancora locali. Sintassi verificata.

## 2026-12-06 — Sincronizzazione essenziale (v178)
- Stato cloud e unico comando principale; backup completo, file automatico, disconnessione e ripristino nelle opzioni avanzate chiuse. Nessun cambio ai dati o al motore. Sintassi verificata.

## 2026-12-06 — Ottimizzazione foto esistenti (v177)
- Comando esplicito nelle opzioni backup; prepara copia completa con originali, richiede conferma, riduce solo immagini oltre 100 KiB se la nuova copia è più piccola. Video e altri dati preservati; sintassi verificata, prova Android aperta.

## 2026-12-06 — Fotografie leggere (v176)
- Nuove foto del profilo e del diario (anche da condivisione) ridotte a 900 px, JPEG adattivo con obiettivo 100 KiB. Originali di galleria, foto già archiviate, backup importati e video invariati.
- Sintassi verificata; test reale su Android aperto. Foto ancora escluse dal cloud.

## 2026-12-06 — Cloud e condivisione backup (v175)
- Collegamento Google opt-in, sincronizzazione per record con confronto a tre vie e conflitti non sovrascritti; media esclusi dal cloud, backup completo condivisibile. Cache aggiornata.
- Verificati sintassi e sei casi di riconciliazione/filtraggio; test end-to-end Firebase e Android su due dispositivi ancora da effettuare.

## 2026-12-06 — Sincronizzazione e sicurezza (v174)
- Unificati backup e protezione dati; azione principale di aggiornamento del file, stato e ultimo salvataggio, opzioni avanzate separate. Nessuna modifica allo schema o al ripristino; non è ancora sincronizzazione cloud bidirezionale.
- Sintassi JavaScript verificata; prova su Android aperta.

## 2026-12-05 — Più contrasto in «Tutti gli eventi»
- Le voci già disponibili dalla Home hanno sfondo trasparente, icone grigie attenuate ed etichette leggibili. Le altre voci hanno sfondo pieno e titolo in evidenza.
- File interessati: `index.html` e `sw.js` (cache v173). Verificate le regole selettive per trasparenza, etichette e focus.

## 2026-12-05 — Gerarchia visiva di «Tutti gli eventi»
- Attenuati pulsanti e icone delle voci con etichetta «Preferiti» o «Oggi in breve». Le etichette conservano il contrasto e le altre voci hanno uno sfondo e un bordo più evidenti.
- File interessati: `index.html` e `sw.js` (cache v172). Verificata la selezione degli stili nel CSS.

## 2026-12-05 — Palette di «Tutti gli eventi»
- Le sei categorie hanno tinte leggere distinte, riprese dalla palette dell’app e applicate anche ai pulsanti e alle etichette.
- File interessati: `index.html` e `sw.js` (cache v171). Verificate applicazione delle sei palette e presenza delle etichette nel markup.

## 2026-12-05 — Pasti nel Diario e scorciatoie riconoscibili
- Gli eventi di alimentazione registrati come pasto mostrano «Pasto» nelle cronologie. Il tipo di alimento e le aggiunte restano nei dettagli.
- «Tutti gli eventi» indica le voci già presenti in «Oggi in breve» o nei Preferiti in base alla configurazione del profilo.
- File interessati: `index.html` e `sw.js` (cache v170). Verificati titoli e combinazioni delle etichette nel markup.

## 2026-12-05 — Punti interrogativi visibili sopra le icone
- Le tappe delle Impostazioni lasciano visibile la parte sporgente dei pulsanti di aiuto, anche quando il punto interrogativo è sorteggiato sopra l’icona.
- File interessati: `index.html` e `sw.js` (cache v169). Verificata la regola di stile limitata alle Impostazioni.

## 2026-12-05 — Punti interrogativi lungo tutto il perimetro
- Le posizioni dei sei «?» vengono sorteggiate lungo l’intero perimetro delle icone a ogni apertura di Impostazioni. Lo spazio attorno alle icone lascia liberi i testi.
- File interessati: `index.html` e `sw.js` (cache v168). Verificati quadranti, margini e collisioni su 300 disposizioni simulate.

## 2026-12-05 — Posizioni casuali per i punti interrogativi
- All’apertura di Impostazioni varia la posizione dei sei comandi di aiuto lungo i bordi esterni. Le posizioni restano stabili durante la visita.
- File interessati: `index.html` e `sw.js` (cache v167). Verificate estrazione, stabilità e applicazione delle posizioni nel markup.

## 2026-12-05 — Punti interrogativi nelle impostazioni
- Riposizionati i sei comandi di aiuto sul bordo esterno delle icone. Nella disposizione compatta è previsto spazio sopra il sentiero per i comandi che sporgono verso l’alto.
- File interessati: `index.html` e `sw.js` (cache v166). Verificati per calcolo posizione e margini su 16 combinazioni di schermo.

## 2026-12-05 — Indietro tra pop-up e conferma di uscita
- Indietro ripristina il pop-up precedente, compresi campi e scorrimento, anche dopo aver seguito un collegamento a un’altra scheda. Un campo aperto galleggiante si chiude prima della scheda di registrazione.
- Alla fine della cronologia compare «Tocca di nuovo Indietro per chiudere l’app». Una seconda pressione entro 2,5 secondi prosegue con il comportamento del dispositivo.
- File interessati: `index.html` e `sw.js` (cache v165). Verificati sintassi e percorsi con History API simulata.

## 2026-12-05 — Alone di Storico salute e Cure
- Alla chiusura di Storico salute da Statistiche si illumina l’intera sagoma del polpastrello. Rafforzato l’alone sull’icona Cure nella barra.
- File interessati: `index.html` e `sw.js` (cache v164). Verificati i bersagli dell’effetto e la modalità con movimento ridotto tramite simulazione.

## 2026-12-05 — Dimensione della pasticca e rimandi in Statistiche
- Ridimensionata la pasticca di «Cure attive». In Statistiche, aggiunto il simbolo del Diario su Alimentazione e quello di Cure su Storico salute.
- File interessati: `index.html` e `sw.js` (cache v163). Verificati sintassi JavaScript e simboli nel markup generato.

## 2026-12-05 — Ritorno alla vista precedente
- Chiudendo Storico salute dopo averlo aperto da Statistiche, si illuminano l’icona di Cure e quella di Storico salute.
- Il tasto Indietro chiude il popup aperto o ripristina la schermata precedente con i filtri di Diario, Statistiche e Ricordi e la posizione di scorrimento. Le schede aperte dalla barra mantengono il comportamento di apertura predefinito.
- File interessati: `index.html` e `sw.js` (cache v162). Verificati sintassi JavaScript e flusso di navigazione con History API simulata.

## 2026-12-05 — Icone di Cure e Benessere
- Usata la pasticca di Cure anche nella barra in basso, nella pagina Cure e nei richiami della Home. Nel Diario, Benessere usa il cuore.
- File interessati: `index.html` e `sw.js` (cache v161). Verificate la sintassi JavaScript e le associazioni delle icone di barra e Diario.

## 2026-12-05 — Colori più tenui per il sacchetto
- Ridotta la saturazione dell’icona del sacchetto per accordare blu e rosso alla palette dell’app.
- File interessati: `index.html` e `sw.js` (cache v160). Filtro verificato in Chromium nei due temi.

## 2026-12-05 — Alone leggero per «Aggiungi evento»
- Il comando secondario della Cronologia ha un alone appena visibile, sfumato verso i bordi.
- File interessati: `index.html` e `sw.js` (cache v159). Verificati in Chromium a 320, 390 e 960 px nei due temi, con cronologia vuota e popolata, apertura delle schede e riavvio offline.

## 2026-12-05 — Azioni secondarie e scia delle scorte
- Foto e video, Altri dettagli e Data e ora usano comandi più discreti in tutte le schede di registrazione.
- Una scia curva tratteggiata collega gli acquisti in «Durata delle scorte» nell’ordine già mostrato. Il sacchetto di crocchette è illustrato in blu e rosso con lupo e cervo.
- File interessati: `index.html` e `sw.js` (cache v158). Verificati in Chromium i comandi, la cronologia e il caricamento dell’icona a 320, 390 e 960 px nei due temi.

## 2026-12-05 — «Aggiungi evento» come azione secondaria
- Nella Cronologia il comando appare come testo con un piccolo «+», senza sfondo. L’area di tocco e lo spazio sopra l’elenco restano comodi.
- File interessati: `index.html` e `sw.js` (cache v157). Verificati in Chromium a 320, 390 e 960 px nei due temi, con cronologia vuota e popolata, apertura delle schede e riavvio offline.

## 2026-12-05 — Registra un pasto in un passaggio
- «Pasto» parte dalle crocchette e propone subito le aggiunte facoltative. La scelta del momento della giornata è rimossa dalla registrazione. Le classificazioni storiche vengono conservate anche in modifica.
- File interessati: `index.html` e `sw.js` (cache v156). Verificati in Chromium il salvataggio con aggiunta, la modifica di un pasto storico e il flusso separato dello snack.

## 2026-12-05 — Più spazio per «Aggiungi evento» nel Diario
- Il pulsante della Cronologia ha un fondo caldo, un segno più nel cerchio e uno spazio dedicato sopra l’elenco o il riquadro vuoto.
- File interessati: `index.html` e `sw.js` (cache v155). Verificati in Chromium a 320, 390 e 960 px nei due temi lo spazio attorno al pulsante, l’apertura della scheda corretta e la riapertura offline.

## 2026-12-05 — Registra dalla cronologia e riparti dalla vista iniziale
- «Aggiungi evento» nella cronologia del Diario apre la registrazione del ramo selezionato. Nelle categorie che comprendono più tipi propone le relative scelte. Il comando è disponibile anche quando l’elenco è vuoto.
- Al cambio di scheda la vista torna alle impostazioni iniziali. I collegamenti diretti aprono la sezione o il filtro indicato. Un salvataggio nella stessa scheda conserva la vista corrente.
- «Salute» diventa «Sintomi e osservazioni». Nel campo di testo compaiono esempi come tosse, starnuti e morsi alla coda.
- File interessati: `index.html` e `sw.js` (cache v154). Verificati in Chromium a 320, 390 e 960 px nei due temi i rami del Diario, il salvataggio di una visita, il cambio scheda, i collegamenti diretti e la riapertura offline.

## 2026-12-05 — Conteggi leggibili e nomi dei filtri del Diario
- In Statistiche → Alimentazione i conteggi sono racchiusi in piccoli ovali accanto alle icone. Anche i numeri a più cifre restano su una riga.
- Nel Diario i libri di Passeggiate e bisogni, Cure, Benessere e Acquisti riprendono il nome della categoria. Terapie è un ramo di Cure. Gli eventi con il titolo predefinito dei Ricordi si chiamano «Foto / video». Restano visibili i titoli personalizzati.
- File interessati: `index.html` e `sw.js` (cache v153). Verificati in Chromium i due temi a 320, 390 e 960 px, i conteggi a due cifre, i filtri, le voci precedenti e la riapertura offline.

## 2026-12-05 — Nomi e scie sfumate nei filtri ad albero
- Nel Diario e in Statistiche → Alimentazione ogni filtro mostra l’icona e il nome, su due righe se serve. In Alimentazione resta visibile il conteggio accanto all’icona.
- La scia e il suo bagliore sfumano prima e dopo ogni nodo, lasciando in evidenza l’icona. L’alone è più marcato sulla scelta attiva.
- File interessati: `index.html` e `sw.js` (cache v152). Verificati in Chromium i due temi a 320, 390 e 960 px, filtri, conteggi, passaggio al Diario e riapertura offline.

## 2026-12-05 — Filtri a icone nel Diario e stelline in Home
- I filtri secondari del Diario occupano meno spazio. Le icone seguono i sentieri esistenti, con un alone tenue sui passaggi intermedi e più marcato sulla scelta attiva.
- Il fumetto di Amara mantiene il richiamo ogni 15 secondi. Dopo l’ingrandimento e il tremolio parte una scia di stelline dorate. Il promemoria si illumina quando la scia lo raggiunge.
- File interessati: `index.html` e `sw.js` (cache v151). Verificati in Chromium i filtri a 320, 390 e 960 px nei due temi, l’ordine del richiamo, l’uscita dalla Home durante la scia, il movimento ridotto e il riavvio offline.

## 2026-12-05 — Il fumetto di Amara si anima con il promemoria
- Ogni 15 secondi il fumetto si ingrandisce leggermente, tremola e torna alla dimensione normale. Il fondo si scalda per un istante e brilla l’elemento indicato dal messaggio mostrato.
- File: `index.html`, `sw.js` (cache v150). Verificati in Chromium cadenza, fasi, cambio del messaggio e relativo bagliore, movimento ridotto.

## 2026-12-05 — Nodi delle scie e filtri delle aggiunte nel Diario
- La foglia attiva ha il bagliore più marcato. I nodi intermedi lungo il percorso ricevono un alone più tenue.
- Nel Diario, «Con aggiunte» ha tre rami selezionabili per Pasta / riso, Frutta e verdura e Umido.
- File: `index.html`, `sw.js` (cache v149). Verificati in Chromium a 320, 390 e 960 px nei due temi selezione unica, nodi intermedi e filtri delle singole aggiunte.

## 2026-12-05 — Tremolio più visibile nella Home
- Le icone incomplete di «La nostra giornata» si ingrandiscono fino a 1,7 volte, oscillano brevemente e tornano alla dimensione normale.
- File: `index.html`, `sw.js` (cache v148). Verificati in Chromium ordine delle fasi, scala massima e intervalli casuali delle sole icone incomplete.

## 2026-12-05 — Scie evidenziate nei filtri ad albero
- Nel Diario e nel pannello Alimentazione, le scie si illuminano dalla radice fino al filtro attivo. I nodi intermedi conservano il loro aspetto.
- File: `index.html`, `sw.js` (cache v147). Verificati in Chromium a 320, 390 e 960 px nei due temi percorso di Umido, selezione di un solo pulsante, ripristino e ingresso dal pannello nel Diario.

## 2026-12-05 — Tremolio casuale e rotazione dei promemoria
- Le icone incomplete di «La nostra giornata» tremolano insieme, a intervalli casuali fra 7 e 15 secondi. Il fumetto segue un ritmo indipendente.
- Dopo ogni bagliore il fumetto passa al promemoria successivo. Il giro parte dalle cure e prosegue con le attività ancora da completare.
- File: `index.html`, `sw.js` (cache v146). Verificati in Chromium gli estremi degli intervalli, i due ritmi, il giro dei promemoria, il completamento e l’uscita dalla Home.

## 2026-12-05 — Sentieri dei filtri in Alimentazione
- Nel pannello delle Statistiche, «Tutti i pasti» si dirama verso Solo crocchette, Con aggiunte e Snack. Da Con aggiunte partono tre scie per Pasta / riso, Frutta e verdura e Umido. La disposizione lascia spazio all’anteprima degli eventi.
- File: `index.html`, `sw.js` (cache v145). Verificati in Chromium a 320, 390 e 960 px nei due temi disposizione, filtri, anteprima, periodo e collegamento al Diario.

## 2026-12-05 — Richiami visivi della Home
- Le icone incomplete di «La nostra giornata» si animano a piccoli intervalli sfalsati. Il fumetto di Amara e le schede o i polpastrelli a cui rimanda brillano insieme durante il richiamo.
- Il fumetto dà precedenza alle cure da registrare o vicine, mostrando fino a due nomi, poi alle attività incomplete. Il movimento ridotto disattiva i richiami automatici.
- File: `index.html`, `sw.js` (cache v144). Verificati in Chromium a 320, 390 e 960 px nei due temi priorità, animazioni, tocco sul fumetto e movimento ridotto.

## 2026-12-05 — Alimentazione filtrabile e divisori più tenui
- In Statistiche, «Alimentazione» mostra per impostazione iniziale gli ultimi cinque pasti del periodo. Si può filtrare per sole crocchette, pasti con aggiunte, singola aggiunta o snack. Il Diario apre lo stesso filtro e periodo.
- I divisori delle cronologie hanno linee più leggere e date meno marcate.
- File: `index.html`, `sw.js` (cache v143). Verificati in Chromium a 320, 390 e 960 px nei due temi filtri, anteprima, cambio periodo, apertura del Diario e separatori.

## 2026-12-05 — Griglie illustrate nelle schede
- In Nuovo acquisto le nove categorie occupano una griglia a tre colonne a tutta larghezza, con icone e stato selezionato evidenziato.
- Lo stesso stile è usato per le scelte nelle schede, comprese categorie, pasti e aggiunte, salute, comportamento e gioco.
- File: `index.html`, `sw.js` (cache v142). Verificati in Chromium a 320, 390 e 960 px nei due temi selezione, tastiera, campi delle crocchette e salvataggio di acquisti e pasti.

## 2026-12-05 — Riepiloghi del grafico e nomi dei pasti
- Nei fumetti del grafico Cacche e Pasti hanno un titolo colorato con il numero e i dettagli sotto. Pipì, Passeggiate e Snack mantengono il riepilogo semplice.
- Nel Diario «Alimentazione» raggruppa pasti e snack. Il pannello delle Statistiche dedicato ai soli pasti si chiama «Pasti».
- File: `index.html`, `sw.js` (cache v141). Verificati in Chromium a 320, 390 e 960 px nei due temi i fumetti e la distinzione tra Pasti e Alimentazione.

## 2026-12-05 — Ricordi e testi scorrevoli
- La sezione «Ricordi» presenta soltanto Foto e Video. Nel Diario, la categoria «Ricordi / Giochi» raccoglie entrambe le voci.
- Le etichette e i valori lunghi delle caselle, i titoli degli allegati e il sottotitolo del Diario scorrono orizzontalmente quando lo spazio manca. Con il movimento ridotto il testo va a capo.
- File: `index.html`, `sw.js` (cache v140). Verificati in Chromium a 320, 390 e 960 px nei due temi filtri, etichette e valori della visita veterinaria, titoli degli allegati e movimento ridotto.

## 2026-12-05 — Riepilogo cacche e registrazione illustrata
- Nel fumetto delle statistiche, il totale delle cacche è un titolo separato da certezza e consistenza.
- Le schede degli eventi riuniscono Foto e video, Altri dettagli e Data in comandi illustrati. Il peso usa un unico campo in evidenza. L’icona del gioco raffigura un Kong e una corda annodata.
- File: `index.html`, `sw.js` (cache v139). Verificati in Chromium a 320, 390 e 960 px nei due temi il riepilogo, i comandi illustrati e il salvataggio di peso e gioco.

## 2026-12-05 — Cacche in un tocco e guida dei polpastrelli
- In Home, il tocco breve su Cacche salva subito una cacca certa con consistenza normale. Tenendo premuto si possono specificare certezza e consistenza.
- Il fumetto parla di polpastrelli, distingue Cacche e Pasti con due colori e spiega quando usare «Non sono sicuro».
- File: `index.html`, `sw.js` (cache v138). Verificati in Chromium tocco simulato, dettagli salvati, registrazione dei pasti e fumetto nei due temi a 320, 390 e 960 px.

## 2026-12-05 — Da Prossime scadenze alla cura in Home
- Toccando una cura nel pannello del palmo si apre la Home, con la scheda corrispondente al centro e un breve alone. Una cura futura compare durante quella visita alla Home. «Registra» mantiene l’azione separata.
- File: `index.html`, `sw.js` (cache v137). Verificati in Chromium a 320, 390 e 960 px il salto alle cure attive e future, l’evidenziazione nei due temi e la registrazione dal pulsante dedicato.

## 2026-12-05 — Punti interrogativi delle Impostazioni
- I sei aiuti sono distribuiti ad altezze diverse, vicino alla sommità o sui lati delle icone.
- File: `index.html`, `sw.js` (cache v136). Verificate in Chromium disposizione e apertura dei fumetti nei due temi, con le varianti corta e alta del sentiero.

## 2026-12-05 — Aiuti sfalsati e categorie oltre l’anteprima
- I sei punti interrogativi delle Impostazioni occupano posizioni diverse attorno alle rispettive icone.
- Nello Storico salute «Mostra altri» pulsa delicatamente se una categoria selezionata compare solo dopo i primi otto eventi. Con movimento ridotto l’evidenziazione è statica.
- File: `index.html`, `sw.js` (cache v135). Verificati in Chromium a 320, 390 e 960 px, nei due temi, apertura dei fumetti, filtri combinati, caso Antiparassitario e movimento ridotto.

## 2026-12-05 — Storico salute in Statistiche e guide delle Impostazioni
- In Statistiche, «Storico salute» sostituisce «Eventi per categoria» e apre lo stesso pannello in Cure. I filtri aggiornano un’unica cronologia al di sotto dei controlli, senza sovrapposizioni.
- Il riquadro «7 giorni» torna sempre al riepilogo giornaliero degli ultimi sette giorni. I periodi più lunghi restano nel selettore in alto.
- Ogni tappa delle Impostazioni ha un punto interrogativo che apre la guida di Amara.
- File: `index.html`, `sw.js` (cache v134). Verificati in Chromium a 320, 390 e 960 px, nei due temi, apertura dello Storico da Statistiche, filtri combinati, Mostra altri, ripristino del riepilogo e apertura delle sei guide e dei pannelli.

## 2026-12-05 — Fumetti di Amara e nuove guide
- Più spazio tra testi e contorni nella nuvoletta della Home e nelle guide, anche quando il testo va a capo. La nuvola delle guide resta fissa se il contenuto scorre.
- Nuovi punti interrogativi presso Preferiti, periodo del Diario, Programmi di cura, filtri dello Storico salute, Alimentazione e Conservazione dei dati.
- File: `index.html`, `sw.js` (cache v133). Verificati in Chromium i fumetti a 320, 390 e 960 px nei due temi, apertura dalle schede e dai pannelli, foto e chiusura da tastiera.

## 2026-12-05 — Diario compatto e pressione prolungata in Home
- Accanto a «Tutti», le tre coppie sono disposte in colonne oblique, con Acquisti sopra Ricordi. La guida dell’album distingue i filtri Foto e Video dai contenuti salvati come Ricordi.
- In Home la pressione prolungata su Pasti apre le aggiunte. Su Cacche apre certezza e consistenza. Il fumetto «Tocchi» spiega i gesti.
- File: `index.html`, `sw.js` (cache v132). Verificati in Chromium disposizione a 320, 390 e 960 px, filtri dell’album, pressione prolungata con mouse e tocco simulato e uso da tastiera.

## 2026-12-05 — Sentieri del Diario e guida di Amara
- Le categorie del Diario si aprono come alberi collegati da mini sentieri punteggiati. Le coppie di icone sono disposte in diagonale con un sentiero curvo.
- I punti interrogativi nelle sei sezioni aprono nuvolette accanto al comando, con la foto del cane o l’icona del profilo. Le guide spiegano registrazione, promemoria, filtri, grafici, ricordi e backup.
- File: `index.html`, `sw.js` (cache v131). Verificati in Chromium alberi e coppie a 320, 390 e 960 px, apertura delle guide, foto e chiusura da tastiera.

## 2026-12-05 — Filtri del Diario e guida alle cure in Home
- Accanto a «Cure attive» il punto interrogativo apre la stessa guida ai promemoria della scheda Cure. Il Diario si apre dall’inizio anche quando si arriva da una finestra di dialogo.
- Nel Diario «Tutti» precede tre coppie di categorie. Un filtro ad albero distingue tutti gli alimenti, i pasti, gli snack e le varianti del pasto. I pasti con aggiunte sono separati per mese.
- File: `index.html`, `sw.js` (cache v130). Verificati in Chromium i collegamenti al Diario, il raggruppamento mensile e la disposizione dei filtri a 320, 390 e 960 px.

## 2026-12-05 — Promemoria più chiari e approfondimenti consultabili
- Rimossi i testi ripetitivi da Home e Statistiche. Cure spiega con orari concreti come si ricalcola il promemoria dopo una registrazione. Il fumetto della giornata spiega il passaggio delle 02:00.
- Alimentazione permette di cambiare il periodo delle Statistiche direttamente dal pannello. La consistenza delle feci si consulta per data e ora. Le categorie mostrano i conteggi e aprono il Diario filtrato.
- File: `index.html`, `sw.js` (cache v129). Verificati in Chromium il periodo condiviso, i dettagli della cronologia e i collegamenti al Diario, il peso e la tabella.

## 2026-12-04 — Filtri dello Storico salute e nuovo ordine in Cure
- La zampa ha un dito «Vaccini» e termina con «Storico salute». «Visite e controlli» raccoglie i promemoria datati. L’antiparassitario si ritrova nello Storico salute e nelle cure attive quando programmato.
- «Filtra eventi» nello Storico salute consente di combinare le sole categorie e cure già registrate. Il sentiero delle Impostazioni usa più spazio sugli schermi alti.
- File: `index.html`, `sw.js` (cache v128). Verificati in Chromium combinazione e azzeramento dei filtri, apertura dei pannelli, geometria e visibilità dei comandi senza scorrere.

## 2026-12-04 — Impostazioni in una schermata
- Il sentiero delle Impostazioni passa su tre curve orizzontali. Sulle finestre più basse, due curve raccolgono le stesse sei icone.
- File: `index.html`, `sw.js` (cache v127). Verificati in Chromium i sei comandi visibili senza scorrere e l’apertura dei pannelli a 320×568, 360×640, 390×735 e 960×720 px.

## 2026-12-04 — Icone delle Impostazioni in primo piano
- Le sei icone lungo il sentiero sono più grandi e distanziate. Scia, abeti e ape sono più tenui e leggermente sfocati.
- File: `index.html`, `sw.js` (cache v126). Verificati in Chromium dimensioni, spaziatura e apertura dei sei pannelli a 320, 390 e 960 px.

## 2026-12-04 — Zampa di Cure e sentiero delle Impostazioni
- In Cure la zampa è più grande, al centro e prima del riepilogo. Il palmo evidenzia «Prossime scadenze» con un’icona più grande.
- Le sei Impostazioni si susseguono lungo una scia punteggiata, con piccoli abeti e un’ape.
- File: `index.html`, `sw.js` (cache v125). Verificati in Chromium a 320, 390 e 960 px i contorni, le posizioni lungo il sentiero e l’apertura dei pannelli.

## 2026-12-04 — Registrazione delle somministrazioni fuori programma
- Dalle card di Home e da Prossime scadenze si può confermare una somministrazione già effettuata anche fuori orario. Il contatore include le registrazioni extra e può superare il previsto.
- Le cure a intervallo si ricalcolano dall’ultima somministrazione effettiva. Quelle ai pasti mantengono gli orari impostati e una registrazione extra non occupa il prossimo pasto.
- File: `index.html`, `sw.js` (cache v124). Verificati in Chromium conferma e annullamento, doppio tocco, modifica, soglia delle 02:00, pasti e intervalli a ore, giorni, settimane e mesi.

## 2026-12-04 — Cure in Home e archivio acquisti
- In Home le card delle cure continuano a mostrare la prossima dose. «Prossime scadenze» è nella scheda Cure. In Home compare un avviso per il richiamo o controllo più vicino, se è previsto oggi o entro tre giorni. L’avviso apre il dettaglio.
- In Statistiche «Scorte di crocchette» raccoglie la durata e la stima delle scorte. Da lì e da Spese, «Vedi acquisti nel Diario» apre lo storico degli acquisti.
- File: `index.html`, `sw.js` (cache v123). Verificati in Chromium Home con e senza cure, avvisi, scadenze e collegamenti agli acquisti.

## 2026-12-04 — Ciuffi d’erba verdini
- Lo sfondo a ciuffi d’erba e scie usa un verde tenue differenziato nei temi chiaro e scuro.
- File: `index.html`, `sw.js` (cache v122). Verificati in Chromium i due temi, le sei schede, i dialoghi e lo sfondo a ossicini delle cronologie.

## 2026-12-04 — Ciuffi d’erba e scie olfattive
- Piccoli ciuffi d’erba e brevi scie tratteggiate accompagnano lo sfondo generale e i dialoghi. Il motivo è appena più visibile dei semi e compare anche dietro le zampe. Le cronologie di Home e Diario conservano gli ossicini.
- File: `index.html`, `sw.js` (cache v121). Verificati in Chromium i due temi, le sei schede, i dialoghi e i tocchi sui polpastrelli a 320, 390 e 960 px.

## 2026-12-04 — Sfondo del Diario e delle zampe
- Tutta la cronologia del Diario riprende lo sfondo a ossicini degli Ultimi eventi in Home. Dietro le zampe principali di Home e Cure compaiono piccoli semi d’erba più tenui.
- File: `index.html`, `sw.js` (cache v120). Verificati in Chromium i due temi, la cronologia e i tocchi sui polpastrelli a 320, 390 e 960 px.

## 2026-12-04 — Croccantini a osso e cronologie più leggere
- Lo sfondo di Ultimi eventi dal diario usa piccoli croccantini a forma di osso. Le anteprime delle cronologie condividono il comando centrato «+ Mostra altri», con due filetti ai lati, e «Mostra meno» quando sono aperte.
- File: `index.html`, `sw.js` (cache v119). Verificati in Chromium il motivo, i due temi, il comando con tocco e tastiera e lo Storico salute.

## 2026-12-04 — Sfondo leggero per Ultimi eventi dal diario
- In Home la sezione è più distante dai Preferiti. Titolo e cronologia condividono un fondo tenue con croccantini sparsi, in tema chiaro e scuro.
- File: `index.html`, `sw.js` (cache v118). Verificati in Chromium il layout a 320, 390 e 960 px, il motivo di sfondo, la serpentina e il fumetto degli eventi.

## 2026-12-04 — Ultimi eventi dal diario in Home
- La Home usa le stesse curve e la stessa disposizione di icone e orari del Diario. La sezione si chiama «Ultimi eventi dal diario» e il pulsante dei Preferiti «Tutti gli eventi».
- Rimossa dalla Home la scorciatoia «Crocchette e acquisti», disponibile nelle Statistiche.
- File: `index.html`, `sw.js` (cache v117). Verificati in Chromium a 320, 390 e 960 px la corrispondenza delle due scie, il selettore degli eventi, gli acquisti nelle Statistiche e la scorciatoia delle scadenze.

## 2026-12-04 — Icone più grandi nelle zampe
- In Home, Cure e Programmi di cura le icone occupano più spazio nei polpastrelli. Etichette e contatori restano dentro le sagome.
- File: `index.html`, `sw.js` (cache v116). Verificati in Chromium il contenimento a 320, 390 e 960 px e i tocchi sui polpastrelli.

## 2026-12-04 — Polpastrelli di Cure e cronologia in Home
- In Cure e nel selettore a cinque programmi le sagome sono pulsanti, con icone e testi dentro i contorni. La scorciatoia dalla Home illumina il palmo di Prossime scadenze.
- «Registra dai preferiti» rende esplicito il ruolo delle scorciatoie. «Ultimi eventi» mostra direttamente in Home le dieci voci più recenti, lungo la scia del Diario, con «Mostra più» e i dettagli al tocco.
- File: `index.html`, `sw.js` (cache v115). Verificati in Chromium a 320, 390 e 960 px il layout delle zampe, i popup, la scia e la comparsa di un evento appena salvato in Home e nel Diario.

## 2026-12-04 — Polpastrelli interattivi e nuvoletta centrata
- Nella Home il testo della nuvoletta è centrato e più distante dai bordi.
- Ogni polpastrello, incluso il palmo, è un pulsante che contiene icona, contatore ed etichetta. I contorni mantengono il colore di stato.
- File: `index.html`, `sw.js` (cache v114). Verificati in Chromium il layout a 320, 390 e 960 px, il contenuto dentro i contorni e la registrazione dalla zampa.

## 2026-12-04 — Mignolino della zampa e nuvoletta di Amara
- Nella Home i primi tre polpastrelli si spostano leggermente a destra. Snack scende a lato del palmo, con un contorno inclinato e separato.
- Il fumetto della Home è una nuvoletta irregolare rivolta verso il profilo. Amara parla in prima persona e il tocco continua a evidenziare il contatore o la cura indicata.
- File: `index.html`, `sw.js` (cache v113). Verificati in Chromium il layout a 320, 390 e 960 px, il testo in prima persona, il tocco sul fumetto e la scorciatoia delle scadenze.

## 2026-12-04 — Contorni della zampa e scorciatoia nella griglia Cure
- Il colore di stato resta sul contorno dei polpastrelli nella Home, lasciando in primo piano le icone.
- Prossime scadenze usa un’icona arrotondata nello slot in basso a destra quando l’ultima riga delle cure attive è incompleta. Con righe piene compare accanto al titolo. Il tocco porta a Cure ed evidenzia la destinazione.
- File: `index.html`, `sw.js` (cache v112). Verificati in Chromium i contorni e la disposizione con zero e da una a sei cure attive a 320, 390 e 960 px.

## 2026-12-04 — Polpastrelli colorati nella Home
- La Home riusa la sagoma della zampa di Cure, con le stesse dimensioni per i tre polpastrelli principali e il palmo dei Pasti. Snack è più in basso e più esterno.
- Giallo, verde e rosso riempiono i polpastrelli in base allo stato del contatore. Le scorciatoie e l’icona Prossime scadenze conservano il comportamento precedente.
- File: `index.html`, `sw.js` (cache v111). Verificati in Chromium dimensioni comparabili a 320, 390 e 960 px, colori nei due temi, registrazione e scorciatoia delle scadenze.

## 2026-12-04 — Contatori della Home a zampa
- Quando sono visibili tutti e cinque i contatori, i Pasti occupano il palmo. Passeggiate, Cacche e Pipì sono allineati da sinistra a destra, con Snack più in basso ed esterno.
- Le tessere delle cure attive sono più compatte. La scorciatoia con la stessa icona di Prossime scadenze apre Cure e illumina il tasto corrispondente per un secondo. In assenza di cure attive resta il riepilogo nella posizione precedente.
- File: `index.html`, `sw.js` (cache v110). Verificati in Chromium ordine e disposizione a 320, 390 e 960 px, scorciatoia e sua evidenziazione, registrazione di una pipì, preferenze personalizzate e assenza di cure attive.

## 2026-12-04 — Icone delle aggiunte nel Diario
- Nelle cronologie ogni pasto di crocchette con aggiunte affianca al simbolo delle crocchette quello di ciascuna aggiunta registrata. Le etichette delle aggiunte sono leggibili anche con un lettore di schermo.
- File: `index.html`, `sw.js` (cache v109). Verificati in Chromium pasti semplici e pasti con una, due e tre aggiunte, filtri, apertura del fumetto e installazione cache a 320, 390 e 960 px.

## 2026-12-04 — Scia del Diario, pasti leggeri e colori nei fumetti
- I primi tornanti del Diario riprendono il tracciato dello schizzo. Le curve possono rientrare e tornare verso lo stesso lato, oppure attraversare la schermata. Le voci brevi si spingono più ai bordi.
- Ultimi pasti con aggiunte mantiene la scia e il tocco per il dettaglio, con righe senza riquadro di sfondo. I fumetti dei contatori usano colori distinti in entrambi i temi e mettono in risalto le quantità.
- File: `index.html`, `sw.js` (cache v108). Verificati in Chromium il percorso a 320, 390 e 960 px, l’apertura dei pasti e i colori dei fumetti in chiaro e scuro.

## 2026-12-04 — Fumetti dei contatori e confronto acquisti
- I contatori di Programmi di cura, Prossime scadenze e Alimentazione aprono fumetti ancorati al tocco. Riaprendo Programmi di cura si riparte dalla zampa senza selezione.
- Ultimo acquisto e prossima stima sono affiancati. In Alimentazione, Ultimi pasti con aggiunte è separato dai conteggi e segue una scia.
- Le scie del Diario e dei pasti alternano curve di durata e ampiezza variabili, mantenendo la posizione delle voci quando la vista viene ridisegnata.
- File: `index.html`, `sw.js` (cache v107). Verificati in Chromium i fumetti e il ripristino del focus, la riapertura di Programmi, l’affiancamento degli acquisti a 320 e 390 px, la disposizione delle scie e l’installazione della cache.

## 2026-12-04 — Riepiloghi apribili e scia irregolare
- La stima delle crocchette sta a destra in un riquadro autonomo, sopra Durata delle scorte. Ultimi eventi mostra dieci voci e Antiparassitario otto prima di «Mostra più».
- I contatori delle dosi mostrano il dettaglio per cura. Attive e In pausa aprono gli elenchi dei programmi corrispondenti. Un contorno leggero evidenzia la zampa nei due menu.
- La scia del Diario varia l’ampiezza e la lunghezza delle curve tra i gruppi di date. Alimentazione separa i conteggi delle aggiunte dai pasti recenti, che si aprono al tocco.
- File: `index.html`, `sw.js` (cache v106). Verificati in Chromium ampliamento delle anteprime, apertura dei contatori, equivalenza dei popup Home/Statistiche e Home/Cure, layout a 320, 390 e 960 px e installazione cache.

## 2026-12-04 — Popup condivisi e Cure a zampa
- Crocchette e acquisti in Home e Statistiche apre lo stesso riepilogo. Ultimo acquisto in verde, stima isolata a destra, durata separata e scorte storiche in riquadri sfalsati.
- Cure e prossime scadenze in Home e Prossime scadenze in Cure condividono titoli, riepilogo, dosi e richiami. Lo sfalsamento delle dosi è più vicino al centro.
- Le cinque icone di Cure formano una zampa, con Scadenze al centro. Con cinque programmi, anche il selettore dei programmi forma una zampa. Il tocco apre dose, cadenza, note e comandi. Storico salute mostra i primi otto eventi prima di «Mostra più».
- File: `index.html`, `sw.js` (cache v105). Verificati in Chromium equivalenza dei popup, propagazione della modifica di un acquisto, azioni sulle cure e sui programmi, espansione dello storico e installazione cache.

## 2026-12-04 — Riepiloghi della Home e serpentine più marcate
- Cure e prossime scadenze nella Home condivide l’elenco di Scadenze. Le voci di Scadenze e Programmi si alternano sui due lati, con icone e comandi accanto ai dettagli.
- Crocchette e acquisti riunisce peso, spesa e prezzo medio nel riepilogo. La stima della scorta è in evidenza e gli acquisti si alternano nello storico.
- Alimentazione usa tessere illustrate per le categorie di cibo e righe sfalsate e apribili per i pasti con aggiunte. Nel Diario la S è più larga e cambia direzione con meno eventi.
- File: `index.html`, `sw.js` (cache v104). Verificati in Chromium i popup su schermi stretti, la registrazione delle dosi dalla Home e da Cure, la modifica di un acquisto, il fumetto di un pasto e la cache.

## 2026-12-04 — Curve più fluide in Cure e nel Diario
- In Programmi di cura e Prossime scadenze le righe si spostano gradualmente e restano ravvicinate in orizzontale. Nomi e comandi dei programmi riprendono i toni delle illustrazioni.
- Nel Diario la cronologia segue una S più ampia che continua tra le date, con un alone leggero attorno alle icone. Gli orari e i fumetti restano accanto agli eventi.
- File: `index.html`, `sw.js` (cache v103). Verificati in Chromium curve e leggibilità a 320, 390 e 960 px tra tema chiaro e scuro, registrazione, gestione dei programmi, apertura dei fumetti e installazione della cache.

## 2026-12-04 — Cure nello stile del Diario
- Ripristinata la grafica precedente di Diario, Home, scorte e dettagli dei grafici, sostituendo l’intervento della v101.
- Scadenze, programmi e richiami in Cure usano righe compatte senza riquadri e lo sfalsamento originale del Diario. Antiparassitario usa la cronologia per anno, con giorno e ora sulla riga.
- File: `index.html`, `sw.js` (cache v102). Verificati in Chromium il layout a 320, 390 e 960 px tra tema chiaro e scuro, la registrazione di una dose, la modifica e la sospensione/riattivazione dei programmi, l’apertura dei richiami e l’installazione della cache.

## 2026-12-04 — Serpentina nelle Cure e negli elenchi
- L’alternanza sinistra/destra prosegue oltre i separatori di data. Vale anche per Antiparassitario, Ultimi eventi e le cronologie del Diario.
- Card sfalsate in Prossime scadenze, Programmi di cura e Richiami e controlli, anche nei riepiloghi della Home. Lo stesso layout si applica alla durata delle scorte e alle registrazioni nei dettagli dei grafici.
- File: `index.html`, `sw.js` (cache v101). Verificati in Chromium sfalsamento, contenimento, apertura del fumetto e installazione della cache a 320, 390 e 960 px tra tema chiaro e scuro. Verifica sui dispositivi aperta in TODO.md.

## 2026-12-04 — Inserimenti a fumetto
- Salute e sintomi apre il fumetto «Che cosa hai notato?» dal cuore. I campi si aprono al tocco, mostrano il valore confermato e le tendine diventano pulsanti affiancati.
- Gli inserimenti compatti si applicano anche a programmi di cura, profilo, accesso, ricerca e filtri. I dialoghi di registrazione sono più stretti.
- File: `index.html`, `sw.js` (cache v100). Verificati in Chromium registrazione, configurazione iniziale, salvataggio e modifica salute, annullamento, acquisti, date delle statistiche e programmi di cura. Verifica sui dispositivi in TODO.md.

## 2026-12-04 — Cronologia a serpentina e nuvolette
- Le righe si alternano con più slancio, mostrano icona, titolo e orario ravvicinato. La descrizione resta nel dettaglio.
- Il fumetto si ancora sopra l’evento e passa sotto vicino al bordo superiore. La voce selezionata resta ferma.
- File: `index.html`, `sw.js` (cache v99). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Orari centrali e separatori adattati
- Orari vicini alla descrizione e icone orientate verso il lato esterno nelle righe alternate. Il titolo mantiene «Diario» e un sottotitolo più piccolo per il filtro attivo.
- Separatori giornalieri per routine e terapie, settimanali per alimentazione, annuali per acquisti, salute e ricordi.
- File: `index.html`, `sw.js` (cache v98). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Cronologie leggere e varianti del pasto
- Gli eventi negli elenchi per data sono centrati e appena alternati, senza riquadri pieni. Data e ora si spostano sul lato opposto. I titoli usano colori tematici.
- Sotto Pasto sono raggruppati tutti i pasti, solo crocchette e con aggiunte. Guinzagli verdi e giochi hanno simboli distinti anche per gli acquisti con categoria generica e nome riconoscibile.
- File: `index.html`, `sw.js` (cache v97). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Ritocchi alle cronologie e alle categorie
- Gli elenchi per data sono centrati e sfalsati, con date alternate. Il titolo del Diario segue il filtro attivo. L’icona Passeggiate e bisogni combina zampa, cacca e goccia.
- Acquisti separa crocchette e altri articoli. Alimentazione separa pasti di sole crocchette e pasti con aggiunte. Terapie e prevenzione è distinta da Salute e benessere.
- Il filtro Antiparassitario riconosce le applicazioni salvate come eventi dedicati o somministrazioni di un programma antiparassitario. Le registrazioni dedicate entrano anche nelle statistiche di somministrazione.
- File: `index.html`, `sw.js` (cache v96). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Diario per macrocategorie e cronologia
- Icone tematiche sempre visibili con aloni distinti e doppia icona per passeggiate e bisogni. Ricerca e periodo sono comandi compatti.
- Tutti gli eventi sono mostrati in ordine di data all’apertura. La selezione aggiorna la cronologia sotto le icone, con separatori e righe sfalsate, riutilizzate negli altri storici per data.
- File: `index.html`, `sw.js` (cache v95). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Filtri illustrati e guida alla giornata
- Il Diario usa una griglia di categorie illustrate, con il periodo in un riquadro a scomparsa. L’album usa le stesse scelte visive per foto, video e ricordi.
- Dalla Home il pulsante Giornata apre una spiegazione del cambio alle 02:00 con un esempio.
- File: `index.html`, `sw.js` (cache v94). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Grafico unico delle spese e scorciatoie
- Un solo indicatore Spese con un simbolo per registrazione. Il peso compare sulle crocchette; le spese senza prezzo sono a zero sul grafico e permettono di compilare il prezzo.
- Le icone dei progressi aprono i grafici corrispondenti. Ogni cura attiva ha un collegamento al proprio programma.
- File: `index.html`, `sw.js` (cache v93).

## 2026-12-04 — Accesso a tutti gli acquisti
- Il grafico Spese e la scheda Crocchette e acquisti rimandano allo storico completo, inclusi accessori, giochi e acquisti senza prezzo. Resta disponibile il filtro Solo crocchette.
- File: `index.html`, `sw.js` (cache v92).

## 2026-12-04 — Indicatori essenziali e storico compatto
- Il selettore illustrato distingue gli indicatori di routine dagli altri dati. La distanza compare quando è stata registrata nel periodo e la sua media usa solo i giorni con misurazioni.
- Lo Storico salute apre con quattro eventi e permette di estendere o richiudere l’elenco, anche dal fondo.
- File: `index.html`, `sw.js` (cache v91). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Registrazione guidata degli eventi
- I moduli mostrano per primi i campi principali del tipo di evento, con icone e una domanda guida. Note, data e allegati facoltativi hanno riquadri apribili.
- Il gioco offre quattro idee selezionabili. Il pasto offre pulsanti per il momento della giornata e scelte visive per le aggiunte.
- File: `index.html`, `sw.js` (cache v90). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Stima della durata delle crocchette
- La durata delle scorte usa «GG». Una scheda indica durata e data stimata del prossimo acquisto, tenendo conto dei kg dell’ultima scorta.
- La stima privilegia le date di fine scorta registrate. In loro assenza usa i kg e gli intervalli fra acquisti precedenti, dichiarando la base del calcolo.
- File: `index.html`, `sw.js` (cache v89). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Dettagli degli eventi a fumetto
- Le righe di Ultimi eventi e le altre liste di eventi aprono un fumetto accanto alla voce, con icona e dati principali. La scheda completa resta raggiungibile per allegati e modifiche.
- File: `index.html`, `sw.js` (cache v88). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Più colore nelle sezioni
- Intestazioni illustrate e colori coordinati per Home, Diario, Cure, Statistiche, Ricordi e Profilo. Gli stessi colori tornano sulle icone della navigazione.
- Sfumature sulle schede illustrate e accenti più visibili su scadenze, contatori e pulsanti di registrazione.
- File: `index.html`, `sw.js` (cache v87). Verifica visiva aperta in TODO.md.

## 2026-12-04 — Scadenze delle cure illustrate
- Icone più grandi, nomi colorati e contatori lilla. Toni rosa, ambra e verde distinguono le scadenze nei due temi.
- Orario e ultima registrazione restano visibili. Su schermi stretti il pulsante va sotto i dettagli.
- File: `index.html`, `sw.js` (cache v86). Verifica visiva aperta in TODO.md.

## 2026-12-04 — Storico più leggero nelle schede
- Elenco del Diario più stretto, righe con fondo appena sfumato e pulsante di espansione centrato e compatto.
- File: `index.html`, `sw.js` (cache v85). Verifica visiva aperta in TODO.md.

## 2026-12-04 — Schede illustrate in sovrimpressione
- Titolo unico e riepilogo illustrato più compatto nelle schede aperte dalle sezioni. Riepilogo caldo per Alimentazione e Acquisti.
- Date separate da una linea, righe dello storico più compatte e orari evidenziati. L’elenco espanso mostra «Mostra meno».
- File: `index.html`, `sw.js` (cache v84). Verifica visiva aperta in TODO.md.

## 2026-12-04 — Ritocchi alle sezioni del diario
- Diario: filtri e modalità di ordinamento raccolti nello stesso riquadro.
- Cure e Profilo: freccia sulle icone che aprono una scheda.
- Statistiche: evidenziato il periodo selezionato, incluso «Tutto».
- Ricordi: un solo pulsante illustrato e compatto per aggiungere foto o video.
- File: `index.html`, `sw.js` (cache v83). Verifica su dispositivo aperta in TODO.md.

## 2026-12-04 — Ritocchi visivi alla Home
- Mini progresso raccolto in un riquadro sottile, con icone distribuite lungo tutta la riga e cifre più leggibili.
- Guida riconoscibile dal pulsante «Tocchi» e freccia nel fumetto di Amara per suggerire il collegamento al contenuto evidenziato.
- File: `index.html`, `sw.js` (cache v82). Verifica visiva aperta in TODO.md.

## 2026-12-04 — Guida e fumetto interattivo nella Home
- La guida ai tocchi si apre dal pulsante «?» in un fumetto sopra i contatori. L’orario della giornata è allineato a destra.
- Il fumetto di Amara evidenzia il contatore, il riepilogo o la cura indicata. Se c’è una dose scaduta, indica la prima da registrare in ordine di scadenza.
- File: `index.html`, `sw.js` (cache v81). Verificati sintassi JavaScript e instradamento delle evidenziazioni. Verifica visiva su dispositivo aperta in TODO.md.

## 2026-12-04 — baseline documentale
Ultimi commit osservati (messaggi GitHub, non attestazione di test):
- `d8c7a4f` Bump cache to v80
- `13a9523` Polish home speech, mini progress, and visual tap guide
- `db54d8d` Bump cache to v79
- `097edab` Place speech beside profile and compact daily progress
- `a9ad8e6` Bump service worker cache to v78
- `1148510` Add living landscape and interactive daily companion to Home
- `013d436` Bump service worker cache to v77
- `7f827e3` Make icon menus and dialogs more illustrative with contextual summaries
- Predisposta documentazione di continuità, senza modifiche al codice applicativo.
Per lo storico completo consultare Git. Aggiungere nuove voci sintetiche con data, modifiche, file e test.

