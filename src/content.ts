// Tous les textes des projets sont ici. Ajouter un projet = ajouter un bloc.
export type Project = {
  slug: string; question: string; name: string; tech: string
  summary: string; role?: string; limits?: string; note?: string; repo?: string
}

export const projects: Project[] = [
  { slug: 'urgences', question: 'Comment coordonner l’information pendant une urgence médicale ?',
    name: 'Système de coordination des urgences médicales', tech: 'PHP · Java · Python · PostgreSQL',
    summary: 'Projet universitaire de L3 : une base de données relationnelle, une application PHP à trois rôles, et un serveur Java qui communique en TCP avec un client Python.' },
  { slug: 'glucohealth', question: 'Comment un patient et son médecin peuvent-ils suivre un diabète ensemble ?',
    name: 'GlucoHealth', tech: 'Flutter · Dart · PHP · MySQL',
    summary: 'Prototype réalisé à trois à l’université de Béjaïa : suivi des mesures, liaison patient-médecin et messagerie.',
    role: 'J’ai travaillé sur la navigation, la liaison patient-médecin et l’écran de discussion, et j’ai ajouté le backend au dépôt.',
    limits: 'C’est un prototype étudiant, pas un produit médical. Le capteur est simulé et l’API ne vérifie pas encore l’identité de la personne qui demande des données.',
    repo: 'https://github.com/Asma-bey/gluco_health' },
  { slug: 'accessibilite', question: 'Qui reste à l’écart quand un service numérique n’est pas accessible ?',
    name: 'Accessibilité et IHM en Algérie', tech: 'Revue de littérature · WCAG · ISO 9241-210',
    summary: 'Une revue de littérature sur les obstacles rencontrés par les personnes en situation de handicap et sur les normes d’accessibilité.',
    note: 'J’ai aimé voir à quel point ce sujet touche à la vie réelle.',
    repo: 'https://github.com/Asma-bey/accessibility-hci-algeria' },
  { slug: 'campus-explorer', question: 'Comment se repérer sur un campus ?',
    name: 'CY Campus Explorer', tech: 'Java · Android · SQLite · Leaflet',
    summary: 'Application Android réalisée à deux : carte du campus, lieux enregistrés et suivi de trajet.',
    role: 'Je me suis occupée du design et j’ai beaucoup contribué à la réflexion sur l’idée.',
    repo: 'https://github.com/Asma-bey/campus-Explorer' },
]

// Compétences : technologies utilisées dans des projets, sans niveau ni pourcentage.
export const skills: [string, string][] = [
  ['Langages', 'Java, C, C++, Python, PHP, SQL, Dart'],
  ['Développement d’applications', 'Programmation orientée objet, algorithmique, Android SDK, Java Swing, Flutter'],
  ['Bases de données et accès aux données', 'PostgreSQL, MySQL, SQLite, JDBC, PDO, API REST et JSON, HTML et CSS'],
  ['Réseau et systèmes', 'Programmation TCP'],
  ['Outils', 'Git, GitHub, NetBeans'],
]

// Parcours : uniquement des faits issus du CV.
// À CONFIRMER avec Asma avant publication : description du stage VERY NET, AIESEC, concours 2021.
export const path: [string, string][] = [
  ['Aujourd’hui', 'L3 Informatique, CY Cergy Paris Université, avec une mineure en informatique mobile.'],
  ['Mars–avril 2026', 'Stage de développement mobile chez VERY NET : application Flutter de diagnostic informatique.'],
  ['En parallèle', 'Vice-présidente de l’Association Culturelle pour la Jeunesse et l’Enfance (ACJE).'],
  ['Avant', 'Licence d’informatique à l’université de Béjaïa, puis un semestre d’échange à Augustana University aux États-Unis.'],
]
