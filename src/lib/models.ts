/**
 * CITROËN MODEL RANGE — VTK CITROËN CHENNAI
 * ------------------------------------------
 * Specs taken from the official Citroën India brochures supplied by the client.
 * Prices are indicative ex-showroom starting figures (Dec 2026) — confirm against
 * the current dealer price list before launch.
 */

export type Spec = { label: string; value: string };

export type CarModel = {
  slug: string;
  name: string;
  fullName: string;
  nameplate: string;
  bodyStyle: string;
  segment: string;
  priceFrom: string;
  priceTo: string;
  priceFromNumeric: number;
  fuel: string;
  transmission: string;
  seating: string;
  tagline: string;
  headline: string;
  summary: string;
  heroLine: string;
  image: string;
  imageWide: string;
  /** optional wide-banner image when imageWide crops badly */
  imageHero?: string;
  /** transparent-background cut-out used in the model selector */
  cutout: string;
  /** Official Citroën brochure PDF, served from /public/brochures. */
  brochure: string;
  /** 2.5:1 hero banner, 1920x768. */
  banner: string;
  /** object-position for the wide hero banner */
  focalHero: string;
  /** object-position for the taller showcase panel */
  focalPanel: string;
  gallery: { src: string; caption: string }[];
  highlights: { t: string; d: string }[];
  keySpecs: Spec[];
  fullSpecs: { group: string; items: Spec[] }[];
  variants: { name: string; powertrain: string; price: string }[];
  colours: string[];
  rivals: string[];
  faqs: { q: string; a: string }[];
  isElectric?: boolean;
  badge?: string;
};

