"use client";

import { useEffect } from "react";
import Image from "next/image";
import { CheckCircle2, Palette, Sparkles, X } from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { formatPricePEN, getProductWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Product } from "@/types/catalog";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const category = CATEGORY_MAP[product.category];
  const whatsappUrl = getProductWhatsAppUrl(product);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#05070D]/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl md:grid md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del producto"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#05070D] shadow-sm transition-colors hover:bg-slate-100"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-[4/3] w-full bg-slate-100 md:aspect-auto md:h-full md:min-h-[380px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {product.isPlaceholderImage && (
            <span className="absolute bottom-3 left-3 rounded-full bg-[#071B3D]/85 px-3 py-1 text-xs font-medium text-[#F5F8FF]">
              Fotografía temporal
            </span>
          )}
        </div>

        <div className="flex flex-col overflow-y-auto p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 pr-8">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#071B3D]">
              {category.name}
            </span>
            {product.customizable && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#075BCE]/10 px-3 py-1 text-xs font-semibold text-[#075BCE]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Personalizable
              </span>
            )}
          </div>

          <h2
            id="product-modal-title"
            className="font-display mt-3 text-2xl font-bold leading-tight text-[#05070D]"
          >
            {product.name}
          </h2>

          <p className="font-display mt-3 text-xl font-bold text-[#075BCE]">
            {formatPricePEN(product.price)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          {product.colors && product.colors.length > 0 && (
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#071B3D]">
                <Palette className="h-4 w-4 text-[#075BCE]" aria-hidden="true" />
                Colores disponibles
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.colors.map((color) => (
                  <span
                    key={color}
                    className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 rounded-xl border border-slate-200/90 bg-[#F5F8FF] p-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#075BCE]"
                aria-hidden="true"
              />
              <div className="text-xs leading-relaxed text-slate-700">
                <p className="font-semibold text-[#071B3D]">
                  {product.customizable
                    ? "Información sobre personalización"
                    : "Fabricación en impresión 3D FDM"}
                </p>
                <p className="mt-1">
                  {product.customizationInfo ||
                    "Consulta por WhatsApp la disponibilidad actual, opciones de color y tiempo estimado de entrega."}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-2">
            <WhatsAppButton
              href={whatsappUrl}
              label="Solicitar por WhatsApp"
              variant="primary"
              className="w-full py-3.5 text-base"
              ariaLabel={`Solicitar ${product.name} por WhatsApp`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
