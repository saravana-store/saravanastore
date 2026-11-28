import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import type { Product } from "../../types/product.types";
import { findCategoryPathBySlugs } from "../../utils/categoryHelpers";
import {
  getCategoryImages,
  getProductsByCategory,
} from "../../utils/productHelpers";
import ProductCard from "../../pages/Home/ProductCard";

import "./CategoryPage.css";

interface CategoryProductsSectionProps {
  products: Product[];
  categoryName: string;
}

function CategoryProductsSection({
  products,
  categoryName,
}: CategoryProductsSectionProps) {
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const brandCounts = useMemo(() => {
    const counts = new Map<string, number>();

    for (const product of products) {
      if (product.brand) {
        counts.set(product.brand, (counts.get(product.brand) ?? 0) + 1);
      }
    }

    return Array.from(counts.entries()).sort((a, b) =>
      a[0].localeCompare(b[0])
    );
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      if (selectedBrand !== "all" && product.brand !== selectedBrand) {
        return false;
      }

      if (query) {
        const haystack = `${product.brand ?? ""} ${product.name} ${product.description}`.toLowerCase();
        return haystack.includes(query);
      }

      return true;
    });
  }, [products, selectedBrand, searchQuery]);

  const hasBrandFilters = brandCounts.length > 1;

  return (
    <section className="category-page__section">
      <div className="category-page__products-heading">
        <div>
          <h2>Products</h2>
        </div>
        <span>
          {filteredProducts.length === products.length
            ? `${products.length} products`
            : `Showing ${filteredProducts.length} of ${products.length} products`}
        </span>
      </div>

      {hasBrandFilters && (
        <div className="category-page__controls">
          <div className="category-page__search">
            <i className="bi bi-search" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={`Search in ${categoryName.toLowerCase()} by brand or model...`}
              aria-label={`Search in ${categoryName}`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="category-page__brands"
            role="group"
            aria-label="Filter by brand"
          >
            <button
              type="button"
              className={`category-brand-pill ${selectedBrand === "all" ? "active" : ""}`}
              onClick={() => setSelectedBrand("all")}
            >
              All ({products.length})
            </button>

            {brandCounts.map(([brand, count]) => (
              <button
                type="button"
                key={brand}
                className={`category-brand-pill ${selectedBrand === brand ? "active" : ""}`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand} ({count})
              </button>
            ))}
          </div>
        </div>
      )}

      {products.length === 0 ? (
        <div className="category-empty">
          <i className="bi bi-box-seam" aria-hidden="true" />

          <h3>No products available yet</h3>

          <p>
            Products in this category will appear here once they are added to
            the catalogue.
          </p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="category-empty">
          <i className="bi bi-search" aria-hidden="true" />

          <h3>No matching products</h3>

          <p>Try choosing another brand or clearing your search filter.</p>

          <button
            type="button"
            className="category-empty__reset"
            onClick={() => {
              setSelectedBrand("all");
              setSearchQuery("");
            }}
          >
            Show all {products.length} products
          </button>
        </div>
      ) : (
        <div className="category-product-list">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

function CategoryPage() {
  const { categorySlug, "*": nestedSlugs } = useParams();

  // Build the complete category slug path.
  const slugs = [
    categorySlug,
    ...(nestedSlugs ? nestedSlugs.split("/") : []),
  ].filter((slug): slug is string => Boolean(slug));

  // Find the category hierarchy.
  const categoryPath = findCategoryPathBySlugs(slugs);

  // Handle invalid category URLs.
  if (!categoryPath) {
    return (
      <main className="container category-page">
        <h1>Category not found</h1>
        <p>The category you are looking for does not exist.</p>
        <Link to="/categories">Browse all categories</Link>
      </main>
    );
  }

  const currentCategory = categoryPath[categoryPath.length - 1];

  const products = getProductsByCategory(currentCategory.id);

  const hasDedicatedProductImages =
    products.length > 0 &&
    products.every((product) => product.images.length > 0);

  const categoryImages =
    categoryPath.length === 1 && !hasDedicatedProductImages
      ? getCategoryImages(currentCategory.slug)
      : [];

  return (
    <main className="container category-page">
      {/* Breadcrumb navigation */}
      <nav className="category-breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>

        {categoryPath.map((category, index) => {
          const path = categoryPath
            .slice(0, index + 1)
            .map((item) => item.slug)
            .join("/");

          const isCurrent = index === categoryPath.length - 1;

          return (
            <span className="category-breadcrumbs__item" key={category.id}>
              <i className="bi bi-chevron-right" aria-hidden="true" />

              {isCurrent ? (
                <span aria-current="page">{category.name}</span>
              ) : (
                <Link to={`/category/${path}`}>{category.name}</Link>
              )}
            </span>
          );
        })}
      </nav>

      {/* Category heading */}
      <section className="category-page__header">
        <h1>{currentCategory.name}</h1>

        {currentCategory.description && <p>{currentCategory.description}</p>}
      </section>

      {categoryImages.length > 0 && (
        <section
          className="category-page__gallery"
          aria-label={`${currentCategory.name} photos`}
        >
          <div className="category-page__gallery-header">
            <h2>Store Showcase &amp; Photos</h2>
            <span className="category-page__gallery-count">
              {categoryImages.length} Real Photos
            </span>
          </div>
          <div className="category-page__gallery-track">
            {categoryImages.slice(0, 8).map((image, index) => (
              <div className="category-page__gallery-item" key={image}>
                <img
                  src={image}
                  alt={`${currentCategory.name} item ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Products */}
      <CategoryProductsSection
        key={currentCategory.id}
        products={products}
        categoryName={currentCategory.name}
      />
    </main>
  );
}

export default CategoryPage;
