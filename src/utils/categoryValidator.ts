
import type { MainCategory, CategoryNode } from "../types/category.types";
import type { Product } from "../types/product.types";

export interface ValidationIssue {
  type: "error" | "warning";
  message: string;
}

export interface CatalogueValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
  categoryCount: number;
  productCount: number;
}

export function validateCatalogue(
  categories: MainCategory[],
  products: Product[]
): CatalogueValidationResult {
  const issues: ValidationIssue[] = [];

  const categoryIds = new Set<string>();
  const productIds = new Set<string>();
  const productSlugs = new Set<string>();

  let categoryCount = 0;

  // Validate category tree recursively
  function validateCategoryTree(
    nodes: CategoryNode[],
    parentPath: string[] = []
  ): void {
    for (const category of nodes) {
      categoryCount++;

      if (!category.id || !category.slug || !category.name) {
        issues.push({
          type: "error",
          message: `Category has missing required fields: ${parentPath.join(" / ")}`,
        });
        continue;
      }

      if (categoryIds.has(category.id)) {
        issues.push({
          type: "error",
          message: `Duplicate category ID: ${category.id}`,
        });
      }

      categoryIds.add(category.id);

      if (category.children) {
        validateCategoryTree(
          category.children,
          [...parentPath, category.name]
        );
      }
    }
  }

  validateCategoryTree(categories);

  // Validate products and their category paths
  for (const product of products) {
    if (!product.id || !product.slug || !product.name) {
      issues.push({
        type: "error",
        message: "Product has missing required fields.",
      });
      continue;
    }

    if (productIds.has(product.id)) {
      issues.push({
        type: "error",
        message: `Duplicate product ID: ${product.id}`,
      });
    }

    if (productSlugs.has(product.slug)) {
      issues.push({
        type: "error",
        message: `Duplicate product slug: ${product.slug}`,
      });
    }

    productIds.add(product.id);
    productSlugs.add(product.slug);

    const mainCategory = categories.find(
      (category) => category.id === product.categoryId
    );

    if (!mainCategory) {
      issues.push({
        type: "error",
        message: `Product "${product.name}" references an invalid main category.`,
      });
      continue;
    }

    // Every nested category must be a direct child
    // of the previous category in the path.
    let currentNodes = mainCategory.children ?? [];

    for (const categoryId of product.categoryPath) {
      const matchingCategory = currentNodes.find(
        (category) => category.id === categoryId
      );

      if (!matchingCategory) {
        issues.push({
          type: "error",
          message: `Invalid category path for product "${product.name}" at "${categoryId}".`,
        });

        break;
      }

      currentNodes = matchingCategory.children ?? [];
    }

    if (
      product.price !== undefined &&
      product.price < 0
    ) {
      issues.push({
        type: "error",
        message: `Invalid price for product "${product.name}".`,
      });
    }

    if (
      product.originalPrice !== undefined &&
      product.originalPrice < 0
    ) {
      issues.push({
        type: "error",
        message: `Invalid original price for product "${product.name}".`,
      });
    }

    if (
      product.price !== undefined &&
      product.originalPrice !== undefined &&
      product.originalPrice < product.price
    ) {
      issues.push({
        type: "warning",
        message: `Original price is lower than selling price for "${product.name}".`,
      });
    }
  }

  return {
    valid: !issues.some((issue) => issue.type === "error"),
    issues,
    categoryCount,
    productCount: products.length,
  };
}
