export type ProductType = "preloved" | "own-brand" | "affiliate";
export type Condition = "like-new" | "gently-used" | "well-loved";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  tags: string[];
  productType: ProductType;
  condition?: Condition;
  stockCount: number;
  affiliateUrl?: string;
  curatorNote: string;
  description: string;
  benefits: string[];
  styledFor: string[];
  variants: { label: string; options: string[] }[];
  inStock: boolean;
}

export interface Influencer {
  username: string;
  name: string;
  tagline: string;
  bio: string;
  avatar: string;
  cover: string;
  followers: number;
  products: number;
  totalSales: number;
  verified: boolean;
  story: string;
  socials: { instagram?: string; tiktok?: string; youtube?: string };
  instagramPhotos: string[];
  reels?: { thumb: string; video: string; title: string }[];
}



/* helpers */
export function productTypeBadge(type: ProductType) {
  switch (type) {
    case "preloved":
      return { label: "Preloved", bg: "bg-emerald-500", text: "text-white", border: "border-emerald-400", soft: "bg-emerald-50 text-emerald-700 border-emerald-200" };
    case "own-brand":
      return { label: "Her Brand", bg: "bg-rose-500", text: "text-white", border: "border-rose-400", soft: "bg-rose-50 text-rose-700 border-rose-200" };
    case "affiliate":
      return { label: "Partner Pick", bg: "bg-violet-500", text: "text-white", border: "border-violet-400", soft: "bg-violet-50 text-violet-700 border-violet-200" };
  }
}

export function conditionLabel(c: Condition) {
  switch (c) {
    case "like-new": return "Like New";
    case "gently-used": return "Gently Used";
    case "well-loved": return "Well Loved";
  }
}

export function formatPrice(value: number): string {
  return "RM " + value.toFixed(2);
}

