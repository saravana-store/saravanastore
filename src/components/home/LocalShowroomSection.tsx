import { storeConfig } from "../../config/store";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import "./LocalShowroomSection.css";

export function LocalShowroomSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello! I am planning to visit Saravana Store in Jaggampeta and would like showroom directions and product details."
  );

  return (
    <section className="local-showroom section" aria-labelledby="showroom-heading">
      <div className="container">
        <div className="local-showroom__card">
          <div className="local-showroom__content">
            <span className="local-showroom__badge">
              <i className="bi bi-geo-alt-fill" aria-hidden="true" />
              VISIT OUR JAGGAMPETA SHOWROOM
            </span>

            <h2 id="showroom-heading" className="local-showroom__title">
              Your Complete Shopping Destination for Mobiles, Furniture &amp; Appliances
            </h2>

            <p className="local-showroom__description">
              Conveniently located on Main Road near the HP Petrol Bunk in Satyaveni Peta,
              Saravana Store serves families across Jaggampeta, Peddapuram, Kirlampudi,
              Gandepalli, and the surrounding Kakinada district. Explore the latest 5G
              smartphones, handcrafted solid wood furniture, and energy-efficient home
              appliances with authorized brand warranties and transparent local pricing.
            </p>

            <div className="local-showroom__details">
              <div className="showroom-detail-item">
                <i className="bi bi-pin-map" aria-hidden="true" />
                <div>
                  <strong>Address</strong>
                  <span>{storeConfig.contact.address}</span>
                </div>
              </div>

              <div className="showroom-detail-item">
                <i className="bi bi-clock" aria-hidden="true" />
                <div>
                  <strong>Showroom Timings</strong>
                  <span>{storeConfig.contact.workingHours}</span>
                </div>
              </div>

              <div className="showroom-detail-item">
                <i className="bi bi-shield-check" aria-hidden="true" />
                <div>
                  <strong>Brand Warranty</strong>
                  <span>100% Genuine Products with Manufacturer Warranty</span>
                </div>
              </div>
            </div>

            <div className="local-showroom__actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-showroom btn-showroom--whatsapp"
              >
                <i className="bi bi-whatsapp" aria-hidden="true" />
                Enquire on WhatsApp
              </a>

              <a
                href={`tel:${storeConfig.contact.phone}`}
                className="btn-showroom btn-showroom--call"
              >
                <i className="bi bi-telephone" aria-hidden="true" />
                Call Showroom
              </a>

              <a
                href="https://maps.google.com/?q=Saravan+Mobiles+Near+HP+Petrol+Bunk+Jaggampeta+Andhra+Pradesh+533435"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-showroom btn-showroom--directions"
              >
                <i className="bi bi-compass" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocalShowroomSection;
