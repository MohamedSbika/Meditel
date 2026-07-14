import { z } from "zod";

export const contactSchema = z.object({
  nom: z.string().min(2, "Nom requis").max(100),
  societe: z.string().max(120).optional().or(z.literal("")),
  email: z.string().email("Email invalide"),
  telephone: z.string().max(30).optional().or(z.literal("")),
  besoin: z.enum([
    "installation-electrique",
    "cablage-reseau",
    "fibre-optique",
    "videosurveillance",
    "infrastructure-telecom",
    "dev-web-mobile",
    "solutions-it",
    "autre",
  ]),
  message: z.string().min(10, "Décrivez votre besoin (10 caractères minimum)").max(3000),
});

export type ContactInput = z.infer<typeof contactSchema>;
