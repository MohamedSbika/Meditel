import nodemailer from "nodemailer";
import type { ContactInput } from "./validations";
import { defaultLocale, type Locale } from "./i18n/config";

// L'email interne reste en français : seule la langue du visiteur est reportée,
// pour que la réponse commerciale soit rédigée dans la bonne langue.
const langLabels: Record<Locale, string> = {
  fr: "Français",
  en: "Anglais",
  ar: "Arabe",
};

const besoinLabels: Record<ContactInput["besoin"], string> = {
  "cablage-reseau": "Câblage réseau / baie de brassage",
  "fibre-optique": "Fibre optique",
  videosurveillance: "Vidéosurveillance / caméras IP",
  "infrastructure-telecom": "Infrastructure télécom",
  "dev-web-mobile": "Développement web / mobile",
  "solutions-it": "Solutions IT sur mesure",
  autre: "Autre demande",
};

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    throw new Error(
      "GMAIL_USER et GMAIL_APP_PASSWORD doivent être définis dans .env.local"
    );
  }
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function sendContactEmail(data: ContactInput) {
  const transporter = getTransporter();
  const to = process.env.CONTACT_TO ?? "meditelsousse@gmail.com";

  const rows: [string, string][] = [
    ["Nom", data.nom],
    ["Société", data.societe || "—"],
    ["Email", data.email],
    ["Téléphone", data.telephone || "—"],
    ["Type de besoin", besoinLabels[data.besoin]],
    ["Langue du visiteur", langLabels[data.lang ?? defaultLocale]],
  ];

  const html = `
    <h2 style="font-family:sans-serif;color:#1a2b4a;">Nouvelle demande de devis — meditel.tn</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;">
      ${rows
        .map(
          ([label, value]) => `
        <tr>
          <td style="padding:6px 16px 6px 0;color:#666;white-space:nowrap;">${label}</td>
          <td style="padding:6px 0;"><strong>${escapeHtml(value)}</strong></td>
        </tr>`
        )
        .join("")}
    </table>
    <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap;border-left:3px solid #1a2b4a;padding-left:12px;margin-top:16px;">${escapeHtml(data.message)}</p>
  `;

  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    data.message,
  ].join("\n");

  await transporter.sendMail({
    from: `"Site MEDITEL" <${process.env.GMAIL_USER}>`,
    to,
    replyTo: data.email,
    subject: `[Devis] ${besoinLabels[data.besoin]} — ${data.nom}`,
    text,
    html,
  });
}
