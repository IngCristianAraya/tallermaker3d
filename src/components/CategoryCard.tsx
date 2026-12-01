import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/types/catalog";

interface CategoryCardProps {
  category: Category;
  productCount: number;
  isActive: boolean;
  onSelect: (categoryId: Category["id"]) => void;
}

export function CategoryCard({
  category,
  productCount,
  isActive,
  onSelect,
}: CategoryCardProps) {
  return (
    <a
      href="#productos"
      onClick={() => onSelect(category.id)}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075BCE] ${
        isActive
          ? "border-[#075BCE] ring-2 ring-[#075BCE]/20"
          : "border-slate-200/90 shadow-xs"
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {category.isPlaceholderImage && (
          <span className="absolute top-3 left-3 rounded-full bg-[#071B3D]/85 px-2.5 py-1 text-[11px] font-medium text-[#F5F8FF] backdrop-blur-xs">
            Foto pendiente
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#05070D] group-hover:text-[#075BCE] sm:text-lg">
              {category.name}
            </h3>
            <ArrowUpRight
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#075BCE]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {category.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
          <span>
            {productCount} {productCount === 1 ? "referencia" : "referencias"}
          </span>
          <span className="text-[#075BCE]">Ver colección</span>
        </div>
      </div>
    </a>
  );
}
