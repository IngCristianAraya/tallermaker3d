import type { Category } from "@/types/catalog";

/**
 * Categorías principales del catálogo de Taller Maker 3D.
 * Para usar fotografías reales, guarda las imágenes en /public/images/categories/
 * y actualiza la propiedad `image` y `isPlaceholderImage: false`.
 */
export const CATEGORIES: Category[] = [
  {
    id: "navidad-personalizada",
    slug: "navidad-personalizada",
    name: "Navidad personalizada",
    description: "Adornos navideños con nombres y detalles decorativos para fechas especiales.",
    image: "/images/placeholders/navidad.svg",
    isPlaceholderImage: true,
  },
  {
    id: "coleccion-de-fe",
    slug: "coleccion-de-fe",
    name: "Colección de Fe",
    description: "Llaveros y adornos inspirados en templos y diseños religiosos.",
    image: "/images/placeholders/fe.svg",
    isPlaceholderImage: true,
  },
  {
    id: "llaveros-articulados",
    slug: "llaveros-articulados",
    name: "Llaveros articulados",
    description: "Animales articulados, figuras flexibles y diseños coleccionables.",
    image: "/images/placeholders/llaveros.svg",
    isPlaceholderImage: true,
  },
  {
    id: "figuras-decorativas",
    slug: "figuras-decorativas",
    name: "Figuras decorativas",
    description: "Piezas impresas en 3D pensadas para decorar espacios y regalar.",
    image: "/images/placeholders/decoracion.svg",
    isPlaceholderImage: true,
  },
  {
    id: "figuras-para-pintar",
    slug: "figuras-para-pintar",
    name: "Figuras para pintar",
    description: "Figuras listas para dar color a mano y disfrutar una actividad creativa.",
    image: "/images/placeholders/pintar.svg",
    isPlaceholderImage: true,
  },
  {
    id: "pedidos-especiales",
    slug: "pedidos-especiales",
    name: "Pedidos especiales",
    description: "Diseños a medida y proyectos especiales fabricados mediante impresión 3D.",
    image: "/images/placeholders/especiales.svg",
    isPlaceholderImage: true,
  },
];

export const CATEGORY_MAP: Record<Category["id"], Category> = CATEGORIES.reduce(
  (acc, category) => {
    acc[category.id] = category;
    return acc;
  },
  {} as Record<Category["id"], Category>
);
