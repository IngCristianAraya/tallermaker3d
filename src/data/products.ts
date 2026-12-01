import type { Product } from "@/types/catalog";

/**
 * Catálogo centralizado de Taller Maker 3D.
 *
 * Cómo actualizar este archivo:
 * 1. Reemplaza las imágenes temporales en /public/images/products/ y cambia `isPlaceholderImage` a `false`.
 * 2. Asigna el precio real en soles peruanos (por ejemplo: `price: 15`) o déjalo en `null` para mostrar "Consultar precio".
 * 3. Agrega, edita o desactiva (`available: false`) productos directamente aquí.
 */
export const PRODUCTS: Product[] = [
  // NAVIDAD PERSONALIZADA
  {
    id: "nav-01",
    slug: "adornos-navidenos-personalizados-con-nombres",
    name: "Adornos navideños personalizados con nombres",
    description:
      "Adornos impresos en 3D con el nombre que elijas, pensados para el árbol navideño o para obsequiar un detalle único.",
    price: null,
    category: "navidad-personalizada",
    image: "/images/placeholders/navidad.svg",
    isPlaceholderImage: true,
    customizable: true,
    customizationInfo:
      "Personalizable con el nombre que desees. Consulta por WhatsApp los colores y estilos disponibles.",
    featured: true,
    available: true,
  },
  {
    id: "nav-02",
    slug: "disenos-navidenos-decorativos",
    name: "Diseños navideños decorativos",
    description:
      "Piezas decorativas de temática navideña fabricadas en impresión 3D para ambientar tu hogar o regalar en fiestas.",
    price: null,
    category: "navidad-personalizada",
    image: "/images/placeholders/navidad.svg",
    isPlaceholderImage: true,
    customizable: false,
    featured: false,
    available: true,
  },

  // COLECCIÓN DE FE
  {
    id: "fe-01",
    slug: "llaveros-inspirados-en-templos",
    name: "Llaveros inspirados en templos",
    description:
      "Llaveros detallados inspirados en templos, fabricados con precisión en impresión 3D para llevar un recuerdo especial.",
    price: null,
    category: "coleccion-de-fe",
    image: "https://res.cloudinary.com/do2rpqupm/image/upload/v1796061258/tubarrio/services/1796061258324-r19xmydi16-Adornos_navide_os_personalizados_en_3D.png",
    isPlaceholderImage: true,
    customizable: false,
    featured: true,
    available: true,
  },
  {
    id: "fe-02",
    slug: "adornos-de-templos",
    name: "Adornos de templos",
    description:
      "Adornos decorativos inspirados en templos, ideales para el hogar, escritorio o como regalo significativo.",
    price: null,
    category: "coleccion-de-fe",
    image: "/images/placeholders/fe.svg",
    isPlaceholderImage: true,
    customizable: true,
    customizationInfo:
      "Consulta opciones de acabado, colores disponibles y posibilidad de personalización por WhatsApp.",
    featured: true,
    available: true,
  },
  {
    id: "fe-03",
    slug: "llaveros-con-disenos-religiosos",
    name: "Llaveros con diseños religiosos",
    description:
      "Llaveros con motivos religiosos impresos en 3D, pensados para recuerdos, celebraciones y obsequios.",
    price: null,
    category: "coleccion-de-fe",
    image: "/images/placeholders/fe.svg",
    isPlaceholderImage: true,
    customizable: false,
    featured: false,
    available: true,
  },

  // LLAVEROS ARTICULADOS
  {
    id: "lla-01",
    slug: "animales-articulados",
    name: "Animales articulados",
    description:
      "Llaveros de animales con piezas articuladas móviles, impresos en 3D con excelente acabado y movimiento fluido.",
    price: null,
    category: "llaveros-articulados",
    image: "/images/placeholders/llaveros.svg",
    isPlaceholderImage: true,
    customizable: false,
    featured: true,
    available: true,
  },
  {
    id: "lla-02",
    slug: "figuras-flexibles",
    name: "Figuras flexibles",
    description:
      "Diseños flexibles y divertidos impresos en una sola pieza, ideales como llavero o detalle coleccionable.",
    price: null,
    category: "llaveros-articulados",
    image: "/images/placeholders/llaveros.svg",
    isPlaceholderImage: true,
    customizable: false,
    featured: false,
    available: true,
  },
  {
    id: "lla-03",
    slug: "disenos-coleccionables",
    name: "Diseños coleccionables",
    description:
      "Llaveros y mini figuras coleccionables impresas en 3D con gran variedad de modelos.",
    price: null,
    category: "llaveros-articulados",
    image: "/images/placeholders/llaveros.svg",
    isPlaceholderImage: true,
    customizable: false,
    featured: false,
    available: true,
  },

  // FIGURAS DECORATIVAS
  {
    id: "dec-01",
    slug: "figuras-decorativas",
    name: "Figuras decorativas",
    description:
      "Figuras impresas en 3D para decorar escritorios, repisas y espacios personales con un estilo original.",
    price: null,
    category: "figuras-decorativas",
    image: "/images/placeholders/decoracion.svg",
    isPlaceholderImage: true,
    customizable: false,
    featured: true,
    available: true,
  },

  // FIGURAS PARA PINTAR
  {
    id: "pin-01",
    slug: "figuras-impresas-para-pintar",
    name: "Figuras impresas para pintar",
    description:
      "Figuras en 3D listas para pintar a mano, ideales para actividades creativas, niños, talleres y regalos originales.",
    price: null,
    category: "figuras-para-pintar",
    image: "/images/placeholders/pintar.svg",
    isPlaceholderImage: true,
    customizable: false,
    featured: false,
    available: true,
  },

  // PEDIDOS ESPECIALES
  {
    id: "esp-01",
    slug: "disenos-personalizados",
    name: "Diseños personalizados",
    description:
      "Creamos piezas personalizadas a partir de tu idea para regalos únicos, eventos o recuerdos especiales.",
    price: null,
    category: "pedidos-especiales",
    image: "/images/placeholders/especiales.svg",
    isPlaceholderImage: true,
    customizable: true,
    customizationInfo:
      "Cuéntanos tu idea por WhatsApp para evaluar viabilidad, colores y tiempo de fabricación.",
    featured: true,
    available: true,
  },
  {
    id: "esp-02",
    slug: "proyectos-especiales-de-impresion-3d",
    name: "Proyectos especiales de impresión 3D",
    description:
      "Fabricación de proyectos especiales mediante impresión 3D FDM según tus requerimientos.",
    price: null,
    category: "pedidos-especiales",
    image: "/images/placeholders/especiales.svg",
    isPlaceholderImage: true,
    customizable: true,
    customizationInfo:
      "Envíanos los detalles o referencia de tu proyecto por WhatsApp para brindarte una cotización.",
    featured: false,
    available: true,
  },
];
