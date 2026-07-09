/**
 * ─────────────────────────────────────────────────────────────
 *  TW2IST — SITE CONTENT
 *  Everything editable lives in this one file.
 *  Change text, prices, links, hours or image paths here —
 *  the layout updates automatically. No design knowledge needed.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "TW2IST",
  descriptor: "Coffee & Morsel",
  tagline: "Flavors Beyond Basic",
  subline: "Crafted with intention. Shared with heart.",
  city: "Salalah, Oman",

  // ── Contact & social ──────────────────────────────────────
  instagramHandle: "@2wist.om",
  instagramUrl: "https://instagram.com/2wist.om",
  whatsappNumber: "+968 77387769",
  whatsappUrl: "https://wa.me/96877387769",
  phone: "+96877387769",
  email: "hello@2wist.om",
  mapsUrl:
    "https://maps.google.com?q=2wist%20-%20Cafe%20%26%20Morsel,%20Opposite%20Plaza%20Hotel,%20Salalah&ftid=0x3dd16115f7671d5b:0x7a5e6a3b940acb3a&entry=gps&shh=CAE&lucs=,94297699,94231188,94280568,47071704,94218641,94282134,100813464,94286869,100813014,100822504&g_st=ic",
  address: "Opposite Plaza Hotel, Salalah, Oman",

  // ── Opening hours ─────────────────────────────────────────
  hours: { days: "Every Day", time: "4:00 PM – 12:30 AM" },

  // ── Hero video ────────────────────────────────────────────
  // Drop your video into /public/videos/hero.mp4 — nothing else to change.
  heroVideo: "/videos/hero.mp4",
  heroPoster: "/images/storefront.jpg",

  currency: "OMR",
};

// ── Menu ─────────────────────────────────────────────────────
export type MenuItem = { name: string; price: number; note?: string };
export type MenuCategory = {
  id: string;
  title: string;
  mood: string; // one-line editorial description
  image: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "summer",
    title: "Limited Summer Sips",
    mood: "Fleeting, sun-soaked, gone by season's end.",
    image: "/images/drinks-trio.jpg",
    items: [
      { name: "Sunrise Fluff", price: 1.4 },
      { name: "Pina Colada Cloud", price: 1.5 },
      { name: "Cloud Americano", price: 1.4 },
    ],
  },
  {
    id: "matcha",
    title: "Matcha Mania",
    mood: "Stone-ground green, whisked slow.",
    image: "/images/matcha.jpg",
    items: [
      { name: "Classic Matcha Fluff", price: 1.5 },
      { name: "Dragon Matcha", price: 1.7 },
      { name: "Mango Passion Matcha", price: 1.7 },
    ],
  },
  {
    id: "thai",
    title: "Thai Ice Teas",
    mood: "Amber, cold and quietly sweet.",
    image: "/images/thai-tea-can.jpg",
    items: [
      { name: "Sunset Ice Tea", price: 1.4 },
      { name: "Strawberry Ice Tea", price: 1.4 },
      { name: "Peach Ice Tea", price: 1.4 },
    ],
  },
  {
    id: "cold-coffee",
    title: "Coffee — Cold",
    mood: "Slow-poured over clear ice.",
    image: "/images/cold-brew-pour.jpg",
    items: [
      { name: "Ice Spanish Latte", price: 1.4 },
      { name: "Ice Cafe Latte", price: 1.3 },
      { name: "Ice Mocha Dark", price: 1.4 },
      { name: "Ice Americano", price: 1.1 },
      { name: "Ice Shaken Dark Mocha", price: 1.5 },
      { name: "V60 Cold", price: 1.6 },
      { name: "Signature Americano", price: 1.5 },
    ],
  },
  {
    id: "hot-coffee",
    title: "Coffee — Hot",
    mood: "Steam, crema and quiet mornings after dark.",
    image: "/images/signature-americano.jpg",
    items: [
      { name: "Hot Cafe Latte", price: 1.2 },
      { name: "Hot Cappuccino", price: 1.2 },
      { name: "Hot Spanish Latte", price: 1.3 },
      { name: "Hot Americano", price: 1.0 },
      { name: "V60 Hot", price: 1.5 },
      { name: "Hot Dark Mocha", price: 1.3 },
    ],
  },
  {
    id: "frappe",
    title: "Signature Frappe",
    mood: "Blended thick. Unapologetically indulgent.",
    image: "/images/cup-close.jpg",
    items: [
      { name: "Dragon Rush Frappe", price: 1.9 },
      { name: "Coffee Caramel Frappe", price: 1.8 },
    ],
  },
  {
    id: "mojito",
    title: "Tropical Mojito",
    mood: "Mint, fizz and the Salalah breeze.",
    image: "/images/lifestyle-street.jpg",
    items: [
      { name: "Berry Rush Mojito", price: 1.3 },
      { name: "Sunset Mojito", price: 1.3 },
      { name: "CocoFizz Mojito", price: 1.3 },
    ],
  },
  {
    id: "cake",
    title: "Cake in a Can",
    mood: "Layered by hand. Opened with a pop.",
    image: "/images/cake-in-a-can.jpg",
    items: [
      { name: "Chocolate Matilda Cake", price: 2.0 },
      { name: "Mix Berry Cake", price: 1.8 },
      { name: "Mango Truffle Cake", price: 1.8 },
    ],
  },
];

// ── Gallery (masonry order matters — curated flow) ──────────
export const gallery = [
  { src: "/images/storefront.jpg", alt: "TW2IST storefront at dusk, Salalah", tall: true },
  { src: "/images/cake-in-a-can.jpg", alt: "Cake in a Can trio" },
  { src: "/images/interior-counter.jpg", alt: "The pink counter", tall: true },
  { src: "/images/cups-in-hand.jpg", alt: "Signature pink cups" },
  { src: "/images/matcha.jpg", alt: "Classic matcha fluff" },
  { src: "/images/interior-seating.jpg", alt: "Window seating", tall: true },
  { src: "/images/cold-brew-pour.jpg", alt: "Cold brew pour" },
  { src: "/images/lifestyle-street.jpg", alt: "Two mojitos, one afternoon" },
  { src: "/images/eid-box.jpg", alt: "Eid celebration box" },
  { src: "/images/cup-close.jpg", alt: "Coffee to go", tall: true },
  { src: "/images/cookies.jpg", alt: "Fresh-baked cookies" },
  { src: "/images/thai-tea-can.jpg", alt: "Thai ice tea", tall: true },
  { src: "/images/signature-americano.jpg", alt: "Signature americano" },
  { src: "/images/interior-shelf.jpg", alt: "The coffee shelf", tall: true },
  { src: "/images/drinks-trio.jpg", alt: "Summer sips" },
];

// ── Instagram — six curated posts ────────────────────────────
export const instagramPosts = [
  { src: "/images/cake-in-a-can.jpg", alt: "Cake in a Can" },
  { src: "/images/matcha.jpg", alt: "Matcha fluff" },
  { src: "/images/lifestyle-street.jpg", alt: "Summer in Salalah" },
  { src: "/images/cold-brew-pour.jpg", alt: "The pour" },
  { src: "/images/storefront.jpg", alt: "Our door is open" },
  { src: "/images/eid-box.jpg", alt: "Celebration box" },
];

// ── Our Story ────────────────────────────────────────────────
export const story = {
  headline: "Two Friends. One Dream.",
  founders: "Subuhi Khan & Waleed",
  image: "/images/founders.jpg",
  paragraphs: [
    "TW2IST was founded by two friends, Subuhi Khan and Waleed, who shared one dream: to create a café where exceptional coffee, thoughtful food, and meaningful conversations come together.",
    "In a city as beautiful as Salalah, they built TW2IST with creativity, passion, and attention to every detail.",
    "Every drink, dessert, and experience reflects their belief that ordinary moments deserve extraordinary care.",
    "Whether someone visits for coffee, work, conversation, or simply a quiet break, TW2IST hopes to become part of their story.",
  ],
  closing: "Good coffee brings people in. Genuine experiences bring them back.",
};
