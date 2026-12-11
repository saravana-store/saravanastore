import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  categories,
  getCategoryImages,
} from "../../utils/productHelpers";
import { offerImages } from "../../data/offerImages";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import LocalShowroomSection from "../../components/home/LocalShowroomSection";
import SEO from "../../components/common/SEO";
import { generateBreadcrumbSchema } from "../../utils/schemaGenerators";
import "./CategoriesPage.css";

const categoryIcons: Record<string, string> = {
  mobiles: "bi-phone",
  furniture: "bi-house-door",
  "washing-machines": "bi-water",
  refrigerators: "bi-box",
  "air-conditioners": "bi-snow",
  "led-tvs": "bi-tv",
  "small-home-appliances": "bi-cup-hot",
  fans: "bi-fan",
  "water-heaters": "bi-droplet",
  "audio-systems": "bi-speaker",
  "voltage-stabilizers": "bi-lightning-charge",
  "electrical-appliances": "bi-plug",
  lighting: "bi-lightbulb",
  "inverter-battery": "bi-battery-charging",
};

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

  const promoOfferImage =
    offerImages.find((img) => img.id.includes("general-offers"))?.src ??
    offerImages[0]?.src ??
    "";

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Categories", path: "/categories" },
  ];

  return (
    <>
      <SEO
        title="All Product Categories | Saravana Store Jaggampeta"
        description="Browse all product categories at Saravana Store in Jaggampeta: 5G smartphones, solid wood furniture, washing machines, refrigerators, ACs, LED TVs, and home appliances."
        canonicalPath="/categories"
        keywords="categories Saravana Store Jaggampeta, mobiles, furniture, electronics, home appliances, electricals, Jaggampeta retail showroom"
        schema={generateBreadcrumbSchema(breadcrumbs)}
      />

      <div className="categories-page">
        {/* Hero Banner */}
        <section className="categories-hero">
          <div className="container">
            <div className="categories-hero__content">
              <h1>Explore All Categories</h1>
              <p>Find everything you need, all in one place</p>

              <div className="categories-search">
                <i className="bi bi-search" aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search categories (e.g., Mobiles, ACs, Furniture)..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Search categories"
                />
                {search && (
                  <button type="button" onClick={() => setSearch("")}>
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Categories 4-Column Grid */}
        <section className="categories-content section">
          <div className="container">
            {filteredCategories.length > 0 ? (
              <div className="categories-grid">
                {filteredCategories.map((category) => {
                  const iconClass = categoryIcons[category.id] ?? "bi-plug";
                  const imageSrc =
                    category.image ||
                    getCategoryImages(category.slug)[0] ||
                    `/images/categories/${category.slug}.webp`;

                  return (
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
                          src={imageSrc}
                          alt={`${category.name} showroom section at Saravana Store Jaggampeta`}
                          loading="lazy"
                        />
                      </div>

                      <div className="category-page-card__content">
                        <h2 className="category-page-card__title">
                          <i className={`bi ${iconClass}`} aria-hidden="true" />
                          <span>{category.name}</span>
                        </h2>

                        <span className="category-page-card__link">
                          <span>Explore</span>
                          <i className="bi bi-arrow-right" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="categories-empty">
                <i className="bi bi-search" aria-hidden="true" />
                <h3>No categories found</h3>
                <p>
                  No categories match "{search}". Try searching for another
                  category name.
                </p>
                <button type="button" onClick={() => setSearch("")}>
                  Show all categories
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="categories-promo">
          <div className="container">
            <div className="categories-promo__banner">
              <div className="categories-promo__left">
                <div className="categories-promo__text">
                  <h2>
                    Big Offers
                    <br />
                    <span>on Top Categories!</span>
                  </h2>
                </div>
                <div className="categories-promo__badge">
                  <span>UP TO</span>
                  <strong>50%</strong>
                  <span>OFF</span>
                </div>
              </div>

              {promoOfferImage && (
                <div className="categories-promo__media">
                  <img
                    src={promoOfferImage}
                    alt="Big Offers on Top Categories at Saravana Store"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="categories-promo__action">
                <Link to="/offers" className="categories-promo__cta">
                  <span>Shop Now</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us & Get in Touch */}
        <WhyChooseUs />
        <LocalShowroomSection />
      </div>
    </>
  );
}

export default CategoriesPage;
