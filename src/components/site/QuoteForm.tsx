import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2, Paperclip } from "lucide-react";

export const PROJECT_TYPES = [
  "Travaux publics / VRD",
  "Génie civil",
  "Terrassement",
  "Eau & assainissement",
  "Réseaux / fibre optique",
  "Construction",
  "Infrastructure routière",
  "Partenariat",
  "Demande d'informations",
  "Autre",
];

const schema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom et prénom.").max(100),
  company: z.string().trim().max(120).optional(),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ().-]{8,20}$/, "Numéro de téléphone invalide."),
  email: z.string().trim().email("Adresse email invalide.").max(255),
  type: z.string().min(1, "Sélectionnez un type de projet."),
  location: z.string().trim().max(150).optional(),
  message: z.string().trim().min(10, "Décrivez votre besoin (10 caractères minimum).").max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: "Votre consentement est requis." }) }),
});
type FormData = z.infer<typeof schema>;

/**
 * PLACEHOLDER V1 — aucune intégration d'envoi (email/CRM/base de données) n'est configurée.
 * Remplacer cette fonction par un appel serveur réel. Les données ne sont transmises nulle part.
 */
async function submitQuoteRequest(_data: FormData, _file: File | null): Promise<void> {
  await new Promise((r) => setTimeout(r, 600));
}

/** Pré-remplir le type de demande depuis n'importe quel bouton. */
export function openQuote(type?: string) {
  if (typeof window === "undefined") return;
  if (type) window.dispatchEvent(new CustomEvent("mc:quote-type", { detail: type }));
  document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" });
}

const field =
  "w-full rounded-sm border border-input bg-card px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none";

export function QuoteForm() {
  const [type, setType] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  useEffect(() => {
    const h = (e: Event) => setType((e as CustomEvent<string>).detail);
    window.addEventListener("mc:quote-type", h);
    return () => window.removeEventListener("mc:quote-type", h);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      name: fd.get("name"),
      company: fd.get("company") || undefined,
      phone: fd.get("phone"),
      email: fd.get("email"),
      type,
      location: fd.get("location") || undefined,
      message: fd.get("message"),
      consent: fd.get("consent") === "on",
    };
    const res = schema.safeParse(raw);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => (errs[String(i.path[0])] ??= i.message));
      setErrors(errs);
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    const file = fd.get("file");
    if (file instanceof File && file.size > 10 * 1024 * 1024) {
      setErrors({ file: "Fichier trop volumineux (10 Mo max)." });
      return;
    }
    setErrors({});
    setStatus("sending");
    await submitQuoteRequest(res.data, file instanceof File && file.size ? file : null);
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 border-l-4 border-accent bg-card p-8 shadow-card">
        <CheckCircle2 className="h-10 w-10 text-accent" />
        <p className="font-display text-xl font-bold text-primary">
          Merci. Votre demande a bien été enregistrée. Notre équipe vous contactera prochainement.
        </p>
        <button onClick={() => setStatus("idle")} className="text-sm font-semibold text-primary underline">
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-1.5 text-sm text-destructive">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });
  const L = ({ k, children }: { k: string; children: React.ReactNode }) => (
    <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-semibold text-primary">
      {children}
    </label>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 bg-card p-6 shadow-card sm:grid-cols-2 sm:p-10">
      <div>
        <L k="name">Nom et prénom *</L>
        <input id="f-name" name="name" autoComplete="name" className={field} {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <L k="company">Société</L>
        <input id="f-company" name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <L k="phone">Téléphone *</L>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={field} {...aria("phone")} />
        {err("phone")}
      </div>
      <div>
        <L k="email">Email *</L>
        <input id="f-email" name="email" type="email" autoComplete="email" className={field} {...aria("email")} />
        {err("email")}
      </div>
      <div>
        <L k="type">Type de projet *</L>
        <select id="f-type" value={type} onChange={(e) => setType(e.target.value)} className={field} {...aria("type")}>
          <option value="">Sélectionner…</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {err("type")}
      </div>
      <div>
        <L k="location">Localisation du projet</L>
        <input id="f-location" name="location" placeholder="Ville, région" className={field} />
      </div>
      <div className="sm:col-span-2">
        <L k="message">Message / description du besoin *</L>
        <textarea id="f-message" name="message" rows={5} className={field} {...aria("message")} />
        {err("message")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-file" className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary">
          <Paperclip className="h-4 w-4 text-accent" /> Joindre un document (facultatif, 10 Mo max)
        </label>
        <input id="f-file" name="file" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.dwg" className="mt-2 block w-full text-sm text-muted-foreground file:mr-3 file:rounded-sm file:border-0 file:bg-secondary file:px-3 file:py-2 file:font-semibold file:text-primary" />
        {err("file")}
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
          <input id="f-consent" name="consent" type="checkbox" className="mt-1 h-4 w-4 accent-accent" {...aria("consent")} />
          J'accepte que les informations saisies soient utilisées par MY CORPORATE pour traiter ma demande et me recontacter. *
        </label>
        {err("consent")}
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-sm bg-accent px-8 py-4 font-display font-bold text-accent-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Envoi…" : "Envoyer ma demande"}
        </button>
      </div>
    </form>
  );
}
