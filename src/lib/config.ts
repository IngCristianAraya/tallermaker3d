export const SITE_CONFIG = {
  name: "Taller Maker 3D",
  slogan: "Creando regalos únicos.",
  description:
    "Diseño y fabricación de productos mediante impresión 3D FDM. Descubre regalos personalizados, llaveros articulados, colección de fe, figuras decorativas y pedidos especiales.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tallermaker3d.vercel.app",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  logoPath: "/images/logo-taller-maker-3d.jpg",
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
  },
} as const;

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Productos", href: "#productos" },
  { label: "Colecciones", href: "#colecciones" },
  { label: "Sobre nosotros", href: "#sobre-nosotros" },
  { label: "Contacto", href: "#contacto" },
] as const;
