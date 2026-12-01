import type { Category, CategoryId } from "@/types/catalog";

interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: CategoryId | "all";
  onSelectCategory: (category: CategoryId | "all") => void;
  counts: Record<CategoryId | "all", number>;
}

export function ProductFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  counts,
}: ProductFiltersProps) {
  return (
    <div
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      role="tablist"
      aria-label="Filtrar productos por categoría"
    >
      <button
        type="button"
        role="tab"
        aria-selected={selectedCategory === "all"}
        onClick={() => onSelectCategory("all")}
        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075BCE] ${
          selectedCategory === "all"
            ? "bg-[#071B3D] text-white shadow-xs"
            : "border border-slate-200 bg-white text-slate-700 hover:border-[#075BCE]/40 hover:text-[#075BCE]"
        }`}
      >
        Todos ({counts.all})
      </button>

      {categories.map((category) => {
        const active = selectedCategory === category.id;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectCategory(category.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075BCE] ${
              active
                ? "bg-[#071B3D] text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:border-[#075BCE]/40 hover:text-[#075BCE]"
            }`}
          >
            {category.name} ({counts[category.id] || 0})
          </button>
        );
      })}
    </div>
  );
}
