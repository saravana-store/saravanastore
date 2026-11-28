import { useState } from "react";
import type { FAQItem } from "../../data/faqs";
import "./FAQSection.css";

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FAQItem[];
}

export function FAQSection({
  title = "Frequently Asked Questions",
  subtitle = "Find quick answers to common questions about products, availability, and services at our Jaggampeta showroom.",
  faqs,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="faq-section section" aria-labelledby="faq-section-heading">
      <div className="container">
        <div className="faq-section__header">
          <span className="faq-section__eyebrow">HELP &amp; ADVICE</span>
          <h2 id="faq-section-heading" className="section-heading">
            {title}
          </h2>
          {subtitle && <p className="section-description">{subtitle}</p>}
        </div>

        <div className="faq-accordion">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`faq-item ${isOpen ? "faq-item--open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-btn-${index}`}
                >
                  <span>{faq.question}</span>
                  <i
                    className={`bi ${isOpen ? "bi-chevron-up" : "bi-chevron-down"}`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-btn-${index}`}
                    className="faq-answer"
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
