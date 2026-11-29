
import { Link } from "react-router-dom";
import { categories } from "../../utils/productHelpers";
import { storeConfig } from "../../config/store";
import "./Footer.css";

function Footer() {
  const whatsappNumber = storeConfig.whatsapp.number;

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        storeConfig.whatsapp.defaultMessage
      )}`
    : "";

  const socialLinks = [
    {
      id: "instagram",
      label: "Instagram",
      url: storeConfig.socialLinks.instagram,
      icon: "bi-instagram",
    },
    {
      id: "whatsapp",
      label: "WhatsApp Channel",
      url: storeConfig.socialLinks.whatsappChannel,
      icon: "bi-whatsapp",
    },
  ].filter((item) => item.url);

  const categoryLinks = categories.slice(0, 7);

  return (
    <footer className="site-footer">
      <div className="container">

        {/* MAIN FOOTER */}

        <div className="site-footer__main">

          {/* BRAND INFORMATION */}

          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo">
              <img
                src="/images/saravan-mobiles-logo.png"
                alt="Saravana Store"
                className="site-footer__logo-image"
              />
              <span>Saravana Mobiles</span>
            </Link>

            <p className="site-footer__description">
              {storeConfig.description}
            </p>

            {storeConfig.contact.address && (
              <div className="site-footer__contact-item">
                <i
                  className="bi bi-geo-alt"
                  aria-hidden="true"
                />
                <span>{storeConfig.contact.address}</span>
              </div>
            )}

            {storeConfig.contact.phone && (
              <a
                href={`tel:${storeConfig.contact.phone}`}
                className="site-footer__contact-item"
              >
                <i
                  className="bi bi-telephone"
                  aria-hidden="true"
                />
                <span>{storeConfig.contact.phone}</span>
              </a>
            )}

            {storeConfig.contact.email && (
              <a
                href={`mailto:${storeConfig.contact.email}`}
                className="site-footer__contact-item"
              >
                <i
                  className="bi bi-envelope"
                  aria-hidden="true"
                />
                <span>{storeConfig.contact.email}</span>
              </a>
            )}
          </div>

          {/* QUICK LINKS */}

          <div className="site-footer__column">
            <h3>Quick Links</h3>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/categories">All Categories</Link></li>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/offers">Special Offers</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* SHOP CATEGORIES */}

          <div className="site-footer__column">
            <h3>Shop by Category</h3>

            <ul>
              {categoryLinks.map((category) => (
                <li key={category.id}>
                  <Link to={`/category/${category.slug}`}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/categories"
              className="site-footer__view-all"
            >
              View all categories
              <i
                className="bi bi-arrow-up-right"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* SOCIAL LINKS */}

          <div className="site-footer__column site-footer__social">
            <h3>Connect With Us</h3>

            <p>
              Follow our updates and contact us for product enquiries.
            </p>

            {socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-link"
              >
                <i
                  className={`bi ${item.icon}`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
                <i
                  className="bi bi-arrow-up-right"
                  aria-hidden="true"
                />
              </a>
            ))}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-link"
              >
                <i
                  className="bi bi-whatsapp"
                  aria-hidden="true"
                />
                <span>WhatsApp Enquiry</span>
                <i
                  className="bi bi-arrow-up-right"
                  aria-hidden="true"
                />
              </a>
            )}

            {storeConfig.contact.email && (
              <a
                href={`mailto:${storeConfig.contact.email}`}
                className="site-footer__social-link"
              >
                <i
                  className="bi bi-envelope"
                  aria-hidden="true"
                />
                <span>Email Us</span>
                <i
                  className="bi bi-arrow-up-right"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>

        {/* STORE LOCATIONS */}

        <section className="site-footer__locations">

          <div className="site-footer__locations-heading">
            <div>
              <span>OUR LOCATION</span>
              <h3>Find Us in Jaggampeta</h3>
              <p>
                Explore our stores and find the right location for your needs.
              </p>
            </div>
          </div>

          <div className="site-footer__map-grid">
            {storeConfig.locations.map((location) => (
              <article
                className="site-footer__map-card"
                key={location.id}
              >
                <div className="site-footer__map-title">
                  <div>
                    <h4>{location.name}</h4>
                    <p className="site-footer__branch-desc">{location.description}</p>
                  </div>

                  <span className="site-footer__branch-icon">
                    <i className="bi bi-shop" aria-hidden="true" />
                  </span>
                </div>

                <div className="site-footer__map-frame">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(location.mapQuery)}&output=embed`}
                    title={`Map showing ${location.name}`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>

                <div className="site-footer__branch-details">
                  <p>
                    <i className="bi bi-geo-alt" aria-hidden="true" />
                    <span>{location.address}</span>
                  </p>
                  <p>
                    <i className="bi bi-clock" aria-hidden="true" />
                    <span>{location.timing}</span>
                  </p>
                  <p>
                    <i className="bi bi-telephone" aria-hidden="true" />
                    <span>{location.phone}</span>
                  </p>
                </div>

                {location.mapsUrl && (
                  <a
                    href={location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__map-link"
                  >
                    <span>Get Directions</span>
                    <i
                      className="bi bi-arrow-up-right"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* COPYRIGHT */}

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} {storeConfig.name}.
            All rights reserved.
          </p>

          <p>Designed with care.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
