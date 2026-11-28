
import { categories } from "./productHelpers";
import type { CategoryNode } from "../types/category.types";

export interface CategoryResult {
  category: CategoryNode;
  path: string[];
}

export function getAllCategories(): CategoryResult[] {
  const results: CategoryResult[] = [];

  function traverse(
    nodes: CategoryNode[],
    parentPath: string[] = []
  ): void {
    for (const category of nodes) {
      const currentPath = [
        ...parentPath,
        category.id,
      ];

      results.push({
        category,
        path: currentPath,
      });

      if (category.children?.length) {
        traverse(category.children, currentPath);
      }
    }
  }

  traverse(categories);

  return results;
}

export function findCategoryByPath(
  path: string[]
): CategoryNode | undefined {
  let nodes = categories;
  let current: CategoryNode | undefined;

  for (const id of path) {
    current = nodes.find(
      (category) => category.id === id
    );

    if (!current) return undefined;

    nodes = current.children ?? [];
  }

  return current;
}

export function getCategoryBreadcrumbs(
  path: string[]
): string[] {
  return path
    .map((_, index) => {
      return findCategoryByPath(
        path.slice(0, index + 1)
      )?.name;
    })
    .filter((name): name is string => Boolean(name));
}

export function findCategoryPathBySlugs(
  slugs: string[]
): CategoryNode[] | undefined {
  if (slugs.length === 0) return undefined;

  const path: CategoryNode[] = [];
  let currentNodes: CategoryNode[] = categories;

  for (const slug of slugs) {
    const matchingCategory = currentNodes.find(
      (category) => category.slug === slug
    );

    if (!matchingCategory) {
      return undefined;
    }

    path.push(matchingCategory);
    currentNodes = matchingCategory.children ?? [];
  }

  return path;
}
