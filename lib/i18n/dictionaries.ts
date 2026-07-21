import type { Locale } from "./config";
import type fr from "@/dictionaries/fr.json";

/**
 * Les dictionnaires sont chargés dynamiquement côté serveur uniquement :
 * seul le HTML rendu part vers le navigateur, jamais les 3 fichiers de traduction.
 * fr.json fait référence : les autres langues doivent en respecter la structure.
 */
export type Dictionary = typeof fr;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("@/dictionaries/fr.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  ar: () => import("@/dictionaries/ar.json").then((m) => m.default),
};

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();
