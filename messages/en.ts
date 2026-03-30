const messages = {
  meta: {
    title: "Pilot Ready Pro",
    description: "Pilot training assessment platform",
  },
  nav: {
    home: "Home",
    dashboard: "Dashboard",
    login: "Log in",
    logout: "Log out",
  },
  home: {
    heroTitle: "Train smarter. Pass with confidence.",
    heroSubtitle:
      "Practice-focused assessments with instant feedback and timed sessions built for the flight line.",
    ctaLogin: "Sign in",
    ctaDashboard: "Go to dashboard",
    featureTimed: "20-minute timed quizzes",
    featureRandom: "Randomized questions",
    featureReview: "Detailed review",
  },
  auth: {
    loginTitle: "Sign in",
    loginSubtitle: "Simulated login for demonstration.",
    email: "Email",
    password: "Password",
    submit: "Continue",
    forgot: "Forgot password?",
    forgotTitle: "Reset password",
    forgotSubtitle:
      "Enter your email. In this demo we only show a confirmation message.",
    forgotSubmit: "Send request",
    forgotSuccess:
      "If an account exists for that address, you will receive instructions shortly.",
  },
  dashboard: {
    title: "Training",
    subtitle: "Select a quiz to begin.",
    startQuiz: "Start quiz",
    minutes: "20 min",
    questions: "20 questions",
    needLogin: "Sign in to access your training dashboard.",
  },
  quiz: {
    timer: "Time left",
    progress: "Question",
    of: "of",
    correct: "Correct",
    incorrect: "Incorrect",
    next: "Next",
    finish: "Finish",
    selectAnswer: "Select an answer",
    noSession: "No quiz session found. Start from the dashboard.",
  },
  results: {
    title: "Results",
    scoreLabel: "Score",
    percentLabel: "Percent",
    feedbackExcellent: "Outstanding performance.",
    feedbackGreat: "Solid work—keep building consistency.",
    feedbackGood: "Good effort—review weak areas and try again.",
    feedbackNeedsWork: "Review the material and retake when ready.",
    review: "Question review",
    yourAnswer: "Your answer",
    correctAnswer: "Correct answer",
    unanswered: "Unanswered",
    backHome: "Home",
    retake: "Retake quiz",
    noResults: "No results to display. Complete a quiz first.",
  },
  consent: {
    title: "Cookies & analytics",
    description:
      "We use optional analytics to improve the platform. You can accept or reject non-essential cookies.",
    accept: "Accept",
    reject: "Reject",
  },
  footer: {
    credit: "Pilot Ready Pro",
    by: "by",
    author: "Taylan Koca",
  },
};

export type MessageDictionary = typeof messages;
export default messages;
