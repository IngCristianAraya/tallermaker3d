"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MobileMenu } from "@/components/MobileMenu";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05070D]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08BFEF]"
            aria-label={`${SITE_CONFIG.name} — Ir al inicio`}
          >
            <div className="relative h-10 w-28 overflow-hidden rounded-lg sm:h-12 sm:w-36">
              <Image
                src={SITE_CONFIG.logoPath}
                alt={`Logo de ${SITE_CONFIG.name}`}
                fill
                sizes="(max-width: 640px) 112px, 144px"
                priority
                className="object-contain object-left"
              />
            </div>
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#F5F8FF]/85 transition-colors hover:text-[#08BFEF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <WhatsAppButton
                href={getGeneralWhatsAppUrl("header")}
                label="Consultar por WhatsApp"
                variant="primary"
                className="px-4 py-2.5 text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú de navegación"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F5F8FF] transition-colors hover:bg-white/10 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
