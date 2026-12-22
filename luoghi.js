// ============================================================================
//  SCHEDE DEI LUOGHI DELL'ARCIPELAGO SPEZZATO
//
//  Le POSIZIONI non stanno qui: la pagina le legge da mappa.svg.
//    - ogni icona <use id="icona-XXX"> del livello Luoghi diventa un segnaposto cliccabile
//    - ogni cartiglio <g id="nome-XXX"> con la stessa parola XXX apre la stessa scheda
//  Per spostare o aggiungere un luogo lo fai in Inkscape; qui scrivi solo i testi.
//
//  Per ogni luogo (la chiave è la XXX di icona-XXX / nome-XXX):
//    nome         (facoltativo) se manca usa il testo del cartiglio sulla mappa
//    sottotitolo  (facoltativo) riga in corsivo sotto il nome
//    immagine     (facoltativa) es. "img/malosse.jpg"
//    descrizione  testo in HTML tra i due apici inversi ` `
//                 <p>paragrafo</p>  <b>grassetto</b>  <i>corsivo</i>  <ul><li>elenco</li></ul>
//                 Se lo lasci vuoto la scheda mostra "Descrizione da scrivere."
//
//  Link diretto a un luogo: index.html#malosse
// ============================================================================

const LUOGHI = {
  "la-torre": {
    immagine: "img/la-torre.jpg",
    descrizione: ``,
  },
  "malosse": {
    immagine: "img/malosse.jpg",
    descrizione: ``,
  },
  "porto-sciabica": {
    immagine: "img/taverna-sciabica.jpg",
    descrizione: ``,
  },
  "brugo": {
    descrizione: ``,
  },
  "brugo-buon-vicino": {
    nome: "Il buon vicino",          // nome provvisorio: cambialo
    descrizione: ``,
  },
  "cape-calf": {
    immagine: "img/cape-calf.jpg",
    descrizione: ``,
  },
  "piattaforma": {
    immagine: "img/piattaforma.jpg",
    descrizione: ``,
  },
  "blanco-club": {
    descrizione: ``,
  },
  "cinasterra": {
    descrizione: ``,
  },
  "brinascoglio": {
    descrizione: `
      <p>Esempio di descrizione: sostituisci questo testo.</p>
      <ul>
        <li>Fortino delle Polveri</li>
        <li>Scogliere a nord, piene di gabbiani</li>
      </ul>
    `,
  },
  // Nessuna icona: un solo tratto delle secche tra Malosse e La Torre
  "costole-perdute": {
    descrizione: `<p>Un tratto di secche a ovest di Malosse, sulla via di La Torre. Con il mare basso affiorano gli scafi delle navi che ci sono finite sopra: da lontano sembrano costole.</p>`,
  },
  // Nessuna icona: si apre cliccando il cartiglio. Porta alla mappa delle due isole
  "gemelle": {
    immagine: "img/gemelle.jpg",    descrizione: `<p>Due isole vicine, <b>la Quieta</b> e <b>l'Inquieta</b>, a un giorno di navigazione oltre il Brugo.</p><p><a href="gemelle/index.html">Apri la mappa delle Gemelle</a></p>`,
  },
  // Nessuna icona: si apre cliccando il cartiglio sulla mappa (o dall'elenco)
  "terre-impero": {
    descrizione: ``,
  },
};
