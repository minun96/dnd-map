// Schede delle Gemelle. La chiave XXX è quella di nome-XXX e disegno-XXX in mappa.svg.
// ATTENZIONE: la mappa è pubblica. Qui solo quello che i giocatori possono sapere.
const LUOGHI = {
  "villaggio": {
    descrizione: `
      <p>Poche case dal tetto rosso, abitate da una sola grande famiglia: i <b>Valaci</b>, mercanti originari di Brinascoglio.</p>
      <p>Scoprirono le Gemelle per caso, uscendo in mare con un carico. I loro nonni decisero di restare: fondarono il villaggio e aprirono la miniera. Oggi li guida <b>Joe Valaci</b>, ospitale, orgoglioso e abituato a trattare.</p>
    `,
  },
  "miniera": {
    descrizione: `
      <p>Da queste gallerie i Valaci hanno estratto salnitro per tre generazioni. Oggi la miniera è <b>abbandonata</b>.</p>
      <p>Il vialetto tracciato dai minatori porta ancora fin qui, attraverso il boschetto, ma da mesi nessuno lo percorre fino in fondo.</p>
    `,
  },
  "baracca": {
    descrizione: `
      <p>Quattro assi e un tetto storto, subito fuori dalla miniera. Ci viveva <b>Reminyl</b>, un noto mago naturalista arrivato sull'isola circa un anno fa.</p>
      <p>Pagava l'affitto, non disturbava nessuno e insegnava ai bambini i nomi degli uccelli. Poi, un giorno, nessuno lo ha più visto.</p>
    `,
  },
  "istmo": { immagine: "../img/gemelle.jpg", descrizione: `<p>Un piccolo arco di sabbia che porta all'altra isola. Si attraversa solo con la bassa marea.</p>` },
  "piana-dei-geyser": {
    descrizione: `
      <p>Fino a poco tempo fa qui c'erano erba e alberi, e i Valaci avevano cominciato a trasferirsi su quest'isola. Poi, di recente, la terra <b>si è aperta</b>.</p>
      <p>Adesso dalle bocche escono vapore e fumi di zolfo, il suolo scotta sotto gli stivali e intorno non cresce più niente.</p>
    `,
  },
};
