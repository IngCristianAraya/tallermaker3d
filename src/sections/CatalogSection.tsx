"use client";

import { useState } from "react";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { ProductFilters } from "@/components/ProductFilters";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductModal } from "@/components/ProductModal";
import type { CategoryId, Product } from "@/types/catalog";

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: CategoryId | "all";
  counts: Record<CategoryId | "all", number>;
  onSelectCategory: (category: CategoryId | "all") => void;
}

export function CatalogSection({
  products,
  selectedCategory,
  counts,
  onSelectCategory,
}: CatalogSectionProps) {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const availableProducts = products.filter((product) => product.available);
  const filteredProducts =
    selectedCategory === "all"
      ? availableProducts
      : availableProducts.filter(
          (product) => product.category === selectedCategory
        );

  const activeCategoryName =
    selectedCategory === "all"
      ? "Todos los productos"
      : CATEGORY_MAP[selectedCategory].name;

  return (
    <section
      id="productos"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 text-[#05070D] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#075BCE]">
              Catálogo
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#05070D] sm:text-4xl">
              Nuestros productos en 3D
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Haz clic en cualquier producto para ver más detalles o solicita tu
              pedido directamente por WhatsApp.
            </p>
          </div>

          <p className="text-sm font-medium text-slate-500">
            Mostrando{" "}
            <span className="font-semibold text-[#071B3D]">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "producto" : "productos"} en{" "}
            <span className="font-semibold text-[#075BCE]">
              {activeCategoryName}
            </span>
          </p>
        </div>

        <div className="mt-8">
          <ProductFilters
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
            counts={counts}
          />
        </div>

        <div className="mt-8">
          <ProductGrid
            products={filteredProducts}
            onSelectProduct={setActiveProduct}
            onResetFilter={() => onSelectCategory("all")}
          />
        </div>
      </div>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </section>
  );
}
