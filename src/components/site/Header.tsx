import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { SITE, whatsappUrl } from "@/config/site";
import { WhatsAppIcon } from "./icons";

const NAV = [
  { href: "#accueil", label: "Accueil" },
  { href: "#expertises", label: "Expertises" },
  { href: "#a-propos", label: "À propos" },
  { href: "#secteurs", label: "Secteurs" },
  { href: "#contact", label: "Contact" },
];

export function Logo({ light = false }: { light?: boolean }) {
  // Wordmark temporaire — remplacer par <img src={logo} /> quand le logo officiel est fourni.
  return (
    <a href="#accueil" className="flex items-center gap-2.5" aria-label="MY CORPORATE — accueil">
      <span className="grid h-9 w-9 place-items-center bg-accent font-display text-sm font-extrabold text-accent-foreground">
        MC
      </span>
      <span
        className={`font-display text-lg font-extrabold tracking-tight ${light ? "text-navy-foreground" : "text-primary"}`}
      >
        MY CORPORATE
      </span>
    </a>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-card/95 shadow-card backdrop-blur" : "bg-transparent"}`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
        <Logo light={!solid} />
        <nav className="hidden lg:block" aria-label="Navigation principale">
          <ul className="flex gap-7">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${solid ? "text-foreground" : "text-navy-foreground"}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${SITE.phone.tel}`}
            className={`flex items-center gap-2 text-sm font-semibold ${solid ? "text-primary" : "text-navy-foreground"}`}
          >
            <Phone className="h-4 w-4 text-accent" /> {SITE.phone.display}
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter sur WhatsApp"
            className="grid h-10 w-10 place-items-center rounded-sm bg-whatsapp text-whatsapp-foreground transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a
            href="#devis"
            className="rounded-sm bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            Demander un devis
          </a>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <a href="#devis" className="rounded-sm bg-accent px-3 py-2 text-xs font-bold text-accent-foreground">
            Devis
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={`grid h-10 w-10 place-items-center ${solid ? "text-primary" : "text-navy-foreground"}`}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t bg-card px-5 pb-6 lg:hidden" aria-label="Navigation mobile">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block border-b py-3.5 font-display font-semibold text-primary"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`tel:${SITE.phone.tel}`} className="mt-4 flex items-center gap-2 font-semibold text-primary">
            <Phone className="h-4 w-4 text-accent" /> {SITE.phone.display}
          </a>
        </nav>
      )}
    </header>
  );
}
