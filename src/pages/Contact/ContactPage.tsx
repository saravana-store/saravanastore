import { useState, type FormEvent } from "react";
import { storeConfig } from "../../config/store";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import SEO from "../../components/common/SEO";
import {
  generateLocalBusinessSchema,
  generateBreadcrumbSchema,
} from "../../utils/schemaGenerators";

import "./ContactPage.css";

interface ContactFormData {
  name: string;
  phone: string;
  subject: string;
  message: string;
}

const initialForm: ContactFormData = {
  name: "",
  phone: "",
  subject: "",
  message: "",
};

function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialForm);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ];

  const schemas = [
    generateLocalBusinessSchema(),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setReady(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !phone || !subject || !message) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[0-9+\-\s()]{10,20}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    const whatsappMessage = [
      `Hello ${storeConfig.name}, I have an enquiry.`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    if (!whatsappUrl) {
      setError(
        "WhatsApp is not configured yet. Please contact the store directly."
      );
      return;
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setReady(true);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(storeConfig.whatsapp.defaultMessage);

  return (
    <>
      <SEO
        title="Contact Saravana Store Jaggampeta | Phone, WhatsApp & Address"
        description="Visit Saravana Store on Main Road, near HP Petrol Bunk, Satyaveni Peta, Jaggampeta, Andhra Pradesh 533435. Call +91 9032345789 or enquire on WhatsApp."
        canonicalPath="/contact"
        keywords="contact Saravana Store Jaggampeta, Saravan Mobiles contact number, Jaggampeta electronics phone, electronics store address Jaggampeta"
        schema={schemas}
      />

      <div className="contact-page">
        {/* Hero Banner */}
        <section className="contact-hero">
          <div className="container">
            <div className="contact-hero__content">
              <span className="contact-hero__eyebrow">
                <i className="bi bi-headset" aria-hidden="true" />
                <span>WE ARE HERE TO HELP</span>
              </span>
              <h1>
                Get in Touch with
                <span> Saravana Store</span>
              </h1>
              <p>
                Have a question about mobiles, furniture, or home appliances?
                Reach out to our Jaggampeta showroom team for quick assistance.
              </p>
              <span className="contact-hero__accent" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* Main 2-Column Contact Content */}
        <section className="contact-main section">
          <div className="container">
            <div className="contact-content">
              {/* Left Column: Contact Details */}
              <div className="contact-information">
                <div className="contact-heading">
                  <span className="contact-heading__label">SHOWROOM SUPPORT</span>
                  <h2>Contact Details</h2>
                  <p>
                    Call, email, or visit our showroom in Jaggampeta during
                    working hours.
                  </p>
                </div>

                <div className="contact-info-grid">
                  {storeConfig.contact.phone && (
                    <div className="contact-info-card">
                      <div className="contact-info-icon">
                        <i className="bi bi-telephone-fill" aria-hidden="true" />
                      </div>
                      <div>
                        <h3>Phone</h3>
                        <a href={`tel:${storeConfig.contact.phone}`}>
                          {storeConfig.contact.displayPhone}
                        </a>
                      </div>
                    </div>
                  )}

                  {storeConfig.contact.email && (
                    <div className="contact-info-card">
                      <div className="contact-info-icon">
                        <i className="bi bi-envelope-fill" aria-hidden="true" />
                      </div>
                      <div>
                        <h3>Email</h3>
                        <a href={`mailto:${storeConfig.contact.email}`}>
                          {storeConfig.contact.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {storeConfig.contact.address && (
                    <div className="contact-info-card">
                      <div className="contact-info-icon">
                        <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                      </div>
                      <div>
                        <h3>Showroom Address</h3>
                        <p>{storeConfig.contact.address}</p>
                      </div>
                    </div>
                  )}

                  {storeConfig.contact.workingHours && (
                    <div className="contact-info-card">
                      <div className="contact-info-icon">
                        <i className="bi bi-clock-fill" aria-hidden="true" />
                      </div>
                      <div>
                        <h3>Working Hours</h3>
                        <p>{storeConfig.contact.workingHours}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="contact-whatsapp-card">
                  <div className="contact-whatsapp-card__icon">
                    <i className="bi bi-whatsapp" aria-hidden="true" />
                  </div>
                  <div>
                    <h3>Quick WhatsApp Enquiry</h3>
                    <p>
                      Chat directly with our showroom team for product
                      availability and recommendations.
                    </p>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-whatsapp-btn"
                    >
                      <i className="bi bi-whatsapp" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Enquiry Form */}
              <div className="contact-form-card">
                <div className="contact-form-card__header">
                  <i className="bi bi-chat-square-text-fill" aria-hidden="true" />
                  <h2>Send Us a Message</h2>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <p className="contact-form-description">
                    Fill in your details below and we will open WhatsApp with
                    your message ready to send to our team.
                  </p>

                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label htmlFor="contact-name">Your Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                      />
                    </div>

                    <div className="contact-form__field">
                      <label htmlFor="contact-phone">Phone Number</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="e.g., Product availability, Furniture enquiry"
                      value={formData.subject}
                      onChange={(e) => updateField("subject", e.target.value)}
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Write your enquiry here..."
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                    />
                  </div>

                  {error && (
                    <p className="contact-form__error" role="alert">
                      {error}
                    </p>
                  )}

                  {ready && (
                    <p className="contact-form__success" role="status">
                      WhatsApp has been opened with your enquiry!
                    </p>
                  )}

                  <button type="submit" className="contact-form__submit">
                    <i className="bi bi-whatsapp" aria-hidden="true" />
                    <span>Send Enquiry via WhatsApp</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Showroom Locations */}
        <section className="contact-locations section">
          <div className="container">
            <h2 className="section-heading section-heading--decorated">
              Visit Our Showrooms
            </h2>

            <div className="contact-locations__grid">
              {storeConfig.locations.map((location) => (
                <article className="contact-location-card" key={location.id}>
                  <div className="contact-location-card__map">
                    <iframe
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(location.mapQuery)}&output=embed`}
                      title={`Map showing ${location.name}`}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>

                  <div className="contact-location-card__body">
                    <h3>{location.name}</h3>
                    <p className="contact-location-card__desc">
                      {location.description}
                    </p>
                    <p className="contact-location-card__meta">
                      <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                      <span>{location.address}</span>
                    </p>
                    <p className="contact-location-card__meta">
                      <i className="bi bi-clock-fill" aria-hidden="true" />
                      <span>{location.timing}</span>
                    </p>

                    {location.mapsUrl && (
                      <a
                        href={location.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-location-card__btn"
                      >
                        <span>Get Directions</span>
                        <i className="bi bi-arrow-up-right" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <WhyChooseUs />
      </div>
    </>
  );
}

export default ContactPage;
