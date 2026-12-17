# Guida alla pubblicazione su mvca.ch

Il sito è statico: `npm run build` crea la cartella `dist/`, che va solo messa online.
Le **email @mvca.ch restano su Infomaniak**. In nessun passaggio si toccano le caselle,
ma bisogna fare attenzione ai record DNS delle email (MX, SPF, DKIM): vedi sotto.

Ci sono due strade. **Quella scelta è la B, GitHub Pages**: i DNS restano su Infomaniak
e le email non si toccano. La strada A resta descritta come alternativa.

| | A · Cloudflare Pages | B · GitHub Pages |
|---|---|---|
| Costo | gratis | gratis |
| Repository GitHub | può essere **privato** | deve essere **pubblico** (piano gratuito) |
| DNS di mvca.ch | si spostano su Cloudflare (cambio dei "nameserver") | restano su Infomaniak |
| Lavoro con la tua amica | cambio nameserver + verifica record email | 5 record DNS da aggiungere |
| Rischio per le email | basso, ma i record vanno ricontrollati uno per uno | quasi nullo: MX e TXT non si toccano |

> Perché con Cloudflare bisogna spostare i DNS: Cloudflare Pages accetta il dominio
> principale (`mvca.ch`, senza `www`) solo se i suoi DNS sono gestiti da Cloudflare.
> Con i DNS su Infomaniak funzionerebbe solo `www.mvca.ch`.

---

## Passo 0 — da fare con la tua amica, prima di tutto

1. Accedere al **Manager Infomaniak** → *Domini* → `mvca.ch`.
2. Controllare quali **server DNS (nameserver)** usa il dominio:
   - `ns11.infomaniak.ch` / `ns12.infomaniak.ch` → i DNS sono su Infomaniak (caso normale);
   - qualcosa con `wix` (es. `ns0.wixdns.net`) → i DNS sono ancora su Wix. In questo caso
     vanno prima riportati su Infomaniak (o direttamente su Cloudflare, strada A),
     ricreando i record delle email.
3. Aprire la **zona DNS** e fare uno **screenshot di tutti i record**. Serve come copia
   di sicurezza. I record delle email sono di solito:
   - `MX` (es. `mta-gw.infomaniak.ch`)
   - `TXT` con `v=spf1 include:spf.infomaniak.ch …`
   - `TXT`/`CNAME` DKIM (nomi tipo `…._domainkey`)
   - eventuali `autoconfig`, `autodiscover`, `_dmarc`

   **Questi record non vanno cancellati né modificati.**
4. Individuare i record del **vecchio sito Wix** per `mvca.ch` e `www.mvca.ch`
   (record `A` verso IP Wix, `CNAME` verso `…wixdns.net`). Sono questi da sostituire.

---

## Strada A — Cloudflare Pages

### A1. Mettere online il sito (si può fare subito, senza la tua amica)
1. Creare un account gratuito su <https://dash.cloudflare.com>.
2. *Workers & Pages* → *Create* → *Pages* → **Connect to Git** → autorizzare GitHub →
   scegliere il repository del sito.
3. Impostazioni di build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variabile d'ambiente: `NODE_VERSION` = `22`
4. *Save and Deploy*. Dopo 1–2 minuti il sito è visibile su `https://<nome-progetto>.pages.dev`:
   controllarlo bene.

Da qui in poi ogni modifica salvata su GitHub (branch `main`) viene pubblicata da sola.

### A2. Collegare mvca.ch (con la tua amica)
1. In Cloudflare: **Add a domain** → `mvca.ch` → piano **Free**.
   Cloudflare legge i record DNS esistenti e li copia.
2. **Confrontare** i record copiati con lo screenshot del passo 0. Tutti i record delle
   email (MX, SPF, DKIM, autodiscover…) devono esserci, identici. I record `A`/`CNAME`
   che riguardano la posta (es. `mail`, `autodiscover`) vanno messi su **DNS only**
   (nuvoletta grigia).
3. Cancellare in Cloudflare i vecchi record del sito Wix per `mvca.ch` e `www`.
4. In Infomaniak: *Domini* → `mvca.ch` → **Server DNS** → inserire i due nameserver
   indicati da Cloudflare (es. `xxx.ns.cloudflare.com`).
5. In Cloudflare → progetto Pages → **Custom domains** → aggiungere `mvca.ch` e poi
   `www.mvca.ch`. Cloudflare crea da solo i record giusti e il certificato HTTPS.
6. Reindirizzare `www` al dominio principale: *mvca.ch* → *Rules* → *Redirect Rules* →
   modello "Redirect from WWW to root".
7. Attendere da qualche minuto fino a 24 ore. Poi verificare il sito **e l'invio/ricezione
   di un'email** da e verso un indirizzo @mvca.ch.

---

## Strada B — GitHub Pages

### B1. Mettere online il sito (si può fare subito)
1. Il repository deve essere **pubblico**.
2. Il file `.github/workflows/deploy.yml` compila e pubblica il sito a ogni modifica
   di `main` (si può anche lanciare a mano da *Actions* → *Pubblica su GitHub Pages* →
   *Run workflow*).
3. GitHub → repository → *Settings* → *Pages* → *Source*: **GitHub Actions**.
4. Dopo ogni pubblicazione il sito è visibile all'indirizzo provvisorio
   <https://invernizziluca.github.io/mvca-site/>, utile per mostrarlo prima del cambio DNS.
   Questo indirizzo non viene indicizzato da Google (`noindex`).

### B2. Collegare mvca.ch (con la tua amica)
1. In Infomaniak → zona DNS di `mvca.ch`:
   - cancellare i vecchi record `A`/`AAAA`/`CNAME` del sito Wix per `mvca.ch` e `www`;
   - aggiungere 4 record **A** per `mvca.ch` (campo nome vuoto o `@`):
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - (facoltativo) 4 record **AAAA**: `2606:50c0:8000::153`, `2606:50c0:8001::153`,
     `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - aggiungere un record **CNAME** `www` → `invernizziluca.github.io`
   - **non toccare** MX, TXT e gli altri record delle email.
2. GitHub → *Settings* → *Pages* → **Custom domain**: `mvca.ch` → *Save*.
   GitHub controlla i DNS; può volerci da qualche minuto a qualche ora.
3. **Rilanciare la pubblicazione**: *Actions* → *Pubblica su GitHub Pages* →
   *Run workflow*. È indispensabile: così il sito viene ricompilato per stare alla radice
   di `mvca.ch` invece che nella sottocartella `/mvca-site/`. Finché non lo si fa, su
   mvca.ch le pagine appaiono senza grafica.
4. Quando GitHub mostra il dominio come verificato, attivare **Enforce HTTPS**.
   GitHub reindirizza da solo `www.mvca.ch` → `mvca.ch` e l'indirizzo provvisorio
   github.io → `mvca.ch`.
5. Verificare il sito e l'invio/ricezione di un'email @mvca.ch.

---

## Dopo la pubblicazione
- **Google Search Console** (<https://search.google.com/search-console>): aggiungere
  `mvca.ch` e inviare la sitemap `https://mvca.ch/sitemap-index.xml`, così Google
  conosce in fretta le nuove pagine nelle 4 lingue.
- I vecchi indirizzi Wix (`/finanziamenti`, `/chi-siamo`, `/sinistri`, `/documenti`…)
  vengono reindirizzati alle nuove pagine.
