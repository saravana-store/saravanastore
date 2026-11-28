
import productsData from "../data/products.json";
import categoriesData from "../data/categories.json";
import categoryImagesData from "../data/categoryImages.json";

import type { Product } from "../types/product.types";
import type { MainCategory } from "../types/category.types";

export const products = productsData as Product[];

export const categories = categoriesData as MainCategory[];

const categoryImages = categoryImagesData as Record<string, string[]>;

export function getCategoryImages(categoryId: string): string[] {
  return categoryImages[categoryId] ?? [];
}

export function getProductImages(product: Product): string[] {
  if (product.images.length > 0) {
    return product.images;
  }

  const imagePool = getCategoryImages(
    product.categoryPath[0] ?? product.categoryId
  );

  if (imagePool.length === 0) {
    return [];
  }

  const categoryProducts = products.filter(
    (item) =>
      (item.categoryPath[0] ?? item.categoryId) ===
      (product.categoryPath[0] ?? product.categoryId)
  );
  const productIndex = categoryProducts.findIndex(
    (item) => item.id === product.id
  );

  return [imagePool[Math.max(0, productIndex) % imagePool.length]];
}

export function getProductBySlug(
  slug: string
): Product | undefined {
  return products.find(
    (product) => product.slug === slug
  );
}

export function getProductById(
  id: string
): Product | undefined {
  return products.find(
    (product) => product.id === id
  );
}

export function getProductsByCategory(
  categoryId: string
): Product[] {
  return products.filter(
    (product) =>
      product.categoryId === categoryId ||
      product.categoryPath.includes(categoryId)
  );
}

export function getFeaturedProducts(): Product[] {
  return products.filter(
    (product) => product.featured === true
  );
}

export function searchProducts(
  query: string
): Product[] {
  const normalizedQuery = query
    .trim()
    .toLowerCase();

  if (!normalizedQuery) return products;

  return products.filter((product) => {
    const searchableText = [
      product.name,
      product.brand ?? "",
      product.description,
      ...product.categoryPath,
      ...(product.variants?.flatMap((variant) =>
        Object.values(variant.attributes)
      ) ?? []),
      ...product.specifications.map(
        (specification) => specification.value
      ),
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}
