
export type ProductAvailability =
  | "in-stock"
  | "out-of-stock"
  | "on-request";

export interface ProductVariant {
  id: string;
  label: string;
  attributes: Record<string, string>;
  price?: number;
  originalPrice?: number;
  available: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;

  categoryId: string;
  categoryPath: string[];

  brand?: string;
  description: string;

  price?: number;
  originalPrice?: number;

  images: string[];

  specifications: ProductSpecification[];

  variants?: ProductVariant[];

  rating?: number;
  reviewCount?: number;

  availability: ProductAvailability;

  featured?: boolean;
  isNew?: boolean;
  discountPercentage?: number;
  createdAt?: string;
}
