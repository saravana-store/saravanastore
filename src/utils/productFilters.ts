
import type {
  Product,
  ProductAvailability,
} from "../types/product.types";

import {
  products,
  searchProducts,
  getProductsByCategory,
} from "./productHelpers";

export type ProductSortOption =
  | "featured"
  | "price-low-to-high"
  | "price-high-to-low"
  | "newest"
  | "top-rated";

export interface ProductFilterOptions {
  categoryId?: string;
  brand?: string;
  availability?: ProductAvailability;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: ProductSortOption;
}

export function filterProducts(
  options: ProductFilterOptions = {}
): Product[] {
  let result = [...products];

  // 1. Search by keyword
  if (options.search?.trim()) {
    const matchingProducts = searchProducts(options.search);
    const matchingIds = new Set(
      matchingProducts.map((product) => product.id)
    );

    result = result.filter((product) =>
      matchingIds.has(product.id)
    );
  }

  // 2. Filter by category or nested category
  if (options.categoryId) {
    const matchingProducts = getProductsByCategory(
      options.categoryId
    );

    const matchingIds = new Set(
      matchingProducts.map((product) => product.id)
    );

    result = result.filter((product) =>
      matchingIds.has(product.id)
    );
  }

  // 3. Filter by brand
  if (options.brand) {
    result = result.filter(
      (product) =>
        product.brand?.toLowerCase() ===
        options.brand!.toLowerCase()
    );
  }

  // 4. Filter by availability
  if (options.availability) {
    result = result.filter(
      (product) =>
        product.availability === options.availability
    );
  }

  // 5. Filter by minimum price
  if (options.minPrice !== undefined) {
    result = result.filter(
      (product) =>
        product.price !== undefined &&
        product.price >= options.minPrice!
    );
  }

  // 6. Filter by maximum price
  if (options.maxPrice !== undefined) {
    result = result.filter(
      (product) =>
        product.price !== undefined &&
        product.price <= options.maxPrice!
    );
  }

  // 7. Sorting
  switch (options.sortBy) {
    case "featured":
      result.sort(
        (a, b) =>
          Number(b.featured === true) -
          Number(a.featured === true)
      );
      break;

    case "price-low-to-high":
      result.sort(
        (a, b) =>
          (a.price ?? Infinity) - (b.price ?? Infinity)
      );
      break;

    case "price-high-to-low":
      result.sort(
        (a, b) =>
          (b.price ?? -Infinity) - (a.price ?? -Infinity)
      );
      break;

    case "newest":
      result.sort(
        (a, b) =>
          new Date(b.createdAt ?? 0).getTime() -
          new Date(a.createdAt ?? 0).getTime()
      );
      break;

    case "top-rated":
      result.sort(
        (a, b) =>
          (b.rating ?? 0) - (a.rating ?? 0)
      );
      break;
  }

  return result;
}
