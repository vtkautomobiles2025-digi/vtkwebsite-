export type Showroom = {
  slug: string;
  name: string;
  shortName: string;
  type: "Showroom" | "Sales, Service & Spares" | "Service Centre";
  addressLine: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  phone: string;
  whatsapp: string;
  hours: string;
  openingHoursSpec: { days: string[]; opens: string; closes: string }[];
  rating: number;
  reviewCount: number;
  mapEmbed: string;
  mapLink: string;
  geo: { lat: number; lng: number };
  blurb: string;
  areasServed: string[];
  /** 16:9 exterior shot used on cards. Omit to fall back to a branded panel. */
  photo?: string;
  /** Larger crop used on the location page. */
  photoTall?: string;
  /** Aspect of the location-page image. Defaults to 4:3. */
  photoAspect?: string;
};

export const SHOWROOMS: Showroom[] = [
  {
    slug: "nungambakkam",
    photo: "/images/showrooms/nungambakkam.jpg",
    photoTall: "/images/showrooms/nungambakkam-tall.jpg",
    name: "La Maison Citroën Nungambakkam",
    shortName: "Nungambakkam",
    type: "Showroom",
    addressLine: "Old No 179, New No 8, Kodambakkam High Road, Tirumurthy Nagar",
    locality: "Nungambakkam",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600034",
    phone: "+919500022916",
    whatsapp: "919500099578",
    hours: "Mon–Sun, 9:00 AM – 7:30 PM",
    openingHoursSpec: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "19:30",
      },
    ],
    rating: 4.4,
    reviewCount: 556,
    mapEmbed:
      "https://www.google.com/maps?q=La+Maison+Citroen+Nungambakkam+VTK+Automobiles+Chennai&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=La+Maison+Citroen+Nungambakkam+VTK+Automobiles+Chennai",
    geo: { lat: 13.0569, lng: 80.2425 },
    blurb:
      "Our flagship La Maison Citroën showroom on Kodambakkam High Road, in the heart of the city. The full Citroën range is on display, with the C3 X, Basalt X and Aircross X usually available for immediate test drive.",
    areasServed: [
      "Nungambakkam",
      "T. Nagar",
      "Kodambakkam",
      "Anna Nagar",
      "Egmore",
      "Adyar",
      "Alwarpet",
      "Mylapore",
    ],
  },
  {
    slug: "chitlapakkam",
    photo: "/images/showrooms/chitlapakkam.jpg",
    photoTall: "/images/showrooms/chitlapakkam-tall.jpg",
    name: "VTK Citroën Chitlapakkam",
    shortName: "Chitlapakkam",
    type: "Sales, Service & Spares",
    addressLine: "Jothi Nagar, Chitlapakkam",
    locality: "Tambaram",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600064",
    phone: "+919500022916",
    whatsapp: "919500099578",
    hours: "Mon–Sun, 9:00 AM – 8:00 PM",
    openingHoursSpec: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    rating: 4.5,
    reviewCount: 45,
    mapEmbed:
      "https://www.google.com/maps?q=VTK+Citroen+Chitlapakkam+Tambaram+Chennai&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=VTK+Citroen+Chitlapakkam+Tambaram+Chennai",
    geo: { lat: 12.9316, lng: 80.1395 },
    blurb:
      "Our South Chennai showroom at Chitlapakkam, serving Tambaram, Chromepet, Pallavaram, Selaiyur and the GST Road corridor — so you don't have to drive into the city for a test drive or a service.",
    areasServed: [
      "Chitlapakkam",
      "Tambaram",
      "Chromepet",
      "Pallavaram",
      "Selaiyur",
      "Medavakkam",
      "Perungalathur",
      "Guduvanchery",
    ],
  },
  {
    slug: "kattupakkam",
    photo: "/images/showrooms/kattupakkam.jpg",
    photoTall: "/images/showrooms/kattupakkam-tall.jpg",
    photoAspect: "aspect-[16/9]",
    name: "VTK Citroën Service — Kattupakkam",
    shortName: "Kattupakkam",
    type: "Service Centre",
    addressLine: "24V9+4M9, Audica Nagar",
    locality: "Kattupakkam",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600056",
    phone: "+919384005520",
    whatsapp: "919384005520",
    hours: "Mon–Sat, 9:00 AM – 6:30 PM",
    openingHoursSpec: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:30",
      },
    ],
    rating: 0,
    reviewCount: 0,
    mapEmbed: "https://www.google.com/maps?q=VTK+Citroen+Service+Kattupakkam+Chennai&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=VTK+Citroen+Service+Kattupakkam+Chennai",
    geo: { lat: 13.0398, lng: 80.1037 },
    blurb:
      "Our west Chennai workshop at Kattupakkam — periodic maintenance, mechanical and electrical work, and accident repair, with genuine Citroën parts and factory-trained technicians.",
    areasServed: [
      "Kattupakkam",
      "Porur",
      "Poonamallee",
      "Mangadu",
      "Iyyappanthangal",
      "Kundrathur",
      "Maduravoyal",
      "Valasaravakkam",
    ],
  },
];

export const SALES_LOCATIONS = SHOWROOMS.filter((s) => s.type !== "Service Centre");
export const SERVICE_LOCATIONS = SHOWROOMS.filter((s) => s.type !== "Showroom");

export const getShowroom = (slug: string) => SHOWROOMS.find((s) => s.slug === slug);
