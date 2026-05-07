/** Static marketing content for Cafe Lazika showcase site. */

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Cafés", href: "/cafes" },
  { label: "Menu", href: "/menu" },
  { label: "Franchise", href: "/franchise" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type Location = {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  mapUrl: string;
  image: string;
};

export const locations: Location[] = [
  {
    id: "karakoy",
    name: "Cafe Lazika Karaköy",
    city: "Istanbul",
    address: "Kemankeş Karamustafa Paşa Mah., 34425 Beyoğlu",
    hours: "Daily 7:00–22:00",
    phone: "+90 212 555 0142",
    mapUrl: "https://maps.google.com/?q=Cafe+Lazika+Karakoy+placeholder",
    image: "/images/istanbul1.jpg",
  },
  {
    id: "rize",
    name: "Cafe Lazika Rize",
    city: "Rize",
    address: "Merkez, Sahil Caddesi No. 18",
    hours: "Daily 8:00–21:00",
    phone: "+90 464 555 0198",
    mapUrl: "https://maps.google.com/?q=Cafe+Lazika+Rize+placeholder",
    image: "/images/rize1.avif",
  },
  {
    id: "nisantasi",
    name: "Cafe Lazika Nişantaşı",
    city: "Istanbul",
    address: "Teşvikiye Mah., Fashion Ave. No. 4, Şişli",
    hours: "Mon–Sat 7:30–23:00 · Sun 8:00–22:00",
    phone: "+90 212 555 0176",
    mapUrl: "https://maps.google.com/?q=Cafe+Lazika+Nisantasi+placeholder",
    image: "/images/istanbul3.jpg",
  },
  {
    id: "moda",
    name: "Cafe Lazika Moda",
    city: "Istanbul",
    address: "Moda Caddesi 62, Kadıköy",
    hours: "Daily 7:00–22:30",
    phone: "+90 216 555 0133",
    mapUrl: "https://maps.google.com/?q=Cafe+Lazika+Moda+placeholder",
    image: "/images/istanbul5.jpg",
  },
  {
    id: "besiktas",
    name: "Cafe Lazika Beşiktaş",
    city: "Istanbul",
    address: "Sinanpaşa Mah., Barbaros Boulevard 88",
    hours: "Daily 6:30–21:30",
    phone: "+90 212 555 0155",
    mapUrl: "https://maps.google.com/?q=Cafe+Lazika+Besiktas+placeholder",
    image: "/images/istanbul6.jpg",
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
    title: "Interior calm",
    description:
      "Warm plaster tones, soft brass, and daylight that moves with the day—spaces designed to feel quietly luxurious.",
    image: "/images/istanbul2.jpg",
    alt: "Cafe interior with warm lighting and seating",
  },
  {
    title: "Barista craft",
    description:
      "Dial-in rituals, transparent sourcing notes on bar, and every drink served with intention.",
    image: "/images/istanbul4.jpg",
    alt: "Barista preparing coffee at the bar",
  },
  {
    title: "Seating & slow hours",
    description:
      "Banquettes for pairs, communal tables for groups, and corners for reading between meetings.",
    image: "/images/rize3.avif",
    alt: "Comfortable cafe seating area",
  },
  {
    title: "Takeaway, refined",
    description:
      "Ceramic-for-here, compostable-to-go, and packaging that feels as considered as the drink inside.",
    image: "/images/rize5.avif",
    alt: "Takeaway coffee at counter",
  },
  {
    title: "Community moments",
    description:
      "Cuppings, guest chefs, and open-mic nights that turn regulars into neighbors.",
    image: "/images/rize7.avif",
    alt: "Guests enjoying an event at the cafe",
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
  name: "Cafe Lazika Headquarters",
  addressLines: ["Maslak Mahallesi, Business Plaza No. 7", "34485 Sarıyer, Istanbul, Türkiye"],
  phoneDisplay: "+90 212 555 0100",
  phoneHref: "tel:+902125550100",
  email: "hello@cafelazika.com",
} as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
] as const;

export const instagramGridImages = [
  { src: "/images/rize2.avif", alt: "Latte art at Cafe Lazika" },
  { src: "/images/istanbul7.jpg", alt: "Guests at a communal table" },
  { src: "/images/rize4.avif", alt: "Pastry selection" },
  { src: "/images/istanbul1.jpg", alt: "Exterior signage" },
  { src: "/images/rize6.avif", alt: "Cold brew service" },
  { src: "/images/istanbul3.jpg", alt: "Morning light in the cafe" },
] as const;
