import { Link } from "react-router-dom";
import { storeConfig } from "../../config/store";
import { getCategoryImages } from "../../utils/productHelpers";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import LocalShowroomSection from "../../components/home/LocalShowroomSection";
import SEO from "../../components/common/SEO";
import {
  generateBreadcrumbSchema,
  generateLocalBusinessSchema,
} from "../../utils/schemaGenerators";
import "./AboutPage.css";

const highlights = [
  { value: "14+", label: "Product Categories" },
  { value: "230+", label: "Showroom Products" },
  { value: "100%", label: "Genuine Brand Warranty" },
  { value: "7 Days", label: "Open Mon - Sun" },
];

const pillars = [
  {
    id: "mobiles",
    icon: "bi-phone",
    title: "5G Smartphones",
    description:
      "Latest models from Apple, Samsung, Vivo, OnePlus, iQOO, and more with official brand warranty.",
    link: "/category/mobiles",
  },
  {
    id: "furniture",
    icon: "bi-house-door",
    title: "Solid Wood Furniture",
    description:
      "Handcrafted teak wood cots, diwan cots, and home furniture built for lasting comfort.",
    link: "/category/furniture",
  },
  {
    id: "appliances",
    icon: "bi-tv",
    title: "Home Appliances & TVs",
    description:
      "Energy-saving refrigerators, washing machines, split inverter ACs, and 4K Smart LED TVs.",
    link: "/category/led-tvs",
  },
  {
    id: "electricals",
    icon: "bi-lightning-charge",
    title: "Electricals & Kitchen",
    description:
      "Fans, mixer grinders, water heaters, voltage stabilizers, audio systems, and home lighting.",
    link: "/categories",
  },
];

function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ];

  const showroomImg =
    getCategoryImages("furniture")[0] || "/images/banners/diwali-hero-01.png";

  return (
    <>
      <SEO
        title="About Saravana Store | Mobiles, Furniture & Electronics in Jaggampeta"
        description="Learn about Saravana Store in Jaggampeta, Andhra Pradesh — your trusted destination for 5G smartphones, solid wood furniture, and home electronics."
        canonicalPath="/about"
        schema={[
          generateLocalBusinessSchema(),
          generateBreadcrumbSchema(breadcrumbs),
        ]}
      />

      <div className="about-page">
        {/* Hero Banner */}
        <section className="about-hero">
          <div className="container">
            <div className="about-hero__content">
              <span className="about-hero__eyebrow">
                <i className="bi bi-shop" aria-hidden="true" />
                <span>ABOUT SARAVANA STORE</span>
              </span>
              <h1>
                Your Complete Shopping
                <span> Destination</span>
              </h1>
              <p>
                Serving families across Jaggampeta and the Kakinada district with
                genuine smartphones, handcrafted furniture, and reliable home
                appliances.
              </p>
              <span className="about-hero__accent" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="about-story section">
          <div className="container">
            <div className="about-story__grid">
              <div className="about-story__content">
                <span className="about-story__label">OUR STORY</span>
                <h2>Trusted Quality &amp; Service in Jaggampeta</h2>
                <p>
                  Conveniently located on Main Road near the HP Petrol Bunk in
                  Satyaveni Peta, {storeConfig.name} brings together the latest
                  5G smartphones, handcrafted solid teak wood furniture, and
                  top-brand home electronics under one roof.
                </p>
                <p>
                  Whether you are upgrading your smartphone, furnishing your
                  home, or choosing energy-efficient appliances for your family,
                  our showroom team helps you find the right product with
                  official manufacturer warranty and dedicated local support.
                </p>

                <div className="about-stats">
                  {highlights.map((item) => (
                    <div className="about-stat-card" key={item.label}>
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="about-story__actions">
                  <Link to="/products" className="about-btn about-btn--primary">
                    <span>Explore Products</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                  <Link to="/contact" className="about-btn about-btn--outline">
                    <span>Visit Showroom</span>
                  </Link>
                </div>
              </div>

              <div className="about-story__media">
                <div className="about-story__image-wrap">
                  <img
                    src={showroomImg}
                    alt="Saravana Store Jaggampeta Showroom"
                    loading="lazy"
                  />
                  <div className="about-story__badge">
                    <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                    <div>
                      <strong>Jaggampeta, AP</strong>
                      <span>Open Daily 9:30 AM – 9:30 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="about-pillars section">
          <div className="container">
            <h2 className="section-heading section-heading--decorated">
              What We Offer
            </h2>

            <div className="about-pillars__grid">
              {pillars.map((pillar) => (
                <Link
                  to={pillar.link}
                  className="about-pillar-card"
                  key={pillar.id}
                >
                  <div className="about-pillar-card__icon">
                    <i className={`bi ${pillar.icon}`} aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <span className="about-pillar-card__link">
                    <span>Explore</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <WhyChooseUs />
        <LocalShowroomSection />
      </div>
    </>
  );
}

export default AboutPage;
