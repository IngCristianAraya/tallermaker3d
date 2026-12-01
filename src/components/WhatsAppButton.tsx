import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  href: string;
  label?: string;
  variant?: "primary" | "outline" | "card" | "floating";
  className?: string;
  ariaLabel?: string;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function WhatsAppButton({
  href,
  label = "Consultar por WhatsApp",
  variant = "primary",
  className = "",
  ariaLabel,
  onClick,
}: WhatsAppButtonProps) {
  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel || "Consultar por WhatsApp"}
        onClick={onClick}
        className={`btn-brand-gradient fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#05070D]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08BFEF] sm:right-6 sm:bottom-6 sm:px-5 ${className}`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{label}</span>
      </a>
    );
  }

  const variantClasses: Record<Exclude<typeof variant, "floating">, string> = {
    primary:
      "btn-brand-gradient inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08BFEF]",
    outline:
      "inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-[#F5F8FF] transition-colors hover:border-[#08BFEF]/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08BFEF]",
    card:
      "btn-brand-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075BCE]",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel || label}
      onClick={onClick}
      className={`${variantClasses[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
