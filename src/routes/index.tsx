import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import {
  ArrowRight, Building2, Cable, Droplets, Mountain, Route as RouteIcon, TrainFront,
  Phone, MapPin, Printer, Handshake, CalendarDays, Layers, MessagesSquare,
  Construction, Waves, Network, Wheat, Landmark,
} from "lucide-react";
import heroImg from "@/assets/hero-chantier.jpg";
import pipesImg from "@/assets/canalisations.jpg";
import bridgeImg from "@/assets/ouvrage-art.jpg";
import { SITE, whatsappUrl, fullAddress } from "@/config/site";
import { Header, Logo } from "@/components/site/Header";
import { QuoteForm, openQuote } from "@/components/site/QuoteForm";
import { Floating } from "@/components/site/Floating";
import { WhatsAppIcon } from "@/components/site/icons";

const TITLE = "MY CORPORATE | Travaux publics, Génie civil & VRD au Maroc";
const DESC =
  "MY CORPORATE, entreprise basée à Casablanca spécialisée dans les travaux publics, le génie civil, les VRD, l'assainissement, l'eau potable, le terrassement et les infrastructures.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: SITE.name,
  foundingDate: String(SITE.founded),
  telephone: SITE.phone.tel,
  faxNumber: SITE.fax,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    postOfficeBoxNumber: SITE.address.po,
    postalCode: SITE.address.postal,
    addressLocality: SITE.address.city,
    addressCountry: "MA",
  },
  areaServed: "Maroc",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_MA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("is-visible"), io.unobserve(e.target))),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-7 py-4 font-display font-bold text-accent-foreground transition-transform hover:-translate-y-0.5";
const btnGhostLight =
  "inline-flex items-center justify-center gap-2 rounded-sm border border-navy-foreground/40 px-7 py-4 font-display font-bold text-navy-foreground transition-colors hover:border-accent hover:text-accent";

function SectionHead({ eyebrow, title, intro, light }: { eyebrow: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className="reveal max-w-3xl">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className={`text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${light ? "text-navy-foreground" : "text-primary"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-navy-muted" : "text-muted-foreground"}`}>{intro}</p>}
    </div>
  );
}

const EXPERTISES = [
  { icon: RouteIcon, title: "Travaux publics & VRD", text: "Voirie, réseaux divers, travaux routiers et infrastructures." },
  { icon: Building2, title: "Génie civil & construction", text: "Gros œuvre, construction tous corps d'état et ouvrages de génie civil." },
  { icon: Mountain, title: "Terrassement & préparation des sols", text: "Terrassements, préparation de terrains, déblaiement et travaux préparatoires." },
  { icon: Droplets, title: "Eau & assainissement", text: "Assainissement, adduction d'eau potable, canalisations, hydraulique urbaine et travaux hydrauliques." },
  { icon: Cable, title: "Réseaux & infrastructures", text: "Travaux souterrains, réseaux techniques et infrastructures de fibre optique." },
  { icon: TrainFront, title: "Aménagements spécialisés", text: "Ouvrages d'art, infrastructures ferroviaires, préparation des sols et aménagements agricoles." },
];

const SECTORS = [
  { icon: RouteIcon, label: "Voirie & VRD" }, { icon: Droplets, label: "Eau potable" },
  { icon: Waves, label: "Assainissement" }, { icon: Construction, label: "Routes" },
  { icon: Network, label: "Réseaux enterrés" }, { icon: Cable, label: "Fibre optique" },
  { icon: Building2, label: "Construction" }, { icon: Landmark, label: "Génie civil" },
  { icon: TrainFront, label: "Travaux ferroviaires" }, { icon: Wheat, label: "Aménagements agricoles" },
];

const WHY = [
  { icon: CalendarDays, title: "Expérience", text: `Entreprise créée en ${SITE.founded}.` },
  { icon: Layers, title: "Expertise multidisciplinaire", text: "Des métiers complémentaires allant du terrassement aux infrastructures et réseaux." },
  { icon: MapPin, title: "Implantation à Casablanca", text: "Une implantation au cœur d'un des principaux pôles économiques du Maroc." },
  { icon: MessagesSquare, title: "Approche projet", text: "Écoute du besoin, étude du projet et prise de contact technique avec un interlocuteur dédié." },
];

