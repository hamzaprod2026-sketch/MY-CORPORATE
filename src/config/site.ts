// Configuration centralisée MY CORPORATE — modifier ici toute donnée de l'entreprise.
export const SITE = {
  name: "MY CORPORATE",
  founded: 2008,
  city: "Casablanca",
  address: {
    street: "64, rue Mohamed Radi Slaoui",
    po: "BP 93196",
    postal: "20300",
    city: "Casablanca",
    country: "Maroc",
  },
  phone: { display: "+212 522 249 187", tel: "+212522249187" },
  mobile: { display: "+212 614 106 910", tel: "+212614106910" },
  fax: "+212 522 240 554",
  manager: "Ahmed ElAlaoui Echerifi",
  rc: "178485 Casablanca",
  ice: "000190879000071",
  workforce: "50–100",
  // PLACEHOLDER — non validé : ne PAS afficher publiquement tant que non confirmé.
  emailPlaceholder: "contact@mycorporate.ma",
  showEmail: false,
  whatsapp: {
    number: "212614106910",
    message:
      "Bonjour MY CORPORATE, je souhaite obtenir des informations concernant un projet de travaux.",
  },
  // Réseaux sociaux : aucun vérifié. Ajouter les URLs ici pour les afficher.
  socials: [] as { label: string; url: string }[],
  // Réalisations : laisser vide tant qu'aucun projet réel n'est fourni.
  realisations: [] as {
    image: string;
    title: string;
    location: string;
    type: string;
    description: string;
  }[],
};

export const whatsappUrl = (msg = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(msg)}`;

export const fullAddress = `${SITE.address.street}, ${SITE.address.po}, ${SITE.address.postal} ${SITE.address.city}, ${SITE.address.country}`;
