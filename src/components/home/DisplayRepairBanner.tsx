import { Link } from "react-router-dom";
import "./DisplayRepairBanner.css";

function DisplayRepairBanner() {
  return (
    <section
      className="display-repair-banner"
      aria-labelledby="home-repair-banner-heading"
    >
      <div className="container">
        <div className="display-repair-banner__card">
          <div className="display-repair-banner__left">
            <div className="display-repair-banner__icon" aria-hidden="true">
              <i className="bi bi-phone-flip" />
            </div>

            <div className="display-repair-banner__content">
              <span className="display-repair-banner__eyebrow">
                Mobile Display Repair Service
              </span>
              <h2 id="home-repair-banner-heading">
                Cracked or Broken Mobile Screen?
              </h2>
              <p>
                Get your smartphone display checked and enquire about screen
                repair or replacement at Saravana Store, Jaggampeta.
              </p>
            </div>
          </div>

          <div className="display-repair-banner__actions">
            <Link
              to="/mobile-display-repair"
              className="display-repair-banner__btn"
            >
              <span>Mobile Display Repair</span>
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DisplayRepairBanner;
