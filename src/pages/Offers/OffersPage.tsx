import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import offersData from "../../data/offers.json";
import { offerImages } from "../../data/offerImages";
import { storeConfig } from "../../config/store";
import type { Offer } from "../../types/offer.types";
import {
  categories,
  getCategoryImages,
  getProductBySlug,
} from "../../utils/productHelpers";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import ProductCard from "../Home/ProductCard";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import LocalShowroomSection from "../../components/home/LocalShowroomSection";
import SEO from "../../components/common/SEO";
import { generateBreadcrumbSchema } from "../../utils/schemaGenerators";

import "./OffersPage.css";

const offers = offersData as Offer[];

const offerCategorySlugs = [
  "mobiles",
  "led-tvs",
  "washing-machines",
  "refrigerators",
  "air-conditioners",
  "furniture",
  "small-home-appliances",
];

function OffersPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const activeOffers = useMemo(() => {
    if (!storeConfig.offers.enabled) {
      return [];
    }

    return offers
      .filter((offer) => offer.active === true)
      .map((offer) => ({
        offer,
        product: getProductBySlug(offer.productSlug),
      }))
      .filter((item) => Boolean(item.product));
  }, []);

  const isOffersAvailable = storeConfig.offers.enabled && activeOffers.length > 0;

  const filteredOffers = useMemo(() => {
    if (selectedCategory === "all") {
      return activeOffers;
    }

    return activeOffers.filter(
      (item) => item.product?.categoryId === selectedCategory
    );
  }, [activeOffers, selectedCategory]);

  const offerCategories = useMemo(
    () =>
      offerCategorySlugs
        .map((slug) => categories.find((cat) => cat.slug === slug))
        .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat)),
    []
  );

  const featuredOfferImg =
    offerImages.find((img) => img.id.includes("general-offers"))?.src ??
    offerImages[0]?.src ??
    "";

  const promoCards = [
    {
      id: "mobile-mania",
      title: "Mobile Mania",
      subtitle: "Latest 5G Smartphones & Deals",
      theme: "blue",
      image:
        offerImages.find((img) => img.id.includes("mobile"))?.src ??
        getCategoryImages("mobiles")[0] ??
        "",
      link: "/category/mobiles",
    },
    {
      id: "home-appliances",
      title: "Home Appliances",
      subtitle: "Best Showroom Deals Everyday",
      theme: "orange",
      image:
        offerImages.find((img) => img.id.includes("appliance-offers"))?.src ??
        getCategoryImages("small-home-appliances")[0] ??
        featuredOfferImg,
      link: "/category/small-home-appliances",
    },
    {
      id: "cool-acs",
      title: "Cool Deals",
      subtitle: "on Energy-Saving ACs",
      theme: "navy",
      image: getCategoryImages("air-conditioners")[0] ?? featuredOfferImg,
      link: "/category/air-conditioners",
    },
    {
      id: "upgrade-home",
      title: "Upgrade Your Home",
      subtitle: "with Solid Wood Furniture",
      theme: "rose",
      image:
        offerImages.find((img) => img.id.includes("furniture"))?.src ??
        getCategoryImages("furniture")[0] ??
        "",
      link: "/category/furniture",
    },
    {
      id: "save-tvs",
      title: "Save More",
      subtitle: "on 4K Smart LED TVs",
      theme: "indigo",
      image: getCategoryImages("led-tvs")[0] ?? featuredOfferImg,
      link: "/category/led-tvs",
    },
    {
      id: "more-categories",
      title: "Special Offers",
      subtitle: "on More Categories",
      theme: "teal",
      image: getCategoryImages("washing-machines")[0] ?? featuredOfferImg,
      link: "/categories",
    },
  ];

  const whatsappUrl = buildWhatsAppUrl(
    "Hello! I would like to know about current showroom offers at Saravana Store, Jaggampeta."
  );

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Special Offers", path: "/offers" },
  ];

  return (
    <>
      <SEO
        title="Showroom Offers & Festive Deals | Saravana Store Jaggampeta"
        description="Discover current festive deals and promotional offers on smartphones, electronics, and home appliances at Saravana Store in Jaggampeta, Andhra Pradesh."
        canonicalPath="/offers"
        keywords="electronics offers Jaggampeta, mobile offers Jaggampeta, furniture deals Jaggampeta, Saravana Store offers"
        schema={generateBreadcrumbSchema(breadcrumbs)}
      />

      <div className="offers-page">
        {/* Hero Banner */}
        <section className="offers-hero">
          <div className="container">
            <div className="offers-hero__inner">
              <div className="offers-hero__content">
                <span className="offers-eyebrow">
                  <i className="bi bi-tag-fill" aria-hidden="true" />
                  <span>SARAVANA STORE OFFERS</span>
                </span>

                <h1>
                  Unbeatable
                  <span> Offers</span>
                </h1>

                <p className="offers-hero__pill">Shop More. Save More.</p>
              </div>

              {isOffersAvailable && (
                <div className="offers-hero__badge">
                  <span>UP TO</span>
                  <strong>50%</strong>
                  <span>OFF</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {isOffersAvailable ? (
          <>
            {/* Offer Categories Strip */}
            <section className="offer-categories">
              <div className="container">
                <h2 className="section-heading section-heading--decorated">
                  Offer Categories
                </h2>

                <div className="offer-categories__grid">
                  {offerCategories.map((cat) => {
                    const thumb =
                      cat.image ||
                      getCategoryImages(cat.slug)[0] ||
                      `/images/categories/${cat.slug}.webp`;
                    const isSelected = selectedCategory === cat.id;

                    return (
                      <button
                        type="button"
                        key={cat.id}
                        className={`offer-cat-card ${isSelected ? "active" : ""}`}
                        onClick={() =>
                          setSelectedCategory(isSelected ? "all" : cat.id)
                        }
                      >
                        <div className="offer-cat-card__media">
                          <img src={thumb} alt={cat.name} loading="lazy" />
                        </div>
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    className={`offer-cat-card offer-cat-card--all ${
                      selectedCategory === "all" ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory("all")}
                  >
                    <div className="offer-cat-card__media offer-cat-card__media--icon">
                      <i className="bi bi-gift-fill" aria-hidden="true" />
                    </div>
                    <span>All Offers</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Big Savings Featured Banner */}
            <section className="offers-featured">
              <div className="container">
                <div className="offers-featured__banner">
                  <div className="offers-featured__text">
                    <span className="offers-featured__tag">
                      Limited Time Offer
                    </span>
                    <h2>Big Savings on Top Products!</h2>
                    <p>Grab the best deals before they're gone!</p>
                    <Link to="/products" className="offers-featured__btn">
                      <span>Shop Now</span>
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                  </div>

                  {featuredOfferImg && (
                    <div className="offers-featured__media">
                      <img
                        src={featuredOfferImg}
                        alt="Big Savings on Top Products"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="offers-featured__badge">
                    <span>UP TO</span>
                    <strong>50%</strong>
                    <span>OFF</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 6-Card Category Promo Grid */}
            <section className="offers-promo-section">
              <div className="container">
                <div className="offers-promo-grid">
                  {promoCards.map((card) => (
                    <Link
                      to={card.link}
                      key={card.id}
                      className={`offer-promo-card offer-promo-card--${card.theme}`}
                    >
                      <div className="offer-promo-card__text">
                        <h3>{card.title}</h3>
                        <p>{card.subtitle}</p>
                        <span className="offer-promo-card__cta">
                          <span>Shop Now</span>
                          <i className="bi bi-arrow-right" aria-hidden="true" />
                        </span>
                      </div>

                      {card.image && (
                        <div className="offer-promo-card__media">
                          <img src={card.image} alt={card.title} loading="lazy" />
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* Active Offer Products */}
            <section className="offers-content">
              <div className="container">
                <div className="offers-section-heading">
                  <div>
                    <span className="offers-section-label">DEALS FOR YOU</span>
                    <h2>Available Offers</h2>
                    <p>
                      Explore active showroom offers. Enquire on WhatsApp for
                      today's availability.
                    </p>
                  </div>

                  <span className="offers-count">
                    {filteredOffers.length}{" "}
                    {filteredOffers.length === 1 ? "Offer" : "Offers"}
                  </span>
                </div>

                {filteredOffers.length > 0 ? (
                  <div className="offers-product-grid">
                    {filteredOffers.map(({ offer, product }) => (
                      <div className="offer-product-item" key={offer.id}>
                        {offer.title && (
                          <span className="offer-title">{offer.title}</span>
                        )}

                        <ProductCard product={product!} />

                        {offer.description && (
                          <p className="offer-description">
                            {offer.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="offers-empty-state">
                    <div className="offers-empty-icon">
                      <i className="bi bi-tags" aria-hidden="true" />
                    </div>
                    <h3>No offers in this category</h3>
                    <p>
                      Try selecting "All Offers" to view all currently active
                      showroom deals.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("all")}
                      className="offers-browse-button"
                    >
                      Show All Offers
                    </button>
                  </div>
                )}
              </div>
            </section>
          </>
        ) : (
          /* Offer Unavailable State when enabled === false or no active offers */
          <section className="offers-unavailable">
            <div className="container">
              <div className="offers-empty-state">
                <div className="offers-empty-icon">
                  <i className="bi bi-tag" aria-hidden="true" />
                </div>

                <h2>Offer Unavailable</h2>

                <p>
                  There are no active promotional offers available right now.
                  Please check back soon or explore our complete product
                  collection and showroom categories.
                </p>

                <div className="offers-unavailable__actions">
                  <Link to="/products" className="offers-browse-button">
                    <span>Browse Products</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="offers-whatsapp-button"
                  >
                    <i className="bi bi-whatsapp" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        <WhyChooseUs />
        <LocalShowroomSection />
      </div>
    </>
  );
}

export default OffersPage;
