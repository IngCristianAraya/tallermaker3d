import Image from "next/image";
import { Eye, Sparkles } from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { formatPricePEN, getProductWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Product } from "@/types/catalog";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const category = CATEGORY_MAP[product.category];
  const whatsappUrl = getProductWhatsAppUrl(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`Ver detalles de ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075BCE]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#05070D]/80 px-2.5 py-1 text-[11px] font-medium text-[#F5F8FF] backdrop-blur-xs">
            {category.name}
          </span>
          {product.customizable && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#075BCE] px-2.5 py-1 text-[11px] font-medium text-white">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Personalizable
            </span>
          )}
        </div>

        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-[#071B3D] opacity-90 shadow-xs transition-opacity group-hover:opacity-100">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Ver detalle
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075BCE]"
          >
            <h3 className="font-display text-lg font-bold leading-snug text-[#05070D] transition-colors group-hover:text-[#075BCE]">
              {product.name}
            </h3>
          </button>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Precio
            </span>
            <span className="font-display text-base font-bold text-[#071B3D]">
              {formatPricePEN(product.price)}
            </span>
          </div>

          <WhatsAppButton
            href={whatsappUrl}
            label="Consultar por WhatsApp"
            variant="card"
            ariaLabel={`Consultar por WhatsApp sobre ${product.name}`}
          />
        </div>
      </div>
    </article>
  );
}
