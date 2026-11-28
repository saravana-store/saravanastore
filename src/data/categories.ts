
export type ProductAvailability =
  | "in-stock"
  | "out-of-stock"
  | "on-request";

export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductSpecification {
  label: string;
  value: string | number | boolean;
}

export interface ProductVariant {
  id: string;
  name: string;

  // Examples: Storage, Color, Size, Material
  attributes: Record<string, string>;

  price?: number;
  originalPrice?: number;

  availability: ProductAvailability;
  sku?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;

  // Main category ID
  categoryId: string;

  // IDs of nested categories, in hierarchy order
  subcategoryPath: string[];

  brand?: string;
  description: string;

  // Optional because variants may have separate prices
  price?: number;
  originalPrice?: number;

  images: ProductImage[];

  specifications: ProductSpecification[];

  // Different sizes, colors, storage capacities, etc.
  variants?: ProductVariant[];

  // Additional searchable attributes
  attributes?: Record<string, string | number | boolean>;

  rating?: number;
  reviewCount?: number;

  availability: ProductAvailability;

  featured?: boolean;
  isNew?: boolean;

  createdAt?: string;
}
