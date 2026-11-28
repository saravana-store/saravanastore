import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import type { Product } from "../../types/product.types";
import { findCategoryPathBySlugs } from "../../utils/categoryHelpers";
import {
  getCategoryImages,
  getProductsByCategory,
} from "../../utils/productHelpers";
import ProductCard from "../../pages/Home/ProductCard";
import SEO from "../../components/common/SEO";
import FAQSection from "../../components/common/FAQSection";
import { siteFAQs } from "../../data/faqs";
import { categorySEOData } from "../../data/categorySeo";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "../../utils/schemaGenerators";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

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

  const inverterWhatsAppUrl = buildWhatsAppUrl(
    `Hello Saravana Store, I am inquiring about Home Inverters and Tubular Batteries at your Jaggampeta showroom. Please share recommended capacities and store offers.`
  );

  return (
    <section className="category-page__section">
      <div className="category-page__products-heading">
        <div>
          <h2>Products in {categoryName}</h2>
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

          <h3>Available on Custom Showroom Enquiry</h3>

          <p>
            We supply leading brands for this category directly through our
            Jaggampeta showroom. Contact our team on WhatsApp for model
            availability, capacities, and store deals.
          </p>

          <a
            href={inverterWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="category-empty__reset"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}
          >
            <i className="bi bi-whatsapp" aria-hidden="true" />
            Enquire for {categoryName} on WhatsApp
          </a>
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
        <SEO
          title="Category Not Found | Saravana Store Jaggampeta"
          description="The category you are looking for does not exist. Browse our complete product range at Saravana Store, Jaggampeta."
          robots="noindex, follow"
        />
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

  const seoData = categorySEOData[currentCategory.slug] ?? {
    title: `${currentCategory.name} in Jaggampeta | Saravana Store`,
    description: `Explore ${currentCategory.name} at Saravana Store in Jaggampeta, Andhra Pradesh. Check models, specifications, and enquire on WhatsApp for store offers.`,
    keywords: `${currentCategory.name.toLowerCase()} in Jaggampeta, ${currentCategory.name.toLowerCase()} shop Jaggampeta, Saravana Store Jaggampeta`,
    localIntro: currentCategory.description,
  };

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Categories", path: "/categories" },
    ...categoryPath.map((item, idx) => ({
      name: item.name,
      path: `/category/${categoryPath
        .slice(0, idx + 1)
        .map((p) => p.slug)
        .join("/")}`,
    })),
  ];

  const categoryFaqs = siteFAQs[currentCategory.slug] ?? [];
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);
  const faqSchema = generateFAQSchema(categoryFaqs);

  const schemas = [
    breadcrumbSchema,
    ...(faqSchema ? [faqSchema] : []),
  ];

  return (
    <>
      <SEO
        title={seoData.title}
        description={seoData.description}
        canonicalPath={`/category/${currentCategory.slug}`}
        keywords={seoData.keywords}
        schema={schemas}
      />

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

        {/* Category heading & localized introductory description */}
        <section className="category-page__header">
          <h1>{currentCategory.name} in Jaggampeta</h1>

          {seoData.localIntro && <p>{seoData.localIntro}</p>}
        </section>

        {categoryImages.length > 0 && (
          <section
            className="category-page__gallery"
            aria-label={`${currentCategory.name} showcase photos`}
          >
            <div className="category-page__gallery-header">
              <h2>Store Showcase &amp; Real Photos</h2>
              <span className="category-page__gallery-count">
                {categoryImages.length} Real Photos
              </span>
            </div>
            <div className="category-page__gallery-track">
              {categoryImages.slice(0, 8).map((image, index) => (
                <div className="category-page__gallery-item" key={image}>
                  <img
                    src={image}
                    alt={`${currentCategory.name} display at Saravana Store Jaggampeta (photo ${index + 1})`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Products Section */}
        <CategoryProductsSection
          key={currentCategory.id}
          products={products}
          categoryName={currentCategory.name}
        />

        {/* Category FAQs */}
        {categoryFaqs.length > 0 && (
          <FAQSection
            title={`${currentCategory.name} – Frequently Asked Questions`}
            subtitle={`Common buyer questions about ${currentCategory.name.toLowerCase()} at our Jaggampeta showroom.`}
            faqs={categoryFaqs}
          />
        )}
      </main>
    </>
  );
}

export default CategoryPage;
