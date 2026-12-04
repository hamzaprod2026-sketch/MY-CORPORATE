import { useState } from "react";
import { FileText, MessageSquare, Phone, X } from "lucide-react";
import { SITE, whatsappUrl } from "@/config/site";
import { WhatsAppIcon } from "./icons";
import { openQuote } from "./QuoteForm";

/**
 * Chat V1 maison — sans agent en ligne. Remplaçable par Crisp, Tidio, Intercom ou HubSpot :
 * supprimer <ChatWidget /> et injecter le script du fournisseur.
 */
const CHAT_OPTIONS = [
  { label: "Demander un devis", type: "" },
  { label: "Obtenir des informations", type: "Demande d'informations" },
  { label: "Présenter un projet", type: "" },
  { label: "Proposer un partenariat", type: "Partenariat" },
  { label: "Autre demande", type: "Autre" },
];

function ChatWidget() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-20 right-4 z-50 lg:bottom-6 lg:right-6">
      {open && (
        <div role="dialog" aria-label="Assistance MY CORPORATE" className="mb-3 w-[min(20rem,calc(100vw-2rem))] border bg-card shadow-card">
          <div className="flex items-center justify-between bg-navy px-4 py-3 text-navy-foreground">
            <span className="font-display font-bold">MY CORPORATE</span>
            <button onClick={() => setOpen(false)} aria-label="Fermer"><X className="h-4 w-4" /></button>
          </div>
          <div className="p-4">
            <p className="mb-4 bg-muted p-3 text-sm">Bonjour 👋 Comment pouvons-nous vous aider ?</p>
            <div className="flex flex-col gap-2">
              {CHAT_OPTIONS.map((o) => (
                <button
                  key={o.label}
                  onClick={() => { openQuote(o.type || undefined); setOpen(false); }}
                  className="rounded-sm border px-3 py-2 text-left text-sm font-medium text-primary transition-colors hover:border-accent hover:bg-muted"
                >
                  {o.label}
                </button>
              ))}
            </div>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-2 text-sm font-semibold text-whatsapp">
              <WhatsAppIcon className="h-4 w-4" /> Échanger sur WhatsApp
            </a>
          </div>
        </div>
      )}
      <div className="flex flex-col items-end gap-3">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="hidden h-12 w-12 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card transition-transform hover:scale-105 lg:grid"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Ouvrir le chat"
          className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-card transition-transform hover:scale-105"
        >
          {open ? <X /> : <MessageSquare />}
        </button>
      </div>
    </div>
  );
}

function MobileBar() {
  const cls = "flex flex-1 flex-col items-center gap-1 py-2.5 text-xs font-semibold";
  return (
    <nav aria-label="Actions rapides" className="fixed inset-x-0 bottom-0 z-40 flex border-t bg-card shadow-card lg:hidden">
      <a href={`tel:${SITE.phone.tel}`} className={`${cls} text-primary`}><Phone className="h-5 w-5" />Appeler</a>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${cls} text-whatsapp`}><WhatsAppIcon className="h-5 w-5" />WhatsApp</a>
      <a href="#devis" className={`${cls} bg-accent text-accent-foreground`}><FileText className="h-5 w-5" />Devis</a>
    </nav>
  );
}

export function Floating() {
  return (
    <>
      <ChatWidget />
      <MobileBar />
    </>
  );
}
