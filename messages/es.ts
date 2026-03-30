import type { MessageDictionary } from "./en";

const messages: MessageDictionary = {
  meta: {
    title: "Pilot Ready Pro",
    description: "Plataforma de evaluación para formación de pilotos",
  },
  nav: {
    home: "Inicio",
    dashboard: "Panel",
    login: "Iniciar sesión",
    logout: "Cerrar sesión",
  },
  home: {
    heroTitle: "Entrena mejor. Aprueba con confianza.",
    heroSubtitle:
      "Evaluaciones prácticas con feedback al instante y sesiones cronometradas para la línea de vuelo.",
    ctaLogin: "Iniciar sesión",
    ctaDashboard: "Ir al panel",
    featureTimed: "Cuestionarios de 20 minutos",
    featureRandom: "Preguntas aleatorias",
    featureReview: "Revisión detallada",
  },
  auth: {
    loginTitle: "Iniciar sesión",
    loginSubtitle: "Inicio de sesión simulado para demostración.",
    email: "Correo",
    password: "Contraseña",
    submit: "Continuar",
    forgot: "¿Olvidaste tu contraseña?",
    forgotTitle: "Restablecer contraseña",
    forgotSubtitle:
      "Introduce tu correo. En esta demo solo mostramos una confirmación.",
    forgotSubmit: "Enviar solicitud",
    forgotSuccess:
      "Si existe una cuenta, recibirás instrucciones en breve.",
  },
  dashboard: {
    title: "Entrenamiento",
    subtitle: "Elige un cuestionario para empezar.",
    startQuiz: "Iniciar cuestionario",
    minutes: "20 min",
    questions: "20 preguntas",
    needLogin: "Inicia sesión para acceder al panel de entrenamiento.",
  },
  quiz: {
    timer: "Tiempo restante",
    progress: "Pregunta",
    of: "de",
    correct: "Correcto",
    incorrect: "Incorrecto",
    next: "Siguiente",
    finish: "Finalizar",
    selectAnswer: "Selecciona una respuesta",
    noSession: "No hay sesión. Empieza desde el panel.",
  },
  results: {
    title: "Resultados",
    scoreLabel: "Puntuación",
    percentLabel: "Porcentaje",
    feedbackExcellent: "Rendimiento sobresaliente.",
    feedbackGreat: "Buen trabajo—mantén la constancia.",
    feedbackGood: "Buen esfuerzo—repasa lo débil.",
    feedbackNeedsWork: "Repasa el material y vuelve a intentarlo.",
    review: "Revisión de preguntas",
    yourAnswer: "Tu respuesta",
    correctAnswer: "Respuesta correcta",
    unanswered: "Sin respuesta",
    backHome: "Inicio",
    retake: "Repetir cuestionario",
    noResults: "No hay resultados. Completa primero un cuestionario.",
  },
  consent: {
    title: "Cookies y analítica",
    description:
      "Usamos analítica opcional para mejorar la plataforma. Puedes rechazar cookies no esenciales.",
    accept: "Aceptar",
    reject: "Rechazar",
  },
  footer: {
    credit: "Pilot Ready Pro",
    by: "por",
    author: "Taylan Koca",
  },
};

export default messages;
