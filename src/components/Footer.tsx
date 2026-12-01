import Image from "next/image";
import { Globe, Share2 } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/config";
import { CATEGORIES } from "@/data/categories";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { CategoryId } from "@/types/catalog";

interface FooterProps {
  onSelectCategory?: (categoryId: CategoryId) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const socialLinks = [
    {
      name: "Instagram",
      href: SITE_CONFIG.social.instagram,
      icon: Globe,
    },
    {
      name: "Facebook",
      href: SITE_CONFIG.social.facebook,
      icon: Share2,
    },
    {
      name: "TikTok",
      href: SITE_CONFIG.social.tiktok,
      icon: Share2,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="border-t border-white/10 bg-[#05070D] text-[#F5F8FF]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <a href="#inicio" className="inline-block">
              <div className="relative h-14 w-44 overflow-hidden rounded-lg">
                <Image
                  src={SITE_CONFIG.logoPath}
                  alt={`Logo de ${SITE_CONFIG.name}`}
                  fill
                  sizes="176px"
                  className="object-contain object-left"
                />
              </div>
            </a>
            <div>
              <p className="font-display text-lg font-bold text-[#F5F8FF]">
                {SITE_CONFIG.name}
              </p>
              <p className="mt-1 text-sm text-[#08BFEF]">{SITE_CONFIG.slogan}</p>
            </div>
            <p className="text-sm leading-relaxed text-[#9CA3AF]">
              Diseño y fabricación de productos mediante impresión 3D FDM.
              Atención personalizada y pedidos directos por WhatsApp.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5F8FF]">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#9CA3AF] transition-colors hover:text-[#08BFEF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5F8FF]">
              Categorías
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href="#productos"
                    onClick={() => onSelectCategory?.(category.id)}
                    className="text-sm text-[#9CA3AF] transition-colors hover:text-[#08BFEF]"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5F8FF]">
              Pedidos y contacto
            </h3>
            <p className="text-sm leading-relaxed text-[#9CA3AF]">
              Escríbenos directamente por WhatsApp para consultar disponibilidad,
              colores y pedidos personalizados.
            </p>
            <WhatsAppButton
              href={getGeneralWhatsAppUrl("footer")}
              label="Escribir por WhatsApp"
              variant="primary"
              className="w-full sm:w-auto"
            />

            {socialLinks.length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                  Redes sociales
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#F5F8FF] transition-colors hover:border-[#08BFEF]/50 hover:text-[#08BFEF]"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-[#9CA3AF] sm:flex-row">
          <p>
            &copy; 2026 {SITE_CONFIG.name}. Todos los derechos reservados.
          </p>
          <p>{SITE_CONFIG.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
