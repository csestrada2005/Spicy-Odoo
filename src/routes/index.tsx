import { createFileRoute } from "@tanstack/react-router";
import { ASSETS } from "@/config/assets";

import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Bestsellers } from "@/components/sections/Bestsellers";
import { InstagramFeed } from "@/components/sections/InstagramFeed";
import { NeonBanner } from "@/components/sections/NeonBanner";

import { Footer } from "@/components/sections/Footer";
import { NavBar } from "@/components/sections/NavBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "S-π-C Spicy — Dulces Enchilados Mexicanos" },
      {
        name: "description",
        content:
          "Dulces enchilados intensos y adictivos. Cargados de chile, chamoy y sabor auténtico. Hechos a mano en México.",
      },
      { property: "og:title", content: "S-π-C Spicy — Dulces Enchilados Mexicanos" },
      {
        property: "og:description",
        content: "Dulces enchilados intensos y adictivos. Cargados de chile, chamoy y sabor auténtico. Hechos a mano en México.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://s-pi-c.com/" },
    ],
    links: [
      { rel: "canonical", href: "https://s-pi-c.com/" },
      { rel: "preload", as: "image", href: ASSETS.logoNeon, fetchpriority: "high" },
    ],


  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-negro text-white">
      <NavBar />
      <Hero />
      <Marquee />
      <Bestsellers />
      <NeonBanner />
      <InstagramFeed />
      <Footer />
    </main>
  );
}
