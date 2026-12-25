// Point d’entrée : choisit le fichier de textes selon la langue.
// Français : content.fr.ts · English : content.en.ts
import { fr } from "./content.fr";
import { en } from "./content.en";
import type { Content, Lang } from "./types";

export const content: Record<Lang, Content> = { fr, en };
