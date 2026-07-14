"use client";

import { useState } from "react";
import { contactSchema } from "@/lib/validations";

type Status = "idle" | "sending" | "success" | "error";

const besoins = [
  { value: "installation-electrique", label: "Installation électrique" },
  { value: "cablage-reseau", label: "Câblage réseau / baie de brassage" },
  { value: "fibre-optique", label: "Fibre optique" },
  { value: "videosurveillance", label: "Vidéosurveillance / caméras IP" },
  { value: "infrastructure-telecom", label: "Infrastructure télécom" },
  { value: "dev-web-mobile", label: "Développement web / mobile" },
  { value: "solutions-it", label: "Solutions IT sur mesure" },
  { value: "autre", label: "Autre demande" },
];

const inputClass =
  "w-full border border-line-strong bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";

const labelClass =
  "mb-1.5 block font-mono text-[11px] font-bold tracking-[0.12em] text-ink-muted uppercase";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line border-l-4 border-l-navy bg-white p-8">
        <p className="font-mono text-[11px] font-bold tracking-[0.15em] text-navy uppercase">
          Demande envoyée
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Votre demande a bien été transmise. Nous revenons vers vous avec une
          première réponse technique, généralement sous un jour ouvré.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-6 md:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className={labelClass}>
            Nom *
          </label>
          <input id="nom" name="nom" type="text" required className={inputClass} />
          {errors.nom && <p className="mt-1.5 text-xs text-accent-dark">{errors.nom}</p>}
        </div>
        <div>
          <label htmlFor="societe" className={labelClass}>
            Société
          </label>
          <input id="societe" name="societe" type="text" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input id="email" name="email" type="email" required className={inputClass} />
          {errors.email && (
            <p className="mt-1.5 text-xs text-accent-dark">{errors.email}</p>
          )}
        </div>
        <div>
          <label htmlFor="telephone" className={labelClass}>
            Téléphone
          </label>
          <input id="telephone" name="telephone" type="tel" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="besoin" className={labelClass}>
            Type de besoin *
          </label>
          <select id="besoin" name="besoin" required className={inputClass} defaultValue="installation-electrique">
            {besoins.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Décrivez le site, la surface, le nombre de postes ou tout élément utile au chiffrage."
            className={inputClass}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-accent-dark">{errors.message}</p>
          )}
        </div>
      </div>

      {status === "error" && (
        <p className="mt-5 border border-accent-dark/30 bg-accent/5 px-4 py-3 text-sm text-accent-dark">
          L&apos;envoi a échoué. Réessayez ou contactez-nous directement par email.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 border border-navy bg-navy px-8 py-3.5 font-mono text-[13px] font-bold tracking-wide text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
      >
        {status === "sending" ? "Envoi en cours…" : "Envoyer la demande"}
      </button>
    </form>
  );
}
