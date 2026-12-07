import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import { storeConfig } from "../../config/store";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import {
  generateBreadcrumbSchema,
  generateLocalBusinessSchema,
} from "../../utils/schemaGenerators";
import "./MobileDisplayRepairPage.css";

interface RepairCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  whatsappMessage: string;
}

const repairCategories: RepairCategory[] = [
  {
    id: "broken-display-repair",
    title: "Broken Display Repair",
    description:
      "Blacked-out screen, ink spots, vertical lines, or shattered display panel? Enquire with our Jaggampeta team for inspection and repair options.",
    icon: "bi-phone-flip",
    image: "/assets/categories/mobiles/samsung/samsung-galaxy-f70-5g.jpg",
    whatsappMessage:
      "Hello Saravana Store! I would like to enquire about Broken Display Repair for my mobile phone in Jaggampeta.",
  },
  {
    id: "cracked-screen-assistance",
    title: "Cracked Screen Assistance",
    description:
      "Surface cracks, chipped glass corners, or spiderweb fractures. Share your phone model to check glass and screen assistance options.",
    icon: "bi-shield-exclamation",
    image: "/assets/categories/mobiles/apple/iphone-18-pro-max.jpg",
    whatsappMessage:
      "Hello Saravana Store! I would like to enquire about Cracked Screen Assistance for my smartphone.",
  },
  {
    id: "display-replacement",
    title: "Display Replacement",
    description:
      "Need a full display assembly check for Samsung, Apple, Vivo, OnePlus, or other brands? Enquire to confirm screen availability and pricing.",
    icon: "bi-layers",
    image: "/assets/categories/mobiles/vivo/vivo-x500-pro-max.jpg",
    whatsappMessage:
      "Hello Saravana Store! I would like to enquire about Display Replacement availability and quote for my phone model.",
  },
  {
    id: "touchscreen-issues",
    title: "Touchscreen Issues",
    description:
      "Facing unresponsive touch, ghost touches, or dead zones on your screen? Contact our showroom team to get your display checked.",
    icon: "bi-hand-index-thumb",
    image: "/assets/categories/mobiles/google/google-pixel-11-pro.jpg",
    whatsappMessage:
      "Hello Saravana Store! My phone is having Touchscreen Issues. I would like to enquire about getting it checked.",
  },
];

const enquirySteps = [
  {
    step: "01",
    title: "Enquire via WhatsApp or Call",
    description:
      "Share your smartphone brand, model name, and screen condition with our team on WhatsApp or by calling our Jaggampeta store.",
  },
  {
    step: "02",
    title: "Quick Display Check at Store",
    description:
      "Visit Saravana Store in Jaggampeta (Main Road / Ambedkar Nagar) so our team can inspect the display and confirm availability.",
  },
  {
    step: "03",
    title: "Clear Estimate Before Proceeding",
    description:
      "Receive transparent guidance on display options, estimated charges, and turnaround time before you decide to go ahead.",
  },
];

function MobileDisplayRepairPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Mobile Display Repair", path: "/mobile-display-repair" },
  ];

  const heroWhatsAppUrl =
    buildWhatsAppUrl(
      "Hello Saravana Store! I would like to enquire about Mobile Display Repair Service for my smartphone in Jaggampeta."
    ) ?? "#";

  return (
    <>
      <SEO
        title="Mobile Display Repair Service in Jaggampeta | Saravana Store"
        description="Cracked or broken mobile screen? Enquire with Saravana Store in Jaggampeta for mobile display check, screen assistance, display replacement, and touchscreen issues."
        canonicalPath="/mobile-display-repair"
        keywords="mobile display repair Jaggampeta, cracked screen repair Jaggampeta, phone display replacement Jaggampeta, Saravana Store mobile repair"
        schema={[
          generateLocalBusinessSchema(),
          generateBreadcrumbSchema(breadcrumbs),
        ]}
      />

      <div className="repair-page">
        {/* Section 1: Hero Section */}
        <section className="repair-hero" aria-labelledby="repair-hero-heading">
          <div className="container">
            <div className="repair-hero__grid">
              <div className="repair-hero__content">
                <span className="repair-hero__label">
                  <i className="bi bi-tools" aria-hidden="true" />
                  MOBILE DISPLAY REPAIR SERVICE
                </span>

                <h1 id="repair-hero-heading" className="repair-hero__title">
                  Cracked Screen? <span>We&apos;ve Got You Covered.</span>
                </h1>

                <p className="repair-hero__subtitle">
                  Get your mobile display checked and repaired at Saravana Store.
                  Contact our team to enquire about your device.
                </p>

                <div className="repair-hero__actions">
                  <a
                    href={heroWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repair-btn repair-btn--orange"
                  >
                    <i className="bi bi-whatsapp" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${storeConfig.contact.phone}`}
                    className="repair-btn repair-btn--navy"
                  >
                    <i className="bi bi-telephone-fill" aria-hidden="true" />
                    <span>Call Our Store</span>
                  </a>
                </div>

                <div className="repair-hero__trust-row">
                  <span className="repair-hero__trust-item">
                    <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                    Jaggampeta &amp; Nearby Areas
                  </span>
                  <span className="repair-hero__trust-item">
                    <i className="bi bi-clock-fill" aria-hidden="true" />
                    Open Mon – Sun, 9:30 AM – 9:30 PM
                  </span>
                </div>
              </div>

              {/* Right Side: Cracked vs Repaired Smartphone Visual */}
              <div className="repair-hero__visual">
                <div className="repair-comparison-card">
                  <div className="repair-device-panel">
                    <span className="repair-device-badge repair-device-badge--before">
                      <i className="bi bi-exclamation-triangle-fill" aria-hidden="true" />
                      Cracked Display
                    </span>
                    <div className="repair-device-frame repair-device-frame--cracked">
                      <img
                        src="/assets/categories/mobiles/apple/iphone-18-pro-max.jpg"
                        alt="Smartphone with cracked glass display"
                      />
                      <svg
                        className="repair-crack-overlay"
                        viewBox="0 0 200 260"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M42 36 L88 92 L65 138 L108 186 L92 232"
                          stroke="rgba(255,255,255,0.9)"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M88 92 L145 64 L168 48"
                          stroke="rgba(255,255,255,0.85)"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                        <path
                          d="M88 92 L152 118 L174 142"
                          stroke="rgba(226,232,240,0.85)"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M65 138 L34 166"
                          stroke="rgba(255,255,255,0.75)"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M108 186 L154 206"
                          stroke="rgba(255,255,255,0.75)"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <span className="repair-device-caption">Damaged Glass &amp; Screen</span>
                  </div>

                  <div className="repair-comparison-arrow" aria-hidden="true">
                    <i className="bi bi-arrow-right" />
                  </div>

                  <div className="repair-device-panel repair-device-panel--after">
                    <span className="repair-device-badge repair-device-badge--after">
                      <i className="bi bi-check-circle-fill" aria-hidden="true" />
                      Repaired Display
                    </span>
                    <div className="repair-device-frame">
                      <img
                        src="/assets/categories/mobiles/apple/iphone-18-pro-max.jpg"
                        alt="Smartphone with professionally repaired clear display"
                      />
                    </div>
                    <span className="repair-device-caption">Crystal-Clear &amp; Tested</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Our Repair Service */}
        <section className="repair-services" aria-labelledby="repair-services-heading">
          <div className="container">
            <div className="repair-section-header">
              <span className="repair-section-eyebrow">Enquiry Categories</span>
              <h2 id="repair-services-heading">Mobile Display Repair Services</h2>
              <p>
                Select the display issue you are experiencing to enquire with our
                Jaggampeta store team about inspection, part availability, and
                repair assistance for your device.
              </p>
            </div>

            <div className="repair-services__grid">
              {repairCategories.map((category) => {
                const cardWhatsAppUrl =
                  buildWhatsAppUrl(category.whatsappMessage) ?? "#";

                return (
                  <article className="repair-service-card" key={category.id}>
                    <div className="repair-service-card__media">
                      <span className="repair-service-card__category-pill">
                        Enquiry Category
                      </span>
                      <img
                        src={category.image}
                        alt={category.title}
                        loading="lazy"
                      />
                      <span
                        className="repair-service-card__icon-badge"
                        aria-hidden="true"
                      >
                        <i className={`bi ${category.icon}`} />
                      </span>
                    </div>

                    <div className="repair-service-card__body">
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>

                      <a
                        href={cardWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="repair-service-card__cta"
                      >
                        <i className="bi bi-whatsapp" aria-hidden="true" />
                        <span>Enquire Now</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: How Repair Enquiry Works */}
        <section className="repair-process" aria-labelledby="repair-process-heading">
          <div className="container">
            <div className="repair-section-header">
              <span className="repair-section-eyebrow">Simple Enquiry Process</span>
              <h2 id="repair-process-heading">How It Works at Saravana Store</h2>
              <p>
                We keep the process straightforward and transparent so you know
                your options before visiting or confirming any repair.
              </p>
            </div>

            <div className="repair-process__grid">
              {enquirySteps.map((item) => (
                <article className="repair-step-card" key={item.step}>
                  <span className="repair-step-card__number">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Local Jaggampeta Trust & Enquiry CTA */}
        <section className="repair-local-cta" aria-labelledby="repair-local-heading">
          <div className="container">
            <div className="repair-cta-box">
              <div>
                <span className="repair-cta-box__eyebrow">
                  <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                  Jaggampeta &amp; Surrounding Areas
                </span>
                <h2 id="repair-local-heading">
                  Need a Quick Display Check for Your Mobile?
                </h2>
                <p>
                  Whether you are in Jaggampeta, Peddapuram, Prattipadu,
                  Kirlampudi, or Gokavaram, reach out to our team on WhatsApp or
                  visit our showroom near HP Petrol Bunk &amp; Ambedkar Nagar.
                </p>

                <div className="repair-cta-box__meta">
                  <span>
                    <i className="bi bi-telephone-fill" aria-hidden="true" />
                    {storeConfig.contact.displayPhone}
                  </span>
                  <span>
                    <i className="bi bi-shop" aria-hidden="true" />
                    {storeConfig.contact.workingHours}
                  </span>
                </div>
              </div>

              <div className="repair-cta-box__actions">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repair-btn repair-btn--orange"
                >
                  <i className="bi bi-whatsapp" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href={`tel:${storeConfig.contact.phone}`}
                  className="repair-btn repair-btn--outline-navy"
                >
                  <i className="bi bi-telephone-fill" aria-hidden="true" />
                  <span>Call {storeConfig.contact.displayPhone}</span>
                </a>

                <Link to="/contact" className="repair-btn repair-btn--outline-navy">
                  <i className="bi bi-map" aria-hidden="true" />
                  <span>View Showroom Locations</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default MobileDisplayRepairPage;
