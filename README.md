# MV Consulenze — sito web (mvca.ch)

Sito vetrina di **MV Consulenze Assicurative Sagl** (Cadro, Lugano), in quattro lingue:
italiano, tedesco, francese e inglese.

Prima il sito era su Wix; ora è un sito statico costruito con [Astro](https://astro.build)
e React, senza nessuna dipendenza da Wix. Si può pubblicare gratis su Cloudflare Pages
o GitHub Pages: vedi **[GUIDA-PUBBLICAZIONE.md](GUIDA-PUBBLICAZIONE.md)**.

## Lavorare sul sito

Serve [Node.js](https://nodejs.org) 20 o più recente.

```bash
npm install        # una volta sola
npm run dev        # anteprima locale su http://localhost:4321
npm run build      # genera il sito finale nella cartella dist/
```

## Dove si modificano i contenuti

| Cosa | File |
|---|---|
| Telefono, email, indirizzo, elenco servizi | `src/lib/siteContent.ts` |
| Testi delle pagine in tutte le lingue, titoli e descrizioni per Google | `src/lib/locale.ts` |
| Privacy, Cookie, Informazioni legali, Informazioni ai clienti | `src/components/pages/*Page.tsx` |
| Loghi dei partner che scorrono in home | `src/components/PartnerMarquee.tsx` + `public/partners/marquee/` |
| Stile (colori, caratteri, spaziature) | `src/styles/global.css` |
| Immagini | `public/` |

## Indirizzi delle pagine

| | IT | DE | FR | EN |
|---|---|---|---|---|
| Home | `/` | `/de/` | `/fr/` | `/en/` |
| Servizi | `/servizi/` | `/de/dienstleistungen/` | `/fr/services/` | `/en/services/` |
| Crediti ipotecari | `/crediti-ipotecari/` | `/de/hypotheken/` | `/fr/hypotheques/` | `/en/mortgages/` |
| Chi siamo | `/about-us/` | `/de/ueber-uns/` | `/fr/a-propos/` | `/en/about-us/` |
| Contatti | `/contatti/` | `/de/kontakt/` | `/fr/contact/` | `/en/contacts/` |

Ogni pagina viene generata come HTML statico (buono per Google) e poi diventa
interattiva nel browser. La sitemap (`/sitemap-index.xml`) si crea da sola a ogni build.
