"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Hero } from "@/sections/Hero";
import { CategoriesSection } from "@/sections/CategoriesSection";
import { CatalogSection } from "@/sections/CatalogSection";
import { AboutSection } from "@/sections/AboutSection";
import { CtaSection } from "@/sections/CtaSection";
import { PRODUCTS } from "@/data/products";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import type { CategoryId } from "@/types/catalog";

export function LandingPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">(
    "all"
  );

  const counts = useMemo(() => {
    const initial: Record<CategoryId | "all", number> = {
      all: 0,
      "navidad-personalizada": 0,
      "coleccion-de-fe": 0,
      "llaveros-articulados": 0,
      "figuras-decorativas": 0,
      "figuras-para-pintar": 0,
      "pedidos-especiales": 0,
    };

    for (const product of PRODUCTS) {
      if (!product.available) continue;
      initial.all += 1;
      initial[product.category] += 1;
    }

    return initial;
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#05070D]">
      <Header />

      <main className="flex-1">
        <Hero />
        <CategoriesSection
          selectedCategory={selectedCategory}
          counts={counts}
          onSelectCategory={(categoryId) => setSelectedCategory(categoryId)}
        />
        <CatalogSection
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          counts={counts}
          onSelectCategory={setSelectedCategory}
        />
        <AboutSection />
        <CtaSection />
      </main>

      <Footer onSelectCategory={(categoryId) => setSelectedCategory(categoryId)} />

      <WhatsAppButton
        href={getGeneralWhatsAppUrl("floating")}
        label="WhatsApp"
        variant="floating"
        ariaLabel="Consultar por WhatsApp con Taller Maker 3D"
      />
    </div>
  );
}
