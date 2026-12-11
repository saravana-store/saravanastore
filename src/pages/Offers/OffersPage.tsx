import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import offersData from "../../data/offers.json";
import {
  featuredOffer,
  featuredOfferImage,
  promoOffers,
} from "../../data/promoOffers";
import { storeConfig } from "../../config/store";
import type { Offer } from "../../types/offer.types";
import {
  categories,
  getCategoryImages,
  getProductBySlug,
} from "../../utils/productHelpers";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import ProductCard from "../Home/ProductCard";
import OfferStatusBadge from "../../components/offers/OfferStatusBadge";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import LocalShowroomSection from "../../components/home/LocalShowroomSection";
import SEO from "../../components/common/SEO";
import { generateBreadcrumbSchema } from "../../utils/schemaGenerators";

import "./OffersPage.css";

const offers = offersData as Offer[];

type OfferStatusFilter = "all" | "valid" | "expired";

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
  const [statusFilter, setStatusFilter] = useState<OfferStatusFilter>("all");

  const allOffers = useMemo(() => {
    if (!storeConfig.offers.enabled) {
      return [];
    }

    return offers
      .map((offer) => ({
        offer,
        product: getProductBySlug(offer.productSlug),
      }))
      .filter(
        (
          item
        ): item is {
          offer: Offer;
          product: NonNullable<ReturnType<typeof getProductBySlug>>;
        } => Boolean(item.product)
      )
      .sort((a, b) => Number(b.offer.valid) - Number(a.offer.valid));
  }, []);

  const isOffersAvailable = storeConfig.offers.enabled && allOffers.length > 0;

  const hasAnyValidOffer = useMemo(
    () =>
      allOffers.some((item) => item.offer.valid) ||
      featuredOffer.valid ||
      promoOffers.some((promo) => promo.valid),
    [allOffers]
  );

  const categoryOffers = useMemo(() => {
    if (selectedCategory === "all") {
      return allOffers;
    }

    return allOffers.filter(
      (item) => item.product.categoryId === selectedCategory
    );
  }, [allOffers, selectedCategory]);

  const validCount = useMemo(
    () => categoryOffers.filter((item) => item.offer.valid).length,
    [categoryOffers]
  );
  const expiredCount = categoryOffers.length - validCount;

  const filteredOffers = useMemo(() => {
    if (statusFilter === "valid") {
      return categoryOffers.filter((item) => item.offer.valid);
    }

    if (statusFilter === "expired") {
      return categoryOffers.filter((item) => !item.offer.valid);
    }

    return categoryOffers;
  }, [categoryOffers, statusFilter]);

  const offerCategories = useMemo(
    () =>
      offerCategorySlugs
        .map((slug) => categories.find((cat) => cat.slug === slug))
        .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat)),
    []
  );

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

              {isOffersAvailable && hasAnyValidOffer && (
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
                <div
                  className={`offers-featured__banner ${
                    !featuredOffer.valid
                      ? "offers-featured__banner--expired"
                      : ""
                  }`}
                >
                  <div className="offers-featured__text">
                    <div className="offers-featured__tags">
                      <span className="offers-featured__tag">
                        {featuredOffer.tag}
                      </span>
                      <OfferStatusBadge valid={featuredOffer.valid} />
                    </div>
                    <h2>{featuredOffer.title}</h2>
                    <p>{featuredOffer.subtitle}</p>
                    {featuredOffer.valid ? (
                      <Link
                        to={featuredOffer.ctaLink}
                        className="offers-featured__btn"
                      >
                        <span>{featuredOffer.ctaLabel}</span>
                        <i className="bi bi-arrow-right" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span
                        className="offers-featured__btn offers-featured__btn--expired"
                        aria-disabled="true"
                      >
                        <span>Offer Expired</span>
                      </span>
                    )}
                  </div>

                  {featuredOfferImage && (
                    <div className="offers-featured__media">
                      <img
                        src={featuredOfferImage}
                        alt={featuredOffer.title}
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="offers-featured__badge">
                    <span>UP TO</span>
                    <strong>{featuredOffer.discountPercent}</strong>
                    <span>OFF</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 6-Card Category Promo Grid */}
            <section className="offers-promo-section">
              <div className="container">
                <div className="offers-promo-grid">
                  {promoOffers.map((card) => {
                    const cardContent = (
                      <>
                        <div className="offer-promo-card__text">
                          <OfferStatusBadge
                            valid={card.valid}
                            className="offer-promo-card__status"
                          />
                          <h3>{card.title}</h3>
                          <p>{card.subtitle}</p>
                          <span className="offer-promo-card__cta">
                            <span>
                              {card.valid ? "Shop Now" : "Offer Expired"}
                            </span>
                            {card.valid && (
                              <i
                                className="bi bi-arrow-right"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        </div>

                        {card.image && (
                          <div className="offer-promo-card__media">
                            <img
                              src={card.image}
                              alt={card.title}
                              loading="lazy"
                            />
                          </div>
                        )}
                      </>
                    );

                    return card.valid ? (
                      <Link
                        to={card.link}
                        key={card.id}
                        className={`offer-promo-card offer-promo-card--${card.theme}`}
                      >
                        {cardContent}
                      </Link>
                    ) : (
                      <div
                        key={card.id}
                        className={`offer-promo-card offer-promo-card--${card.theme} offer-promo-card--expired`}
                        aria-disabled="true"
                      >
                        {cardContent}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Showroom Offers */}
            <section className="offers-content">
              <div className="container">
                <div className="offers-section-heading">
                  <div>
                    <span className="offers-section-label">DEALS FOR YOU</span>
                    <h2>Showroom Offers</h2>
                    <p>
                      Explore our showroom offers with live validity status.
                      Enquire on WhatsApp for today's availability.
                    </p>
                  </div>

                  <div className="offers-section-controls">
                    <div
                      className="offers-status-filters"
                      role="group"
                      aria-label="Filter offers by status"
                    >
                      {(["all", "valid", "expired"] as const).map((status) => {
                        const count =
                          status === "all"
                            ? categoryOffers.length
                            : status === "valid"
                              ? validCount
                              : expiredCount;
                        const label =
                          status === "all"
                            ? "All"
                            : status === "valid"
                              ? "Valid"
                              : "Expired";

                        return (
                          <button
                            key={status}
                            type="button"
                            className={`offers-status-pill offers-status-pill--${status} ${
                              statusFilter === status ? "active" : ""
                            }`}
                            onClick={() => setStatusFilter(status)}
                          >
                            <span>{label}</span>
                            <span className="offers-status-pill__count">
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {filteredOffers.length > 0 ? (
                  <div className="offers-product-grid">
                    {filteredOffers.map(({ offer, product }) => (
                      <div
                        className={`offer-product-item ${
                          !offer.valid ? "offer-product-item--expired" : ""
                        }`}
                        key={offer.id}
                      >
                        <div className="offer-product-item__header">
                          <OfferStatusBadge valid={offer.valid} />
                          {offer.title && (
                            <span className="offer-title">{offer.title}</span>
                          )}
                        </div>

                        <div className="offer-product-item__card">
                          <ProductCard product={product} />
                        </div>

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
                    <h3>
                      {statusFilter === "expired"
                        ? "No expired offers"
                        : statusFilter === "valid"
                          ? "No valid offers match this filter"
                          : "No offers in this category"}
                    </h3>
                    <p>
                      Try resetting the category or status filter to view all
                      available showroom offers.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("all");
                        setStatusFilter("all");
                      }}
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
          /* Offer Unavailable State when enabled === false or no offers configured */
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
