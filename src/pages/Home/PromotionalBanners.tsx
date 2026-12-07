import { Link } from "react-router-dom";
import { offerImages } from "../../data/offerImages";
import offersData from "../../data/offers.json";
import type { Offer } from "../../types/offer.types";
import { storeConfig } from "../../config/store";
import "./PromotionalBanners.css";

const offers = offersData as Offer[];

const promotions = [
  {
    id: "mobiles",
    image: offerImages.find((image) => image.id.includes("mobile"))?.src,
    theme: "mobile",
    link: "/category/mobiles",
  },
  {
    id: "furniture",
    image: offerImages.find((image) => image.id.includes("furniture"))?.src,
    theme: "furniture",
    link: "/category/furniture",
  },
  {
    id: "offers",
    image: offerImages.find((image) => image.id.includes("electronics"))?.src,
    theme: "offers",
    link: "/offers",
  },
];

function PromotionalBanners() {
  const hasActiveOffer = offers.some((offer) => offer.active === true);

  if (!storeConfig.offers.enabled || !hasActiveOffer) {
    return null;
  }

  return (
    <section className="promotions-section section">
      <div className="container">
        <div className="promotions-grid">
          {promotions.map((promotion) => (
            <article
              key={promotion.id}
              className={`promotion-card promotion-card--${promotion.theme}`}
              style={{
                backgroundImage: `url("${promotion.image ?? ""}")`,
              }}
            >
              <div className="promotion-card__content">
                <Link to={promotion.link} className="promotion-card__button">
                  <span>Explore More</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PromotionalBanners;
