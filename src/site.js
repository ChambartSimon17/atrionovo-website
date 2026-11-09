// ======================================================
// Site settings
// ======================================================
//
// demoPhone: the number of the demo receptionist. Leave
// it empty to hide "Bel onze demo" everywhere.
//
// apiUrl: the AtrioNovo backend (demo requests, live demo).
// PUBLIC_API_URL points it elsewhere, e.g. a local backend.
// ======================================================

export const site = {
  demoPhone: "",
  apiUrl: import.meta.env.PUBLIC_API_URL ?? "https://atrionovo-receptionist-backend.onrender.com",
  email: "simon@atrionovo.com",
};

// Who runs the site and the app: a sole proprietorship
// of Simon Chambart, as registered in the KBO. Shown in
// the footer and on the legal pages, as Belgian law asks.
export const company = {
  name: "AtrioNovo",
  owner: "Simon Chambart",
  address: "Komvest 116 bus A3, 8000 Brugge",
  enterpriseNumber: "1020.561.744",
  vatNumber: "BE 1020.561.744",
  email: "simon@atrionovo.com",
};

// Monthly plans, per location, cancel any month. The
// text of each plan is in planText, per language.
export const plans = [
  { id: "start", name: "Start", price: 79, minutes: 200 },
  { id: "pro", name: "Pro", price: 149, minutes: 600, featured: true },
  { id: "groei", name: "Groei", price: 249, minutes: 1500 },
];

export const planText = {
  nl: {
    start: {
      pitch: "Je telefoon altijd beantwoord, je agenda op orde.",
      common: [
        "AI-receptionist, 200 belminuten",
        "Agenda en online boeken",
        "App voor iPhone en iPad",
        "Meldingen bij elke nieuwe boeking",
      ],
    },
    pro: {
      pitch: "Alles om je zaak van de receptie tot de kassa te runnen.",
      common: [
        "AI-receptionist, 600 belminuten",
        "Alles uit Start",
        "Analyse en gespreksverslagen",
      ],
      restaurant: [
        "Tafelplan met live status",
        "Walk-ins, no-shows en vaste gasten",
        "Afrekenen, kastickets en facturen",
      ],
      massage: [
        "Rooster, afwezigheden en prikklok",
        "Afrekenen met QR-code, terminal of cash",
        "Kastickets en facturen met btw",
      ],
      general: [
        "Tafelplan of rooster en prikklok",
        "Afrekenen, kastickets en facturen",
      ],
    },
    groei: {
      pitch: "Voor drukke zaken en zaken met meerdere vestigingen.",
      common: [
        "AI-receptionist, 1.500 belminuten",
        "Alles uit Pro",
        "Meerdere vestigingen",
        "Voorrang bij support",
      ],
    },
  },
  fr: {
    start: {
      pitch: "Votre téléphone toujours décroché, votre agenda en ordre.",
      common: [
        "Réceptionniste IA, 200 minutes d'appel",
        "Agenda et réservation en ligne",
        "Application pour iPhone et iPad",
        "Notification à chaque nouvelle réservation",
      ],
    },
    pro: {
      pitch: "Tout pour gérer votre établissement, de l'accueil à la caisse.",
      common: [
        "Réceptionniste IA, 600 minutes d'appel",
        "Tout ce qui est dans Start",
        "Analyses et résumés d'appels",
      ],
      restaurant: [
        "Plan de salle en temps réel",
        "Walk-ins, no-shows et clients fidèles",
        "Encaissement, tickets de caisse et factures",
      ],
      massage: [
        "Horaires, absences et pointeuse",
        "Paiement par QR code, terminal ou espèces",
        "Tickets de caisse et factures avec TVA",
      ],
      general: [
        "Plan de salle ou horaires et pointeuse",
        "Encaissement, tickets de caisse et factures",
      ],
    },
    groei: {
      pitch: "Pour les établissements très fréquentés ou à plusieurs adresses.",
      common: [
        "Réceptionniste IA, 1 500 minutes d'appel",
        "Tout ce qui est dans Pro",
        "Plusieurs établissements",
        "Support prioritaire",
      ],
    },
  },
};

export const pricingNotes = {
  nl: [
    "14 dagen gratis proberen, zonder opstartkosten",
    "Maandelijks opzegbaar, jaarlijks betalen geeft 2 maanden gratis",
    "Extra belminuten: € 0,20 per minuut boven je pakket",
    "Betaalkosten van Stripe betaal je rechtstreeks aan Stripe, zonder commissie van ons",
  ],
  fr: [
    "Essai gratuit de 14 jours, sans frais de mise en route",
    "Résiliable chaque mois, 2 mois offerts en paiement annuel",
    "Minutes supplémentaires : 0,20 € par minute au-delà de votre formule",
    "Les frais Stripe sont payés directement à Stripe, sans commission de notre part",
  ],
};

// What a business pays today for separate tools, per
// month, compared with AtrioNovo Pro. Rough ranges of
// common tools in Belgium, excl. btw; check them now and
// then. low/high in euro.
export const comparison = {
  restaurant: [
    { key: "phone", low: 100, high: 400 },
    { key: "booking", low: 50, high: 150 },
    { key: "till", low: 60, high: 150 },
  ],
  massage: [
    { key: "phone", low: 100, high: 400 },
    { key: "booking", low: 40, high: 100 },
    { key: "till", low: 40, high: 100 },
    { key: "staff", low: 20, high: 60 },
  ],
};

// Reactions of real customers, shown on the home page and
// on their sector page. The section stays hidden while
// this list is empty. Only add a reaction with the
// customer's permission, in their own words.
//
// { quote: { nl, fr }, name, role: { nl, fr }, business,
//   sector: "restaurant" | "massage", photo?: "/people/x.jpg" }
export const testimonials = [];
