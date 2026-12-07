import { storeConfig } from "../../config/store";
import "./AnnouncementBar.css";

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-bar__inner container">
        <div className="announcement-bar__left">
          <div className="announcement-item">
            <i className="bi bi-truck" aria-hidden="true" />
            <span>Free Delivery in Jaggampeta</span>
          </div>

          <span className="announcement-divider" aria-hidden="true">|</span>

          <div className="announcement-item">
            <i className="bi bi-shield-check" aria-hidden="true" />
            <span>100% Genuine Products</span>
          </div>

          <span className="announcement-divider" aria-hidden="true">|</span>

          <div className="announcement-item announcement-item--highlight">
            <i className="bi bi-tag-fill" aria-hidden="true" />
            <span>Best Offers Everyday</span>
          </div>
        </div>

        <div className="announcement-bar__right">
          <div className="announcement-item">
            <i className="bi bi-geo-alt-fill" aria-hidden="true" />
            <span>Jaggampeta, AP</span>
          </div>

          <span className="announcement-divider" aria-hidden="true">|</span>

          <a
            href={`tel:${storeConfig.contact.phone}`}
            className="announcement-item announcement-item--link"
          >
            <i className="bi bi-telephone-fill" aria-hidden="true" />
            <span>{storeConfig.contact.displayPhone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default AnnouncementBar;
