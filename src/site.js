// ======================================================
// Site settings
// ======================================================
//
// demoPhone: the number of the demo receptionist. Leave
// it empty to hide "Bel onze demo" everywhere.
//
// apiUrl: the AtrioNovo backend that mails demo requests.
// ======================================================

export const site = {
  demoPhone: "",
  apiUrl: "https://atrionovo-receptionist-backend.onrender.com",
  email: "simon@atrionovo.com",
};

// Who runs the site and the app, for the legal pages.
// Fill in the address and enterprise number when known.
export const company = {
  name: "AtrioNovo",
  address: "",
  enterpriseNumber: "",
  email: "simon@atrionovo.com",
};

// Monthly plans, per location, cancel any month.
export const plans = [
  {
    id: "start",
    name: "Start",
    price: 79,
    minutes: 200,
    pitch: "Je telefoon altijd beantwoord, je agenda op orde.",
    common: [
      "AI-receptionist, 200 belminuten",
      "Agenda en online boeken",
      "App voor iPhone en iPad",
      "Meldingen bij elke nieuwe boeking",
    ],
    restaurant: [],
    massage: [],
  },
  {
    id: "pro",
    name: "Pro",
    price: 149,
    minutes: 600,
    featured: true,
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
  },
  {
    id: "groei",
    name: "Groei",
    price: 249,
    minutes: 1500,
    pitch: "Voor drukke zaken en zaken met meerdere vestigingen.",
    common: [
      "AI-receptionist, 1.500 belminuten",
      "Alles uit Pro",
      "Meerdere vestigingen",
      "Voorrang bij support",
    ],
    restaurant: [],
    massage: [],
  },
];

export const pricingNotes = [
  "14 dagen gratis proberen, zonder opstartkosten",
  "Maandelijks opzegbaar, jaarlijks betalen geeft 2 maanden gratis",
  "Extra belminuten: € 0,20 per minuut boven je pakket",
  "Betaalkosten van Stripe betaal je rechtstreeks aan Stripe, zonder commissie van ons",
];
