import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function CtaSection() {
  return (
    <section
      id="contacto"
      className="scroll-mt-20 bg-[#071B3D] py-16 text-[#F5F8FF] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#05070D]/60 px-6 py-12 text-center shadow-xl sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -top-20 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#075BCE]/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#08BFEF]">
              Pedidos personalizados
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-4xl">
              ¿Tienes una idea en mente?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Cuéntanos qué necesitas y exploremos juntos las posibilidades de
              la impresión 3D.
            </p>

            <div className="mt-8 flex justify-center">
              <WhatsAppButton
                href={getGeneralWhatsAppUrl("cta")}
                label="Hablar por WhatsApp"
                variant="primary"
                className="px-7 py-3.5 text-base"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
