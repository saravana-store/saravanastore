import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  categories,
  getCategoryImages,
} from "../../utils/productHelpers";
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

  return (
    <div className="categories-page">
      <section className="categories-hero">
        <div className="container">
          <span className="categories-hero__eyebrow">
            EXPLORE SARAVANA STORE
          </span>

          <h1>Explore Our Categories</h1>

          <p>
            Discover mobiles, furniture, electronics and everything
            you need for your home.
          </p>

          <div className="categories-search">
            <i className="bi bi-search" style={{ fontSize: 20 }} aria-hidden="true" />

            <input
              type="search"
              placeholder="Search categories..."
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
                Browse our complete product collections.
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
                      alt={category.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                    <span className="category-page-card__arrow">
                      <i className="bi bi-arrow-up-right" style={{ fontSize: 20 }} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="category-page-card__content">
                    <h3>{category.name}</h3>
                    {category.description && (
                      <p>{category.description}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="categories-empty">
              <i className="bi bi-box-seam" style={{ fontSize: 38 }} aria-hidden="true" />

              <h3>No categories found</h3>

              <p>
                Try searching with another category name.
              </p>

              <button
                type="button"
                onClick={() => setSearch("")}
              >
                View all categories
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default CategoriesPage;