<p align="center"><img src="build/icon.png" width="96" height="96" alt="Cardfall"></p>

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · **Italiano**

<div align="center">

# Cardfall

**Un idler di carte collezionabili Steam, tranquillo e sicuro, per Windows.**
Accedi con un codice QR, lascia che i tuoi giochi «girino» e guarda cadere le carte.

[![CI](https://github.com/blgymtr/cardfall/actions/workflows/ci.yml/badge.svg)](https://github.com/blgymtr/cardfall/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/blgymtr/cardfall)](https://github.com/blgymtr/cardfall/releases/latest)
[![Licenza: MIT](https://img.shields.io/badge/licenza-MIT-green.svg)](LICENSE)

<img src="docs/screenshots/app-dark.png" alt="Finestra principale di Cardfall (dati dimostrativi)" width="860">

<sub>Gli screenshot usano dati dimostrativi integrati.</sub>

</div>

## Download

Scarica il programma di installazione dall'[ultima versione](https://github.com/blgymtr/cardfall/releases/latest)
(`Cardfall-Setup-<versione>.exe`, Windows 10/11, 64 bit). Il programma di installazione **non è firmato digitalmente**, quindi Windows SmartScreen
può avvisarti al primo avvio (Ulteriori informazioni → Esegui comunque). Se vuoi, confronta il checksum SHA-256 indicato nella release.

## Funzioni

- **Accesso con QR.** La tua password di Steam non viene mai digitata né salvata da Cardfall.
- **Idling intelligente.** I giochi sotto le 2 ore girano insieme (fino a 32), poi uno alla volta. È disponibile anche un numero fisso da 1 a 32 giochi.
- **I giochi bloccati vengono retrocessi.** Un gioco oltre le 2 ore che smette di far cadere carte passa in fondo alla coda dopo un tempo a tua scelta.
- **Controllo completo.** Pausa e ripresa, passaggio al gioco successivo, avvio immediato di un gioco specifico, nascondere giochi dalla coda.
- **Informazioni sui giochi sempre aggiornate.** Ogni gioco mostra la sua immagine, con ripiego sull'immagine attuale dello store quando manca l'URL classico. Fai clic su un gioco per descrizione, generi, sviluppatore e data di uscita. Immagini e informazioni vengono messe in cache e aggiornate in background ogni 7 giorni.
- **Numeri e statistiche in tempo reale.** Tempo di esecuzione (sessione e totale), carte rimanenti, dimensione della coda, carte cadute, giochi avviati, giochi con e senza carte, un grafico di 14 giorni, i giochi migliori, le carte recenti e un valore stimato dal Mercato Steam (al netto della commissione di Steam).
- **Pulsante di aggiornamento** e aggiornamento automatico che rilegge i tuoi badge e conta le nuove carte.
- **Va d'accordo con Steam.** Se avvii un gioco altrove sul tuo account, Cardfall aspetta e riprende quando è libero.
- **Avvio con Windows** (nascosto, attende la tua passphrase) e **modalità area di notifica**: chiudendo la finestra durante l'idling continua a funzionare e blocca l'interfaccia.
- **Sei lingue**: English, Deutsch, Türkçe, Italiano, Français, Español. Tema chiaro e scuro.
- **Strumenti per dati e privacy.** Vedere la sessione corrente, cancellare il registro attività, eliminare la cronologia delle carte, svuotare la cache, azzerare le statistiche, uscire, uscire completamente (elimina tutti i dati dell'account) o eliminare tutto. Le eliminazioni sovrascrivono prima i file con dati casuali.

## Sicurezza

| Misura | Dettagli |
|---|---|
| Nessuna password, al suo posto il QR | La tua password di Steam non entra mai nell'app |
| Cassaforte cifrata | La chiave di rinnovo di Steam è cifrata con AES-256-GCM usando una chiave derivata dalla tua passphrase (scrypt, N=2^17) e avvolta con Windows DPAPI. Le vecchie casseforti vengono aggiornate automaticamente |
| Criteri della passphrase | Almeno 10 caratteri; le passphrase comuni e banali vengono rifiutate |
| Limite di tentativi | Attesa crescente dal 2° tentativo errato, la cassaforte viene eliminata dopo 10. Il contatore vive dentro il file della cassaforte |
| Blocco automatico | In inattività, al blocco di Windows, alla sospensione, opzionalmente alla riduzione a icona e quando è nascosta nell'area di notifica. L'idling continua mentre è bloccata |
| Le chiavi lasciano la memoria al blocco | La chiave di cifratura viene cancellata al blocco e ricavata di nuovo allo sblocco |
| Niente trapela mentre è bloccata | L'interfaccia bloccata non riceve elenco giochi né dati dell'account |
| Dati locali sigillati | Impostazioni, statistiche e cronologia sono cifrate con Windows DPAPI |
| Interfaccia isolata | `contextIsolation`, sandbox, niente Node, CSP rigorosa con `connect-src 'none'` e Trusted Types, l'interfaccia non può raggiungere Internet |
| IPC ristretta e con limite di frequenza | Sono accettate solo chiamate validate provenienti dalla pagina dell'app stessa, al massimo 50 al secondo |
| Elenco di rete consentito | Solo `steamcommunity.com`, `store.steampowered.com`, `api.steampowered.com` e la CDN delle immagini di Steam via HTTPS, con verifica TLS forzata |
| Electron rinforzato | `RunAsNode` e `--inspect` disattivati, caricamento solo da asar, controllo di integrità di asar, nessun permesso, nessuna webview |
| Blocco opzionale della cattura dello schermo | La finestra può essere nascosta da screenshot e condivisione dello schermo |
| Eliminazione permanente | I file vengono sovrascritti con dati casuali prima di essere rimossi |
| Catena di fornitura | Dipendenze verificate (0 vulnerabilità note in produzione), Dependabot, build di release con attestazione di provenienza |
| Privato | Nessuna telemetria, nessuna pubblicità, nessun ping di aggiornamento, nessuna porta aperta |

Leggi la [politica di sicurezza](SECURITY.md) per il modello di minaccia e come segnalare un problema.

## Per iniziare

1. Installa e avvia Cardfall.
2. Scegli una passphrase. Protegge la tua sessione Steam salvata su questo computer.
3. Nell'app Steam sul telefono apri **Steam Guard**, scansiona il codice QR mostrato da Cardfall e approva.
4. Cardfall legge i tuoi badge e avvia l'idling. Tutto qui.

<details>
<summary>Altri screenshot</summary>

<img src="docs/screenshots/app-light.png" alt="Tema chiaro" width="720">
<img src="docs/screenshots/stats.png" alt="Statistiche" width="720">
<img src="docs/screenshots/gameinfo.png" alt="Informazioni sul gioco" width="720">
<img src="docs/screenshots/login.png" alt="Accesso con QR" width="720">
<img src="docs/screenshots/settings.png" alt="Impostazioni" width="720">

</details>

## Da sapere

- Steam non assegna carte per un gioco prima di circa **2 ore** di tempo di gioco. I giochi nuovi quindi iniziano a darne più tardi.
- Le carte cadono a caso e le decide Steam. Cardfall tiene i tuoi giochi «in partita», ma non controlla quando compare una carta.
- Se avvii un gioco sullo stesso PC, Steam chiede di interrompere l'altra sessione. Cardfall lo rileva e aspetta.
- I valori stimati provengono dalle inserzioni attuali del Mercato Steam e sono solo un'indicazione approssimativa. I prezzi vengono recuperati lentamente perché il Mercato limita la frequenza delle richieste.
- I tuoi dati si trovano in `%APPDATA%\Cardfall`. **Impostazioni → Dati e privacy** li gestisce e li elimina.
- Sovrascrivere prima di eliminare è un tentativo al meglio: sugli SSD il wear levelling può conservare vecchi blocchi. La chiave di Steam è comunque sempre memorizzata cifrata.

## Avvertenza

Cardfall è un progetto amatoriale indipendente. Non è affiliato, approvato né sponsorizzato da Valve Corporation.
Steam e il logo Steam sono marchi di Valve Corporation. Far girare giochi per raccogliere carte collezionabili è una pratica comune,
ma usi questo software a tuo rischio e sei responsabile del rispetto dell'Accordo di sottoscrizione Steam.

## Sviluppo

```bash
npm install        # electron's postinstall may need: node node_modules/electron/install.js
npm run demo       # open the UI with fake data, no Steam connection
npm test           # unit tests
npm run dist       # build release/Cardfall-Setup-<version>.exe
```

Struttura del codice: `src/main` (cassaforte, sessione Steam, motore di idling, sicurezza), `src/preload` (ponte IPC),
`src/renderer` (interfaccia; le traduzioni sono in `i18n.js` e `i18n-more.js`). Aggiungere una lingua significa aggiungervi una colonna;
un test verifica che ogni chiave esista in ogni lingua con gli stessi segnaposto.
Issue e pull request sono benvenute.

## Licenza

[MIT](LICENSE) © 2026 blgymtr
