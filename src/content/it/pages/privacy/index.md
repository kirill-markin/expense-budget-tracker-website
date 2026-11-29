---
title: Informativa sulla privacy
description: Informativa sulla privacy di Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: novembre 2026
---
## Dati che raccogliamo

Quando usi la versione cloud, conserviamo i dati finanziari che inserisci, come transazioni, budget e nomi dei conti. Conserviamo il tuo indirizzo email per consentirti di accedere. Le istanze in self-hosting non ci inviano dati.

## Gestore

Il servizio ospitato di Nentaf è gestito da SAMO DANNI EOOD (partita IVA BG207395566). Nentaf è stato creato da Kirill Markin. [kirill-markin.com](https://kirill-markin.com/) è il suo sito personale, collegato al prodotto.

Questa informativa si applica al sito, all’app, all’API e al servizio MCP remoto che ospitiamo e gestiamo. Le istanze in self-hosting restano sotto il controllo di chi le gestisce.

## Come usiamo i tuoi dati

Usiamo i tuoi dati finanziari esclusivamente per fornire il servizio. Non li vendiamo né li usiamo per la pubblicità. Li comunichiamo a un client di terze parti solo su tua indicazione, per esempio quando autorizzi una connessione MCP. Ogni spazio di lavoro è isolato tramite la sicurezza a livello di riga di Postgres.

## MCP e client di IA di terze parti

Quando colleghi un client di IA al servizio MCP ospitato, Nentaf elabora la richiesta di autorizzazione OAuth, lo strumento richiesto e i suoi argomenti, lo spazio di lavoro selezionato e le registrazioni finanziarie necessarie per rispondere a una richiesta di lettura o applicare una modifica approvata. Le modifiche apportate tramite MCP vengono salvate negli stessi dati finanziari della versione cloud che modifichi dall’app web.

Il servizio conserva il nome del client registrato e i suoi URL di reindirizzamento, i metadati della connessione e delle autorizzazioni e le date e gli orari di creazione, attività e revoca. Conserva gli hash unidirezionali dei codici di autorizzazione OAuth e dei token di accesso e di aggiornamento. I token OAuth in chiaro non vengono conservati. Il servizio MCP riceve ogni richiesta di esecuzione di uno strumento e restituisce il risultato richiesto. La conversazione del client di IA non viene salvata tra quelle dell’app.

Il client di IA è un servizio di terze parti e può elaborare o conservare i prompt, gli argomenti degli strumenti e i dati finanziari restituiti secondo le proprie condizioni e la propria informativa sulla privacy. Consulta l’informativa del client prima di collegarlo. Puoi revocare una connessione MCP in qualsiasi momento da **Impostazioni > Accesso per agenti e programmi**. La sezione «Eliminazione dei dati» qui sotto spiega come richiedere l’eliminazione del tuo account sul servizio ospitato.

## Conservazione dei dati

I dati cloud sono conservati in AWS RDS (Postgres) nella regione eu-central-1, con backup automatici giornalieri. I dati sono cifrati sia in transito sia a riposo.

## Cookie

Usiamo un cookie `session` per l’autenticazione (HttpOnly, Secure, SameSite=Lax). Non usiamo cookie di tracciamento né strumenti di analisi di terze parti. Per la nostra analisi del sito web, salviamo le tue preferenze e, quando è consentito, un token per l’ID visitatore nella memoria locale del browser.

## Analisi del sito web

Su nentaf.com usiamo un nostro strumento di analisi per capire come le persone trovano e usano il sito e per migliorarne le pagine e la navigazione.

Quando l’analisi del sito è attiva nel tuo browser, registriamo le visualizzazioni di alcune pagine pubbliche, un segnale che indica che una pagina è stata visibile per almeno 10 secondi in totale e che hai interagito con essa, e i clic su alcuni link, come quello che apre l’app. Ogni evento include l’ora e un ID di pagina predefinito. Per i clic registriamo anche un ID di link predefinito. Per le visualizzazioni registriamo la lingua della pagina, la categoria generale del dispositivo e come hai raggiunto la pagina, ad esempio tramite una ricerca. Se riconosciamo il sito di provenienza da un elenco prestabilito, registriamo anche il suo nome.

Le richieste di analisi escludono i cookie di accesso, l’attività nell’app Nentaf, i dati dell’account, i dati finanziari, il testo che inserisci, gli URL completi, compresi quelli di provenienza, e i parametri degli URL.

Quando l’analisi è attiva, stimiamo il Paese da cui ti connetti per stabilire se chiedere il tuo consenso. Usiamo un ID visitatore persistente solo con il tuo consenso nello Spazio economico europeo (SEE), nel Regno Unito, nelle isole Åland, in Guyana francese, Guadalupa e Martinica, nella parte francese di Saint Martin, a Riunione e a Mayotte, oppure quando non riusciamo a determinare il Paese. In questi casi mostriamo un banner di consenso se non hai ancora espresso una scelta. Negli altri Paesi che riusciamo a identificare, assegniamo automaticamente un nostro ID se le tue impostazioni di analisi lo permettono e non l’hai rifiutato.

L’ID viene generato casualmente e ci aiuta a riconoscere nuove visite dallo stesso browser. Conserviamo il suo token nella memoria locale del browser (`localStorage`). Ogni token è valido per 90 giorni. Possiamo anche associare alcune interazioni e alcuni clic alla visualizzazione della pagina corrispondente.

Per gli eventi raccolti senza un ID persistente, anche mentre decidi se consentirlo o dopo averlo rifiutato, il nostro servizio può ricavare uno pseudonimo temporaneo dall’indirizzo IP della connessione, rilevato tramite una fonte attendibile, e dallo user-agent del browser, se entrambi sono utilizzabili. Lo pseudonimo può collegare attività solo all’interno dello stesso giorno di calendario in UTC. Usiamo una nuova chiave casuale ogni giorno e la eliminiamo poco dopo la fine della giornata. Una volta eliminata la chiave, non possiamo più ricreare lo pseudonimo di quel giorno a partire dall’indirizzo IP e dallo user-agent. Gli eventi già registrati quel giorno possono continuare a condividere lo stesso pseudonimo. Nei dati di analisi non conserviamo l’indirizzo IP o lo user-agent in forma originale.

Puoi rifiutare l’ID nel banner. Per revocare il permesso ed eliminare un token salvato, disattiva **Consenti un ID visitatore** in **Impostazioni di analisi**, in fondo a questa pagina o nel piè di pagina del sito. Per interrompere tutte le richieste di analisi di questo browser, disattiva **Analisi del sito web**. Un token ancora autorizzato resta nella memoria locale. Alla scadenza non può più essere usato. Le tue scelte vengono salvate in questo browser. Se rileviamo un segnale Global Privacy Control (GPC) o Do Not Track (DNT), interrompiamo le richieste di analisi, eliminiamo il token salvato e annulliamo eventuali permessi precedenti. Conserviamo un eventuale rifiuto precedente.

I singoli record degli eventi nel database di analisi in uso possono essere eliminati a partire da 90 giorni. La pulizia è programmata ogni cinque minuti. Le esecuzioni che vanno a buon fine eliminano a gruppi i record che hanno raggiunto questa soglia. La coda di elaborazione cifrata è configurata per conservare i messaggi per un giorno e la coda cifrata dei messaggi non elaborati per tre giorni. I backup RDS hanno un periodo di conservazione di sette giorni, mentre le copie giornaliere di AWS Backup di 35 giorni.

Per domande o richieste sull’analisi del sito web, contatta l’[Assistenza](/it/support/). La procedura di eliminazione dell’account tramite l’app, descritta sotto, riguarda i dati dell’account ospitato.

## Eliminazione dei dati

Puoi richiedere l’eliminazione del tuo account sul servizio ospitato dalle impostazioni dell’app. Quando accettiamo la richiesta, rimuoviamo il tuo account e i tuoi dati privati dal database di produzione ed eliminiamo gli spazi di lavoro di cui sei l’unico membro. Dopo aver accettato la richiesta, eliminiamo separatamente l’identità che usi per accedere e i file di chat salvati.

Negli spazi di lavoro condivisi restano i dati finanziari e i link pubblici, e gli altri membri mantengono l’accesso. Se uno spazio di lavoro di cui sei l’unico membro contiene dati privati di un altro account o impostazioni di condivisione mensile ancora associate a un altro account, anche se la condivisione è disattivata, contatta l’assistenza per far esaminare la tua richiesta di eliminazione.

I backup periodici del database possono conservare copie dei dati per un massimo di 35 giorni. Gli altri backup, i registri di servizio e di audit e le copie detenute da terzi seguono tempi di conservazione distinti. Per le istanze in self-hosting, controlli direttamente il database.

## Open source

L’intero codice sorgente è aperto. Puoi verificare esattamente cosa fa l’app con i tuoi dati.
