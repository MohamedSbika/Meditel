import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête invalide" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation échouée", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  // TODO: brancher l'envoi réel (Resend, Nodemailer ou enregistrement en
  // base) une fois les coordonnées de réception définies. Le futur
  // dashboard listera ces demandes de devis.
  console.log("[contact] nouvelle demande de devis:", parsed.data);

  return NextResponse.json({ success: true });
}
