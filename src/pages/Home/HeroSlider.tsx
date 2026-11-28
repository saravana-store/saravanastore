
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HeroSlider.css";

const slides = [
  {
    id: 1,
    banner: "/images/banners/diwali-hero-01.png",
    label: "Diwali festive deals on home appliances, electronics and furniture",
    theme: "blue",
  },
  {
    id: 2,
    banner: "/images/banners/diwali-hero-02.png",
    label: "Diwali mega deals across all categories",
    theme: "gold",
  },
  {
    id: 3,
    banner: "/images/banners/diwali-hero-03.png",
    label: "Diwali festive offers for your home",
    theme: "green",
  },
];

function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? slides.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === slides.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section className="hero-section">
      <div
        className={`hero-slide hero-slide--${activeSlide.theme}`}
        style={{
          backgroundImage: `url("${activeSlide.banner}")`,
        }}
        role="img"
        aria-label={activeSlide.label}
      >
        <div className="container hero-slide__action">
          <div className="hero-slide__buttons">
            <Link to="/categories" className="hero-view-more">
              Explore Categories
              <i className="bi bi-grid" aria-hidden="true" />
            </Link>

            <Link to="/offers" className="hero-offers-button">
              View Offers
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="hero-controls container">
          <div className="hero-pagination">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`hero-dot ${
                  activeIndex === index ? "hero-dot--active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>

          <div className="hero-arrows">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous slide"
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next slide"
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSlider;
