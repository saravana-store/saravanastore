import "./WhyChooseUs.css";

const benefits = [
  {
    id: "quality",
    icon: "bi-patch-check-fill",
    title: "Best Quality Products",
  },
  {
    id: "warranty",
    icon: "bi-shield-check",
    title: "Genuine Brand Warranty",
  },
  {
    id: "support",
    icon: "bi-headset",
    title: "Dedicated Support",
  },
  {
    id: "delivery",
    icon: "bi-truck",
    title: "Fast & Reliable Delivery",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-choose-us section">
      <div className="container">
        <div className="why-choose-us__banner">
          <div className="why-choose-us__intro">
            <h2>
              Why Choose
              <br />
              Saravana Store?
            </h2>
            <p>Because you deserve the best!</p>
          </div>

          <div className="why-choose-us__items">
            {benefits.map((benefit) => (
              <div className="why-choose-us__item" key={benefit.id}>
                <div className="why-choose-us__icon">
                  <i className={`bi ${benefit.icon}`} aria-hidden="true" />
                </div>
                <span>{benefit.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
