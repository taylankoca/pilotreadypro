import type { MessageDictionary } from "./en";

const messages: MessageDictionary = {
  meta: {
    title: "Pilot Ready Pro",
    description: "Piattaforma di valutazione per la formazione piloti",
  },
  nav: {
    home: "Home",
    dashboard: "Dashboard",
    login: "Accedi",
    logout: "Esci",
  },
  home: {
    heroTitle: "Allena meglio. Supera con sicurezza.",
    heroSubtitle:
      "Valutazioni pratiche con feedback immediato e sessioni a tempo per operazioni in pista.",
    ctaLogin: "Accedi",
    ctaDashboard: "Vai alla dashboard",
    featureTimed: "Quiz da 20 minuti",
    featureRandom: "Domande casuali",
    featureReview: "Revisione dettagliata",
  },
  auth: {
    loginTitle: "Accedi",
    loginSubtitle: "Accesso simulato per dimostrazione.",
    email: "Email",
    password: "Password",
    submit: "Continua",
    forgot: "Password dimenticata?",
    forgotTitle: "Reimposta password",
    forgotSubtitle:
      "Inserisci la email. In questa demo mostriamo solo una conferma.",
    forgotSubmit: "Invia richiesta",
    forgotSuccess:
      "Se esiste un account per quell’indirizzo, riceverai istruzioni a breve.",
  },
  dashboard: {
    title: "Training",
    subtitle: "Seleziona un quiz per iniziare.",
    startQuiz: "Avvia quiz",
    minutes: "20 min",
    questions: "20 domande",
    needLogin: "Accedi per aprire il training.",
  },
  quiz: {
    timer: "Tempo rimasto",
    progress: "Domanda",
    of: "di",
    correct: "Corretto",
    incorrect: "Errato",
    next: "Avanti",
    finish: "Termina",
    selectAnswer: "Seleziona una risposta",
    noSession: "Nessuna sessione. Inizia dalla dashboard.",
  },
  results: {
    title: "Risultati",
    scoreLabel: "Punteggio",
    percentLabel: "Percentuale",
    feedbackExcellent: "Prestazione eccellente.",
    feedbackGreat: "Ottimo lavoro—resta costante.",
    feedbackGood: "Buon impegno—ripassa le aree deboli.",
    feedbackNeedsWork: "Ripassa il materiale e riprova.",
    review: "Revisione domande",
    yourAnswer: "La tua risposta",
    correctAnswer: "Risposta corretta",
    unanswered: "Senza risposta",
    backHome: "Home",
    retake: "Ripeti quiz",
    noResults: "Nessun risultato. Completa prima un quiz.",
  },
  consent: {
    title: "Cookie e analytics",
    description:
      "Usiamo analytics facoltativi per migliorare la piattaforma. Puoi rifiutare i cookie non essenziali.",
    accept: "Accetta",
    reject: "Rifiuta",
  },
  footer: {
    credit: "Pilot Ready Pro",
    by: "di",
    author: "Taylan Koca",
  },
};

export default messages;
