/** Static marketing content for Cafe Lazika showcase site. */
import { storeAssets } from "@/lib/store-assets";

export const navLinks = [
  { label: "Home", labelTr: "Ana Sayfa", href: "/" },
  { label: "Cafés", labelTr: "Kafeler", href: "/cafes" },
  { label: "Menu", labelTr: "Menü", href: "/menu" },
  { label: "Franchise", labelTr: "Franchise", href: "/franchise" },
  { label: "About", labelTr: "Hakkımızda", href: "/about" },
  { label: "Contact", labelTr: "İletişim", href: "/contact" },
] as const;

export type Location = {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  businessUrl: string;
  mapUrl: string;
  image: string;
};

export const locations: Location[] = [
  {
    id: "maslak",
    name: "Lazika 42 Maslak",
    city: "İstanbul",
    address: "Ahi Evran Cad. No:6, 42 Maslak AVM, 4. Kat, 34938 Sarıyer/İstanbul",
    hours: "Her gün 10:00-22:00",
    phone: "+90 533 224 14 87",
    businessUrl: "https://www.lazika.com.tr/cafe-lazika",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Lazika+42+Maslak%2C+Ahi+Evran+Cad.+No%3A6%2C+42+Maslak+AVM%2C+Sariyer%2C+Istanbul",
    image: "/images/istanbul6.jpg",
  },
  {
    id: "rize",
    name: "Cafe Lazika Rize",
    city: "Rize",
    address: "Çarşı AVM, Osman Karavin Cd 2/D, 53400 Rize",
    hours: "Her gün 08:30-00:00",
    phone: "+90 464 715 22 27",
    businessUrl: "https://www.lazika.com.tr/cafe-lazika",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Cafe+Lazika%2C+%C3%87ar%C5%9F%C4%B1%2C+Osman+Karavin+Cd+2%2FD%2C+53400+Rize%2C+T%C3%BCrkiye",
    image: "/images/rize3.avif",
  },
];

export type MenuBadge = "vegan" | "gluten-free" | "nuts" | "bestseller";

export type MenuItem = {
  name: string;
  description: string;
  badges?: MenuBadge[];
};

