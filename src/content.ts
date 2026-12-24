// Tous les textes des projets sont ici. Ajouter un projet = ajouter un bloc.
export type Image = { file: string; alt: string; caption?: string };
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
  images?: Image[];
  links?: { label: string; url: string }[];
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
    images: [
      {
        file: "web_02_regul_dashboard.jpg",
        alt: "Tableau de bord du régulateur : compteurs, puis liste des urgences avec niveau, type, lieu, statut et ambulance.",
        caption: "Le régulateur voit toutes les urgences d’un coup d’œil.",
      },
      {
        file: "web_03_regul_nouvelle_urgence.jpg",
        alt: "Formulaire de création d’une urgence : adresse, niveau de 1 à 5, type, patient connu et description.",
        caption: "La création d’une urgence.",
      },
      {
        file: "web_05_hopital_patients.jpg",
        alt: "Page du personnel hospitalier : patients attendus avec leurs dernières constantes, et lits disponibles par service.",
        caption:
          "L’hôpital voit le patient attendu et ses constantes. Les données sont fictives.",
      },
    ],
    links: [
      {
        label:
          "Vidéo de démonstration : le serveur Java et le client Python (partie réseau)",
        url: "https://drive.google.com/file/d/1VYoEHkUUbv96nXXzObeBfDYrw3HqWEQV/view?usp=sharing",
      },
      {
        label:
          "Vidéo de démonstration : la base de données et l’application PHP",
        url: "https://drive.google.com/file/d/1ZQftEMJfC8CHrteQE3ByQyZb3ErFA8nL/view?usp=sharing",
      },
    ],
  },
  {
    slug: "glucohealth",
    question:
      "Comment un patient et son médecin peuvent-ils suivre un diabète ensemble ?",
    name: "GlucoHealth",
    tech: "Flutter · Dart · PHP · MySQL",
    summary:
      "Prototype réalisé à trois à l’université de Béjaïa : suivi des mesures, liaison patient-médecin et messagerie.",
    role: "J’ai travaillé sur la navigation, la liaison patient-médecin et l’écran de discussion, et le backend.",
    limits:
      "C’est un prototype étudiant, pas un produit médical. Le capteur est simulé.",
    repo: "https://github.com/Asma-bey/gluco_health",
    images: [
      {
        file: "patient_02_home.jpg",
        alt: "Écran d’accueil du patient : glycémie actuelle, tendance du jour et accès aux mesures.",
        caption: "L’accueil du patient.",
      },
      {
        file: "patient_06_messaging.jpg",
        alt: "Conversation fictive entre un patient et son médecin dans l’application.",
        caption: "La messagerie. La conversation est fictive.",
      },
      {
        file: "patient_07_glucoassist.jpg",
        alt: "Assistant éducatif GlucoAssist : dernière mesure du patient et questions fréquentes.",
        caption: "L’assistant éducatif.",
      },
      {
        file: "patient_04b_profile.jpg",
        alt: "Profil du patient : informations personnelles et médicales.",
        caption: "Le profil du patient.",
      },
      {
        file: "patient_04_profile_code_liaison.jpg",
        alt: "Bas du profil patient : code de liaison avec un médecin et formulaire de sécurité.",
        caption: "Le code de liaison du patient.",
      },
      {
        file: "medecin_02_patients_list.png",
        alt: "Espace médecin : registre de ses trois patients avec glycémie, statut et adhérence.",
        caption: "La liste des patients, côté médecin.",
      },
      {
        file: "medecin_04_link_patient.png",
        alt: "Espace médecin : fenêtre pour lier un nouveau patient grâce à son code.",
        caption: "La liaison d’un patient, côté médecin.",
      },
      {
        file: "medecin_05_unlink_patient.png",
        alt: "Espace médecin : confirmation avant de délier un patient.",
        caption: "La suppression de la liaison.",
      },
    ],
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
    role: "Conception, choix techniques et cadrage de l’idée ; revue et adaptation du suivi de trajet (permissions Android et intégration).",
    repo: "https://github.com/Asma-bey/campus-Explorer",
    links: [
      {
        label: "Voir la démo : vidéo et application Android",
        url: "https://o-campus-explorer.netlify.app/",
      },
    ],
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
  [
    "Outils",
    "Visual Studio Code, NetBeans, Code::Blocks, Android Studio, Figma, Git, GitHub, phpMyAdmin, WAMP",
  ],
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

export const honors = [
  {
    title: "Global UGRAD",
    when: "2024–2025",
    where: "Programme du Département d’État américain, géré par World Learning",
    text: "Un semestre d’échange à Augustana University, aux États-Unis, où j’ai figuré au Dean’s List. Mon portrait est publié parmi les biographies des anciens du programme.",
    url: "https://www.globalugradalumniconnectionsaf2026.org/alumni-biographies/algeria",
    link: "Voir mon portrait",
  },
  {
    title: "Tatawwar : première place et ambassadrice",
    when: "2021",
    where: "HSBC et Potential.com",
    text: "Un programme en ligne et en présentiel pour des élèves de 15 à 18 ans, où l’on imagine des solutions d’innovation sociale et où l’on construit des prototypes. J’ai remporté la première place de l’édition 2021 et j’ai été ambassadrice du programme.",
    url: "https://0e190a550a8c4c8c4b93-fcd009c875a5577fd4fe2f5b7e3bf4eb.ssl.cf2.rackcdn.com/EINPresswire-538092377-3-youth-winners-announced-during-tatawwar-online-awards-ceremony-taking-home-cash-and-support-2.pdf?utm_source=chatgpt.com",
    link: "Lire l'article sur l'annonce des lauréats",
  },
  {
    title: "Algerian Youth Leadership Program (AYLP)",
    when: "2021",
    where:
      "Financé par le Département d’État américain, coordonné par le Northern Nevada International Center",
    text: "Un programme d’échange pour des jeunes Algériens et Américains de 15 à 17 ans, centré sur l’éducation civique, le leadership, le respect de la diversité et l’engagement dans sa communauté. J’ai participé à l’édition 2021.",
  },
];
