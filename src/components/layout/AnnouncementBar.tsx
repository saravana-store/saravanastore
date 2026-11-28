
import "./AnnouncementBar.css";

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-bar__inner container">
        <div className="announcement-item">
          <i className="bi bi-truck" style={{ fontSize: 16 }} aria-hidden="true" />
          <span>Free Delivery Across India</span>
        </div>

        <div className="announcement-item announcement-item--highlight">
          <i className="bi bi-tag" style={{ fontSize: 16 }} aria-hidden="true" />
          <span>Festive Deals Live | Up to 50% Off</span>
        </div>

        <div className="announcement-item">
          <i className="bi bi-shield-check" style={{ fontSize: 16 }} aria-hidden="true" />
          <span>100% Genuine Products</span>
        </div>

        <div className="announcement-item">
          <i className="bi bi-credit-card" style={{ fontSize: 16 }} aria-hidden="true" />
          <span>Easy EMI Options</span>
        </div>
      </div>
    </div>
  );
}

export default AnnouncementBar;
