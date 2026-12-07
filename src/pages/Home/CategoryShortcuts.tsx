import { Link } from "react-router-dom";
import {
  categories,
  getCategoryImages,
} from "../../utils/productHelpers";
import "./CategoryShortcuts.css";

const categoryIcons: Record<string, string> = {
  mobiles: "bi-phone",
  furniture: "bi-house",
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

function CategoryShortcuts() {
  const featuredCategories = categories.slice(0, 7);

  return (
    <section className="category-showcase section">
      <div className="container">
        <h2 className="section-heading section-heading--decorated">
          Shop by Category
        </h2>

        <div className="category-showcase__grid">
          {featuredCategories.map((category) => {
            const iconClass = categoryIcons[category.id] ?? "bi-plug";
            const imgSrc =
              category.image ||
              getCategoryImages(category.slug)[0] ||
              `/images/categories/${category.slug}.webp`;

            return (
              <Link
                to={`/category/${category.slug}`}
                className="category-card"
                key={category.id}
              >
                <div className="category-card__media">
                  <span className="category-card__fallback" aria-hidden="true">
                    <i className={`bi ${iconClass}`} />
                  </span>
                  <img
                    className={
                      category.slug === "mobiles"
                        ? "category-thumb--mobile"
                        : undefined
                    }
                    src={imgSrc}
                    alt={category.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <span className="category-card__name">{category.name}</span>
              </Link>
            );
          })}

          <Link to="/categories" className="category-card category-card--more">
            <div className="category-card__media category-card__media--more">
              <i className="bi bi-grid-fill" aria-hidden="true" />
            </div>
            <span className="category-card__name">More</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CategoryShortcuts;
