
export type ProductCategory =
  | "Sneakers"
  | "Audio"
  | "Wearables"
  | "Gadgets";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: ProductCategory;
  image: string;
  accent: string;
  accentSoft: string;
  badge: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "velocity-x1",
    name: "Velocity X1",
    tagline: "Made for every move.",
    price: 129,
    category: "Sneakers",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&q=85",
    accent: "#FF684A",
    accentSoft: "#F7C8B8",
    badge: "BESTSELLER",
    description:
      "Meet the Velocity X1. Designed for everyday movement, these sneakers combine a bold silhouette with lightweight comfort. From city streets to weekend adventures, every step feels effortless.",
    specs: [
      "Lightweight breathable upper",
      "Cushioned responsive sole",
      "Durable rubber outsole",
      "Everyday lifestyle design",
    ],
  },
  {
    id: "sonic-pro",
    name: "Sonic Pro",
    tagline: "Hear every little detail.",
    price: 199,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=85",
    accent: "#C7F36B",
    accentSoft: "#DCE8C0",
    badge: "TOP RATED",
    description:
      "Escape into your own soundscape with Sonic Pro. Built for immersive listening, these premium headphones bring your music, podcasts and everyday audio to life.",
    specs: [
      "Premium over-ear design",
      "Immersive sound experience",
      "Soft cushioned ear cups",
      "Comfortable adjustable headband",
    ],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "Your world, at a glance.",
    price: 249,
    category: "Wearables",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&q=85",
    accent: "#8CB8FF",
    accentSoft: "#D5E3F7",
    badge: "NEW ARRIVAL",
    description:
      "A modern everyday watch with a clean design that fits every occasion. Orbit Watch brings timeless style and a contemporary feel together on your wrist.",
    specs: [
      "Minimal modern design",
      "Comfortable everyday strap",
      "Clear easy-to-read display",
      "Versatile everyday styling",
    ],
  },
  {
    id: "pixel-cube",
    name: "Pixel Cube",
    tagline: "Small object. Big energy.",
    price: 89,
    category: "Gadgets",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000&q=85",
    accent: "#B99BFF",
    accentSoft: "#E5D9FA",
    badge: "STAFF PICK",
    description:
      "Bring a little creativity to your everyday setup. Pixel Cube is designed around clean aesthetics and practical functionality, making it a perfect addition to your desk.",
    specs: [
      "Compact minimal design",
      "Modern aesthetic",
      "Desk-friendly footprint",
      "Made for everyday setups",
    ],
  },
  {
    id: "cloud-step",
    name: "Cloud Step",
    tagline: "Comfort that keeps up.",
    price: 149,
    category: "Sneakers",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&q=85&sat=-45",
    accent: "#FFB36B",
    accentSoft: "#F6E0C9",
    badge: "TRENDING",
    description:
      "Meet your new everyday essential. Cloud Step combines a comfortable feel with a versatile silhouette that works just as well on a relaxed day out as it does on a busy commute.",
    specs: [
      "Soft cushioned construction",
      "Breathable upper material",
      "Flexible everyday sole",
      "Versatile casual styling",
    ],
  },
  {
    id: "echo-mini",
    name: "Echo Mini",
    tagline: "Your soundtrack. Anywhere.",
    price: 79,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=1000&q=85",
    accent: "#FF8FA3",
    accentSoft: "#F8D9DF",
    badge: "COMPACT FAVOURITE",
    description:
      "Good sound doesn't need to take up space. Echo Mini is a compact audio companion designed to bring your favourite sounds into every corner of your day.",
    specs: [
      "Compact portable design",
      "Minimal modern finish",
      "Easy everyday placement",
      "Designed for personal spaces",
    ],
  },
  {
    id: "pulse-band",
    name: "Pulse Band",
    tagline: "Stay in your rhythm.",
    price: 119,
    category: "Wearables",
    image:
      "https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=1000&q=85",
    accent: "#70D8C1",
    accentSoft: "#D1F0E8",
    badge: "EVERYDAY TECH",
    description:
      "Keep your daily routine close with Pulse Band. Its lightweight design and sporty appearance make it a natural companion for active days and everyday wear.",
    specs: [
      "Lightweight wrist design",
      "Sport-inspired styling",
      "Comfortable adjustable band",
      "Made for daily wear",
    ],
  },
  {
    id: "nova-dock",
    name: "Nova Dock",
    tagline: "A cleaner kind of setup.",
    price: 59,
    category: "Gadgets",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000&q=85",
    accent: "#F4D36B",
    accentSoft: "#F5EBC7",
    badge: "DESK ESSENTIAL",
    description:
      "Give your workspace a refresh with Nova Dock. Thoughtfully styled for modern desks, it brings a cleaner and more organised look to your everyday setup.",
    specs: [
      "Minimal workspace aesthetic",
      "Compact desk-friendly design",
      "Modern clean finish",
      "Designed for everyday setups",
    ],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
