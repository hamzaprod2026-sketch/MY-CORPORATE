import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE, fullAddress } from "@/config/site";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales | MY CORPORATE" },
      { name: "description", content: "Mentions légales, politique de confidentialité et cookies du site MY CORPORATE, Casablanca." },
      { property: "og:title", content: "Mentions légales | MY CORPORATE" },
      { property: "og:description", content: "Informations légales et politique de confidentialité de MY CORPORATE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Legal,
});

function Legal() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <Link to="/" className="text-sm font-semibold text-accent">← Retour à l'accueil</Link>
      <h1 className="mt-6 text-4xl font-extrabold text-primary">Mentions légales</h1>
      <div className="mt-8 space-y-2 text-muted-foreground">
        <p><strong className="text-primary">{SITE.name}</strong></p>
        <p>{fullAddress}</p>
        <p>Téléphone : {SITE.phone.display} — Fax : {SITE.fax}</p>
        <p>Gérant : {SITE.manager}</p>
        <p>RC : {SITE.rc} — ICE : {SITE.ice}</p>
      </div>
      <h2 id="confidentialite" className="mt-14 text-2xl font-bold text-primary">Politique de confidentialité</h2>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Les informations transmises via le formulaire de contact sont destinées exclusivement à MY CORPORATE pour le traitement de votre demande. Conformément à la loi 09-08, vous disposez d'un droit d'accès, de rectification et d'opposition en contactant l'entreprise par téléphone ou courrier. (Texte à valider par l'entreprise.)
      </p>
      <h2 id="cookies" className="mt-14 text-2xl font-bold text-primary">Cookies</h2>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Ce site n'utilise pas de cookies de suivi publicitaire. La carte intégrée peut déposer des cookies tiers (Google). (Texte à valider par l'entreprise.)
      </p>
    </main>
  );
}
