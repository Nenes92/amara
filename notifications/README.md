# Promemoria antiparassitario di Vita di Amara

Il Worker dedicato invia un avviso alle 08:00 (Europe/Rome) il giorno prima della scadenza e un altro il giorno della scadenza. Vita di Amara invia la prossima data quando il dispositivo è online. La data viene ricalcolata dalle somministrazioni registrate e cancellata dal calendario del Worker se il programma viene sospeso o eliminato.

## Installazione iniziale

Con Node.js 22.13 o superiore, nella cartella `notifications`, eseguire `npm ci` e `npm run setup`. Usare un account Cloudflare Workers Free. Lo script crea o riusa solo il Worker e il database `amara-reminders`. Conservare il file locale ignorato da Git per mantenere le chiavi VAPID e il codice di collegamento ai successivi aggiornamenti.

In Vita di Amara aprire **Cure → Programmi di cura → Antiparassitario → Promemoria**. Incollare nel campo il collegamento privato mostrato dal setup e toccare **Attiva promemoria**. Quando si registra una nuova dose offline, riaprire l’app online per sincronizzare la nuova data. La notifica apre la sezione Cure.

Un collegamento di attivazione monouso può essere emesso inserendo l’hash SHA-256 del codice e la scadenza nella tabella D1 `pairings`. Il dispositivo riceve una credenziale specifica e conserva quella per le sincronizzazioni successive.

Il flusso invia al Worker l’iscrizione push, l’identificativo del dispositivo e la data della cura selezionata. Il collegamento privato resta sul dispositivo.
