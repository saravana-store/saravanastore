
export interface CategoryNode {
  id: string;
  name: string;
  slug: string;
  children?: CategoryNode[];
  image?: string;
  description?: string;
}

export type MainCategory = CategoryNode;

export interface CategoryBreadcrumb {
  id: string;
  name: string;
  slug: string;
}
