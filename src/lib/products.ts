
export type Product = {
  id: number;
  name: {
    en: string;
    nl: string;
  };
  category: {
    en: string;
    nl: string;
  };
  price: number;
  image: string;
  description: {
    en: string;
    nl: string;
  };
};

export const products: Product[] = [
  {
    id: 1,
    name: { en: "Premium Wireless Headphones", nl: "Premium draadloze koptelefoon" },
    category: { en: "Electronics", nl: "Elektronica" },
    price: 89.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    description: { en: "Immersive sound and premium comfort.", nl: "Meeslepend geluid en premium comfort." },
  },
  {
    id: 2,
    name: { en: "Minimalist Everyday Watch", nl: "Minimalistisch horloge" },
    category: { en: "Accessories", nl: "Accessoires" },
    price: 119.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
    description: { en: "A timeless design for every occasion.", nl: "Een tijdloos ontwerp voor elke gelegenheid." },
  },
  {
    id: 3,
    name: { en: "Modern Leather Sneakers", nl: "Moderne leren sneakers" },
    category: { en: "Fashion", nl: "Mode" },
    price: 74.95,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    description: { en: "Everyday style meets lasting comfort.", nl: "Dagelijkse stijl en langdurig comfort." },
  },
  {
    id: 4,
    name: { en: "Luxury Skincare Set", nl: "Luxe huidverzorgingsset" },
    category: { en: "Beauty", nl: "Beauty" },
    price: 49.99,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900",
    description: { en: "A simple routine for everyday care.", nl: "Een eenvoudige routine voor dagelijkse verzorging." },
  },
  {
    id: 5,
    name: { en: "Designer Sunglasses", nl: "Designer zonnebril" },
    category: { en: "Accessories", nl: "Accessoires" },
    price: 59.99,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
    description: { en: "A clean look with a modern edge.", nl: "Een strakke uitstraling met een moderne twist." },
  },
  {
    id: 6,
    name: { en: "Smart Fitness Watch", nl: "Slim sporthorloge" },
    category: { en: "Electronics", nl: "Elektronica" },
    price: 99.99,
    image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=900",
    description: { en: "Keep track of your everyday activity.", nl: "Houd je dagelijkse activiteiten bij." },
  },
  {
    id: 7,
    name: { en: "Premium Travel Backpack", nl: "Premium reisrugzak" },
    category: { en: "Fashion", nl: "Mode" },
    price: 69.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
    description: { en: "Practical storage with a sleek design.", nl: "Praktische opbergruimte met een strak ontwerp." },
  },
  {
    id: 8,
    name: { en: "Modern Table Lamp", nl: "Moderne tafellamp" },
    category: { en: "Home", nl: "Wonen" },
    price: 44.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    description: { en: "Bring a warm atmosphere to your space.", nl: "Breng een warme sfeer in je interieur." },
  },
  {
    id: 9,
    name: { en: "Portable Bluetooth Speaker", nl: "Draagbare bluetoothspeaker" },
    category: { en: "Electronics", nl: "Elektronica" },
    price: 54.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900",
    description: { en: "Powerful sound in a compact design.", nl: "Krachtig geluid in een compact formaat." },
  },
  {
    id: 10,
    name: { en: "Premium Everyday Bag", nl: "Premium dagelijkse tas" },
    category: { en: "Accessories", nl: "Accessoires" },
    price: 79.99,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
    description: { en: "A versatile accessory for daily use.", nl: "Een veelzijdige accessoire voor elke dag." },
  },
];
