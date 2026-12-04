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
  // The app in the browser, behind "Inloggen".
  appUrl: import.meta.env.PUBLIC_APP_URL ?? "https://app.atrionovo.com",
  // Cloudflare Web Analytics token (from the JS snippet in
  // the Cloudflare dashboard). Cookieless, so no banner.
  // Empty: no analytics (components/Analytics.astro).
  cfBeacon: import.meta.env.PUBLIC_CF_BEACON ?? "516c1eba60824b27a509f9a4bd6a1e50",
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
  { id: "pro", name: "Pro", price: 149, minutes: 450, featured: true },
  { id: "groei", name: "Groei", price: 249, minutes: 900 },
];

// Every plan has the whole app; the plans differ in call
// minutes, SMS confirmations, a French-first receptionist
// and support. A booking by phone takes about two
// minutes, so 200 / 450 / 900 minutes is about 100 / 225 /
// 450 bookings.
export const planText = {
  nl: {
    start: {
      pitch: "Je telefoon altijd beantwoord, je agenda op orde.",
      common: [
        "AI-receptionist, 200 belminuten (±100 telefonische boekingen)",
        "100 sms-bevestigingen inbegrepen",
        "Agenda, online boeken en klantenkaarten",
        "App voor iPhone en iPad",
      ],
      restaurant: [
        "Tafelplan met live status",
        "Afrekenen, kastickets en facturen",
      ],
      massage: [
        "Rooster, afwezigheden en prikklok",
        "Afrekenen met QR-code, terminal of cash",
      ],
      general: [
        "Tafelplan of rooster en prikklok",
        "Afrekenen, kastickets en facturen",
      ],
    },
    pro: {
      pitch: "Voor de meeste zaken: genoeg minuten voor een volle week.",
      common: [
        "AI-receptionist, 450 belminuten (±225 telefonische boekingen)",
        "200 sms-bevestigingen inbegrepen",
        "Alles uit Start",
        "Receptionist die in het Frans opneemt, als je wil",
      ],
    },
    groei: {
      pitch: "Voor drukke zaken met veel telefoontjes.",
      common: [
        "AI-receptionist, 900 belminuten (±450 telefonische boekingen)",
        "300 sms-bevestigingen inbegrepen",
        "Alles uit Pro",
        "Voorrang bij support",
      ],
    },
  },
  fr: {
    start: {
      pitch: "Votre téléphone toujours décroché, votre agenda en ordre.",
      common: [
        "Réceptionniste IA, 200 minutes d'appel (±100 réservations par téléphone)",
        "100 confirmations par SMS incluses",
        "Agenda, réservation en ligne et fiches clients",
        "Application pour iPhone et iPad",
      ],
      restaurant: [
        "Plan de salle en temps réel",
        "Encaissement, tickets de caisse et factures",
      ],
      massage: [
        "Horaires, absences et pointeuse",
        "Paiement par QR code, terminal ou espèces",
      ],
      general: [
        "Plan de salle ou horaires et pointeuse",
        "Encaissement, tickets de caisse et factures",
      ],
    },
    pro: {
      pitch: "Pour la plupart des établissements : assez de minutes pour une semaine chargée.",
      common: [
        "Réceptionniste IA, 450 minutes d'appel (±225 réservations par téléphone)",
        "200 confirmations par SMS incluses",
        "Tout ce qui est dans Start",
        "Réceptionniste qui décroche en français, si vous le souhaitez",
      ],
    },
    groei: {
      pitch: "Pour les établissements qui reçoivent beaucoup d'appels.",
      common: [
        "Réceptionniste IA, 900 minutes d'appel (±450 réservations par téléphone)",
        "300 confirmations par SMS incluses",
        "Tout ce qui est dans Pro",
        "Support prioritaire",
      ],
    },
  },
};

export const pricingNotes = {
  nl: [
    "14 dagen gratis proberen, zonder opstartkosten",
    "Maandelijks opzegbaar, 1 maand gratis als je het jaar vooraf betaalt",
    "Extra belminuten: € 0,25 per minuut, extra sms'en: € 0,15 per sms",
    "Betaalkosten van Stripe betaal je rechtstreeks aan Stripe, zonder commissie van ons",
  ],
  fr: [
    "Essai gratuit de 14 jours, sans frais de mise en route",
    "Résiliable chaque mois, 1 mois offert si vous payez l'année à l'avance",
    "Minutes supplémentaires : 0,25 € par minute, SMS supplémentaires : 0,15 € par SMS",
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
