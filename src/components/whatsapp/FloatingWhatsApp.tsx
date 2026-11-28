import { useState } from "react";
import { storeConfig } from "../../config/store";
import "./FloatingWhatsApp.css";

function FloatingWhatsApp() {
  const [isExpanded, setIsExpanded] = useState(false);

  const whatsappNumber = storeConfig.whatsapp.number;

  // Do not display the button until a valid number is configured.
  if (!/^\d{10,15}$/.test(whatsappNumber)) {
    return null;
  }

  const message = encodeURIComponent(
    storeConfig.whatsapp.defaultMessage
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div className="floating-whatsapp">
      {isExpanded && (
        <div className="floating-whatsapp__tooltip">
          <button
            type="button"
            className="floating-whatsapp__close"
            onClick={() => setIsExpanded(false)}
            aria-label="Close WhatsApp message"
          >
            <i className="bi bi-x-lg" style={{ fontSize: 16 }} aria-hidden="true" />
          </button>

          <div className="floating-whatsapp__tooltip-icon">
            <i className="bi bi-whatsapp" aria-hidden="true" />
          </div>

          <div className="floating-whatsapp__tooltip-content">
            <strong>Need help?</strong>
            <p>Chat with our team on WhatsApp.</p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="floating-whatsapp__chat-link"
            >
              Start a conversation
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        className="floating-whatsapp__button"
        onClick={() => setIsExpanded((previous) => !previous)}
        aria-label={
          isExpanded ? "Close WhatsApp assistance" : "Open WhatsApp assistance"
        }
        aria-expanded={isExpanded}
      >
        <span className="floating-whatsapp__pulse" />

        <i
          className="bi bi-whatsapp floating-whatsapp__main-icon"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export default FloatingWhatsApp;