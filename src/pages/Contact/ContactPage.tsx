import { useState, type FormEvent } from "react";
import { storeConfig } from "../../config/store";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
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

  const updateField = (
    field: keyof ContactFormData,
    value: string
  ) => {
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

  return (
    <>
      <SEO
        title="Contact Saravana Store Jaggampeta | Phone, WhatsApp & Address"
        description="Visit Saravana Store on Main Road, near HP Petrol Bunk, Satyaveni Peta, Jaggampeta, Andhra Pradesh 533435. Call +91 91331 17272 or enquire on WhatsApp."
        canonicalPath="/contact"
        keywords="contact Saravana Store Jaggampeta, Saravan Mobiles contact number, Jaggampeta electronics phone, electronics store address Jaggampeta"
        schema={schemas}
      />
      <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-container">
          <span>WE ARE HERE TO HELP</span>
          <h1>Contact Us</h1>
          <p>
            Have a question about our products? Get in touch with our team.
            We are happy to assist you.
          </p>
        </div>
      </section>

      <section className="contact-content contact-container">
        {/* Contact Information */}
        <div className="contact-information">
          <div className="contact-heading">
            <h2>Get in Touch</h2>
            <p>
              Reach out to us for product enquiries and assistance.
            </p>
          </div>

          {storeConfig.contact.phone && (
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <i className="bi bi-telephone" style={{ fontSize: 21 }} aria-hidden="true" />
              </div>
              <div>
                <h3>Phone</h3>
                <a href={`tel:${storeConfig.contact.phone}`}>
                  {storeConfig.contact.phone}
                </a>
              </div>
            </div>
          )}

          {storeConfig.contact.email && (
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <i className="bi bi-envelope" style={{ fontSize: 21 }} aria-hidden="true" />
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
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <i className="bi bi-geo-alt" style={{ fontSize: 21 }} aria-hidden="true" />
              </div>
              <div>
                <h3>Store Address</h3>
                <p>{storeConfig.contact.address}</p>
              </div>
            </div>
          )}

          <div className="contact-whatsapp-card">
            <i className="bi bi-whatsapp" style={{ fontSize: 28 }} aria-hidden="true" />
            <h3>Prefer WhatsApp?</h3>
            <p>Contact us directly for quick product enquiries.</p>

            {storeConfig.whatsapp.number &&
              /^\d{10,15}$/.test(storeConfig.whatsapp.number) && (
                <a
                  href={`https://wa.me/${storeConfig.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              )}
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="contact-form-card">
          <h2>Send an Enquiry</h2>
          <p className="contact-form-description">
            Fill in the details below. We will prepare your enquiry in WhatsApp.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="contact-form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(event) =>
                  updateField("name", event.target.value)
                }
                required
                maxLength={80}
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-phone">Phone Number</label>
              <input
                id="contact-phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(event) =>
                  updateField("phone", event.target.value)
                }
                required
                maxLength={20}
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-subject">Enquiry Subject</label>
              <select
                id="contact-subject"
                value={formData.subject}
                onChange={(event) =>
                  updateField("subject", event.target.value)
                }
                required
              >
                <option value="">Select a subject</option>
                <option value="Product Enquiry">Product Enquiry</option>
                <option value="Price Enquiry">Price Enquiry</option>
                <option value="Product Availability">
                  Product Availability
                </option>
                <option value="Bulk Order Enquiry">
                  Bulk Order Enquiry
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                placeholder="Write your enquiry here..."
                rows={5}
                value={formData.message}
                onChange={(event) =>
                  updateField("message", event.target.value)
                }
                required
                maxLength={1000}
              />
            </div>

            {error && <p className="contact-form-error">{error}</p>}

            {ready && (
              <p className="contact-form-success">
                WhatsApp has been opened with your enquiry. Please press Send
                in WhatsApp to submit it.
              </p>
            )}

            <button type="submit" className="contact-submit-button">
              <i className="bi bi-send" style={{ fontSize: 18 }} aria-hidden="true" />
              Send Enquiry on WhatsApp
            </button>
          </form>

          <p className="contact-privacy-note">
            Your enquiry is prepared in WhatsApp. It is not submitted until
            you press Send.
          </p>
        </div>
      </section>

      {/* Store Locations */}
      <section className="contact-branches-section">
        <div className="contact-container">
          <div className="contact-branches-heading">
            <span>VISIT IN PERSON</span>
            <h2>Our Store Locations</h2>
            <p>Walk in to explore products firsthand and experience our personalized store assistance.</p>
          </div>

          <div className="contact-branches-grid">
            {storeConfig.locations.map((branch) => (
              <div className="contact-branch-card" key={branch.id}>
                <div className="contact-branch-header">
                  <div>
                    <h3>{branch.name}</h3>
                    <p>{branch.description}</p>
                  </div>
                  <span className="contact-branch-badge">
                    <i className="bi bi-shop" aria-hidden="true" />
                  </span>
                </div>

                <div className="contact-branch-info">
                  <p>
                    <i className="bi bi-geo-alt" aria-hidden="true" />
                    <span>{branch.address}</span>
                  </p>
                  <p>
                    <i className="bi bi-clock" aria-hidden="true" />
                    <span>{branch.timing}</span>
                  </p>
                  <p>
                    <i className="bi bi-telephone" aria-hidden="true" />
                    <span>{branch.phone}</span>
                  </p>
                </div>

                {branch.mapsUrl && (
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-branch-map-btn"
                  >
                    <span>Open in Google Maps</span>
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
    </>
  );
}

export default ContactPage;