const STEPS = [
  { t: "Présentation du besoin", d: "Vous décrivez votre projet via le formulaire, par téléphone ou WhatsApp." },
  { t: "Étude de la demande", d: "Votre demande est analysée au regard de sa nature et de sa localisation." },
  { t: "Échange technique", d: "Un échange permet de préciser les contraintes et les attentes." },
  { t: "Proposition adaptée", d: "Une proposition correspondant à votre besoin vous est présentée." },
];

function Index() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section id="accueil" className="relative flex min-h-[100svh] items-end overflow-hidden bg-navy pb-16 pt-32 lg:items-center lg:pb-24">
          <img src={heroImg} alt="Engins de terrassement et niveleuse sur un chantier de travaux routiers au Maroc" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
            <p className="eyebrow mb-6">Travaux publics • Génie civil • Infrastructures</p>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.02] text-navy-foreground sm:text-6xl lg:text-7xl">
              Construire les infrastructures de demain
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-foreground/85 sm:text-xl">
              MY CORPORATE accompagne vos projets de travaux publics, génie civil, VRD, assainissement et infrastructures au Maroc depuis 2008.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#devis" className={btnPrimary}>Demander un devis <ArrowRight className="h-4 w-4" /></a>
              <a href="#expertises" className={btnGhostLight}>Découvrir nos expertises</a>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-navy-foreground/75"><MapPin className="h-4 w-4 text-accent" />Casablanca • Intervention au Maroc</p>
            <div className="mt-12 grid max-w-3xl grid-cols-1 border-t border-navy-foreground/20 pt-6 sm:grid-cols-3">
              {["Depuis 2008", "Travaux publics & Génie civil", "Basés à Casablanca"].map((m) => (
                <p key={m} className="flex items-center gap-3 py-1.5 font-display font-semibold text-navy-foreground">
                  <span className="h-2 w-2 bg-accent" />{m}
                </p>
              ))}
            </div>
          </div>
          <div className="hazard-bar absolute inset-x-0 bottom-0 h-1.5" />
        </section>

        {/* EXPERTISES */}
        <section id="expertises" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow="Nos expertises" title="Des expertises complémentaires pour vos projets d'infrastructure"
              intro="MY CORPORATE intervient sur plusieurs familles de travaux, du terrassement aux réseaux, pour répondre aux besoins des maîtres d'ouvrage publics et privés." />
            <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
              {EXPERTISES.map((e, i) => (
                <article key={e.title} className="reveal group relative bg-card p-8 transition-colors hover:bg-navy lg:p-10">
                  <span className="absolute right-8 top-8 font-display text-sm font-bold text-muted-foreground group-hover:text-navy-muted">0{i + 1}</span>
                  <e.icon className="h-10 w-10 text-accent" strokeWidth={1.5} />
                  <h3 className="mt-8 text-xl font-bold text-primary transition-colors group-hover:text-navy-foreground">{e.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground transition-colors group-hover:text-navy-muted">{e.text}</p>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                </article>
              ))}
            </div>
            <div className="mt-12">
              <a href="#devis" className={btnPrimary}>Parler de votre projet <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>

        {/* À PROPOS */}
        <section id="a-propos" className="bg-muted py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
            <div className="reveal relative order-2 overflow-hidden lg:order-1">
              <img src={pipesImg} alt="Pose de canalisations en béton dans une tranchée urbaine (image d'illustration)" width={1280} height={1280} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.5s] hover:scale-105" />
              <span className="absolute bottom-0 left-0 bg-navy px-4 py-2 text-xs text-navy-muted">Image d'illustration</span>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHead eyebrow="À propos" title="Une expertise développée depuis 2008" />
              <div className="reveal mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>MY CORPORATE est une entreprise marocaine basée à Casablanca, active dans les métiers du bâtiment, des travaux publics et des infrastructures.</p>
                <p>Son champ d'activité couvre notamment le génie civil, les VRD, l'assainissement, l'adduction d'eau potable, le terrassement et les réseaux.</p>
              </div>
              <dl className="reveal mt-10 grid grid-cols-1 gap-px bg-border sm:grid-cols-3">
                <div className="bg-card p-6"><dd className="font-display text-4xl font-extrabold text-primary">2008</dd><dt className="text-sm text-muted-foreground">Année de création</dt></div>
                <div className="bg-card p-6">
                  <dd className="font-display text-4xl font-extrabold text-primary">{SITE.workforce}</dd>
                  <dt className="text-sm text-muted-foreground">Effectif référencé par Kerix</dt>
                  <p className="mt-2 text-xs text-muted-foreground/80">Donnée issue de l'annuaire professionnel Kerix</p>
                </div>
                <div className="bg-card p-6"><dd className="font-display text-3xl font-extrabold text-primary sm:text-2xl xl:text-3xl">Casablanca</dd><dt className="text-sm text-muted-foreground">Siège</dt></div>
              </dl>
            </div>
          </div>
        </section>

        {/* SECTEURS */}
        <section id="secteurs" className="bg-navy py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead light eyebrow="Domaines de prestations" title="Des solutions pour différents projets d'infrastructure"
              intro="Les domaines de prestations déclarés par l'entreprise." />
            <ul className="mt-14 grid grid-cols-2 gap-px bg-navy-foreground/10 sm:grid-cols-3 lg:grid-cols-5">
              {SECTORS.map((s) => (
                <li key={s.label} className="reveal flex flex-col gap-5 bg-navy p-6 transition-colors hover:bg-anthracite lg:p-8">
                  <s.icon className="h-8 w-8 text-accent" strokeWidth={1.5} />
                  <span className="font-display font-semibold text-navy-foreground">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* POURQUOI */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow="Pourquoi MY CORPORATE" title="Un interlocuteur pour vos projets techniques" />
            <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {WHY.map((w) => (
                <div key={w.title} className="reveal border-t-2 border-primary pt-6">
                  <w.icon className="h-8 w-8 text-accent" strokeWidth={1.5} />
                  <h3 className="mt-5 text-xl font-bold text-primary">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESSUS */}
        <section className="bg-muted py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow="Votre demande" title="Comment se déroule une prise de contact"
              intro="Le parcours proposé pour présenter votre projet et échanger avec nos équipes." />
            <ol className="mt-14 grid gap-6 md:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.t} className="reveal relative bg-card p-8 shadow-card">
                  <span className="font-display text-5xl font-extrabold text-accent">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold text-primary">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* RÉALISATIONS — affichées uniquement si de vrais projets sont renseignés dans SITE.realisations */}
        {SITE.realisations.length > 0 && (
          <section id="realisations" className="py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <SectionHead eyebrow="Réalisations" title="Nos réalisations" />
              <div className="mt-14 grid gap-8 md:grid-cols-3">
                {SITE.realisations.map((r) => (
                  <article key={r.title} className="reveal bg-card shadow-card">
                    <img src={r.image} alt={r.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    <div className="p-6">
                      <p className="eyebrow">{r.type} — {r.location}</p>
                      <h3 className="mt-2 text-lg font-bold text-primary">{r.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{r.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* BANDEAU CTA */}
        <section className="relative overflow-hidden py-24 lg:py-32">
          <img src={bridgeImg} alt="Ouvrage d'art en béton armé en construction avec grue (image d'illustration)" width={1920} height={912} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-band-overlay" />
          <div className="reveal relative mx-auto max-w-7xl px-5 lg:px-8">
            <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-navy-foreground sm:text-5xl">Vous avez un projet de travaux ou d'infrastructure ?</h2>
            <p className="mt-5 max-w-xl text-lg text-navy-foreground/85">Présentez-nous votre besoin et échangeons sur votre projet.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#devis" className={btnPrimary}>Demander un devis <ArrowRight className="h-4 w-4" /></a>
              <a href={`tel:${SITE.phone.tel}`} className={btnGhostLight}><Phone className="h-4 w-4" />Nous appeler</a>
            </div>
          </div>
        </section>

        {/* DEVIS */}
        <section id="devis" className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.6fr] lg:px-8">
            <div>
              <SectionHead eyebrow="Demande de devis" title="Parlons de votre projet"
                intro="Décrivez votre besoin : type de travaux, localisation, contraintes. Nous revenons vers vous pour en discuter." />
              <div className="reveal mt-8 space-y-3">
                <a href={`tel:${SITE.phone.tel}`} className="flex items-center gap-3 font-semibold text-primary"><Phone className="h-5 w-5 text-accent" />{SITE.phone.display}</a>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold text-primary"><WhatsAppIcon className="h-5 w-5 text-whatsapp" />{SITE.mobile.display}</a>
              </div>
            </div>
            <div className="reveal"><QuoteForm /></div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-muted py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
            <div>
              <SectionHead eyebrow="Contact" title="Nous trouver" />
              <address className="reveal mt-8 space-y-5 not-italic">
                <p className="font-display text-xl font-bold text-primary">MY CORPORATE</p>
                <ContactLine icon={<MapPin />}>{SITE.address.street}<br />{SITE.address.po}<br />{SITE.address.postal} {SITE.address.city}, {SITE.address.country}</ContactLine>
                <ContactLine icon={<Phone />}>Téléphone : <a className="font-semibold text-primary" href={`tel:${SITE.phone.tel}`}>{SITE.phone.display}</a></ContactLine>
                <ContactLine icon={<WhatsAppIcon />}>Mobile : <a className="font-semibold text-primary" href={`tel:${SITE.mobile.tel}`}>{SITE.mobile.display}</a></ContactLine>
                <ContactLine icon={<Printer />}>Fax : {SITE.fax}</ContactLine>
              </address>
              <div className="reveal mt-8 flex flex-wrap gap-3">
                <a href={`tel:${SITE.phone.tel}`} className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-bold text-primary-foreground"><Phone className="h-4 w-4" />Appeler</a>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-whatsapp px-5 py-3 font-bold text-whatsapp-foreground"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
                <a href="#devis" className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 font-bold text-accent-foreground">Demander un devis</a>
              </div>
              <div className="reveal mt-10 flex flex-col gap-4 border-l-4 border-accent bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-3 font-display font-semibold text-primary"><Handshake className="h-6 w-6 text-accent" />Vous souhaitez proposer un partenariat ?</p>
                <button onClick={() => openQuote("Partenariat")} className="rounded-sm border border-primary px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">Proposer un partenariat</button>
              </div>
            </div>
            <div className="reveal min-h-[380px] overflow-hidden shadow-card">
              <iframe
                title="Localisation de MY CORPORATE à Casablanca"
                src={`https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0"
              />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-anthracite pb-24 pt-16 text-navy-muted lg:pb-10">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 lg:px-8">
          <div className="md:col-span-2">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">Entreprise marocaine de travaux publics, génie civil, VRD, assainissement et infrastructures, basée à Casablanca depuis 2008.</p>
            {SITE.socials.length > 0 && (
              <ul className="mt-5 flex gap-4">{SITE.socials.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{s.label}</a></li>)}</ul>
            )}
          </div>
          <nav aria-label="Pied de page">
            <p className="mb-4 font-display font-bold text-navy-foreground">Navigation</p>
            <ul className="space-y-2 text-sm">
              {[["#accueil", "Accueil"], ["#expertises", "Expertises"], ["#a-propos", "À propos"], ["#secteurs", "Secteurs"], ["#contact", "Contact"]].map(([h, l]) => (
                <li key={h}><a href={h} className="hover:text-accent">{l}</a></li>
              ))}
            </ul>
          </nav>
          <div className="text-sm">
            <p className="mb-4 font-display font-bold text-navy-foreground">Coordonnées</p>
            <p>{SITE.address.street}<br />{SITE.address.postal} {SITE.address.city}</p>
            <a href={`tel:${SITE.phone.tel}`} className="mt-3 block hover:text-accent">{SITE.phone.display}</a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center gap-2 hover:text-accent"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-4 border-t border-navy-foreground/10 px-5 pt-6 text-xs sm:flex-row sm:justify-between lg:px-8">
          <p>© MY CORPORATE — Tous droits réservés</p>
          <ul className="flex flex-wrap gap-5">
            <li><Link to="/mentions-legales" className="hover:text-accent">Mentions légales</Link></li>
            <li><Link to="/mentions-legales" hash="confidentialite" className="hover:text-accent">Politique de confidentialité</Link></li>
            <li><Link to="/mentions-legales" hash="cookies" className="hover:text-accent">Cookies</Link></li>
          </ul>
        </div>
      </footer>
      <Floating />
    </>
  );
}

function ContactLine({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex gap-4 text-muted-foreground">
      <span className="mt-0.5 h-5 w-5 shrink-0 text-accent [&>svg]:h-5 [&>svg]:w-5">{icon}</span>
      <p>{children}</p>
    </div>
  );
}

