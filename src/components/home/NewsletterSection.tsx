import { useState } from "react";
import "./NewsletterSection.css";

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-banner">
          <div className="newsletter-banner__info">
            <div className="newsletter-banner__icon" aria-hidden="true">
              <i className="bi bi-envelope" />
            </div>
            <div>
              <h3>Subscribe to Our Newsletter</h3>
              <p>Get the latest offers and updates straight to your inbox.</p>
            </div>
          </div>

          <form className="newsletter-banner__form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder={
                subscribed
                  ? "Thank you for subscribing!"
                  : "Enter your email address"
              }
              aria-label="Email address for newsletter"
            />
            <button type="submit">
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default NewsletterSection;
