
import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  categories,
  getCategoryImages,
} from "../../utils/productHelpers";
import "./CategoryShortcuts.css";

const categoryIcons = {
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
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollCategories = (direction: "left" | "right") => {
    if (!scrollerRef.current) return;

    scrollerRef.current.scrollBy({
      left: direction === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  return (
    <section className="category-scroller section">
      <div className="container">

        {/* Section heading */}
        <div className="category-scroller__heading">
          <div>
            <span className="category-scroller__eyebrow">
              EXPLORE OUR COLLECTION
            </span>

            <h2 className="section-heading">
              Shop by Category
            </h2>

            <p className="section-description">
              Explore our complete range of products.
            </p>
          </div>

          <Link
            to="/categories"
            className="category-scroller__view-all"
          >
            View All
            <i className="bi bi-chevron-right" style={{ fontSize: 17 }} aria-hidden="true" />
          </Link>
        </div>

        {/* Horizontal category scroller */}
        <div className="category-scroller__wrapper">

          {/* Previous arrow */}
          <button
            type="button"
            className="category-scroller__arrow category-scroller__arrow--left"
            onClick={() => scrollCategories("left")}
            aria-label="Scroll categories left"
          >
            <i className="bi bi-chevron-left" style={{ fontSize: 22 }} aria-hidden="true" />
          </button>

          {/* Category track */}
          <div
            className="category-scroller__track"
            ref={scrollerRef}
          >
            {categories.map((category) => {
              const iconClass =
                categoryIcons[
                  category.id as keyof typeof categoryIcons
                ] ?? "bi-plug";

              return (
                <Link
                  to={`/category/${category.slug}`}
                  className="category-circle-item"
                  key={category.id}
                >
                  <div className="category-circle-item__image">

                    {/* Fallback icon */}
                    <span className="category-circle-item__fallback">
                      <i className={`bi ${iconClass}`} style={{ fontSize: 38 }} aria-hidden="true" />
                    </span>

                    {/* Actual image will be added later */}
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

                  </div>

                  <span className="category-circle-item__name">
                    {category.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Next arrow */}
          <button
            type="button"
            className="category-scroller__arrow category-scroller__arrow--right"
            onClick={() => scrollCategories("right")}
            aria-label="Scroll categories right"
          >
            <i className="bi bi-chevron-right" style={{ fontSize: 22 }} aria-hidden="true" />
          </button>

        </div>
      </div>
    </section>
  );
}

export default CategoryShortcuts;
