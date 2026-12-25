export type Lang = "fr" | "en";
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
export type Honor = {
  title: string;
  when: string;
  where: string;
  text: string;
  url?: string;
  link?: string;
};
export type Exploration = { name: string; text: string; repo?: string };

// Tous les textes de l’interface (menus, titres, boutons).
export type UI = {
  siteTitle: string;
  metaDescription: string;
  navLabel: string;
  nav: { home: string; projects: string; about: string; contact: string };
  otherLangName: string;
  otherLangLabel: string;
  homeTitle: string;
  homeIntro: string;
  projectsH: string;
  beyondH: string;
  viewProject: string;
  viewProjectAria: string; // {name} est remplacé par le nom du projet
  aboutH: string;
  aboutLead: string;
  pathH: string;
  honorsH: string;
  skillsH: string;
  skillsIntro: string;
  beyond: { title: string; text: string }[];
  acjeBefore: string;
  acjeAfter: string;
  explorationsH: string;
  viewCode: string;
  projectH: string;
  roleH: string;
  limitsH: string;
  viewCodeGithub: string;
  galleryLabel: string;
  prevShot: string;
  nextShot: string;
  contactH: string;
  contactLead: string;
  email: string;
};

export type Content = {
  ui: UI;
  projects: Project[];
  skills: [string, string][];
  path: [string, string][];
  explorations: Exploration[];
  honors: Honor[];
};
