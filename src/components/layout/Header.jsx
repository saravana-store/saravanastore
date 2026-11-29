import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { storeConfig } from "../../config/store";
import "./Header.css";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
      closeMobileMenu();
    }
  };

  const whatsappUrl = `https://wa.me/${storeConfig.whatsapp.number}?text=${encodeURIComponent(
    storeConfig.whatsapp.defaultMessage
  )}`;

  return (
    <header className="main-header">
      <div className="main-header__inner container">
        {/* Logo */}
        <Link
          to="/"
          className="store-logo"
          aria-label="Saravana Mobiles Home"
          onClick={closeMobileMenu}
        >
          <img
            src="/images/saravan-mobiles-logo.png"
            alt="Saravan Mobiles Logo"
            className="store-logo__image"
          />

          <span className="store-logo__content">
            <strong>
              SARAVANA <span>MOBILES</span>
            </strong>
            <small>Mobiles • Furniture • Home Electronics</small>
          </span>
        </Link>

        {/* Search */}
        <form className="header-search" onSubmit={handleSearchSubmit}>
          <i className="bi bi-search" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search mobiles, furniture, electronics, ACs..."
            aria-label="Search products"
          />
          <button type="submit" aria-label="Submit search">
            <i className="bi bi-search" aria-hidden="true" />
          </button>
        </form>

        {/* Desktop Navigation */}
        <nav className="header-navigation" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Home
          </NavLink>
          <NavLink to="/category/mobiles" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Mobiles
          </NavLink>
          <NavLink to="/category/furniture" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Furniture
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Products
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Categories
          </NavLink>
          <NavLink to="/offers" className={({ isActive }) => (isActive ? "nav-link nav-link--deals active" : "nav-link nav-link--deals")}>
            <span>Offers</span>
            <span className="nav-badge">HOT</span>
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Contact
          </NavLink>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="header-whatsapp-pill"
            aria-label="Chat with store on WhatsApp"
            title="Chat on WhatsApp"
          >
            <i className="bi bi-whatsapp" aria-hidden="true" />
            <span className="header-whatsapp-text">WhatsApp</span>
          </a>

          <a
            href={`tel:${storeConfig.contact.phone}`}
            className="header-call-button"
            aria-label="Call store"
            title={`Call ${storeConfig.contact.phone}`}
          >
            <i className="bi bi-telephone-fill" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <i className={`bi ${mobileMenuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={closeMobileMenu}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer__header">
              <div className="mobile-drawer__brand">
                <img
                  src="/images/saravan-mobiles-logo.png"
                  alt="Saravan Mobiles"
                  className="mobile-drawer__logo"
                />
                <div>
                  <strong>SARAVANA MOBILES</strong>
                  <small>Mobiles &amp; Living Store</small>
                </div>
              </div>
              <button
                type="button"
                className="mobile-drawer__close"
                onClick={closeMobileMenu}
                aria-label="Close menu"
              >
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-navigation" aria-label="Mobile navigation">
              <Link to="/" onClick={closeMobileMenu}>
                <i className="bi bi-house-door" aria-hidden="true" />
                <span>Home</span>
              </Link>
              <Link to="/category/mobiles" onClick={closeMobileMenu}>
                <i className="bi bi-phone" aria-hidden="true" />
                <span>Mobiles &amp; Smartphones</span>
              </Link>
              <Link to="/category/furniture" onClick={closeMobileMenu}>
                <i className="bi bi-lamp" aria-hidden="true" />
                <span>Furniture &amp; Living</span>
              </Link>
              <Link to="/products" onClick={closeMobileMenu}>
                <i className="bi bi-grid-3x3-gap" aria-hidden="true" />
                <span>All Products</span>
              </Link>
              <Link to="/categories" onClick={closeMobileMenu}>
                <i className="bi bi-collection" aria-hidden="true" />
                <span>Shop by Category</span>
              </Link>
              <Link to="/offers" onClick={closeMobileMenu} className="mobile-deals-link">
                <i className="bi bi-tag-fill" aria-hidden="true" />
                <span>Special Offers</span>
                <span className="nav-badge">HOT</span>
              </Link>
              <Link to="/contact" onClick={closeMobileMenu}>
                <i className="bi bi-geo-alt" aria-hidden="true" />
                <span>Contact &amp; Store Location</span>
              </Link>
            </nav>

            <div className="mobile-drawer__footer">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-drawer__whatsapp-btn"
              >
                <i className="bi bi-whatsapp" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <div className="mobile-drawer__contact-info">
                <p>
                  <i className="bi bi-telephone" aria-hidden="true" /> {storeConfig.contact.phone}
                </p>
                <p>
                  <i className="bi bi-clock" aria-hidden="true" /> {storeConfig.contact.workingHours}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
