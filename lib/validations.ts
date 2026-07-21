import { z } from "zod";
import { locales } from "./i18n/config";

export const besoinValues = [
  "cablage-reseau",
  "fibre-optique",
  "videosurveillance",
  "infrastructure-telecom",
  "dev-web-mobile",
  "solutions-it",
  "autre",
] as const;

export type ContactMessages = {
  nom: string;
  email: string;
  message: string;
};

/**
 * Le formulaire valide côté client avec les messages de la langue affichée ;
 * la route API revalide avec les messages par défaut (jamais rendus à l'écran).
 */
export function createContactSchema(messages: ContactMessages) {
  return z.object({
    nom: z.string().min(2, messages.nom).max(100),
    societe: z.string().max(120).optional().or(z.literal("")),
    email: z.email(messages.email),
    telephone: z.string().max(30).optional().or(z.literal("")),
    besoin: z.enum(besoinValues),
    message: z.string().min(10, messages.message).max(3000),
    lang: z.enum(locales).optional(),
  });
}

export const contactSchema = createContactSchema({
  nom: "Nom requis",
  email: "Email invalide",
  message: "Décrivez votre besoin (10 caractères minimum)",
});

export type ContactInput = z.infer<typeof contactSchema>;
