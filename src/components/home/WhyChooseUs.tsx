import "./WhyChooseUs.css";

const benefits = [
  {
    id: "collection",
    icon: "bi-grid-3x3-gap",
    title: "Wide Product Collection",
    description:
      "Explore mobiles, furniture and a wide range of home appliances.",
  },
  {
    id: "enquiry",
    icon: "bi-chat-dots",
    title: "Easy WhatsApp Enquiries",
    description:
      "Connect with our store directly to enquire about any product.",
  },
  {
    id: "support",
    icon: "bi-headset",
    title: "Customer Assistance",
    description:
      "Get assistance when you need product information or guidance.",
  },
  {
    id: "shopping",
    icon: "bi-bag",
    title: "Convenient Shopping",
    description:
      "Discover different product collections in one convenient place.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-choose-us section">
      <div className="container">
        <div className="why-choose-us__heading">
          <span className="why-choose-us__eyebrow">
            THE SARAVANA STORE EXPERIENCE
          </span>

          <h2 className="section-heading">
            Why Choose Saravana Store?
          </h2>

          <p className="section-description">
            Everything you need to explore products and connect with us easily.
          </p>
        </div>

        <div className="why-choose-us__grid">
          {benefits.map((benefit) => {
            return (
              <article
                className="benefit-card"
                key={benefit.id}
              >
                <div className="benefit-card__icon">
                  <i className={`bi ${benefit.icon}`} style={{ fontSize: 27 }} aria-hidden="true" />
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;