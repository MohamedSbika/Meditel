import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { sendContactEmail } from "@/lib/mail";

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

  try {
    await sendContactEmail(parsed.data);
  } catch (error) {
    console.error("[contact] échec de l'envoi de l'email:", error);
    return NextResponse.json(
      { error: "L'envoi de l'email a échoué" },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true });
}
