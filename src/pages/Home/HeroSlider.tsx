import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HeroSlider.css";

const slides = [
  {
    id: 1,
    banner: "/images/banners/saravana-mobiles-home-hero.jpg",
    label: "Complete electronics, smartphones and home appliances collection at Saravana Store",
    eyebrow: "SARAVANA MOBILES • JAGGAMPETA",
    title: "Saravana Mobiles",
    highlight: "& Home Store",
    description:
      "Your trusted showroom for the latest 5G smartphones, solid wood furniture, and genuine home electronics with official brand warranty.",
    theme: "blue",
  },
  {
    id: 2,
    banner: "/images/banners/saravana-mobiles-smartphones-hero.jpg",
    label: "Latest 5G smartphones and mobile technology at Saravana Store",
    eyebrow: "LATEST 5G SMARTPHONES & TECH",
    title: "Flagship Mobiles",
    highlight: "& Smart Gadgets",
    description:
      "Explore top smartphone brands including Apple, Samsung, Vivo, OnePlus, and more with exciting showroom deals and display care.",
    theme: "gold",
  },
  {
    id: 3,
    banner: "/images/banners/saravana-mobiles-home-appliances-hero.jpg",
    label: "Home appliances, cooling and kitchen essentials at Saravana Store",
    eyebrow: "HOME APPLIANCES & ELECTRONICS",
    title: "Smart Appliances",
    highlight: "For Every Home",
    description:
      "Shop inverter ACs, frost-free refrigerators, washing machines, 4K LED TVs, and kitchen essentials built for modern living.",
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
        <div className="hero-slide__scrim" aria-hidden="true" />

        <div className="container hero-slide__action">
          <div className="hero-slide__content">
            <span className="hero-slide__eyebrow">
              <i className="bi bi-stars" aria-hidden="true" />
              <span>{activeSlide.eyebrow}</span>
            </span>

            <h2 className="hero-slide__title">
              {activeSlide.title} <span>{activeSlide.highlight}</span>
            </h2>

            <p className="hero-slide__desc">{activeSlide.description}</p>

            <div className="hero-slide__buttons">
              <Link to="/categories" className="hero-view-more">
                <span>Explore Collections</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>

              <Link to="/offers" className="hero-offers-button">
                <span>View Offers</span>
              </Link>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="hero-edge-arrow hero-edge-arrow--prev"
          onClick={showPrevious}
          aria-label="Previous slide"
        >
          <i className="bi bi-chevron-left" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="hero-edge-arrow hero-edge-arrow--next"
          onClick={showNext}
          aria-label="Next slide"
        >
          <i className="bi bi-chevron-right" aria-hidden="true" />
        </button>

        <div className="hero-pagination" aria-label="Hero slide pagination">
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
      </div>
    </section>
  );
}

export default HeroSlider;
