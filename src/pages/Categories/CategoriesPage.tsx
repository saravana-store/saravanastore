import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  categories,
  getCategoryImages,
} from "../../utils/productHelpers";
import SEO from "../../components/common/SEO";
import { generateBreadcrumbSchema } from "../../utils/schemaGenerators";
import "./CategoriesPage.css";

function CategoriesPage() {
  const [search, setSearch] = useState("");

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return categories;
    }

    return categories.filter((category) =>
      category.name.toLowerCase().includes(query)
    );
  }, [search]);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Categories", path: "/categories" },
  ];

  return (
    <>
      <SEO
        title="All Product Categories | Saravana Store Jaggampeta"
        description="Browse all 14 product categories at Saravana Store in Jaggampeta: 5G smartphones, solid wood furniture, washing machines, refrigerators, ACs, LED TVs, and home appliances."
        canonicalPath="/categories"
        keywords="categories Saravana Store Jaggampeta, mobiles, furniture, electronics, home appliances, electricals, Jaggampeta retail showroom"
        schema={generateBreadcrumbSchema(breadcrumbs)}
      />

      <div className="categories-page">
        <section className="categories-hero">
          <div className="container">
            <span className="categories-hero__eyebrow">
              EXPLORE SARAVANA STORE
            </span>

            <h1>Explore Our Showroom Categories</h1>

            <p>
              Discover 5G mobiles, solid wood furniture, major electronics and everything
              you need for your home in Jaggampeta.
            </p>

            <div className="categories-search">
              <i className="bi bi-search" style={{ fontSize: 20 }} aria-hidden="true" />

              <input
                type="search"
                placeholder="Search categories (e.g., Mobiles, ACs, Furniture)..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search categories"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="categories-content section">
          <div className="container">
            <div className="categories-content__heading">
              <div>
                <h2 className="section-heading">
                  Shop by Category
                </h2>

                <p className="section-description">
                  Browse our complete multi-category showroom collections in Jaggampeta.
                </p>
              </div>

              <span className="categories-content__count">
                {filteredCategories.length} Categories
              </span>
            </div>

            {filteredCategories.length > 0 ? (
              <div className="categories-grid">
                {filteredCategories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/category/${category.slug}`}
                    className="category-page-card"
                  >
                    <div className="category-page-card__image">
                      <img
                        className={
                          category.slug === "mobiles"
                            ? "category-thumb--mobile"
                            : undefined
                        }
                        src={
                          category.image ||
                          getCategoryImages(category.slug)[0] ||
                          `/images/categories/${category.slug}.webp`
                        }
                        alt={`${category.name} showroom section at Saravana Store Jaggampeta`}
                        loading="lazy"
                      />
                    </div>

                    <div className="category-page-card__content">
                      <h3>{category.name}</h3>

                      <p>{category.description}</p>

                      <span className="category-page-card__link">
                        Explore Collection
                        <i className="bi bi-arrow-right" style={{ fontSize: 16 }} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="categories-empty">
                <i className="bi bi-search" style={{ fontSize: 28 }} aria-hidden="true" />

                <h3>No categories found</h3>

                <p>
                  No categories match "{search}". Try searching for another
                  category name.
                </p>

                <button
                  type="button"
                  onClick={() => setSearch("")}
                >
                  Show all categories
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}

export default CategoriesPage;
