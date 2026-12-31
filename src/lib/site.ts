/**
 * VTK CITROËN — GLOBAL SITE CONFIG
 * ---------------------------------
 * Edit these values and they update everywhere on the site.
 */

export const SITE = {
  name: "VTK Citroën",
  legalName: "VTK Automobiles Pvt Ltd",
  tagline: "Authorised Citroën Dealer in Chennai",
  url: "https://vtkcitroen.in",
  description:
    "VTK Citroën is an authorised Citroën dealer in Chennai with showrooms at Nungambakkam and Chitlapakkam. Explore the C3 X, Basalt X, Aircross X, ë-C3 X and C5 Aircross. Book a test drive, get on-road price and service support.",
  locale: "en_IN",
  // Sales enquiries route here; service enquiries use serviceWhatsapp.
  whatsapp: "919500099578",
  phone: "+919500022916",
  serviceWhatsapp: "919384005520",
  servicePhone: "+919384005520",
  servicePhoneDisplay: "093840 05520",
  phoneDisplay: "095000 22916",
  // TODO: client to supply a real address, then re-enable email across the site
  email: "",
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
  },
} as const;

export const PRICE_DISCLAIMER =
  "Prices shown are indicative ex-showroom figures and may change without notice. Contact the showroom for the exact on-road price in Chennai.";
