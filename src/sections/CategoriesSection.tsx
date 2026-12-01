import { CATEGORIES } from "@/data/categories";
import { CategoryCard } from "@/components/CategoryCard";
import type { CategoryId } from "@/types/catalog";

interface CategoriesSectionProps {
  selectedCategory: CategoryId | "all";
  counts: Record<CategoryId | "all", number>;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoriesSection({
  selectedCategory,
  counts,
  onSelectCategory,
}: CategoriesSectionProps) {
  return (
    <section
      id="colecciones"
      className="scroll-mt-20 bg-[#F5F8FF] py-16 text-[#05070D] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#075BCE]">
            Colecciones
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#05070D] sm:text-4xl">
            Explora por categoría
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Selecciona una colección para filtrar rápidamente nuestro catálogo
            de productos impresos en 3D.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              productCount={counts[category.id] || 0}
              isActive={selectedCategory === category.id}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
