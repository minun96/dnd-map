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
    descrizione: `
      <p>La città di <b>Bonnard Kelp</b>, sulla grande isola occidentale. A lungo neutrale, nel giugno del 412 P.S. è stata la prima a insorgere contro l'Impero, con la rivolta di <b>Ruggero Salmastro</b>.</p>
      <p>Oggi è in mano ai ribelli.</p>
    `,
  },
  "malosse": {
    immagine: "img/malosse.jpg",
    descrizione: `
      <p>La città pirata: rumorosa, puzzolente e meravigliosa, dove nessuno fa domande. È la base del <b>Capitano Craken</b> e il cuore della Fratellanza.</p>
      <p>Qui, nel novembre del 412 P.S., <b>Bonnard Kelp</b> è stato acclamato Re dei Pirati. La sera stessa è arrivato l'ultimatum dell'Impero.</p>
    `,
  },
  "porto-sciabica": {
    immagine: "img/locanda-gufo-nebbia.jpg",
    descrizione: `
      <p>Un porto di pescatori, intrico di case su palafitte e passerelle di legno, a circa quattro giorni di navigazione da Malosse.</p>
      <p>Qui si vive del mare. Quando il mare si comporta in modo strano, i pescatori scrivono a <b>Rodrigo «Blackwater» Cooper</b>, garante del Patto.</p>
    `,
  },
  "brugo": {
    immagine: "img/brugo.jpg",
    descrizione: `
      <p>Un'isola a poche ore di barca da Porto Sciabica, un tempo famosa per il miele di erica e per la nebbia che la avvolgeva ogni notte.</p>
      <p>Del villaggio non resta niente: è scomparso nella notte della Veglia, il 31 ottobre 412 P.S. È meglio non metterci piede.</p>
    `,
  },
  "brugo-buon-vicino": {
    nome: "Il Buon Vicino",
    immagine: "img/buon-vicino.jpg",
    descrizione: `
      <p>Una creatura del sonno che si nutre di incubi: una bestia d'ombra, con corna di legno scuro e occhi bianchi.</p>
      <p>Per centocinquant'anni la gente del Brugo l'ha tenuta prigioniera. Ora è libera, e vive ancora sull'isola.</p>
    `,
  },
  "cape-calf": {
    immagine: "img/cape-calf.jpg",
    descrizione: `
      <p>L'isola dei <b>Vitelli</b>, la famiglia più ricca e temuta dell'arcipelago. La loro villa sorge su un promontorio a picco sul mare.</p>
      <p>È famosa per l'asta annuale di beni rari e di dubbia provenienza. Quella del 412 P.S. è finita con la villa ripulita dalla Grande Tortuga Negra.</p>
    `,
  },
  "piattaforma": {
    immagine: "img/piattaforma.jpg",
    descrizione: `
      <p>Il cantiere con cui l'Impero estraeva il minerale dalla fossa al centro dell'arcipelago. È stata distrutta il 7 giugno 412 P.S., durante il risveglio del <b>Leviatano</b>.</p>
      <p>Sotto queste acque ci sono ancora le rovine di una civiltà sommersa.</p>
    `,
  },
  "blanco-club": {
    immagine: "img/blanco-club.jpg",
    descrizione: `
      <p>Per la sua gente è <b>Blānc Ō Clâb</b>: la casa del Circolo delle Stelle, il circolo druidico di <b>Marya Mulling</b>.</p>
      <p>Il porto è stato costruito per l'Impero, ma l'isola si governa da sola, in equilibrio tra l'Impero e la libertà del suo popolo.</p>
    `,
  },
  "cinasterra": {
    immagine: "img/cinasterra.jpg",
    descrizione: `
      <p>Un'isola rocciosa con un grande arco naturale aperto sul mare. Era la terra degli <b>Aal'gah</b>, elfi maghi e navigatori, filatori di bisso.</p>
      <p>Nel 407 P.S. furono sterminati in nome dell'Impero. Del loro popolo resta soltanto <b>Caelis Jove</b>.</p>
    `,
  },
  "brinascoglio": {
    immagine: "img/brinascoglio.jpg",
    descrizione: `
      <p>L'isola del salnitro, che i marinai chiamano «la Cacatoia»: piccola, alta, tutta scogliere e uccelli marini. Ha un solo approdo, una spiaggia bassa, e un fortino nel punto più alto.</p>
      <p>Era in mano ai pirati di <b>Rocco Siffredi</b>. Nell'autunno del 412 P.S. l'ha conquistata l'Impero.</p>
    `,
  },
  // Nessuna icona: un solo tratto delle secche tra Malosse e La Torre
  "costole-perdute": {
    immagine: "img/costole-perdute.jpg",
    descrizione: `
      <p>Un tratto di secche a ovest di Malosse, sulla via di La Torre. Con il mare basso affiorano gli scafi delle navi che ci sono finite sopra: da lontano sembrano costole.</p>
    `,
  },
  // Nessuna icona: si apre cliccando il cartiglio. Porta alla mappa delle due isole
  "gemelle": {
    immagine: "img/gemelle.jpg",
    descrizione: `
      <p>Due isole vicine, <b>la Quieta</b> e <b>l'Inquieta</b>, a un giorno di navigazione oltre il Brugo. Le abita la famiglia <b>Valaci</b>.</p>
      <p><a href="gemelle/index.html">Apri la mappa delle Gemelle</a></p>
    `,
  },
  // Nessuna icona: si apre cliccando il cartiglio sulla mappa (o dall'elenco)
  "terre-impero": {
    immagine: "img/terre-impero.jpg",
    descrizione: `
      <p>Oltre il mare, verso nord-ovest, si trova l'<b>Impero di Almidis</b>, la potenza che governa gran parte dell'arcipelago. Nella foto, la capitale <b>Almidis</b>.</p>
      <p>La sua flotta nel Mare dei Denti è agli ordini di <b>Benedict Vannaccio</b>.</p>
    `,
  },
};
