
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { categories, products } from "../../utils/productHelpers";
import type { Product } from "../../types/product.types";
import type { CategoryNode } from "../../types/category.types";
import ProductCard from "../../pages/Home/ProductCard";
import SEO from "../common/SEO";
import { generateBreadcrumbSchema } from "../../utils/schemaGenerators";

import "./ProductsPage.css";

const PRODUCTS_PER_PAGE = 12;

type SortOption =
  | "featured"
  | "newest"
  | "price-low-to-high"
  | "price-high-to-low"
  | "top-rated";

interface FlattenedCategory {
  id: string;
  name: string;
  depth: number;
}

// Recursively collect all nested subcategories
function getNestedCategories(
  nodes: CategoryNode[],
  depth = 0
): FlattenedCategory[] {
  return nodes.flatMap((node) => [
    {
      id: node.id,
      name: node.name,
      depth,
    },
    ...getNestedCategories(node.children ?? [], depth + 1),
  ]);
}

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Search query derived directly from URL search params
  const search = searchParams.get("search") ?? "";

  const [categoryId, setCategoryId] = useState("all");
  const [subcategory, setSubcategory] = useState("all");
  const [brand, setBrand] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Update search parameter in URL
  const handleSearchChange = (value: string) => {
    setCurrentPage(1);

    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    setSearchParams(params, { replace: true });
  };

  // Find selected main category
  const selectedCategory = categories.find(
    (category) => category.id === categoryId
  );

  // Get every nested subcategory
  const subcategories = useMemo(
    () => getNestedCategories(selectedCategory?.children ?? []),
    [selectedCategory]
  );

  // Available brands
  const brands = useMemo(
    () =>
      Array.from(
        new Set(
          products
            .map((product) => product.brand)
            .filter((value): value is string => Boolean(value))
        )
      ).sort(),
    []
  );

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search by name, brand, description, category,
    // specifications and variant attributes
    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter((product) => {
        const searchableValues = [
          product.name,
          product.brand ?? "",
          product.description,
          ...product.categoryPath,
          ...product.specifications.map(
            (specification) => String(specification.value)
          ),
          ...(product.variants?.flatMap((variant) =>
            Object.values(variant.attributes)
          ) ?? []),
        ];

        return searchableValues
          .join(" ")
          .toLowerCase()
          .includes(query);
      });
    }

    // Main category filter
    if (categoryId !== "all") {
      result = result.filter(
        (product) => product.categoryId === categoryId
      );
    }

    // Nested subcategory filter
    if (subcategory !== "all") {
      result = result.filter((product) =>
        product.categoryPath.includes(subcategory)
      );
    }

    // Brand filter
    if (brand !== "all") {
      result = result.filter(
        (product) => product.brand === brand
      );
    }

    // Availability filter
    if (availability !== "all") {
      result = result.filter(
        (product) => product.availability === availability
      );
    }

    // Minimum price filter
    if (minPrice !== "") {
      const minimum = Number(minPrice);

      if (Number.isFinite(minimum) && minimum >= 0) {
        result = result.filter(
          (product) =>
            product.price !== undefined &&
            product.price >= minimum
        );
      }
    }

    // Maximum price filter
    if (maxPrice !== "") {
      const maximum = Number(maxPrice);

      if (Number.isFinite(maximum) && maximum >= 0) {
        result = result.filter(
          (product) =>
            product.price !== undefined &&
            product.price <= maximum
        );
      }
    }

    return result;
  }, [
    search,
    categoryId,
    subcategory,
    brand,
    availability,
    minPrice,
    maxPrice,
  ]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const result: Product[] = [...filteredProducts];

    switch (sortBy) {
      case "newest":
        result.sort((a, b) =>
          (b.createdAt ?? "").localeCompare(a.createdAt ?? "")
        );
        break;

      case "price-low-to-high":
        result.sort(
          (a, b) =>
            (a.price ?? Number.MAX_SAFE_INTEGER) -
            (b.price ?? Number.MAX_SAFE_INTEGER)
        );
        break;

      case "price-high-to-low":
        result.sort(
          (a, b) => (b.price ?? -1) - (a.price ?? -1)
        );
        break;

      case "top-rated":
        result.sort(
          (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
        );
        break;

      case "featured":
      default:
        result.sort(
          (a, b) =>
            Number(Boolean(b.featured)) -
            Number(Boolean(a.featured))
        );
        break;
    }

    return result;
  }, [filteredProducts, sortBy]);

  // Pagination
  const totalPages = Math.ceil(
    sortedProducts.length / PRODUCTS_PER_PAGE
  );

  const currentProducts = sortedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  // Reset all filters and search
  const resetFilters = () => {
    setCategoryId("all");
    setSubcategory("all");
    setBrand("all");
    setAvailability("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("featured");
    setCurrentPage(1);

    setSearchParams({}, { replace: true });
  };

  // Change main category
  const changeCategory = (value: string) => {
    setCategoryId(value);
    setSubcategory("all");
    setCurrentPage(1);
  };

  // Check whether filters are active
  const hasActiveFilters =
    search !== "" ||
    categoryId !== "all" ||
    subcategory !== "all" ||
    brand !== "all" ||
    availability !== "all" ||
    minPrice !== "" ||
    maxPrice !== "";

  // Shared filter content for desktop and mobile
  const filterContent = (
    <>
      <div className="products-filter__heading">
        <h2>Filters</h2>

        <button
          type="button"
          onClick={resetFilters}
          className="products-filter__reset"
        >
          <i
            className="bi bi-arrow-counterclockwise"
            style={{ fontSize: 14 }}
            aria-hidden="true"
          />
          Reset
        </button>
      </div>

      {/* Main Category */}
      <div className="products-filter__group">
        <label htmlFor="filter-category">Category</label>

        <select
          id="filter-category"
          value={categoryId}
          onChange={(event) => changeCategory(event.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* All Nested Subcategories */}
      {subcategories.length > 0 && (
        <div className="products-filter__group">
          <label htmlFor="filter-subcategory">
            Subcategory
          </label>

          <select
            id="filter-subcategory"
            value={subcategory}
            onChange={(event) => {
              setSubcategory(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="all">All Subcategories</option>

            {subcategories.map((item) => (
              <option key={item.id} value={item.id}>
                {"— ".repeat(item.depth)}
                {item.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Brand */}
      <div className="products-filter__group">
        <label htmlFor="filter-brand">Brand</label>

        <select
          id="filter-brand"
          value={brand}
          onChange={(event) => {
            setBrand(event.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="all">All Brands</option>

          {brands.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="products-filter__group">
        <label>Price Range (₹)</label>

        <div className="products-filter__price">
          <input
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Minimum price"
            value={minPrice}
            onChange={(event) => {
              setMinPrice(event.target.value);
              setCurrentPage(1);
            }}
          />

          <span>to</span>

          <input
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Maximum price"
            value={maxPrice}
            onChange={(event) => {
              setMaxPrice(event.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Availability */}
      <div className="products-filter__group">
        <label htmlFor="filter-availability">
          Availability
        </label>

        <select
          id="filter-availability"
          value={availability}
          onChange={(event) => {
            setAvailability(event.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="all">All Products</option>
          <option value="in-stock">In Stock</option>
          <option value="out-of-stock">Out of Stock</option>
          <option value="on-request">Available on Request</option>
        </select>
      </div>

      <button
        type="button"
        className="products-filter__apply"
        onClick={() => setMobileFiltersOpen(false)}
      >
        Show {filteredProducts.length} Products
      </button>
    </>
  );

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ];

  const seoTitle = search
    ? `Search Results for "${search}" | Saravana Store Jaggampeta`
    : "All Products Catalogue | Saravana Store Jaggampeta";

  const seoDescription = search
    ? `Search results for ${search} at Saravana Store in Jaggampeta, Andhra Pradesh. Check models, prices, and enquire on WhatsApp.`
    : "Explore over 230 products across smartphones, solid wood furniture, refrigerators, washing machines, ACs, and electronics at Saravana Store Jaggampeta.";

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonicalPath={search ? `/products?search=${encodeURIComponent(search)}` : "/products"}
        schema={generateBreadcrumbSchema(breadcrumbs)}
      />
      <div className="products-page">
        {/* Page Hero */}
        <section className="products-page__hero">
          <div className="container">
            <div className="products-page__breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Products</span>
            </div>

            <h1>Explore Mobiles, Electronics &amp; More</h1>

            <p>
              Find the latest mobiles, furniture and home appliances for everyday
              life — all in one place.
            </p>
        </div>
      </section>

      {/* Products Content */}
      <section className="products-page__content section">
        <div className="container">
          {/* Toolbar */}
          <div className="products-page__toolbar">
            {/* Search */}
            <div className="products-page__search">
              <i
                className="bi bi-search"
                style={{ fontSize: 19 }}
                aria-hidden="true"
              />

              <input
                type="search"
                placeholder="Search products or brands..."
                value={search}
                onChange={(event) =>
                  handleSearchChange(event.target.value)
                }
              />

              {search && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="Clear search"
                >
                  <i
                    className="bi bi-x-lg"
                    style={{ fontSize: 17 }}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>

            {/* Mobile Filter Button */}
            <button
              type="button"
              className="products-page__mobile-filter"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <i
                className="bi bi-sliders"
                style={{ fontSize: 17 }}
                aria-hidden="true"
              />
              Filters
            </button>

            {/* Sorting */}
            <div className="products-page__sort">
              <label htmlFor="product-sort">Sort by</label>

              <select
                id="product-sort"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value as SortOption);
                  setCurrentPage(1);
                }}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low-to-high">
                  Price: Low to High
                </option>
                <option value="price-high-to-low">
                  Price: High to Low
                </option>
                <option value="top-rated">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Main Layout */}
          <div className="products-page__layout">
            {/* Desktop Sidebar */}
            <aside className="products-page__sidebar">
              {filterContent}
            </aside>

            {/* Mobile Filter Drawer */}
            {mobileFiltersOpen && (
              <div
                className="products-filter-overlay"
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) {
                    setMobileFiltersOpen(false);
                  }
                }}
              >
                <div className="products-filter-drawer">
                  <button
                    type="button"
                    className="products-filter-drawer__close"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                  >
                    <i
                      className="bi bi-x-lg"
                      style={{ fontSize: 21 }}
                      aria-hidden="true"
                    />
                  </button>

                  {filterContent}
                </div>
              </div>
            )}

            {/* Product Results */}
            <div className="products-page__results">
              <div className="products-page__result-heading">
                <div>
                  <h2>
                    {search.trim()
                      ? `Search Results for "${search.trim()}"`
                      : "All Products"}
                  </h2>

                  <p>
                    Showing {currentProducts.length} of{" "}
                    {sortedProducts.length} products
                  </p>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="products-page__clear"
                  >
                    Clear all filters
                  </button>
                )}
              </div>

              {/* Product Grid */}
              {currentProducts.length > 0 ? (
                <div className="products-page__grid">
                  {currentProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="products-page__empty">
                  <i
                    className="bi bi-search"
                    style={{ fontSize: 36 }}
                    aria-hidden="true"
                  />

                  <h3>No products found</h3>

                  <p>
                    Try changing your search or adjusting the filters.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                  >
                    Clear filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  className="products-page__pagination"
                  aria-label="Product pages"
                >
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                    aria-label="Previous page"
                  >
                    <i
                      className="bi bi-chevron-left"
                      style={{ fontSize: 18 }}
                      aria-hidden="true"
                    />
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      type="button"
                      key={page}
                      className={
                        currentPage === page ? "active" : ""
                      }
                      onClick={() => setCurrentPage(page)}
                      aria-current={
                        currentPage === page ? "page" : undefined
                      }
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                    aria-label="Next page"
                  >
                    <i
                      className="bi bi-chevron-right"
                      style={{ fontSize: 18 }}
                      aria-hidden="true"
                    />
                  </button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}

export default ProductsPage;
