import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  categories,
  getCategoryImages,
  products,
} from "../../utils/productHelpers";
import { offerImages } from "../../data/offerImages";
import type { Product } from "../../types/product.types";
import type { CategoryNode } from "../../types/category.types";
import ProductCard from "../../pages/Home/ProductCard";
import WhyChooseUs from "../home/WhyChooseUs";
import SEO from "../common/SEO";
import { generateBreadcrumbSchema } from "../../utils/schemaGenerators";

import "./ProductsPage.css";

const PRODUCTS_PER_PAGE = 12;

type SortOption =
  | "featured"
  | "newest"
  | "name-asc"
  | "name-desc"
  | "top-rated";

interface FlattenedCategory {
  id: string;
  name: string;
  depth: number;
}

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
  const search = searchParams.get("search") ?? "";

  const [categoryId, setCategoryId] = useState("all");
  const [subcategory, setSubcategory] = useState("all");
  const [brand, setBrand] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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

  const selectedCategory = categories.find(
    (category) => category.id === categoryId
  );

  const subcategories = useMemo(
    () => getNestedCategories(selectedCategory?.children ?? []),
    [selectedCategory]
  );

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

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter((product) => {
        const searchableValues = [
          product.name,
          product.brand ?? "",
          product.description,
          ...product.categoryPath,
          ...product.specifications.map((specification) =>
            String(specification.value)
          ),
          ...(product.variants?.flatMap((variant) =>
            Object.values(variant.attributes)
          ) ?? []),
        ];

        return searchableValues.join(" ").toLowerCase().includes(query);
      });
    }

    if (categoryId !== "all") {
      result = result.filter((product) => product.categoryId === categoryId);
    }

    if (subcategory !== "all") {
      result = result.filter((product) =>
        product.categoryPath.includes(subcategory)
      );
    }

    if (brand !== "all") {
      result = result.filter((product) => product.brand === brand);
    }

    if (availability !== "all") {
      result = result.filter(
        (product) => product.availability === availability
      );
    }

    if (featuredOnly) {
      result = result.filter((product) => Boolean(product.featured));
    }

    return result;
  }, [
    search,
    categoryId,
    subcategory,
    brand,
    availability,
    featuredOnly,
  ]);

  const sortedProducts = useMemo(() => {
    const result: Product[] = [...filteredProducts];

    switch (sortBy) {
      case "newest":
        result.sort((a, b) =>
          (b.createdAt ?? "").localeCompare(a.createdAt ?? "")
        );
        break;

      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;

      case "top-rated":
        result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;

      case "featured":
      default:
        result.sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
        );
        break;
    }

    return result;
  }, [filteredProducts, sortBy]);

  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);

  const currentProducts = sortedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const resetFilters = () => {
    setCategoryId("all");
    setSubcategory("all");
    setBrand("all");
    setAvailability("all");
    setFeaturedOnly(false);
    setSortBy("featured");
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const changeCategory = (value: string) => {
    setCategoryId(value);
    setSubcategory("all");
    setCurrentPage(1);
  };

  const hasActiveFilters =
    search !== "" ||
    categoryId !== "all" ||
    subcategory !== "all" ||
    brand !== "all" ||
    availability !== "all" ||
    featuredOnly;

  const sidebarPromoImage =
    offerImages.find((img) => img.id.includes("mobile"))?.src ??
    offerImages[0]?.src ??
    "";

  const filterContent = (
    <div className="products-filter-card">
      <div className="products-filter__heading">
        <h2>
          <i className="bi bi-funnel-fill" aria-hidden="true" />
          <span>Filters</span>
        </h2>

        <button
          type="button"
          onClick={resetFilters}
          className="products-filter__reset"
        >
          <i className="bi bi-arrow-counterclockwise" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="products-filter__body">
        {/* Main Category */}
        <div className="products-filter__group">
          <label htmlFor="filter-category">
            <i className="bi bi-grid-fill" aria-hidden="true" />
            <span>Category</span>
          </label>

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
              <i className="bi bi-diagram-3-fill" aria-hidden="true" />
              <span>Subcategory</span>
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
          <label htmlFor="filter-brand">
            <i className="bi bi-tag-fill" aria-hidden="true" />
            <span>Brand</span>
          </label>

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

        {/* Availability */}
        <div className="products-filter__group">
          <label htmlFor="filter-availability">
            <i className="bi bi-check-circle-fill" aria-hidden="true" />
            <span>Availability</span>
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

        {/* Highlights */}
        <div className="products-filter__group">
          <label htmlFor="filter-featured">
            <i className="bi bi-star-fill" aria-hidden="true" />
            <span>Highlights</span>
          </label>

          <label className="products-filter__checkbox" htmlFor="filter-featured">
            <input
              id="filter-featured"
              type="checkbox"
              checked={featuredOnly}
              onChange={(event) => {
                setFeaturedOnly(event.target.checked);
                setCurrentPage(1);
              }}
            />
            <span>Featured Products Only</span>
          </label>
        </div>

        <button
          type="button"
          className="products-filter__apply"
          onClick={() => setMobileFiltersOpen(false)}
        >
          Show {filteredProducts.length} Products
        </button>
      </div>
    </div>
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
        canonicalPath={
          search ? `/products?search=${encodeURIComponent(search)}` : "/products"
        }
        schema={generateBreadcrumbSchema(breadcrumbs)}
      />

      <div className="products-page">
        {/* Hero Banner */}
        <section className="products-page__hero">
          <div className="container">
            <div className="products-page__hero-content">
              <h1>All Products</h1>
              <p>Discover the best products at Saravana Store</p>
              <span className="products-page__hero-accent" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="products-page__content">
          <div className="container">
            <div className="products-page__layout">
              {/* Desktop Sidebar */}
              <aside className="products-page__sidebar">
                {filterContent}

                {/* Special Offers Sidebar Card */}
                <div className="sidebar-offer-card">
                  {sidebarPromoImage && (
                    <div className="sidebar-offer-card__image">
                      <img
                        src={sidebarPromoImage}
                        alt="Special Offers at Saravana Store"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="sidebar-offer-card__body">
                    <h3>
                      Special
                      <span> Offers</span>
                    </h3>
                    <Link to="/offers" className="sidebar-offer-card__btn">
                      <span>Shop Now</span>
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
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
                      <i className="bi bi-x-lg" aria-hidden="true" />
                    </button>

                    {filterContent}
                  </div>
                </div>
              )}

              {/* Right Column: Header, Category Strip, Products Grid */}
              <div className="products-page__results">
                {/* Breadcrumb & Top Bar */}
                <div className="products-page__header-row">
                  <div>
                    <nav className="products-page__breadcrumb" aria-label="Breadcrumb">
                      <Link to="/">Home</Link>
                      <i className="bi bi-chevron-right" aria-hidden="true" />
                      <span>All Products</span>
                    </nav>

                    <h2 className="products-page__title">
                      {search.trim()
                        ? `Search Results for "${search.trim()}"`
                        : selectedCategory
                          ? selectedCategory.name
                          : "All Products"}
                    </h2>

                    <p className="products-page__count">
                      Showing {currentProducts.length} of {sortedProducts.length} products
                    </p>
                  </div>

                  <div className="products-page__controls">
                    <div className="products-page__search">
                      <i className="bi bi-search" aria-hidden="true" />
                      <input
                        type="search"
                        placeholder="Search products..."
                        value={search}
                        onChange={(event) =>
                          handleSearchChange(event.target.value)
                        }
                        aria-label="Search products"
                      />
                      {search && (
                        <button
                          type="button"
                          onClick={() => handleSearchChange("")}
                          aria-label="Clear search"
                        >
                          <i className="bi bi-x-lg" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      className="products-page__mobile-filter"
                      onClick={() => setMobileFiltersOpen(true)}
                    >
                      <i className="bi bi-sliders" aria-hidden="true" />
                      <span>Filters</span>
                    </button>

                    <div className="products-page__sort">
                      <label htmlFor="product-sort">Sort by:</label>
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
                        <option value="name-asc">Name: A to Z</option>
                        <option value="name-desc">Name: Z to A</option>
                        <option value="top-rated">Top Rated</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Horizontal Visual Category Strip */}
                <div className="products-category-strip" role="tablist" aria-label="Filter by category">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={categoryId === "all"}
                    className={`category-strip-item ${
                      categoryId === "all" ? "active" : ""
                    }`}
                    onClick={() => changeCategory("all")}
                  >
                    <div className="category-strip-item__media category-strip-item__media--all">
                      <i className="bi bi-grid-fill" aria-hidden="true" />
                    </div>
                    <span>All Categories</span>
                  </button>

                  {categories.map((cat) => {
                    const thumb =
                      cat.image ||
                      getCategoryImages(cat.slug)[0] ||
                      `/images/categories/${cat.slug}.webp`;

                    return (
                      <button
                        type="button"
                        key={cat.id}
                        role="tab"
                        aria-selected={categoryId === cat.id}
                        className={`category-strip-item ${
                          categoryId === cat.id ? "active" : ""
                        }`}
                        onClick={() => changeCategory(cat.id)}
                      >
                        <div className="category-strip-item__media">
                          <img src={thumb} alt={cat.name} loading="lazy" />
                        </div>
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}
                </div>

                {hasActiveFilters && (
                  <div className="products-page__active-bar">
                    <span>Active filters applied</span>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="products-page__clear"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}

                {/* Product Grid */}
                {currentProducts.length > 0 ? (
                  <div className="products-page__grid">
                    {currentProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="products-page__empty">
                    <i className="bi bi-search" aria-hidden="true" />
                    <h3>No products found</h3>
                    <p>Try changing your search or adjusting the filters.</p>
                    <button type="button" onClick={resetFilters}>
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
                      onClick={() => setCurrentPage((page) => page - 1)}
                      aria-label="Previous page"
                    >
                      <i className="bi bi-chevron-left" aria-hidden="true" />
                    </button>

                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1
                    ).map((page) => (
                      <button
                        type="button"
                        key={page}
                        className={currentPage === page ? "active" : ""}
                        onClick={() => setCurrentPage(page)}
                        aria-current={currentPage === page ? "page" : undefined}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((page) => page + 1)}
                      aria-label="Next page"
                    >
                      <i className="bi bi-chevron-right" aria-hidden="true" />
                    </button>
                  </nav>
                )}
              </div>
            </div>
          </div>
        </section>

        <WhyChooseUs />
      </div>
    </>
  );
}

export default ProductsPage;
