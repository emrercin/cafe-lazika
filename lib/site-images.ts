/** Paths under `public/images` (filenames match disk). */
export const logoPath = "/images/new-logo.png" as const;

/** Shopify collection base — handles scraped from https://lazika.com.tr/collections */
const COLLECTION = (handle: string) =>
  `https://lazika.com.tr/collections/${handle}` as const;

export const rizeCarouselImages = [
  { src: "/images/rize1.avif" },
  { src: "/images/rize2.avif" },
  { src: "/images/rize3.avif" },
  { src: "/images/rize4.avif" },
  { src: "/images/rize5.avif" },
  { src: "/images/rize6.avif" },
  { src: "/images/rize7.avif" },
  { src: "/images/rize8.avif" },
] as const;

export const istanbulCarouselImages = [
  { src: "/images/istanbul1.jpg" },
  { src: "/images/istanbul2.jpg" },
  { src: "/images/istanbul3.jpg" },
  { src: "/images/istanbul4.jpg" },
  { src: "/images/istanbul5.jpg" },
  { src: "/images/istanbul6.jpg" },
  { src: "/images/istanbul7.jpg" },
] as const;

export const productCollectionItems = [
  {
    src: "/images/aksesuar.webp",
    titleTr: "Aksesuar",
    titleEn: "Accessories",
    collectionHref: COLLECTION("aksesuar"),
  },
  {
    src: "/images/bitki-caylari.webp",
    titleTr: "Bitki çayları",
    titleEn: "Herbal teas",
    collectionHref: COLLECTION("bitki-caylari"),
  },
  {
    src: "/images/cay-setleri.webp",
    titleTr: "Çay setleri",
    titleEn: "Tea sets",
    collectionHref: COLLECTION("cay-setleri"),
  },
  {
    src: "/images/cayin-yaninda.webp",
    titleTr: "Çayın yanında",
    titleEn: "Tea accompaniments",
    collectionHref: COLLECTION("cayin-yaninda"),
  },
  {
    src: "/images/dermo-lazika.webp",
    titleTr: "Dermo Lazika",
    titleEn: "Dermo Lazika",
    collectionHref: COLLECTION("dermo-lazika"),
  },
  {
    src: "/images/hediyelik-caylar.webp",
    titleTr: "Hediyelik çaylar",
    titleEn: "Gift teas",
    collectionHref: COLLECTION("hediyelik-caylar"),
  },
  {
    src: "/images/hisli-harman.webp",
    titleTr: "Hisli harman",
    titleEn: "Hisli blend",
    collectionHref: COLLECTION("hisli-harman"),
  },
  {
    src: "/images/kadin-caylari.webp",
    titleTr: "Kadın çayları",
    titleEn: "Women's teas",
    collectionHref: COLLECTION("kadin-caylari"),
  },
  {
    src: "/images/meyve-caylari.webp",
    titleTr: "Meyve çayları",
    titleEn: "Fruit teas",
    collectionHref: COLLECTION("meyve-caylari"),
  },
  {
    src: "/images/siyah-caylar.webp",
    titleTr: "Siyah çaylar",
    titleEn: "Black teas",
    collectionHref: COLLECTION("siyah-caylar"),
  },
  /** Mağazada “Soğuk çaylar” koleksiyonu (soğuk demleme ürünleri) */
  {
    src: "/images/soguk-demleme-caylar.webp",
    titleTr: "Soğuk demleme çaylar",
    titleEn: "Cold brew teas",
    collectionHref: COLLECTION("soguk-caylar"),
  },
  {
    src: "/images/super-yesil-caylar.webp",
    titleTr: "Süper yeşil çaylar",
    titleEn: "Super green teas",
    collectionHref: COLLECTION("super-yesil-caylar-1"),
  },
  {
    src: "/images/yesil-cay-harmanlari.jpg",
    titleTr: "Yeşil çay harmanları",
    titleEn: "Green tea blends",
    collectionHref: COLLECTION("yesil-cay-harmani-1"),
  },
  {
    src: "/images/yesil-caylar.webp",
    titleTr: "Yeşil çaylar",
    titleEn: "Green teas",
    collectionHref: COLLECTION("yesil-caylar"),
  },
] as const;
