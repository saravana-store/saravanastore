import { Link } from "react-router-dom";
import { storeConfig } from "../../config/store";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import "./Footer.css";

function Footer() {
  const whatsappUrl = buildWhatsAppUrl(storeConfig.whatsapp.defaultMessage);
  const primaryLocation = storeConfig.locations[0];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          {/* BRAND */}
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo">
              <img
                src="/images/saravan-mobiles-logo.png"
                alt="Saravana Store"
                className="site-footer__logo-image"
              />
              <span className="site-footer__logo-text">
                <strong>SARAVANA</strong>
                <span>STORE</span>
              </span>
            </Link>

            <p className="site-footer__tagline">Shop Smart. Live Better.</p>
          </div>

          {/* QUICK LINKS */}
          <div className="site-footer__column">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/offers">Offers</Link></li>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* OUR SERVICES */}
          <div className="site-footer__column">
            <h3>Our Services</h3>
            <ul>
              <li><Link to="/products">Genuine Products</Link></li>
              <li><Link to="/offers">Festive Offers</Link></li>
              <li><Link to="/categories">Brand Warranty</Link></li>
              <li><Link to="/contact">Showroom Support</Link></li>
            </ul>
          </div>

          {/* GET IN TOUCH */}
          <div className="site-footer__column">
            <h3>Get In Touch</h3>
            <div className="site-footer__contact-list">
              <a
                href={`tel:${storeConfig.contact.phone}`}
                className="site-footer__contact-item"
              >
                <i className="bi bi-telephone" aria-hidden="true" />
                <span>{storeConfig.contact.displayPhone}</span>
              </a>

              <a
                href={`mailto:${storeConfig.contact.email}`}
                className="site-footer__contact-item"
              >
                <i className="bi bi-envelope" aria-hidden="true" />
                <span>{storeConfig.contact.email}</span>
              </a>

              <div className="site-footer__contact-item">
                <i className="bi bi-geo-alt" aria-hidden="true" />
                <span>
                  {storeConfig.contact.addressLocality},{" "}
                  {storeConfig.contact.addressRegion}
                </span>
              </div>
            </div>
          </div>

          {/* FOLLOW US */}
          <div className="site-footer__column">
            <h3>Follow Us</h3>
            <div className="site-footer__socials">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn footer-social-btn--whatsapp"
                aria-label="WhatsApp"
                title="Chat on WhatsApp"
              >
                <i className="bi bi-whatsapp" aria-hidden="true" />
              </a>

              <a
                href={`tel:${storeConfig.contact.phone}`}
                className="footer-social-btn footer-social-btn--phone"
                aria-label="Call Us"
                title="Call Store"
              >
                <i className="bi bi-telephone-fill" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${storeConfig.contact.email}`}
                className="footer-social-btn footer-social-btn--email"
                aria-label="Email Us"
                title="Email Store"
              >
                <i className="bi bi-envelope-fill" aria-hidden="true" />
              </a>

              {primaryLocation?.mapsUrl && (
                <a
                  href={primaryLocation.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn footer-social-btn--maps"
                  aria-label="Store Location"
                  title="Get Directions"
                >
                  <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* THREE STORE LOCATIONS */}
        <section className="site-footer__locations" aria-label="Our Store Locations">
          <div className="site-footer__locations-header">
            <span>OUR SHOWROOMS</span>
            <h3>Visit Our 3 Store Locations in Jaggampeta</h3>
          </div>

          <div className="site-footer__map-grid">
            {storeConfig.locations.map((location) => (
              <article className="site-footer__map-card" key={location.id}>
                <div className="site-footer__map-frame">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(location.mapQuery)}&output=embed`}
                    title={`Map showing ${location.name}`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>

                <div className="site-footer__map-body">
                  <h4>{location.name}</h4>
                  <p className="site-footer__map-desc">{location.description}</p>
                  <p className="site-footer__map-meta">
                    <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                    <span>{location.address}</span>
                  </p>
                  <p className="site-footer__map-meta">
                    <i className="bi bi-clock-fill" aria-hidden="true" />
                    <span>{location.timing}</span>
                  </p>

                  {location.mapsUrl && (
                    <a
                      href={location.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-footer__map-link"
                    >
                      <span>Get Directions</span>
                      <i className="bi bi-arrow-up-right" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} {storeConfig.name}. All Rights Reserved.</p>
          <p>Jaggampeta, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
