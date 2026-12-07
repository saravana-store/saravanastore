import { storeConfig } from "../../config/store";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import "./LocalShowroomSection.css";

export function LocalShowroomSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello! I am planning to visit Saravana Store in Jaggampeta and would like showroom directions and product details."
  );

  const primaryLocation = storeConfig.locations[0];
  const mapQuery =
    primaryLocation?.mapQuery ??
    "Saravana Store, Jaggampeta, Andhra Pradesh 533435";

  return (
    <section className="local-showroom section" aria-labelledby="showroom-heading">
      <div className="container">
        <h2 id="showroom-heading" className="section-heading section-heading--decorated">
          Get in Touch
        </h2>

        <div className="get-in-touch__grid">
          <div className="get-in-touch__info">
            <div className="get-in-touch__block">
              <div className="get-in-touch__icon">
                <i className="bi bi-geo-alt-fill" aria-hidden="true" />
              </div>
              <div>
                <h3>Visit Our Store</h3>
                <p>
                  Saravana Store,
                  <br />
                  {storeConfig.contact.addressLocality}, {storeConfig.contact.addressRegion}
                </p>
              </div>
            </div>

            <div className="get-in-touch__block">
              <div className="get-in-touch__icon">
                <i className="bi bi-telephone-fill" aria-hidden="true" />
              </div>
              <div>
                <h3>Call Us</h3>
                <a href={`tel:${storeConfig.contact.phone}`} className="get-in-touch__phone">
                  {storeConfig.contact.displayPhone}
                </a>
                <p>Mon - Sun : 9:30 AM - 9:30 PM</p>
              </div>
            </div>

            <div className="get-in-touch__block">
              <div className="get-in-touch__icon">
                <i className="bi bi-chat-dots-fill" aria-hidden="true" />
              </div>
              <div>
                <h3>Follow Us</h3>
                <div className="get-in-touch__socials">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill social-pill--whatsapp"
                    aria-label="WhatsApp"
                    title="Chat on WhatsApp"
                  >
                    <i className="bi bi-whatsapp" aria-hidden="true" />
                  </a>
                  <a
                    href={`tel:${storeConfig.contact.phone}`}
                    className="social-pill social-pill--phone"
                    aria-label="Call Store"
                    title="Call Store"
                  >
                    <i className="bi bi-telephone-fill" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${storeConfig.contact.email}`}
                    className="social-pill social-pill--email"
                    aria-label="Email Store"
                    title="Email Store"
                  >
                    <i className="bi bi-envelope-fill" aria-hidden="true" />
                  </a>
                  <a
                    href={primaryLocation?.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill social-pill--maps"
                    aria-label="Google Maps Directions"
                    title="Get Directions"
                  >
                    <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="get-in-touch__map">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
              title="Saravana Store Jaggampeta Location Map"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocalShowroomSection;