export const MODELS: CarModel[] = [
  /* ------------------------------------------------------------------ BASALT X */
  {
    slug: "basalt-x",
    name: "Basalt X",
    fullName: "Citroën Basalt X",
    nameplate: "/brand/models/basalt-x.png",
    bodyStyle: "SUV-Coupé",
    segment: "Compact SUV-Coupé",
    priceFrom: "₹8.55 Lakh",
    priceTo: "₹14.11 Lakh",
    priceFromNumeric: 855000,
    fuel: "Petrol",
    transmission: "Manual / Automatic",
    seating: "5 Seater",
    tagline: "Thrill bhi. Style bhi.",
    headline: "India's most affordable SUV-Coupé",
    summary:
      "When an SUV felt too expected and a coupé wasn't enough, Citroën built both. The Basalt X pairs a sloping coupé roofline with a 470-litre boot — larger than most conventional SUVs in the segment — and backs it with a 110 ps turbo-petrol and Citroën's Flying Carpet suspension. On Chennai's patched roads, that suspension is the thing you notice first.",
    heroLine:
      "Coupé-SUV looks, a 470-litre boot and a turbo-petrol automatic — without the premium price tag.",
    image: "/images/models/basalt-x.jpg",
    imageWide: "/images/models/basalt-x-wide.jpg",
    cutout: "/images/cutouts/basalt-x.png",
    brochure: "/brochures/citroen-basalt-x-brochure.pdf",
    banner: "/images/banners/basalt-x.jpg",
    focalHero: "52% 52%",
    focalPanel: "30% 50%",
    gallery: [
      { src: "/images/models/basalt-x-wide.jpg", caption: "3D-effect tail lamps and coupé roofline" },
      { src: "/images/models/basalt-x-g1.jpg", caption: "LED Vision projector headlamps" },
      { src: "/images/models/basalt-x-g2.jpg", caption: "Mars Brown and Black cabin with gold accents" },
      { src: "/images/models/basalt-x-g3.jpg", caption: "980 mm second-row legroom" },
    ],
    highlights: [
      { t: "Flying Carpet suspension", d: "Progressive hydraulic cushions take the sting out of broken tarmac and speed breakers." },
      { t: "470-litre boot", d: "Class-leading luggage space despite the coupé roofline." },
      { t: "110 ps turbo-petrol", d: "205 Nm with the 6-speed torque converter automatic." },
      { t: "Halo 360° camera", d: "Every angle covered — worth having in Chennai traffic." },
      { t: "Tropicool ventilated seats", d: "Standard on the Max trim. You will use them in April." },
      { t: "CARA voice assistant", d: "India's first in-car AI companion, on the Max AT." },
      { t: "Smart-Tilt cushion", d: "First in segment — 3-step adjustable thigh support." },
      { t: "6 airbags, ESP, Hill Hold", d: "4-star Bharat NCAP for both adult and child occupants." },
    ],
    keySpecs: [
      { label: "Engine", value: "1.2L Petrol / Turbo" },
      { label: "Power", value: "82 – 110 ps" },
      { label: "Torque", value: "115 – 205 Nm" },
      { label: "Mileage", value: "18.0 – 19.5 kmpl" },
      { label: "Boot", value: "470 litres" },
      { label: "Seats", value: "5" },
    ],
    fullSpecs: [
      {
        group: "Engine & Performance",
        items: [
          { label: "PureTech 82 (NA)", value: "82 ps @ 5750 rpm · 115 Nm @ 3750 rpm · 5-speed MT · 18.0 kmpl" },
          { label: "PureTech 110 (Turbo)", value: "110 ps @ 5500 rpm · 190 Nm @ 1750 rpm · 6-speed MT · 19.5 kmpl" },
          { label: "PureTech 110 AT (Turbo)", value: "110 ps @ 5500 rpm · 205 Nm @ 1750–2500 rpm · 6-speed AT · 18.7 kmpl" },
          { label: "Displacement", value: "1199 cc, 3 cylinders" },
          { label: "Fuel tank", value: "45 litres" },
        ],
      },
      {
        group: "Dimensions",
        items: [
          { label: "Length", value: "4352 mm" },
          { label: "Width (w/o mirrors)", value: "1765 mm" },
          { label: "Height", value: "1593 mm" },
          { label: "Wheelbase", value: "2651 mm" },
          { label: "Second-row legroom", value: "980 mm" },
          { label: "Boot space", value: "470 litres" },
        ],
      },
      {
        group: "Comfort & Technology",
        items: [
          { label: "Touchscreen", value: "26 cm (10.25\") Citroën Connect floating display" },
          { label: "Cluster", value: "17.78 cm (7\") colour digital TFT" },
          { label: "Connectivity", value: "Wireless Android Auto & Apple CarPlay" },
          { label: "Seats", value: "Tropicool ventilated front seats (Max)" },
          { label: "Climate", value: "Tropicalised automatic AC with rear vents" },
          { label: "Other", value: "Wireless charger, Proxi-Sense passive entry & push start, cruise control with speed limiter" },
        ],
      },
      {
        group: "Safety",
        items: [
          { label: "Bharat NCAP", value: "4 stars adult · 4 stars child" },
          { label: "Airbags", value: "6 airbags" },
          { label: "Stability", value: "ESP, Hill Hold Assist, ABS with EBD" },
          { label: "Camera", value: "Halo 360° camera (dealer-fitted accessory)" },
          { label: "Other", value: "TPMS, ISOFIX with top tether, auto-dimming IRVM" },
        ],
      },
      {
        group: "Wheels & Brakes",
        items: [
          { label: "Tyres", value: "205/60 R16" },
          { label: "Alloys", value: "16\" Urban diamond-cut (Max)" },
          { label: "Brakes", value: "Ventilated disc front, drum rear" },
          { label: "Turning radius", value: "5.0 – 5.4 m" },
        ],
      },
    ],
    variants: [
      { name: "You", powertrain: "PureTech 82 · 5-speed MT", price: "₹8.55 Lakh" },
      { name: "You Turbo", powertrain: "PureTech 110 · 6-speed MT", price: "₹9.99 Lakh" },
      { name: "Plus", powertrain: "PureTech 82 · 5-speed MT", price: "₹10.32 Lakh" },
      { name: "Max NA", powertrain: "PureTech 82 · 5-speed MT", price: "₹11.34 Lakh" },
      { name: "Plus Turbo AT", powertrain: "PureTech 110 · 6-speed AT", price: "₹12.67 Lakh" },
      { name: "Max Turbo AT", powertrain: "PureTech 110 · 6-speed AT", price: "₹14.11 Lakh" },
    ],
    colours: ["Polar White", "Steel Grey", "Galaxy Blue", "Garnet Red", "Perla Nera Black"],
    rivals: ["Tata Curvv", "Maruti Suzuki Fronx", "Toyota Urban Cruiser Taisor", "Tata Nexon"],
    faqs: [
      { q: "What is the on-road price of the Citroën Basalt X in Chennai?", a: "The Basalt X starts at ₹8.55 Lakh ex-showroom. The Chennai on-road figure adds Tamil Nadu road tax, registration and insurance, and varies by variant. Contact either VTK Citroën showroom for an exact quote." },
      { q: "How safe is the Basalt X?", a: "The Basalt X carries a 4-star Bharat NCAP rating for both adult and child occupant protection, with 6 airbags, ESP, Hill Hold Assist, ABS with EBD and TPMS." },
      { q: "How big is the Basalt X boot?", a: "470 litres — larger than most conventional compact SUVs, despite the coupé roofline." },
      { q: "Does the Basalt X have an automatic?", a: "Yes. The Plus Turbo AT and Max Turbo AT use a 6-speed torque converter automatic with the 110 ps turbo-petrol — smoother in traffic than the dual-clutch units rivals fit." },
      { q: "What is CARA?", a: "CARA is Citroën's in-car voice assistant, standard on the Max AT trim and free for the first year. It handles navigation, music, reminders, calls and vehicle queries conversationally." },
    ],
  },

  /* ---------------------------------------------------------------- AIRCROSS X */
  {
    slug: "aircross-x",
    name: "Aircross X",
    fullName: "Citroën Aircross X",
    nameplate: "/brand/models/aircross-x.png",
    bodyStyle: "SUV",
    segment: "Compact SUV · 5 & 7 Seater",
    priceFrom: "₹8.89 Lakh",
    priceTo: "₹14.72 Lakh",
    priceFromNumeric: 889000,
    fuel: "Petrol / CNG",
    transmission: "Manual / Automatic",
    seating: "5 or 7 Seater",
    tagline: "Har moment ka boss.",
    headline: "The affordable 7-seater SUV",
    summary:
      "Very few SUVs at this price let you choose between five seats and seven — the Aircross X does. With 200 mm of ground clearance, a 110 ps turbo-petrol and Flexi-pro seating that folds and removes to taste, it is the sensible answer for a Chennai family that needs occasional extra seats without stepping up to a far pricier SUV. The ground clearance earns its keep every monsoon.",
    heroLine:
      "Five seats or seven. Petrol or CNG. Manual or automatic. An SUV that adapts to how your family actually lives.",
    image: "/images/models/aircross-x.jpg",
    imageWide: "/images/models/aircross-x-wide.jpg",
    cutout: "/images/cutouts/aircross-x.png",
    brochure: "/brochures/citroen-aircross-x-brochure.pdf",
    banner: "/images/banners/aircross-x.jpg",
    focalHero: "50% 46%",
    focalPanel: "26% 50%",
    gallery: [
      { src: "/images/models/aircross-x-wide.jpg", caption: "200 mm ground clearance, commanding stance" },
      { src: "/images/models/aircross-x-g1.jpg", caption: "Quadratic 17-inch diamond-cut alloys" },
      { src: "/images/models/aircross-x-g2.jpg", caption: "Dark Fauve Brown cabin with gold accents" },
      { src: "/images/models/aircross-x-g3.jpg", caption: "Flexi-pro 5+2 seating" },
    ],
    highlights: [
      { t: "Five seats or seven", d: "Flexi-pro layout with removable, 50:50 split third row." },
      { t: "200 mm ground clearance", d: "The one spec that matters most on a flooded Chennai road." },
      { t: "110 ps turbo-petrol", d: "205 Nm with the 6-speed torque converter automatic." },
      { t: "CARA voice assistant", d: "India's first in-car AI companion, on the Max AT." },
      { t: "Tropicool ventilated seats", d: "Plus a tropicalised automatic AC built for our summers." },
      { t: "3-step second-row recliner", d: "More room, more comfort, adjustable for who is sitting there." },
      { t: "Halo 360° camera", d: "With auto-dimming IRVM and TPMS." },
      { t: "Factory CNG option", d: "Available on the naturally aspirated petrol variants." },
    ],
    keySpecs: [
      { label: "Engine", value: "1.2L Petrol / Turbo" },
      { label: "Power", value: "82 – 110 ps" },
      { label: "Mileage", value: "17.5 – 18.5 kmpl" },
      { label: "Clearance", value: "200 mm" },
      { label: "Wheelbase", value: "2671 mm" },
      { label: "Seats", value: "5 or 7" },
    ],
    fullSpecs: [
      {
        group: "Engine & Performance",
        items: [
          { label: "PureTech 82 (NA)", value: "82 ps @ 5750 rpm · 115 Nm @ 3750 rpm · 5-speed MT · 17.5 kmpl" },
          { label: "PureTech 110 (Turbo)", value: "110 ps @ 5500 rpm · 190 Nm @ 1750 rpm · 6-speed MT · 18.5 kmpl" },
          { label: "PureTech 110 AT (Turbo)", value: "110 ps @ 5500 rpm · 205 Nm @ 1750–2500 rpm · 6-speed AT · 17.6 kmpl" },
          { label: "Displacement", value: "1199 cc, 3 cylinders" },
          { label: "Fuel", value: "Petrol; CNG available on NA variants" },
          { label: "Fuel tank", value: "45 litres" },
        ],
      },
      {
        group: "Dimensions & Space",
        items: [
          { label: "Length", value: "4323 mm" },
          { label: "Width (w/o mirrors)", value: "1796 mm" },
          { label: "Height", value: "1665 mm (5S) / 1669 mm (7S)" },
          { label: "Wheelbase", value: "2671 mm" },
          { label: "Ground clearance", value: "200 mm" },
          { label: "Boot (5-seater)", value: "444 litres" },
          { label: "Boot (5+2)", value: "44 L · 511 L third row removed · 839 L rows folded" },
        ],
      },
      {
        group: "Comfort & Technology",
        items: [
          { label: "Touchscreen", value: "26 cm (10.25\") Citroën Connect floating display" },
          { label: "Cluster", value: "17.78 cm (7\") floating colour digital TFT" },
          { label: "Voice assistant", value: "CARA (Max AT, free for one year)" },
          { label: "Connected car", value: "MyCitroën Connect, 40 smart features including remote lock and pre-conditioning" },
          { label: "Seats", value: "Tropicool ventilated front seats; 3-step second-row recline" },
          { label: "Other", value: "Wireless charger, Type-C ports for all three rows, diffused ambient lighting" },
        ],
      },
      {
        group: "Safety",
        items: [
          { label: "Airbags", value: "6 airbags" },
          { label: "Stability", value: "ESP, Hill Hold Assist, ABS with EBD" },
          { label: "Camera", value: "Halo 360° camera (dealer-fitted accessory)" },
          { label: "Other", value: "TPMS, ISOFIX with top tether, high-speed alert, auto-dimming IRVM" },
          { label: "Crash rating", value: "The Aircross 5-seater scored 5 stars in Bharat NCAP (tested 2025). The Aircross X has not yet been tested." },
        ],
      },
      {
        group: "Wheels & Brakes",
        items: [
          { label: "Tyres", value: "205/65 R16 or 215/60 R17" },
          { label: "Alloys", value: "17\" Quadratic diamond-cut (Max)" },
          { label: "Brakes", value: "Ventilated disc front, drum rear" },
          { label: "Turning radius", value: "5.4 m" },
        ],
      },
    ],
    variants: [
      { name: "You (5-seat)", powertrain: "PureTech 82 · 5-speed MT", price: "₹8.89 Lakh" },
      { name: "Plus (5-seat)", powertrain: "PureTech 82 · 5-speed MT", price: "₹9.99 Lakh" },
      { name: "You Turbo (7-seat)", powertrain: "PureTech 110 · 6-speed MT", price: "₹10.49 Lakh" },
      { name: "You Turbo Comfort Edition", powertrain: "PureTech 110 · 6-speed MT", price: "₹10.69 Lakh" },
      { name: "Max NA (5-seat)", powertrain: "PureTech 82 · 5-speed MT", price: "₹11.62 Lakh" },
      { name: "Turbo Plus (7-seat)", powertrain: "PureTech 110 · 6-speed MT", price: "₹11.99 Lakh" },
      { name: "Turbo Max (7-seat)", powertrain: "PureTech 110 · 6-speed MT", price: "₹13.35 Lakh" },
      { name: "Turbo Max AT (7-seat)", powertrain: "PureTech 110 · 6-speed AT", price: "₹14.72 Lakh" },
    ],
    colours: ["Polar White", "Steel Grey", "Deep Forest Green", "Galaxy Blue", "Garnet Red", "Perla Nera Black"],
    rivals: ["Maruti Suzuki Grand Vitara", "Hyundai Creta", "Maruti Suzuki Ertiga", "Renault Triber"],
    faqs: [
      { q: "Is the Citroën Aircross X a genuine 7-seater?", a: "It uses a 5+2 Flexi-pro layout. The third row suits children and shorter journeys, splits 50:50 and can be removed entirely to free up 511 litres of boot space." },
      { q: "What is the on-road price of the Aircross X in Chennai?", a: "Prices start at ₹8.89 Lakh ex-showroom. The Chennai on-road figure depends on the variant and seating layout — contact VTK Citroën for an exact quote." },
      { q: "Does the Aircross X come as an automatic 7-seater?", a: "Yes. The Turbo Max AT is offered in the seven-seat layout with a 6-speed torque converter automatic." },
      { q: "Has the Aircross X been crash tested?", a: "The five-seat Citroën Aircross scored 5 stars in Bharat NCAP testing in 2025. Citroën's own brochure notes the Aircross X has not yet been tested separately." },
      { q: "Can I get a CNG Aircross X?", a: "A CNG option is available with the naturally aspirated petrol variants, fitted at an authorised dealership. Speak to our team about availability and running costs." },
    ],
  },

  /* --------------------------------------------------------------------- C3 X */
  {
    slug: "c3-x",
    name: "C3 X",
    fullName: "Citroën C3 X",
    nameplate: "/brand/models/c3-x.png",
    bodyStyle: "Hatchback",
    segment: "Compact Hatchback",
    priceFrom: "₹4.99 Lakh",
    priceTo: "₹10.21 Lakh",
    priceFromNumeric: 499000,
    fuel: "Petrol / CNG",
    transmission: "Manual / Automatic",
    seating: "5 Seater",
    tagline: "All ways on.",
    headline: "Big-car comfort, small-car price",
    summary:
      "The C3 X is where Citroën ownership starts in Chennai. A 2540 mm wheelbase gives it best-in-segment cabin space, the Advanced Comfort suspension and seats handle our roads better than anything near the money, and the 110 ps turbo-petrol makes it genuinely quick. Add a 10.25-inch touchscreen, 6 airbags and a Halo 360° camera and the spec sheet stops looking like an entry-level car.",
    heroLine:
      "The most affordable way into a Citroën — with comfort you would expect from something far more expensive.",
    image: "/images/models/c3-x.jpg",
    imageWide: "/images/models/c3-x-wide.jpg",
    cutout: "/images/cutouts/c3-x.png",
    brochure: "/brochures/citroen-c3-x-brochure.pdf",
    banner: "/images/banners/c3-x.jpg",
    focalHero: "50% 54%",
    focalPanel: "28% 56%",
    gallery: [
      { src: "/images/models/c3-x-wide.jpg", caption: "Dual-tone roof and signature LED DRLs" },
      { src: "/images/models/c3-x-g1.jpg", caption: "OCTO R15 diamond-cut alloys" },
      { src: "/images/models/c3-x-g2.jpg", caption: "Bold wheel arches and skid plates" },
      { src: "/images/models/c3-x-g3.jpg", caption: "Built for the city, happy out of it" },
    ],
    highlights: [
      { t: "Best-in-segment 2540 mm wheelbase", d: "More cabin space than anything else at the price." },
      { t: "110 ps turbo-petrol", d: "205 Nm with the 6-speed torque converter automatic." },
      { t: "26 cm touchscreen", d: "Wireless Android Auto and Apple CarPlay as standard on higher trims." },
      { t: "6 airbags", d: "Plus ESP, Hill Hold Assist, ABS with EBD and TPMS." },
      { t: "Halo 360° camera", d: "Rare at this price. Invaluable in a tight Chennai car park." },
      { t: "Tropicalised automatic AC", d: "Best in class, and built for an Indian April." },
      { t: "Authorised CNG retrofit", d: "28.1 km/kg and roughly ₹2.66 per kilometre." },
      { t: "Proxi-Sense passive entry", d: "Keyless entry with push-button start." },
    ],
    keySpecs: [
      { label: "Engine", value: "1.2L Petrol / Turbo" },
      { label: "Power", value: "82 – 110 ps" },
      { label: "Mileage", value: "18.3 – 19.3 kmpl" },
      { label: "Wheelbase", value: "2540 mm" },
      { label: "Boot", value: "315 litres" },
      { label: "Seats", value: "5" },
    ],
    fullSpecs: [
      {
        group: "Engine & Performance",
        items: [
          { label: "PureTech 82 (NA)", value: "82 ps @ 5750 rpm · 115 Nm @ 3750 rpm · 5-speed MT · 19.3 kmpl" },
          { label: "PureTech 110 (Turbo)", value: "110 ps @ 5500 rpm · 190 Nm @ 1750 rpm · 6-speed MT · 19.3 kmpl" },
          { label: "PureTech 110 AT (Turbo)", value: "110 ps @ 5500 rpm · 205 Nm @ 1750 rpm · 6-speed AT · 18.3 kmpl" },
          { label: "Displacement", value: "1198 cc (NA) / 1199 cc (Turbo), 3 cylinders" },
          { label: "Fuel tank", value: "45 litres" },
        ],
      },
      {
        group: "CNG option",
        items: [
          { label: "Mileage", value: "28.1 km/kg" },
          { label: "Running cost", value: "Approximately ₹2.66 per km" },
          { label: "Tank", value: "55 litres, LOVATO, ICAT-approved installation" },
          { label: "Range", value: "170 – 200 km on CNG" },
          { label: "Warranty", value: "3 years / 100,000 km on the kit" },
        ],
      },
      {
        group: "Dimensions",
        items: [
          { label: "Length", value: "3981 mm" },
          { label: "Width (w/o mirrors)", value: "1733 mm" },
          { label: "Height", value: "1586 mm / 1604 mm with roof rails" },
          { label: "Wheelbase", value: "2540 mm" },
          { label: "Boot space", value: "315 litres" },
        ],
      },
      {
        group: "Comfort & Technology",
        items: [
          { label: "Touchscreen", value: "26 cm (10.25\") Citroën Connect" },
          { label: "Cluster", value: "17.78 cm colour digital TFT" },
          { label: "Connectivity", value: "Wireless Android Auto & Apple CarPlay" },
          { label: "Climate", value: "Tropicalised automatic AC" },
          { label: "Other", value: "Wireless charger, cruise control with speed limiter, auto-dimming IRVM, electric auto-folding ORVM" },
        ],
      },
      {
        group: "Safety",
        items: [
          { label: "Airbags", value: "6 airbags" },
          { label: "Stability", value: "ESP, Hill Hold Assist, ABS with EBD" },
          { label: "Camera", value: "Halo 360° camera (dealer-fitted accessory)" },
          { label: "Other", value: "TPMS, ISOFIX with top tether, perimetric alarm, LED Vision projector headlamps" },
        ],
      },
      {
        group: "Wheels & Brakes",
        items: [
          { label: "Tyres", value: "195/65 R15" },
          { label: "Alloys", value: "OCTO R15 diamond-cut (Shine)" },
          { label: "Brakes", value: "Disc front, drum rear" },
          { label: "Turning radius", value: "4.98 m" },
        ],
      },
    ],
    variants: [
      { name: "Live", powertrain: "PureTech 82 · 5-speed MT", price: "₹4.99 Lakh" },
      { name: "Feel", powertrain: "PureTech 82 · 5-speed MT", price: "₹6.23 Lakh" },
      { name: "Feel (O)", powertrain: "PureTech 82 · 5-speed MT", price: "₹7.27 Lakh" },
      { name: "X Shine", powertrain: "PureTech 82 · 5-speed MT", price: "₹7.91 Lakh" },
      { name: "X Shine Turbo", powertrain: "PureTech 110 · 6-speed MT", price: "₹9.11 Lakh" },
      { name: "X Shine Turbo AT", powertrain: "PureTech 110 · 6-speed AT", price: "₹9.90 Lakh" },
    ],
    colours: ["Polar White", "Steel Grey", "Galaxy Blue", "Garnet Red", "Perla Nera Black"],
    rivals: ["Tata Punch", "Hyundai Exter", "Maruti Suzuki Ignis", "Tata Tiago"],
    faqs: [
      { q: "What is the on-road price of the Citroën C3 X in Chennai?", a: "The C3 X starts at ₹4.99 Lakh ex-showroom. The Chennai on-road price adds Tamil Nadu road tax, registration and insurance. Contact VTK Citroën Nungambakkam or Chitlapakkam for an exact quote." },
      { q: "Does the C3 X have an automatic gearbox?", a: "Yes. The X Shine Turbo AT pairs a 6-speed torque converter automatic with the 110 ps turbo-petrol — a proper automatic, not an AMT." },
      { q: "What mileage does the C3 X CNG give?", a: "28.1 km/kg, which works out to roughly ₹2.66 per kilometre. The authorised LOVATO kit is ICAT-approved, carries a 3-year / 100,000 km warranty and keeps the detachable spare wheel." },
      { q: "How much space does the C3 X have inside?", a: "Its 2540 mm wheelbase is best in segment, which is why the cabin feels larger than the 3981 mm exterior suggests. Boot space is 315 litres." },
      { q: "Where can I test drive the Citroën C3 X in Chennai?", a: "At both VTK Citroën showrooms — Nungambakkam and Chitlapakkam, Tambaram. We also run doorstep test drives across Chennai." },
    ],
  },

  /* -------------------------------------------------------------------- ë-C3 X */
  {
    slug: "e-c3-x",
    name: "ë-C3 X",
    fullName: "Citroën ë-C3 X",
    nameplate: "/brand/models/e-c3-x.png",
    bodyStyle: "Electric Hatchback",
    segment: "Electric Hatchback",
    priceFrom: "₹12.09 Lakh",
    priceTo: "₹13.36 Lakh",
    priceFromNumeric: 1209000,
    fuel: "Electric",
    transmission: "Single-speed Automatic",
    seating: "5 Seater",
    isElectric: true,
    badge: "100% Electric",
    tagline: "Jo kabhi na ruke.",
    headline: "330 km of range, zero fuel bills",
    summary:
      "The ë-C3 X is built for exactly the driving most of Chennai does — daily city running with the occasional longer trip. A 29.2 kWh prismatic LFP battery gives an ARAI-certified 330 km, DC fast charging takes you from 10% to 80% in 57 minutes, and the battery carries a 7-year / 140,000 km warranty. Citroën's Battery-as-a-Service plan brings the upfront price down sharply if your monthly running is predictable.",
    heroLine:
      "A real electric car for city families — with a Battery-as-a-Service plan that cuts the upfront cost sharply.",
    image: "/images/models/e-c3-x.jpg",
    imageWide: "/images/models/e-c3-x-wide.jpg",
    cutout: "/images/cutouts/e-c3-x.png",
    brochure: "/brochures/citroen-e-c3-x-brochure.pdf",
    banner: "/images/banners/e-c3-x.jpg",
    focalHero: "50% 56%",
    focalPanel: "34% 50%",
    gallery: [
      { src: "/images/models/e-c3-x-wide.jpg", caption: "Home charging, solar-friendly" },
      { src: "/images/models/e-c3-x-g1.jpg", caption: "330 km certified range" },
      { src: "/images/models/e-c3-x-g2.jpg", caption: "Signature LED DRLs and OCTO alloys" },
      { src: "/images/models/e-c3-x-g3.jpg", caption: "26 cm Citroën Connect touchscreen" },
    ],
    highlights: [
      { t: "330 km ARAI-certified range", d: "From a 29.2 kWh prismatic LFP battery." },
      { t: "7-year battery warranty", d: "140,000 km on the battery, 5 years on the motor." },
      { t: "DC fast charging", d: "10% to 80% in 57 minutes." },
      { t: "Battery-as-a-Service", d: "From ₹6.99 Lakh plus ₹2.26 per km battery rental." },
      { t: "e-Toggle gearbox", d: "Smooth, silent, effortless." },
      { t: "6 JBL speakers", d: "Fitted as an accessory, with a 26 cm touchscreen." },
      { t: "Dashcam with predictive safety", d: "Lane departure, distance alert and pedestrian warning." },
      { t: "0–60 km/h in 6.8 seconds", d: "Quicker off the line than the spec sheet suggests." },
    ],
    keySpecs: [
      { label: "Battery", value: "29.2 kWh LFP" },
      { label: "Range", value: "330 km (ARAI)" },
      { label: "Power", value: "57 ps" },
      { label: "Torque", value: "143 Nm" },
      { label: "DC charge", value: "10–80% in 57 min" },
      { label: "Boot", value: "315 litres" },
    ],
    fullSpecs: [
      {
        group: "Battery & Performance",
        items: [
          { label: "Battery", value: "29.2 kWh prismatic LFP, naturally air cooled" },
          { label: "Certified range", value: "330 km (ARAI)" },
          { label: "Motor", value: "Permanent magnet synchronous · 57 ps · 143 Nm" },
          { label: "Acceleration", value: "0–60 km/h in 6.8 seconds" },
          { label: "Top speed", value: "107 km/h" },
          { label: "Drive modes", value: "Standard and Eco, with regenerative braking" },
        ],
      },
      {
        group: "Charging",
        items: [
          { label: "DC fast charging", value: "10% to 80% in 57 minutes" },
          { label: "AC home charging", value: "10% to 100% in about 10 hours 30 minutes on a 15 A point" },
          { label: "On-board charger", value: "3.3 kW" },
          { label: "Standard", value: "CCS2" },
        ],
      },
      {
        group: "Warranty",
        items: [
          { label: "Battery", value: "7 years / 140,000 km" },
          { label: "Electric motor", value: "5 years / 100,000 km" },
          { label: "Vehicle", value: "3 years / 125,000 km" },
          { label: "Roadside assistance", value: "24/7, toll-free" },
        ],
      },
      {
        group: "Dimensions",
        items: [
          { label: "Length", value: "3981 mm" },
          { label: "Width (w/o mirrors)", value: "1733 mm" },
          { label: "Height", value: "1586 mm / 1604 mm with roof rails" },
          { label: "Wheelbase", value: "2540 mm" },
          { label: "Boot space", value: "315 litres" },
        ],
      },
      {
        group: "Comfort, Technology & Safety",
        items: [
          { label: "Touchscreen", value: "26 cm (10.25\") Citroën Connect" },
          { label: "Audio", value: "6 JBL speakers (accessory)" },
          { label: "Upholstery", value: "Lama leatherette with Electric Blue accents (Shine)" },
          { label: "Connected car", value: "MyCitroën Connect, 40 smart features" },
          { label: "Safety", value: "6 airbags, ABS with EBD, ISOFIX, reverse parking sensors, speed-sensitive auto door lock" },
        ],
      },
    ],
    variants: [
      { name: "Live", powertrain: "29.2 kWh Electric", price: "₹12.09 Lakh" },
      { name: "Live (O)", powertrain: "29.2 kWh Electric", price: "₹12.65 Lakh" },
      { name: "Shine", powertrain: "29.2 kWh Electric", price: "₹13.36 Lakh" },
    ],
    colours: ["Polar White", "Perla Nera Black", "Galaxy Blue"],
    rivals: ["Tata Tiago EV", "MG Comet EV", "Tata Tigor EV"],
    faqs: [
      { q: "What is the real-world range of the Citroën ë-C3 X?", a: "The certified ARAI range is 330 km. In everyday Chennai city driving with the AC running, owners typically see less. Tell us your weekly distance and we will talk you through realistic expectations before you buy." },
      { q: "What is Citroën's Battery-as-a-Service plan?", a: "BaaS lets you buy the ë-C3 X without the battery, bringing the starting price down to around ₹6.99 Lakh, and pay a battery rental of ₹2.26 per kilometre instead. It suits buyers with predictable monthly running — we will run the maths against your actual usage." },
      { q: "How long is the ë-C3 X battery warranty?", a: "7 years or 140,000 km on the battery, 5 years or 100,000 km on the electric motor, and 3 years or 125,000 km on the vehicle, for private use." },
      { q: "How long does the ë-C3 X take to charge?", a: "On a DC fast charger, 10% to 80% takes about 57 minutes. On a home 15 A point, a full charge is an overnight job at roughly 10 hours 30 minutes." },
      { q: "Can I charge the ë-C3 X at VTK Citroën?", a: "Yes — charging support is available at our showrooms. Contact us for current charger availability at Nungambakkam and Chitlapakkam." },
    ],
  },

  /* --------------------------------------------------------------- C5 AIRCROSS */
  {
    slug: "c5-aircross",
    name: "C5 Aircross",
    fullName: "Citroën C5 Aircross SUV",
    nameplate: "/brand/models/c5-aircross.png",
    bodyStyle: "SUV",
    segment: "Comfort Class SUV",
    priceFrom: "₹39.99 Lakh",
    priceTo: "₹39.99 Lakh",
    priceFromNumeric: 3999000,
    fuel: "Diesel",
    transmission: "8-Speed Automatic",
    seating: "5 Seater",
    badge: "Flagship",
    tagline: "Comfort class SUV.",
    headline: "The flagship. Comfort without compromise.",
    summary:
      "The C5 Aircross is Citroën's statement car in India — a 2.0-litre diesel making 177 ps and 400 Nm through an 8-speed automatic, suspension with Progressive Hydraulic Cushions that genuinely feels like a flying carpet, and three full-size independent rear seats no rival offers. If you drive Chennai to Bengaluru regularly, very little at this price will leave you fresher at the other end.",
    heroLine:
      "177 ps, 400 Nm and the most comfortable suspension Citroën makes.",
    image: "/images/models/c5-aircross.jpg",
    imageWide: "/images/models/c5-aircross-wide.jpg",
    cutout: "/images/cutouts/c5-aircross.png",
    brochure: "/brochures/citroen-c5-aircross-brochure.pdf",
    banner: "/images/banners/c5-aircross.jpg",
    imageHero: "/images/models/c5-aircross-hero.jpg",
    focalHero: "50% 50%",
    focalPanel: "42% 50%",
    gallery: [
      { src: "/images/models/c5-aircross-wide.jpg", caption: "Dynamic design with 3D-effect LED lighting" },
      { src: "/images/models/c5-aircross-g1.jpg", caption: "Panoramic glass sunroof" },
      { src: "/images/models/c5-aircross-g2.jpg", caption: "Three full-size independent rear seats" },
      { src: "/images/models/c5-aircross-g3.jpg", caption: "Advanced Comfort cabin" },
    ],
    highlights: [
      { t: "Progressive Hydraulic Cushions", d: "Citroën's flying carpet suspension, and the reason this car exists." },
      { t: "177 ps, 400 Nm", d: "2.0-litre diesel with a refined 8-speed automatic." },
      { t: "580-litre boot", d: "720 litres with the rear seats forward, 1630 with them folded." },
      { t: "Three independent rear seats", d: "Identical width, individually reclining. No rival in its class offers this." },
      { t: "Advanced Comfort seats", d: "High-density foam core with a 15 mm textured surface layer." },
      { t: "Panoramic glass sunroof", d: "Plus double-laminated front windows and acoustic windscreen." },
      { t: "Grip Control with Hill Descent", d: "Standard, Snow, All-Terrain and Sand modes." },
      { t: "Park Assist", d: "Automatic steering for parallel and bay parking." },
    ],
    keySpecs: [
      { label: "Engine", value: "2.0L Diesel" },
      { label: "Power", value: "177 ps" },
      { label: "Torque", value: "400 Nm" },
      { label: "Gearbox", value: "8-speed Automatic" },
      { label: "Boot", value: "580 litres" },
      { label: "Mileage", value: "17.5 kmpl" },
    ],
    fullSpecs: [
      {
        group: "Engine & Performance",
        items: [
          { label: "Engine", value: "DW10 FC · 1997 cc · 4-cylinder turbo diesel" },
          { label: "Max power", value: "177 ps (130 kW) @ 3750 rpm" },
          { label: "Max torque", value: "400 Nm @ 2000 rpm" },
          { label: "Transmission", value: "8-speed torque converter automatic" },
          { label: "Fuel efficiency", value: "17.5 kmpl" },
          { label: "Top speed", value: "195 km/h" },
          { label: "Fuel tank", value: "52.5 litres" },
        ],
      },
      {
        group: "Dimensions & Space",
        items: [
          { label: "Length", value: "4500 mm" },
          { label: "Width", value: "2099 mm / 1969 mm mirrors folded" },
          { label: "Height", value: "1710 mm" },
          { label: "Wheelbase", value: "2730 mm" },
          { label: "Boot space", value: "580 L · 720 L seats forward · 1630 L seats folded" },
          { label: "Kerb weight", value: "1685 kg" },
        ],
      },
      {
        group: "Ride & Handling",
        items: [
          { label: "Front suspension", value: "MacPherson strut with double Progressive Hydraulic Cushions" },
          { label: "Rear suspension", value: "Twist beam axle with single Progressive Hydraulic Cushion" },
          { label: "Grip Control", value: "Standard, Snow, All-Terrain, Sand, plus traction control off" },
          { label: "Drive modes", value: "Eco and Sport" },
          { label: "Brakes", value: "Disc front and rear" },
        ],
      },
      {
        group: "Comfort & Technology",
        items: [
          { label: "Touchscreen", value: "25.4 cm HD capacitive" },
          { label: "Cluster", value: "31.24 cm customisable digital" },
          { label: "Seats", value: "Advanced Comfort; electric driver adjust; 3 independent rear seats" },
          { label: "Climate", value: "Dual-zone automatic with Air Quality System" },
          { label: "Tailgate", value: "Hands-free electric" },
          { label: "Other", value: "Panoramic sunroof, electric parking brake, keyless entry, Coffee Break Alert" },
        ],
      },
      {
        group: "Safety",
        items: [
          { label: "Airbags", value: "6 airbags as standard" },
          { label: "Euro NCAP", value: "4 stars" },
          { label: "Driver aids", value: "Blind Spot Information System, Park Assist, Hill Descent Control, ESP" },
          { label: "Parking", value: "Front and rear sensors with reversing camera" },
          { label: "Other", value: "TPMS, ISOFIX, electric child lock, perimeter and tilt alarm" },
        ],
      },
      {
        group: "Wheels",
        items: [
          { label: "Tyres", value: "235/55 R18" },
          { label: "Alloys", value: "Two-tone diamond-cut PULSAR" },
          { label: "Spare", value: "235/55 R18 alloy" },
        ],
      },
    ],
    variants: [{ name: "Shine", powertrain: "2.0L Diesel · 8-speed AT", price: "₹39.99 Lakh" }],
    colours: ["Pearl White", "Perla Nera Black", "Cumulus Grey", "Eclipse Blue"],
    rivals: ["Jeep Compass", "Hyundai Tucson", "Volkswagen Tiguan", "Skoda Kodiaq"],
    faqs: [
      { q: "What is the price of the Citroën C5 Aircross in Chennai?", a: "The C5 Aircross is offered in a single Shine diesel variant at ₹39.99 Lakh ex-showroom. The Chennai on-road price is higher once road tax, registration and insurance are added — contact VTK Citroën Nungambakkam for a precise quote." },
      { q: "Is the C5 Aircross available in petrol?", a: "No. The C5 Aircross sold in India uses a 2.0-litre diesel paired to an 8-speed automatic, producing 177 ps and 400 Nm." },
      { q: "What makes the C5 Aircross ride so comfortable?", a: "Progressive Hydraulic Cushions, which add a secondary hydraulic stop at each end of the damper travel. They absorb both large bumps and small surface imperfections — noticeably so on Chennai's patched roads." },
      { q: "How much boot space does the C5 Aircross have?", a: "580 litres normally, 720 litres with the rear seats slid forward, and 1630 litres with them folded away." },
      { q: "Where can I service a C5 Aircross in Chennai?", a: "At VTK Citroën's authorised service facilities at Nungambakkam and Chitlapakkam. Book a slot through this site or call the showroom." },
    ],
  },
];

export const getModel = (slug: string) => MODELS.find((m) => m.slug === slug);
