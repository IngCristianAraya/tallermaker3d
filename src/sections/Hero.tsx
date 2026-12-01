import Image from "next/image";
import { ArrowDown, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const HERO_GALLERY_SLOTS = [
  {
    title: "Regalos personalizados",
    image: "/images/placeholders/navidad.svg",
  },
  {
    title: "Llaveros articulados",
    image: "/images/placeholders/llaveros.svg",
  },
  {
    title: "Colección de Fe",
    image: "/images/placeholders/fe.svg",
  },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#05070D] via-[#071B3D] to-[#05070D] text-[#F5F8FF]"
    >
      <div
        className="hero-grid-bg pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#075BCE]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: brand message & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#08BFEF]/30 bg-[#071B3D]/80 px-3.5 py-1.5 text-xs font-medium text-[#08BFEF]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Impresión 3D FDM — {SITE_CONFIG.slogan}</span>
            </div>

            <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#F5F8FF] sm:text-5xl lg:text-[3.25rem]">
              Transformamos ideas en objetos únicos.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Descubre productos impresos en 3D, regalos personalizados y
              diseños creativos fabricados con precisión.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#productos"
                className="btn-brand-gradient inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08BFEF]"
              >
                <span>Explorar productos</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <WhatsAppButton
                href={getGeneralWhatsAppUrl("hero")}
                label="Comprar por WhatsApp"
                variant="outline"
                className="px-6 py-3.5"
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#08BFEF]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#F5F8FF]">
                    Personalización
                  </p>
                  <p className="text-xs text-[#9CA3AF]">
                    Nombres, detalles y pedidos a medida.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Layers
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#08BFEF]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#F5F8FF]">
                    Impresión 3D FDM
                  </p>
                  <p className="text-xs text-[#9CA3AF]">
                    Fabricación precisa en cada pieza.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#08BFEF]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#F5F8FF]">
                    Trato directo
                  </p>
                  <p className="text-xs text-[#9CA3AF]">
                    Coordina tu pedido fácil por WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Logo protagonist + real-photo showcase composition */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-[#05070D]/80 p-5 shadow-2xl sm:p-6">
              <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#05070D] p-4">
                <Image
                  src={SITE_CONFIG.logoPath}
                  alt={`Logo oficial de ${SITE_CONFIG.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-3 sm:p-4"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {HERO_GALLERY_SLOTS.map((slot) => (
                  <a
                    key={slot.title}
                    href="#productos"
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#071B3D]"
                  >
                    <Image
                      src={slot.image}
                      alt={slot.title}
                      fill
                      sizes="(max-width: 640px) 33vw, 200px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070D]/90 via-[#05070D]/40 to-transparent px-2.5 pt-5 pb-2">
                      <span className="block truncate text-[11px] font-medium text-[#F5F8FF]">
                        {slot.title}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
