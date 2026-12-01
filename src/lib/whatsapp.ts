import { SITE_CONFIG } from "@/lib/config";
import type { Product } from "@/types/catalog";

function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

export function buildWhatsAppUrl(message: string): string {
  const number = sanitizeWhatsAppNumber(SITE_CONFIG.whatsappNumber);
  const encodedMessage = encodeURIComponent(message);

  if (!number) {
    return `https://wa.me/?text=${encodedMessage}`;
  }

  return `https://wa.me/${number}?text=${encodedMessage}`;
}

export function getProductWhatsAppMessage(
  product: Pick<Product, "name" | "customizable">
): string {
  if (product.customizable) {
    return `Hola, quiero realizar un pedido personalizado de ${product.name}. Me gustaría consultar colores, nombres disponibles y tiempo de fabricación.`;
  }

  return `Hola, Taller Maker 3D. Estoy interesado en el producto ${product.name}. ¿Podrían brindarme más información?`;
}

export function getProductWhatsAppUrl(
  product: Pick<Product, "name" | "customizable">
): string {
  return buildWhatsAppUrl(getProductWhatsAppMessage(product));
}

export function getGeneralWhatsAppUrl(
  context: "header" | "hero" | "cta" | "floating" | "footer" = "floating"
): string {
  const messages: Record<typeof context, string> = {
    header:
      "Hola, Taller Maker 3D. Quisiera consultar sobre sus productos impresos en 3D.",
    hero:
      "Hola, Taller Maker 3D. Me gustaría realizar un pedido y conocer los productos disponibles.",
    cta:
      "Hola, Taller Maker 3D. Tengo una idea en mente y me gustaría consultar por un proyecto en impresión 3D.",
    floating:
      "Hola, Taller Maker 3D. Quisiera recibir información sobre su catálogo de productos.",
    footer:
      "Hola, Taller Maker 3D. Me gustaría comunicarme con ustedes para consultar sobre un pedido.",
  };

  return buildWhatsAppUrl(messages[context]);
}

export function formatPricePEN(price: number | null): string {
  if (price === null || Number.isNaN(price)) {
    return "Consultar precio";
  }

  return `S/ ${price.toFixed(2)}`;
}
