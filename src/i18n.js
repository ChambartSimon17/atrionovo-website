// ======================================================
// Languages
// ======================================================
//
// The site exists in Dutch (at /) and French (at /fr/).
// Every page has a key; path(page, lang) gives its address
// in that language, so the language switch lands on the
// same page.
//
// ui: the words of the layout and the shared components.
// The text of a page lives in its own view (src/views).
// ======================================================

export const languages = ["nl", "fr"];

const routes = {
  home: { nl: "/", fr: "/fr/" },
  restaurants: { nl: "/restaurants", fr: "/fr/restaurants" },
  massage: { nl: "/massage", fr: "/fr/massage" },
  pricing: { nl: "/prijzen", fr: "/fr/tarifs" },
  demo: { nl: "/demo", fr: "/fr/demo" },
  tryIt: { nl: "/probeer", fr: "/fr/essayer" },
  privacy: { nl: "/privacy", fr: "/fr/confidentialite" },
  terms: { nl: "/voorwaarden", fr: "/fr/conditions" },
};

export function path(page, lang = "nl") {
  return routes[page]?.[lang] ?? routes.home[lang];
}

export const ui = {
  nl: {
    defaultTitle: "AtrioNovo · AI-receptionist en boekingsapp",
    restaurants: "Restaurants",
    massage: "Massage & wellness",
    pricing: "Prijzen",
    contact: "Contact",
    features: "Functies",
    aiReceptionist: "AI-receptionist",
    teamAndTill: "Team en kassa",
    requestDemo: "Demo aanvragen",
    tryLive: "Probeer live",
    login: "Inloggen",
    menu: "Menu",
    tagline: "De AI-receptionist en boekingsapp voor Belgische zaken.",
    product: "Product",
    overview: "Overzicht",
    company: "Bedrijf",
    otherBusiness: "Ander type zaak?",
    legal: "Juridisch",
    privacy: "Privacy",
    terms: "Voorwaarden",
    cookies: "Cookies",
    madeIn: "Gemaakt in België",
    enterpriseNumber: "Ondernemingsnr.",
    vat: "Btw",
    otherLanguage: "Français",
    otherLanguageShort: "FR",
    // Plans
    mostChosen: "Meest gekozen",
    perMonth: "/ maand",
    tryFree: "14 dagen gratis proberen",
    // Closing call to action
    hearIt: "Hoor zelf hoe het klinkt",
    callDemo: (phone, thing) => `Bel onze demo-receptionist op ${phone} en boek een ${thing}. Of plan 20 minuten met ons.`,
    table: "tafel",
    appointment: "afspraak",
    neverMiss: "Klaar om nooit meer een oproep te missen?",
    plan20: "Plan 20 minuten met ons. We tonen de app en zetten je zaak op in één dag.",
    callTheDemo: "Bel de demo",
    // Conversation
    caller: "Klant",
    // Testimonials
    testimonialsTitle: "Wat zaken zeggen",
  },
  fr: {
    defaultTitle: "AtrioNovo · Réceptionniste IA et application de réservation",
    restaurants: "Restaurants",
    massage: "Massage & bien-être",
    pricing: "Tarifs",
    contact: "Contact",
    features: "Fonctionnalités",
    aiReceptionist: "Réceptionniste IA",
    teamAndTill: "Équipe et caisse",
    requestDemo: "Demander une démo",
    tryLive: "Essayer en direct",
    login: "Se connecter",
    menu: "Menu",
    tagline: "La réceptionniste IA et l'application de réservation pour les entreprises belges.",
    product: "Produit",
    overview: "Aperçu",
    company: "Entreprise",
    otherBusiness: "Un autre type d'établissement ?",
    legal: "Mentions légales",
    privacy: "Confidentialité",
    terms: "Conditions",
    cookies: "Cookies",
    madeIn: "Fait en Belgique",
    enterpriseNumber: "N° d'entreprise",
    vat: "TVA",
    otherLanguage: "Nederlands",
    otherLanguageShort: "NL",
    mostChosen: "Le plus choisi",
    perMonth: "/ mois",
    tryFree: "Essai gratuit de 14 jours",
    hearIt: "Écoutez par vous-même",
    callDemo: (phone, thing) => `Appelez notre réceptionniste de démo au ${phone} et réservez ${thing}. Ou planifiez 20 minutes avec nous.`,
    table: "une table",
    appointment: "un rendez-vous",
    neverMiss: "Prêt à ne plus jamais manquer un appel ?",
    plan20: "Planifiez 20 minutes avec nous. Nous vous montrons l'application et configurons votre établissement en un jour.",
    callTheDemo: "Appeler la démo",
    caller: "Client",
    testimonialsTitle: "Ce qu'en disent nos clients",
  },
};
