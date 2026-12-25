
import type { Metadata } from "next";
import HomePageClient from "./HomePageClient";

export const metadata: Metadata = {
  title: "ShipYard | Premium Everyday Essentials",
  description:
    "Discover thoughtfully curated sneakers, audio, wearables, and gadgets. Find your next favourite at ShipYard.",
  keywords: [
    "ShipYard",
    "sneakers",
    "audio",
    "wearables",
    "gadgets",
    "everyday essentials",
  ],
};

export default function HomePage() {
  return <HomePageClient />;
}
