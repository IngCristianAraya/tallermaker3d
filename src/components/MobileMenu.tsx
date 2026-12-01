"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { NAV_LINKS } from "@/lib/config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
    >
      <div
        className="fixed inset-0 bg-[#05070D]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-white/10 bg-[#05070D] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-display text-base font-bold tracking-tight text-[#F5F8FF]">
            Taller Maker 3D
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#F5F8FF] transition-colors hover:bg-white/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-6 flex flex-col gap-1" aria-label="Navegación móvil">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="rounded-xl px-4 py-3 text-base font-medium text-[#F5F8FF]/90 transition-colors hover:bg-white/5 hover:text-[#08BFEF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-6">
          <WhatsAppButton
            href={getGeneralWhatsAppUrl("header")}
            label="Consultar por WhatsApp"
            variant="primary"
            className="w-full"
            onClick={onClose}
          />
        </div>
      </div>
    </div>
  );
}