/* influencer data */
export const influencers: Influencer[] = [
  {
    username: "amanina_zakaria",
    name: "Amanina Zakaria",
    tagline: "Modest Fashion \u00b7 OOTD \u00b7 Curated Style",
    bio: "Digital creator \u00b7 MY \u00b7 Full time designer. Sharing OOTD, modest fashion, and curated style finds.",
    avatar: "/img/avatar.jpg",
    cover: "/img/ig2.jpg",
    followers: 74400,
    products: 15,
    totalSales: 3200,
    verified: true,
    story:
      "My style journey started with modest fashion and grew into a love for curating pieces that make every woman feel confident. I share outfits for dinner dates, caf\u00e9 hangs, and everyday glow-ups \u2014 real clothes for real moments.",
    socials: { instagram: "amanina_zakaria", tiktok: "amanina_zakaria" },
    instagramPhotos: [
      "/img/ig1.jpg",
      "/img/ig2.jpg",
      "/img/ig3.jpg",
      "/img/ig4.jpg",
      "/img/ig5.jpg",
      "/img/ig6.jpg",
    ],
    reels: [
      { thumb: "/img/reel1.jpg", video: "/img/reel1.mp4", title: "Silk Dinner Blouse" },
      { thumb: "/img/reel2.jpg", video: "/img/reel2.mp4", title: "Satin Midi Skirt" },
      { thumb: "/img/reel3.jpg", video: "/img/reel3.mp4", title: "Minimal Knit Top" },
    ],
  },
  {
    username: "lunainlinen",
    name: "Luna Mahira",
    tagline: "Caf\u00e9 Layers \u00b7 Pastel Basics \u00b7 Slow Fashion",
    bio: "Soft dressing for soft days. Capsule wardrobes, sustainable fibres, and pieces that age beautifully.",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop&crop=face",
    cover: "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=1400&h=500&fit=crop",
    followers: 38200,
    products: 12,
    totalSales: 1800,
    verified: true,
    story:
      "I fell in love with slow fashion after burning out on trends. Now I only buy what I will wear for years. Every piece in my shop has been chosen with that mindset.",
    socials: { instagram: "lunainlinen", tiktok: "lunainlinen" },
    instagramPhotos: [
      "https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/2272997/pexels-photo-2272997.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/1035685/pexels-photo-1035685.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    ],
  },
  {
    username: "safascarves",
    name: "Safa Kirei",
    tagline: "Scarves \u00b7 Skirts \u00b7 Feminine Staples",
    bio: "Headwrap artist and modest fashion lover. I curate scarves that make you feel put-together in seconds.",
    avatar: "/img/look_extra2.jpg",
    cover: "https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=1400&h=500&fit=crop",
    followers: 52000,
    products: 10,
    totalSales: 2100,
    verified: false,
    story:
      "Growing up I watched my mother tie the most beautiful headwraps every morning. That ritual became my passion. Everything in my shop celebrates that art of dressing with intention.",
    socials: { instagram: "safascarves", tiktok: "safakirei" },
    instagramPhotos: [
      "https://images.pexels.com/photos/6311646/pexels-photo-6311646.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/3756166/pexels-photo-3756166.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/3755824/pexels-photo-3755824.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      "https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    ],
  },
];

/* products â€” Amanina Zakaria's catalog */
export const products: Product[] = [
  /* Abayas */
  {
    id: "p1",
    slug: "classic-black-abaya",
    name: "Classic Black Abaya",
    brand: "Amanina Collection",
    price: 119,
    image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "/img/reel1.jpg",
    ],
    category: "Abaya",
    tags: ["abaya", "black", "modest", "formal"],
    productType: "affiliate",
    stockCount: 50,
    curatorNote: "My trusted go-to abaya \u2014 structured enough for formal settings, relaxed enough for daily wear.",
    description: "A timeless fluid abaya with an open-front silhouette for modest, polished dressing every day.",
    benefits: ["Open-Front Silhouette", "Fluid Fabric", "Modest Coverage", "Versatile Styling", "All-Day Comfort"],
    styledFor: ["Formal", "Daily Wear", "Office", "Events"],
    variants: [{ label: "Size", options: ["S", "M", "L", "XL"] }],
    inStock: true,
  },
  {
    id: "p2",
    slug: "embroidered-abaya",
    name: "Embroidered Abaya",
    brand: "Amanina Collection",
    price: 119,
    originalPrice: 159,
    image: "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Abaya",
    tags: ["abaya", "embroidered", "raya", "festive"],
    productType: "own-brand",
    stockCount: 30,
    curatorNote: "One of the most-shared pieces from my Raya series \u2014 the embroidery adds exactly the right elegance.",
    description: "Delicate gold sleeve embroidery on a flowing silhouette for festive and formal occasions.",
    benefits: ["Gold Sleeve Embroidery", "Flowing Silhouette", "Festive Ready", "Premium Fabric", "Gift Worthy"],
    styledFor: ["Raya", "Formal", "Festive", "Events"],
    variants: [{ label: "Size", options: ["S", "M", "L", "XL"] }],
    inStock: true,
  },
  {
    id: "p3",
    slug: "pastel-abaya-set",
    name: "Pastel Abaya Set",
    brand: "Amanina Collection",
    price: 109,
    originalPrice: 139,
    image: "https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/3755824/pexels-photo-3755824.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Abaya",
    tags: ["abaya", "pastel", "set", "casual"],
    productType: "affiliate",
    stockCount: 40,
    curatorNote: "Pastel shades that feel fresh and feminine \u2014 the set that topped my spring lookbook.",
    description: "Soft muted-tone coordinated abaya set, perfect for caf\u00e9 dates and family gatherings.",
    benefits: ["Coordinated Set", "Muted Pastel Tones", "Caf\u00e9-Ready", "Soft Drape", "Easy Pairing"],
    styledFor: ["Casual", "Brunch", "Family Gatherings", "Weekend"],
    variants: [{ label: "Size", options: ["S", "M", "L", "XL"] }],
    inStock: true,
  },
  {
    id: "p4",
    slug: "raya-kurung-abaya",
    name: "Raya Kurung Abaya",
    brand: "Amanina Collection",
    price: 149,
    image: "https://images.pexels.com/photos/3755824/pexels-photo-3755824.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/3755824/pexels-photo-3755824.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Abaya",
    tags: ["abaya", "raya", "kurung", "limited"],
    productType: "own-brand",
    stockCount: 15,
    curatorNote: "From my 2026 Raya Edit \u2014 the style I wore to family open houses this season.",
    description: "A modern kurung abaya silhouette with traditional craftsmanship for the festive season.",
    benefits: ["Modern Kurung Cut", "Traditional Craft", "Raya Edition", "Premium Finish", "Limited Run"],
    styledFor: ["Raya", "Festive", "Formal", "Family Events"],
    variants: [{ label: "Size", options: ["S", "M", "L", "XL"] }],
    inStock: true,
  },
  /* Skirts */
  {
    id: "p5",
    slug: "satin-midi-skirt",
    name: "Satin Midi Skirt",
    brand: "Atelier Soft",
    price: 89,
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "/img/reel2.jpg",
    ],
    category: "Skirt",
    tags: ["satin", "midi", "dinner", "feminine"],
    productType: "affiliate",
    stockCount: 60,
    curatorNote: "A saved favourite from my dinner-date reel, designed for a polished soft-glam silhouette.",
    description: "Feminine satin skirt with a fluid drape for dinner looks and elevated everyday styling.",
    benefits: ["Satin Fabric", "Fluid Drape", "Midi Length", "Elasticated Waist", "Evening Ready"],
    styledFor: ["Dinner Date", "Formal", "Smart Casual", "Night Out"],
    variants: [
      { label: "Colour", options: ["Blush Pink", "Champagne", "Midnight Black"] },
      { label: "Size", options: ["S", "M", "L", "XL"] },
    ],
    inStock: true,
  },
  {
    id: "p6",
    slug: "pleated-midi-skirt",
    name: "Pleated Midi Skirt",
    brand: "Atelier Soft",
    price: 59,
    originalPrice: 79,
    image: "https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Skirt",
    tags: ["pleated", "midi", "neutral", "brunch"],
    productType: "affiliate",
    stockCount: 80,
    curatorNote: "One of the most-saved pieces on my profile because it is simple and easy to style.",
    description: "A soft neutral pleated skirt that moves beautifully from brunch to dinner.",
    benefits: ["Pleated Detail", "Elastic Waist", "Travel Friendly", "Neutral Tones", "Easy Styling"],
    styledFor: ["Brunch", "Smart Casual", "Everyday", "Travel"],
    variants: [
      { label: "Colour", options: ["Sand", "Dusty Rose", "Sage"] },
      { label: "Size", options: ["S", "M", "L", "XL"] },
    ],
    inStock: true,
  },
  {
    id: "p7",
    slug: "flowy-maxi-skirt",
    name: "Flowy Maxi Skirt",
    brand: "Atelier Soft",
    price: 95,
    image: "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Skirt",
    tags: ["maxi", "flowy", "modest", "graceful"],
    productType: "affiliate",
    stockCount: 45,
    curatorNote: "From my soft-dressing series \u2014 a skirt that drapes effortlessly and photographs beautifully.",
    description: "Lightweight full-length maxi skirt with a graceful silhouette for modest everyday dressing.",
    benefits: ["Full Length", "Lightweight Fabric", "Graceful Silhouette", "Modest Coverage", "Breathable"],
    styledFor: ["Everyday", "Modest Style", "Weekend", "Travel"],
    variants: [
      { label: "Colour", options: ["Ivory", "Olive", "Charcoal"] },
      { label: "Size", options: ["S", "M", "L", "XL"] },
    ],
    inStock: true,
  },
  /* Scarves */
  {
    id: "p8",
    slug: "printed-hijab-scarf",
    name: "Printed Hijab Scarf",
    brand: "Amanina Collection",
    price: 45,
    image: "https://images.pexels.com/photos/3756166/pexels-photo-3756166.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/3756166/pexels-photo-3756166.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "/img/reel3.jpg",
    ],
    category: "Scarf",
    tags: ["hijab", "printed", "scarf", "preloved"],
    productType: "preloved",
    condition: "gently-used",
    stockCount: 1,
    curatorNote: "A closet favourite from my personal collection, now shared with my followers.",
    description: "Soft printed scarf with an easy drape and neutral tones for modest, feminine styling.",
    benefits: ["Easy Drape", "Neutral Print", "Soft Fabric", "Multi-Way Styling", "Breathable"],
    styledFor: ["Modest Style", "Everyday", "Casual", "Office"],
    variants: [],
    inStock: true,
  },
  {
    id: "p9",
    slug: "silk-shawl-scarf",
    name: "Silk Shawl Scarf",
    brand: "Hush & Wrap",
    price: 49,
    originalPrice: 59,
    image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/3756166/pexels-photo-3756166.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Scarf",
    tags: ["silk", "shawl", "earth-tones", "layering"],
    productType: "affiliate",
    stockCount: 100,
    curatorNote: "Spotted in my hijab how-to reel \u2014 the drape stays in place all day and photographs beautifully.",
    description: "Luxuriously smooth silk-blend shawl in muted earth tones for effortless layering.",
    benefits: ["Silk Blend", "Muted Earth Tones", "All-Day Hold", "Lightweight", "Gift Ready"],
    styledFor: ["All Outfits", "Modest Style", "Smart Casual", "Formal"],
    variants: [{ label: "Colour", options: ["Dusty Rose", "Taupe", "Sage"] }],
    inStock: true,
  },
  {
    id: "p10",
    slug: "daily-instant-hijab",
    name: "Daily Instant Hijab",
    brand: "Amanina Collection",
    price: 39,
    image: "https://images.pexels.com/photos/6311646/pexels-photo-6311646.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/6311646/pexels-photo-6311646.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/3756166/pexels-photo-3756166.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Scarf",
    tags: ["hijab", "instant", "jersey", "daily"],
    productType: "own-brand",
    stockCount: 200,
    curatorNote: "The most-bought piece in my shop \u2014 no pinning required, stretches to fit all head sizes.",
    description: "Soft jersey instant hijab that fits comfortably and keeps its shape throughout the day.",
    benefits: ["No Pinning", "Jersey Stretch", "All-Day Shape", "One Size Fits All", "Machine Washable"],
    styledFor: ["Daily Wear", "Casual", "Office", "Travel"],
    variants: [{ label: "Colour", options: ["Black", "Dusty Mauve", "Cream", "Olive"] }],
    inStock: true,
  },
  /* Tops */
  {
    id: "p11",
    slug: "dinner-date-blouse",
    name: "Dinner Date Blouse",
    brand: "Amanina Collection",
    price: 79,
    image: "https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "/img/look_extra1.jpg",
    ],
    category: "Top",
    tags: ["blouse", "silky", "dinner", "feminine"],
    productType: "own-brand",
    stockCount: 35,
    curatorNote: "My go-to top when I want a feminine look that still feels light and effortless.",
    description: "A silky blouse with a soft structure that instantly lifts skirts or tailored pants.",
    benefits: ["Silky Fabric", "Soft Structure", "Versatile Pairing", "Feminine Cut", "Machine Washable"],
    styledFor: ["Dinner Date", "Smart Casual", "Office", "Night Out"],
    variants: [
      { label: "Colour", options: ["Ivory", "Blush Pink", "Black"] },
      { label: "Size", options: ["S", "M", "L", "XL"] },
    ],
    inStock: true,
  },
  {
    id: "p12",
    slug: "cafe-knit-top",
    name: "Caf\u00e9 Knit Top",
    brand: "Studio Lune",
    price: 55,
    originalPrice: 69,
    image: "https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "/img/look_extra2.jpg",
    ],
    category: "Top",
    tags: ["knit", "cafe", "casual", "relaxed"],
    productType: "affiliate",
    stockCount: 90,
    curatorNote: "Popular in my casual caf\u00e9 reel because it feels clean, soft, and easy to pair.",
    description: "Lightweight knit texture with a relaxed fit for slow caf\u00e9 mornings and casual dates.",
    benefits: ["Lightweight Knit", "Relaxed Fit", "Breathable", "Easy Pairing", "Soft Hand-Feel"],
    styledFor: ["Casual", "Brunch", "Weekend", "Everyday"],
    variants: [
      { label: "Colour", options: ["Oat", "Pale Blue", "Terracotta"] },
      { label: "Size", options: ["S", "M", "L", "XL"] },
    ],
    inStock: true,
  },
  {
    id: "p13",
    slug: "linen-ruffle-blouse",
    name: "Linen Ruffle Blouse",
    brand: "Studio Lune",
    price: 69,
    image: "https://images.pexels.com/photos/2272997/pexels-photo-2272997.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/2272997/pexels-photo-2272997.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Top",
    tags: ["linen", "ruffle", "airy", "summer"],
    productType: "affiliate",
    stockCount: 55,
    curatorNote: "A new addition to my summer wardrobe \u2014 pairs beautifully with any midi skirt or wide pants.",
    description: "Relaxed linen blouse with soft ruffle detailing on collar and cuffs for an airy feminine feel.",
    benefits: ["100% Linen", "Ruffle Detail", "Airy Fit", "Summer Ready", "Ethically Made"],
    styledFor: ["Summer", "Casual", "Brunch", "Weekend"],
    variants: [
      { label: "Colour", options: ["White", "Soft Peach"] },
      { label: "Size", options: ["S", "M", "L", "XL"] },
    ],
    inStock: true,
  },
  /* Bottoms */
  {
    id: "p14",
    slug: "linen-wide-pants",
    name: "Linen Wide Pants",
    brand: "Studio Lune",
    price: 79,
    image: "https://images.pexels.com/photos/1035685/pexels-photo-1035685.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/1035685/pexels-photo-1035685.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Bottom",
    tags: ["linen", "wide-leg", "breathable", "modest"],
    productType: "affiliate",
    stockCount: 70,
    curatorNote: "Chosen for women who want a soft and modest base item that works with almost every top.",
    description: "Breathable wide-leg pants for a graceful silhouette and all-day comfort.",
    benefits: ["Wide-Leg Cut", "Breathable Linen", "High Waist", "Side Pockets", "All-Day Comfort"],
    styledFor: ["Everyday", "Office", "Smart Casual", "Modest Style"],
    variants: [
      { label: "Colour", options: ["Sand", "White", "Charcoal"] },
      { label: "Size", options: ["S", "M", "L", "XL"] },
    ],
    inStock: true,
  },
  {
    id: "p15",
    slug: "tailored-trousers",
    name: "Tailored Trousers",
    brand: "Studio Lune",
    price: 75,
    originalPrice: 89,
    image: "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop",
    images: [
      "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
      "https://images.pexels.com/photos/1035685/pexels-photo-1035685.jpeg?auto=compress&cs=tinysrgb&w=700&h=800&fit=crop",
    ],
    category: "Bottom",
    tags: ["tailored", "trousers", "high-waist", "smart"],
    productType: "affiliate",
    stockCount: 50,
    curatorNote: "A versatile wardrobe staple that I style effortlessly in my office and event looks.",
    description: "Structured high-waist trousers with a clean silhouette for smart-casual or formal dressing.",
    benefits: ["High Waist", "Structured Cut", "Ponte Fabric", "Side Pockets", "All-Day Shape"],
    styledFor: ["Office", "Smart Casual", "Formal", "Power Dressing"],
    variants: [
      { label: "Colour", options: ["Black", "Warm Camel", "Navy"] },
      { label: "Size", options: ["S", "M", "L", "XL"] },
    ],
    inStock: true,
  },
];

