# Arcipelago Spezzato: mappa interattiva

Mappa vettoriale navigabile (zoom fino a 16×, sempre nitida) con luoghi cliccabili che aprono una scheda.

## File

| File | Cosa contiene |
|---|---|
| `mappa.svg` | **La mappa** (la v4). Si modifica con Inkscape: la pagina legge tutto da qui. |
| `luoghi.js` | **I testi delle schede**: descrizione, immagine, eventuale nome alternativo. |
| `index.html` | La pagina. Di solito non serve toccarla. |
| `img/` | Immagini delle località mostrate nelle schede. |
| `gemelle/` | La mappa delle Gemelle: stessi file (`mappa.svg`, `luoghi.js`, `index.html`) e stesse regole. Il pulsante della marea mostra e nasconde l'istmo. |
| `anteprima.cmd` | Doppio clic: apre la mappa nel browser dal tuo PC (vedi sotto). Solo locale, escluso da git. |

## Come funziona

- Ogni icona del livello **Luoghi** con id `icona-XXX` diventa un segnaposto cliccabile.
  L'icona disegnata viene nascosta e al suo posto compare la stessa icona, cliccabile.
- Ogni cartiglio con id `nome-XXX` apre la stessa scheda di `icona-XXX`.
- La scheda prende i testi da `luoghi.js`, alla voce `"XXX"`. Il nome, se non lo scrivi, è quello del cartiglio.
- Il puntino del tempio (`id="tempio"`) non è un'icona `icona-...`: resta disegnato e non è cliccabile.

## Aggiungere un luogo

1. In Inkscape, nel livello **Luoghi**, duplica un'icona e dalle un id `icona-nuovo-posto`
   (Oggetto → Proprietà oggetto). Se vuoi, aggiungi nel livello **Nomi** un cartiglio con id `nome-nuovo-posto`.
2. In `luoghi.js` aggiungi la voce `"nuovo-posto": { descrizione: \`...\` },`.
3. Ricarica la pagina.

## Vedere la mappa dal PC

I browser non permettono a una pagina aperta con doppio clic di leggere `mappa.svg`,
quindi usa **`anteprima.cmd`**: avvia un piccolo server locale e apre http://localhost:8080.
Per fermarlo chiudi la finestra nera. Online (GitHub Pages) funziona senza niente di tutto questo.

## Link diretti

`…/index.html#malosse` apre la mappa già centrata su Malosse, con la scheda aperta (vale per ogni XXX).
