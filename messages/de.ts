import type { MessageDictionary } from "./en";

const messages: MessageDictionary = {
  meta: {
    title: "Pilot Ready Pro",
    description: "Plattform zur Pilotenausbildung und Bewertung",
  },
  nav: {
    home: "Start",
    dashboard: "Dashboard",
    login: "Anmelden",
    logout: "Abmelden",
  },
  home: {
    heroTitle: "Clever trainieren. Souverän bestehen.",
    heroSubtitle:
      "Praxisnahe Assessments mit sofortigem Feedback und zeitgesteuerten Sessions für den Einsatz am Vorfeld.",
    ctaLogin: "Anmelden",
    ctaDashboard: "Zum Dashboard",
    featureTimed: "20-Minuten-Quiz",
    featureRandom: "Zufällige Fragen",
    featureReview: "Detaillierte Auswertung",
  },
  auth: {
    loginTitle: "Anmelden",
    loginSubtitle: "Simulierte Anmeldung zur Demonstration.",
    email: "E-Mail",
    password: "Passwort",
    submit: "Weiter",
    forgot: "Passwort vergessen?",
    forgotTitle: "Passwort zurücksetzen",
    forgotSubtitle:
      "E-Mail eingeben. In dieser Demo wird nur eine Bestätigung angezeigt.",
    forgotSubmit: "Anfrage senden",
    forgotSuccess:
      "Falls ein Konto existiert, erhalten Sie in Kürze Anweisungen.",
  },
  dashboard: {
    title: "Training",
    subtitle: "Wählen Sie ein Quiz zum Start.",
    startQuiz: "Quiz starten",
    minutes: "20 Min",
    questions: "20 Fragen",
    needLogin: "Melden Sie sich an, um das Training zu öffnen.",
  },
  quiz: {
    timer: "Verbleibende Zeit",
    progress: "Frage",
    of: "von",
    correct: "Richtig",
    incorrect: "Falsch",
    next: "Weiter",
    finish: "Beenden",
    selectAnswer: "Antwort wählen",
    noSession: "Keine Quiz-Session. Starten Sie im Dashboard.",
  },
  results: {
    title: "Ergebnisse",
    scoreLabel: "Punkte",
    percentLabel: "Prozent",
    feedbackExcellent: "Hervorragende Leistung.",
    feedbackGreat: "Starke Arbeit—bleiben Sie konsequent.",
    feedbackGood: "Guter Einsatz—Schwächen wiederholen.",
    feedbackNeedsWork: "Stoff wiederholen und erneut versuchen.",
    review: "Fragenüberblick",
    yourAnswer: "Ihre Antwort",
    correctAnswer: "Richtige Antwort",
    unanswered: "Keine Antwort",
    backHome: "Start",
    retake: "Quiz wiederholen",
    noResults: "Keine Ergebnisse. Zuerst ein Quiz abschließen.",
  },
  consent: {
    title: "Cookies & Analyse",
    description:
      "Wir nutzen optionale Analysen zur Verbesserung der Plattform. Sie können nicht notwendige Cookies ablehnen.",
    accept: "Akzeptieren",
    reject: "Ablehnen",
  },
  footer: {
    credit: "Pilot Ready Pro",
    by: "von",
    author: "Taylan Koca",
  },
};

export default messages;
