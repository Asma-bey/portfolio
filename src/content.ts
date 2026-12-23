// Tous les textes des projets sont ici. Ajouter un projet = ajouter un bloc.
export type Project = {
  slug: string;
  question: string;
  name: string;
  tech: string;
  summary: string;
  role?: string;
  limits?: string;
  note?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "urgences",
    question: "Comment coordonner l’information pendant une urgence médicale ?",
    name: "Système de coordination des urgences médicales",
    tech: "PostgreSQL · PHP · Java · Python · TCP",
    summary:
      "Projet de L3 réalisé à deux : une base PostgreSQL de 13 tables, une application web PHP à trois rôles (régulateur, personnel hospitalier, administrateur) et un protocole texte nommé PCU, qui relie un serveur Java à un client Python pour suivre une intervention de l’appel à l’hôpital.",
    role: "Je me suis occupée du client Python, de la connexion à la base de données et de l’administration du SGBD, dont le script SQL. J’ai aussi défini le dictionnaire de données et les différents rôles de l’application, conçu l’application web en PHP et participé à la rédaction du rapport.",
    limits:
      "C’est un projet universitaire : les données sont fictives et le système n’est relié à aucun service d’urgence réel.",
  },
  {
    slug: "glucohealth",
    question:
      "Comment un patient et son médecin peuvent-ils suivre un diabète ensemble ?",
    name: "GlucoHealth",
    tech: "Flutter · Dart · PHP · MySQL",
    summary:
      "Prototype réalisé à trois à l’université de Béjaïa : suivi des mesures, liaison patient-médecin et messagerie.",
    role: "J’ai travaillé sur la navigation, la liaison patient-médecin et l’écran de discussion, et j’ai ajouté le backend au dépôt.",
    limits:
      "C’est un prototype étudiant, pas un produit médical. Le capteur est simulé et l’API ne vérifie pas encore l’identité de la personne qui demande des données.",
    repo: "https://github.com/Asma-bey/gluco_health",
  },
  {
    slug: "accessibilite",
    question:
      "Qui reste à l’écart quand un service numérique n’est pas accessible ?",
    name: "Accessibilité et IHM en Algérie",
    tech: "Revue de littérature · ISO 9241-210 · WCAG · RGAA",
    summary:
      "Une revue de littérature, avec sa présentation, sur les obstacles sensoriels, moteurs et cognitifs, les normes d’accessibilité et les technologies d’assistance. Elle conclut que, malgré les obligations légales, l’accessibilité numérique reste limitée en pratique en Algérie.",
    note: "J’ai aimé voir à quel point ce sujet touche à la vie réelle.",
    repo: "https://github.com/Asma-bey/accessibility-hci-algeria",
  },
  {
    slug: "campus-explorer",
    question: "Comment se repérer sur un campus ?",
    name: "CY Campus Explorer",
    tech: "Java · Android · SQLite · Leaflet",
    summary:
      "Application Android réalisée à deux : carte du campus, lieux enregistrés et suivi de trajet.",
    role: "Je me suis occupée du design et j’ai beaucoup contribué à la réflexion sur l’idée.",
    repo: "https://github.com/Asma-bey/campus-Explorer",
  },
];

// Compétences : technologies utilisées dans des projets, sans niveau ni pourcentage.
export const skills: [string, string][] = [
  ["Langages", "Java, C, C++, Python, PHP, SQL, Dart"],
  [
    "Développement d’applications",
    "Programmation orientée objet, algorithmique, Android SDK, Java Swing, Flutter",
  ],
  [
    "Bases de données et accès aux données",
    "PostgreSQL, MySQL, SQLite, JDBC, PDO, API REST et JSON, HTML et CSS",
  ],
  ["Réseau et systèmes", "Programmation TCP"],
  ["Outils", "Git, GitHub, NetBeans"],
];

// Parcours : uniquement des faits issus du CV.
// À CONFIRMER avec Asma avant publication : description du stage VERY NET, AIESEC, concours 2021.
export const path: [string, string][] = [
  [
    "Aujourd’hui",
    "L3 Informatique, CY Cergy Paris Université, avec une mineure en informatique mobile.",
  ],
  [
    "Mars–avril 2026",
    "Stage de développement mobile chez VERY NET : application Flutter de diagnostic informatique.",
  ],
  [
    "En parallèle",
    "Vice-présidente de l’Association Culturelle pour la Jeunesse et l’Enfance (ACJE).",
  ],
  [
    "Avant",
    "Licence d’informatique à l’université de Béjaïa, puis un semestre d’échange à Augustana University aux États-Unis.",
  ],
];

export const explorations = [
  {
    name: "Revue de littérature sur l’ordonnancement temps réel",
    text: "Cours de systèmes d’exploitation suivi pendant mon semestre d’échange aux États-Unis, mai 2025. Une synthèse de huit pages sur les algorithmes RM, DM, EDF et LLF, l’ordonnancement à criticité mixte et l’ordonnancement économe en énergie, avec une présentation.",
  },
  {
    name: "MiniCompiler-Ternaire",
    text: "Un mini-compilateur en Java : analyse lexicale et syntaxique d’expressions ternaires.",
    repo: "https://github.com/Asma-bey/MiniCompiler-Ternaire",
  },
  {
    name: "Exercices CodeAlpha",
    text: "Suivi d’objets avec YOLOv8 (l’algorithme SORT utilisé n’est pas de moi) et un petit chatbot de FAQ.",
    repo: "https://github.com/Asma-bey/codealpha_tasks",
  },
];