export type MenuCategoryData = {
  slug: string;
  title: string;
  description: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategoryData[] = [
  {
    slug: "espresso-bar",
    title: "Espresso Bar",
    description: "Classic techniques, modern discipline, and beans roasted for sweetness.",
    items: [
      {
        name: "Lazika Espresso",
        description: "Double ristretto, silky crema, toasted caramel finish.",
        badges: ["bestseller"],
      },
      {
        name: "Honey Cortado",
        description: "Equal parts warmth and clarity with wildflower honey.",
      },
      {
        name: "Flat White",
        description: "Microfoam satin texture, double shot backbone.",
        badges: ["bestseller"],
      },
    ],
  },
  {
    slug: "signature-drinks",
    title: "Signature Drinks",
    description: "House recipes built for slow mornings and long conversations.",
    items: [
      {
        name: "Black Sea Fog",
        description: "Earl grey–steamed milk, vanilla bean, espresso crown.",
        badges: ["bestseller"],
      },
      {
        name: "Copper Shakerato",
        description: "Espresso shaken with demerara and orange oils.",
      },
      {
        name: "Spiced Mocha",
        description: "Single-origin cocoa, black cardamom, espresso.",
      },
    ],
  },
  {
    slug: "cold-coffee",
    title: "Cold Coffee",
    description: "Bright, clean cold brews brewed long and slow.",
    items: [
      {
        name: "Slow Cold Brew",
        description: "18-hour steep, silk filtration, molasses sweetness.",
        badges: ["vegan", "bestseller"],
      },
      {
        name: "Nitro Cascade",
        description: "Velvet mouthfeel, dark chocolate aromatics.",
        badges: ["vegan"],
      },
      {
        name: "Yuzu Tonic Coffee",
        description: "Espresso, yuzu cordial, tonic, fresh mint.",
        badges: ["vegan"],
      },
    ],
  },
  {
    slug: "tea",
    title: "Tea",
    description: "Loose-leaf service, carefully timed steep, calm presentation.",
    items: [
      {
        name: "Emerald Sencha",
        description: "Steamed green tea, cucumber brightness.",
        badges: ["vegan", "gluten-free"],
      },
      {
        name: "Highland Black",
        description: "Malt, dried fig, long finish—served in warm porcelain.",
        badges: ["vegan"],
      },
      {
        name: "Wild Apple Tisane",
        description: "Caffeine-free blend of apple, rosehip, hibiscus.",
        badges: ["vegan", "gluten-free"],
      },
    ],
  },
  {
    slug: "pastries",
    title: "Pastries",
    description: "Laminated daily in small batches.",
    items: [
      {
        name: "Brown Butter Kouign-Amann",
        description: "Brittle caramel edges, soft heart.",
        badges: ["bestseller", "nuts"],
      },
      {
        name: "Sesame Sourdough Croissant",
        description: "Toasty seeds, airy honeycomb layers.",
        badges: ["nuts"],
      },
      {
        name: "Olive Oil Citrus Cake",
        description: "Moist crumb, candied orange, polenta texture.",
        badges: ["vegan"],
      },
    ],
  },
  {
    slug: "breakfast",
    title: "Breakfast",
    description: "Savory plates meant for shared tables.",
    items: [
      {
        name: "Eggs & Greens Tartine",
        description: "Jammy eggs, pea shoots, labneh, sourdough.",
        badges: ["bestseller"],
      },
      {
        name: "Savory Grain Bowl",
        description: "Farro, roasted squash, hazelnut dukkah, soft herbs.",
        badges: ["vegan", "nuts"],
      },
      {
        name: "Smoked Salmon Plate",
        description: "Capers, pickled shallot, rye crisps, crème fraîche.",
        badges: ["gluten-free"],
      },
    ],
  },
  {
    slug: "seasonal",
    title: "Seasonal Specials",
    description: "Rotating menu—ask your barista what is in bloom.",
    items: [
      {
        name: "Persimmon Oat Cappuccino",
        description: "Cinnamon oat, seasonal fruit compote.",
        badges: ["vegan", "bestseller"],
      },
      {
        name: "Charred Fig Affogato",
        description: "Espresso over olive-oil gelato, black pepper.",
      },
    ],
  },
];

export const cafeShowcaseThemes = [
  {
    title: "Fresh tea service",
    description:
      "Freshly brewed Lazika teas sit at the center of every café visit, from quiet mornings to long conversations.",
    image: storeAssets.greenTeaStill,
    alt: "Fresh Lazika green tea production",
  },
  {
    title: "Tea from its source",
    description:
      "The café experience stays connected to Lazika’s gardens, local production, and the people behind the tea.",
    image: storeAssets.aboutGarden,
    alt: "Lazika tea garden",
  },
  {
    title: "Comfortable café rooms",
    description:
      "Warm seating, natural textures, and tables made for tea, daily food, and an easy pause in the day.",
    image: "/images/rize3.avif",
    alt: "Comfortable cafe seating area",
  },
  {
    title: "Daily café favorites",
    description:
      "Fresh tea service, sweets, sandwiches, and café drinks come together around Lazika’s tea-first identity.",
    image: "/images/çayın-yanında.webp",
    alt: "Cafe Lazika tea companions and treats",
  },
  {
    title: "Local production spirit",
    description:
      "A brand built with local relationships, careful production, and respect for the labor behind every cup.",
    image: storeAssets.imece,
    alt: "Lazika local production and community work",
  },
] as const;

export const franchiseBenefits = [
  {
    title: "Brand strength",
    description:
      "A cohesive identity, elevated interiors, and storytelling that travels—from social to street frontage.",
  },
  {
    title: "Operational support",
    description:
      "Playbooks for staffing, peak service, and daily rituals that keep quality consistent.",
  },
  {
    title: "Training",
    description:
      "Barista certification, hospitality coaching, and manager development programs.",
  },
  {
    title: "Interior concept",
    description:
      "Architectural guidelines, lighting palettes, and FF&E partners for a recognizable yet local feel.",
  },
  {
    title: "Menu development",
    description:
      "Seasonal LTOs, beverage R&D, and pastry partnerships tuned to each neighborhood.",
  },
  {
    title: "Supply chain",
    description:
      "Roasting profiles, tea sourcing, and negotiated contracts with vetted suppliers.",
  },
  {
    title: "Marketing support",
    description:
      "Launch campaigns, local store pages, photo systems, and franchisee toolkits.",
  },
] as const;

export const franchiseModels = [
  {
    title: "Flagship café",
    description:
      "Full kitchen, evening program, and seating for 45–70 guests.",
    footnote: "Best for high-traffic cultural districts.",
  },
  {
    title: "Kiosk",
    description: "Lean footprint, beverage-forward, rapid morning throughput.",
    footnote: "Airports, transit hubs, and busy plazas.",
  },
  {
    title: "Mall café",
    description:
      "Defined sightlines, family-friendly hours, and durable finishes for volume.",
    footnote: "Strong synergy with retail adjacencies.",
  },
  {
    title: "High street café",
    description:
      "Street identity, patio potential, and a menu built for all-day dining.",
    footnote: "Neighborhood anchors and waterfront strips.",
  },
] as const;

export const franchiseTimeline = [
  { step: 1, title: "Application", detail: "Tell us about you, your market, and your vision." },
  { step: 2, title: "Intro call", detail: "Values alignment and initial questions on both sides." },
  { step: 3, title: "Market review", detail: "Competition, footfall, and permitted formats." },
  { step: 4, title: "Financial discussion", detail: "Investment framing, P&L models, and bank paths." },
  { step: 5, title: "Location approval", detail: "Letter of intent, design kickoff, construction plan." },
  { step: 6, title: "Opening support", detail: "Training residencies, soft opening, grand launch." },
] as const;

export const franchiseFaqs = [
  {
    question: "Do I need prior café experience?",
    answer:
      "It helps, but we also welcome experienced operators from hospitality and retail who commit to our training paths. We look for leadership, capital discipline, and guest obsession.",
  },
  {
    question: "How long does onboarding take?",
    answer:
      "Timelines vary by site and permits, but many partners move from signed agreement to opening in 6–11 months with proactive landlord coordination.",
  },
  {
    question: "What territories are available?",
    answer:
      "We review each city uniquely. Submit your market of interest and we will share availability, protected radius guidance, and any co-tenancy considerations.",
  },
  {
    question: "Can I own multiple units?",
    answer:
      "Yes. High-performing partners may qualify for multi-unit agreements after the first location stabilizes and brand KPIs are met.",
  },
  {
    question: "Who builds the store?",
    answer:
      "You work with approved architects and contractors using our design kit. Corporate construction managers provide milestone reviews to protect brand standards.",
  },
  {
    question: "How is ongoing support structured?",
    answer:
      "Field consultants, quarterly business reviews, marketing calendars, and product launches keep you connected to the network without losing local flair.",
  },
] as const;

export const idealPartnerTraits = [
  "Values-aligned culture builder with a hands-on presence.",
  "Liquid capital plus operating cushion for first-year growth.",
  "Local knowledge: leasing relationships, hiring pipelines, municipal norms.",
  "Commitment to training scores, guest feedback, and brand standards.",
  "Long-term mindset—willing to reinvest in people and place.",
] as const;

export const hqInfo = {
  name: "Lazika 42 Maslak",
  addressLines: ["Ahi Evran Cad. No:6, 42 Maslak AVM, 4. Kat", "34938 Sarıyer/İstanbul"],
  phoneDisplay: "+90 533 224 14 87",
  phoneHref: "tel:+905332241487",
  email: "info@lazika.com.tr",
} as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/cafelazika/" },
  { label: "Facebook", href: "https://www.facebook.com/lazikacay" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/lazika" },
] as const;

export const instagramGridImages = [
  { src: storeAssets.greenTeaStill, alt: "Lazika green tea production" },
  { src: storeAssets.aboutGarden, alt: "Lazika tea garden" },
  { src: storeAssets.imece, alt: "Lazika local production and community work" },
  { src: "/images/siyah-çaylar.webp", alt: "Lazika black tea collection" },
  { src: "/images/hediyelik-çaylar.webp", alt: "Lazika tea gift sets" },
  { src: "/images/çayın-yanında.webp", alt: "Cafe Lazika tea companions" },
] as const;
