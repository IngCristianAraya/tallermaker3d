import Image from "next/image";
import { Check, Cpu, Gift, Layers } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Cpu,
    title: "Tecnología de impresión 3D FDM",
    description:
      "Fabricación capa por capa enfocada en el acabado limpio y la durabilidad de cada diseño.",
  },
  {
    icon: Gift,
    title: "Regalos y detalles personalizados",
    description:
      "Adaptamos nombres, temáticas y pedidos especiales para convertir una idea en un obsequio memorable.",
  },
  {
    icon: Layers,
    title: "Atención cercana paso a paso",
    description:
      "Te acompañamos desde la consulta inicial por WhatsApp hasta la entrega de tu pieza terminada.",
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre-nosotros"
      className="scroll-mt-20 bg-[#05070D] py-16 text-[#F5F8FF] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#08BFEF]">
              Sobre nosotros
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-4xl">
              Creatividad que toma forma.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              En Taller Maker 3D convertimos ideas en objetos reales mediante
              tecnología de impresión 3D. Creamos regalos, artículos decorativos
              y productos personalizados con atención a cada detalle.
            </p>

            <div className="mt-8 space-y-5">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#071B3D]/45 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#075BCE]/25 text-[#08BFEF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F5F8FF]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#071B3D] p-3 shadow-2xl sm:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#05070D]">
                <Image
                  src="/images/placeholders/taller.svg"
                  alt="Proceso de fabricación e impresora 3D de Taller Maker 3D"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 pb-1 text-xs text-[#9CA3AF]">
                <span className="inline-flex items-center gap-1.5 text-[#F5F8FF]">
                  <Check className="h-4 w-4 text-[#08BFEF]" aria-hidden="true" />
                  Proceso de fabricación en impresión 3D FDM
                </span>
                <span>Espacio listo para fotografía real del taller</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
