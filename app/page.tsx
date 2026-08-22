import type { Metadata } from "next";
import { BarrelSite } from "./BarrelSite";

export const metadata: Metadata = {
  title: "Barrel - Settling the payments your bank or app can't.",
  description: "Payments too slow, too small, or headed somewhere uncommon - sending or receiving. Barrel settles the ones that stall or bounce, straight to the destination, with proof.",
  openGraph: {
    title: "Barrel - Settling the payments your bank or app can't.",
    description: "Payments too slow, too small, or headed somewhere uncommon - sending or receiving. Barrel settles the ones that stall or bounce, straight to the destination, with proof.",
    images: [{ url: "https://www.gobarrel.co/barrel-payments-og.png", width: 1200, height: 630, alt: "Barrel - settling the payments your bank or app can't" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barrel - Settling the payments your bank or app can't.",
    description: "Payments too slow, too small, or headed somewhere uncommon - sending or receiving. Barrel settles the ones that stall or bounce, straight to the destination, with proof.",
    images: [{ url: "https://www.gobarrel.co/barrel-payments-og.png", width: 1200, height: 630, alt: "Barrel - settling the payments your bank or app can't" }],
  },
};

export default function Home() {
  return <BarrelSite />;
}
