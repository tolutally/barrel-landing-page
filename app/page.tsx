import type { Metadata } from "next";
import { BarrelSite } from "./BarrelSite";

export const metadata: Metadata = {
  title: "Barrel — Money beyond borders",
  description:
    "Global accounts, payments, and programmable money infrastructure for modern businesses.",
};

export default function Home() {
  return <BarrelSite />;
}
