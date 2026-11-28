import { Link } from "react-router-dom";

import offersData from "../../data/offers.json";
import type { Offer } from "../../types/offer.types";
import { getProductBySlug } from "../../utils/productHelpers";
import ProductCard from "../Home/ProductCard";
import SEO from "../../components/common/SEO";
import { generateBreadcrumbSchema } from "../../utils/schemaGenerators";

import "./OffersPage.css";

const offers = offersData as Offer[];

function OffersPage() {
  const activeOffers = offers
    .filter((offer) => offer.active)
    .map((offer) => ({
      offer,
      product: getProductBySlug(offer.productSlug),
    }))
    .filter(
      (item) =>
        item.product &&
        item.product.price !== undefined &&
        item.product.originalPrice !== undefined &&
        item.product.originalPrice > item.product.price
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
      <section className="offers-hero">
        <div className="offers-hero-content">
          <span className="offers-eyebrow">
            <i className="bi bi-tag" style={{ fontSize: 16 }} aria-hidden="true" />
            SARAVANA STORE OFFERS
          </span>

          <h1>Special Offers & Deals</h1>

          <p>
            Explore our current product offers. Contact us on WhatsApp
            for details and availability.
          </p>

          <Link to="/products" className="offers-hero-link">
            Explore Products <i className="bi bi-arrow-right" style={{ fontSize: 17 }} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="offers-content">
        <div className="offers-section-heading">
          <div>
            <span className="offers-section-label">DEALS FOR YOU</span>
            <h2>Available Offers</h2>
            <p>Discover products with active promotional prices.</p>
          </div>

          <span className="offers-count">
            {activeOffers.length}{" "}
            {activeOffers.length === 1 ? "Offer" : "Offers"}
          </span>
        </div>

        {activeOffers.length > 0 ? (
          <div className="offers-product-grid">
            {activeOffers.map(({ offer, product }) => (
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
              <i className="bi bi-tags" style={{ fontSize: 32 }} aria-hidden="true" />
            </div>

            <h3>No active offers right now</h3>

            <p>
              We don't have any published promotional offers at the moment.
              Please explore our product collection or contact us for
              enquiries.
            </p>

            <Link to="/products" className="offers-browse-button">
              Browse Products <i className="bi bi-arrow-right" style={{ fontSize: 17 }} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
    </div>
    </>
  );
}

export default OffersPage;