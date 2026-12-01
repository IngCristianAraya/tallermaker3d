export type CategoryId =
  | "navidad-personalizada"
  | "coleccion-de-fe"
  | "llaveros-articulados"
  | "figuras-decorativas"
  | "figuras-para-pintar"
  | "pedidos-especiales";

export interface Category {
  id: CategoryId;
  slug: string;
  name: string;
  description: string;
  image: string;
  isPlaceholderImage?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Precio en soles peruanos (S/). Usar null mientras el precio esté por definir. */
  price: number | null;
  category: CategoryId;
  image: string;
  /** Indica si la imagen actual es temporal y será reemplazada por fotografía real. */
  isPlaceholderImage?: boolean;
  customizable: boolean;
  customizationInfo?: string;
  colors?: string[];
  featured: boolean;
  available: boolean;
}
