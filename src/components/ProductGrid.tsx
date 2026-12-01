import { PackageSearch } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types/catalog";

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onResetFilter: () => void;
}

export function ProductGrid({
  products,
  onSelectProduct,
  onResetFilter,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <PackageSearch className="h-10 w-10 text-slate-400" aria-hidden="true" />
        <h3 className="font-display mt-4 text-lg font-semibold text-[#05070D]">
          No hay productos disponibles en esta categoría
        </h3>
        <p className="mt-1.5 max-w-md text-sm text-slate-600">
          Explora todas nuestras colecciones o escríbenos por WhatsApp si buscas
          un diseño especial.
        </p>
        <button
          type="button"
          onClick={onResetFilter}
          className="mt-5 rounded-xl bg-[#071B3D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#075BCE]"
        >
          Ver todo el catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelect={onSelectProduct}
        />
      ))}
    </div>
  );
}
