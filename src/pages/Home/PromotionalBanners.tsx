import { Link } from "react-router-dom";
import { offerImages } from "../../data/offerImages";
import "./PromotionalBanners.css";

const promotions = [
  {
    id: "mobiles",
    badge: "FESTIVE SALE",
    title: "Diwali Mobile Festival",
    subtitle: "Extra discounts & exchange offers on latest 5G smartphones",
    image: offerImages.find((image) => image.id.includes("mobile"))?.src,
    theme: "mobile",
    link: "/category/mobiles",
  },
  {
    id: "furniture",
    badge: "FURNITURE CARNIVAL",
    title: "Solid Teak Wood & Cots",
    subtitle: "Handcrafted beds & home furniture with lifetime durability",
    image: offerImages.find((image) => image.id.includes("furniture"))?.src,
    theme: "furniture",
    link: "/category/furniture",
  },
  {
    id: "offers",
    badge: "MEGA ELECTRONICS",
    title: "Home Appliances Gala",
    subtitle: "Up to 50% festive off on Smart TVs, ACs & Refrigerators",
    image: offerImages.find((image) => image.id.includes("electronics"))?.src,
    theme: "offers",
    link: "/offers",
  },
];

function PromotionalBanners() {
  return (
    <section className="promotions-section section">
      <div className="container">
        <div className="promotions-grid">
          {promotions.map((promotion) => (
            <article
              key={promotion.id}
              className={`promotion-card promotion-card--${promotion.theme}`}
              style={{
                backgroundImage: `linear-gradient(to top, rgba(11, 31, 58, 0.92) 0%, rgba(11, 31, 58, 0.45) 55%, rgba(11, 31, 58, 0.2) 100%), url("${promotion.image ?? ""}")`,
              }}
            >
              <div className="promotion-card__content">
                <span className="promotion-card__eyebrow">{promotion.badge}</span>
                <h3>{promotion.title}</h3>
                <p>{promotion.subtitle}</p>
                <Link to={promotion.link} className="promotion-card__button">
                  <span>Explore Offers</span>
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
