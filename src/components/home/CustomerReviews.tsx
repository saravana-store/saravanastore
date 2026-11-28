import "./CustomerReviews.css";

interface CustomerReview {
  id: string;
  customerName: string;
  rating: number;
  review: string;
  date?: string;
}

const customerReviews: CustomerReview[] = [
  {
    id: "rev-1",
    customerName: "Karthik Subramanian",
    rating: 5,
    review: "Bought a teak wood cot and an iPhone 15 from Saravan Mobiles & Store. Outstanding wood finish and prompt delivery. Best pricing compared to big retail chains!",
    date: "November 2026",
  },
  {
    id: "rev-2",
    customerName: "Ananya Ramesh",
    rating: 5,
    review: "Super smooth experience enquiring on WhatsApp. The team sent photos of the refrigerator and washing machine immediately. Fast same-day delivery and installation.",
    date: "October 2026",
  },
  {
    id: "rev-3",
    customerName: "Venkatesh Babu",
    rating: 5,
    review: "Genuine electronics and fantastic festive discounts. Purchased our new 43-inch Smart LED TV and ceiling fans for our new home. Highly recommended!",
    date: "October 2026",
  },
  {
    id: "rev-4",
    customerName: "Meenakshi Sundaram",
    rating: 5,
    review: "Excellent customer service and transparent pricing. The staff is polite and helpful, and they have the complete range under one roof.",
    date: "September 2026",
  },
];

function CustomerReviews() {
  return (
    <section className="customer-reviews section">
      <div className="container">
        <div className="customer-reviews__heading">
          <span className="customer-reviews__eyebrow">
            CUSTOMER EXPERIENCES
          </span>

          <h2 className="section-heading">
            What Our Customers Say
          </h2>

          <p className="section-description">
            We value every customer's experience with Saravana Store.
          </p>
        </div>

        {customerReviews.length > 0 ? (
          <div className="customer-reviews__grid">
            {customerReviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-card__stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <i
                      key={index}
                      className={`bi ${index < review.rating ? "bi-star-fill" : "bi-star"}`}
                      style={{ fontSize: 17 }}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="review-card__text">{review.review}</p>

                <div className="review-card__customer">
                  <div className="review-card__avatar">
                    {review.customerName.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3>{review.customerName}</h3>
                    {review.date && <span>{review.date}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="customer-reviews__empty">
            <div className="customer-reviews__empty-icon">
              <i className="bi bi-chat-square-quote" style={{ fontSize: 30 }} aria-hidden="true" />
            </div>

            <h3>Your experience matters to us</h3>

            <p>
              Customer reviews will be featured here as genuine feedback
              becomes available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default CustomerReviews;