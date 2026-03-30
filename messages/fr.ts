import type { MessageDictionary } from "./en";

const messages: MessageDictionary = {
  meta: {
    title: "Pilot Ready Pro",
    description: "Plateforme d’évaluation de formation pilote",
  },
  nav: {
    home: "Accueil",
    dashboard: "Tableau de bord",
    login: "Connexion",
    logout: "Déconnexion",
  },
  home: {
    heroTitle: "Entraînez-vous mieux. Réussissez sereinement.",
    heroSubtitle:
      "Évaluations axées pratique avec retour immédiat et sessions chronométrées pour le terrain.",
    ctaLogin: "Se connecter",
    ctaDashboard: "Aller au tableau de bord",
    featureTimed: "Quiz de 20 minutes",
    featureRandom: "Questions aléatoires",
    featureReview: "Revue détaillée",
  },
  auth: {
    loginTitle: "Connexion",
    loginSubtitle: "Connexion simulée à des fins de démonstration.",
    email: "E-mail",
    password: "Mot de passe",
    submit: "Continuer",
    forgot: "Mot de passe oublié ?",
    forgotTitle: "Réinitialiser le mot de passe",
    forgotSubtitle:
      "Saisissez votre e-mail. Cette démo affiche seulement une confirmation.",
    forgotSubmit: "Envoyer la demande",
    forgotSuccess:
      "Si un compte existe, vous recevrez des instructions sous peu.",
  },
  dashboard: {
    title: "Formation",
    subtitle: "Choisissez un quiz pour commencer.",
    startQuiz: "Démarrer le quiz",
    minutes: "20 min",
    questions: "20 questions",
    needLogin: "Connectez-vous pour accéder au tableau de formation.",
  },
  quiz: {
    timer: "Temps restant",
    progress: "Question",
    of: "sur",
    correct: "Correct",
    incorrect: "Incorrect",
    next: "Suivant",
    finish: "Terminer",
    selectAnswer: "Choisissez une réponse",
    noSession: "Aucune session. Reprenez depuis le tableau de bord.",
  },
  results: {
    title: "Résultats",
    scoreLabel: "Score",
    percentLabel: "Pourcentage",
    feedbackExcellent: "Performance remarquable.",
    feedbackGreat: "Très bon travail—restez régulier.",
    feedbackGood: "Bon effort—revoyez les points faibles.",
    feedbackNeedsWork: "Révisez le cours puis réessayez.",
    review: "Revue des questions",
    yourAnswer: "Votre réponse",
    correctAnswer: "Bonne réponse",
    unanswered: "Sans réponse",
    backHome: "Accueil",
    retake: "Refaire le quiz",
    noResults: "Aucun résultat. Terminez d’abord un quiz.",
  },
  consent: {
    title: "Cookies et analytique",
    description:
      "Nous utilisons des analyses facultatives pour améliorer la plateforme. Vous pouvez refuser les cookies non essentiels.",
    accept: "Accepter",
    reject: "Refuser",
  },
  footer: {
    credit: "Pilot Ready Pro",
    by: "par",
    author: "Taylan Koca",
  },
};

export default messages;
