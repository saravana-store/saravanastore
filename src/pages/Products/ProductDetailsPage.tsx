import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getProductBySlug,
  getProductImages,
  getProductsByCategory,
} from "../../utils/productHelpers";
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "../../utils/whatsapp";
import ProductCard from "../Home/ProductCard";

import "./ProductDetailsPage.css";

function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();

  const product = slug ? getProductBySlug(slug) : undefined;

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState("");

  if (!product) {
    return (
      <section className="product-not-found">
        <h2>Product not found</h2>
        <p>This product may have been removed or the link is incorrect.</p>
        <Link to="/products" className="back-to-products">
          <i className="bi bi-arrow-left" style={{ fontSize: 17 }} aria-hidden="true" /> Browse Products
        </Link>
      </section>
    );
  }

  const selectedVariant =
    product.variants?.find(
      (variant) => variant.id === selectedVariantId
    ) ?? product.variants?.[0];

  const currentPrice = selectedVariant?.price ?? product.price;
  const originalPrice =
    selectedVariant?.originalPrice ?? product.originalPrice;

  const currentAvailability = selectedVariant
    ? selectedVariant.available
      ? "in-stock"
      : "out-of-stock"
    : product.availability;

  const discount =
    currentPrice && originalPrice && originalPrice > currentPrice
      ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
      : 0;

  const whatsappMessage = buildProductEnquiryMessage(
    product,
    selectedVariant
  );

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const images = getProductImages(product);
  const hasImages = images.length > 0;

  const changeImage = (direction: number) => {
    if (!hasImages) return;

    setActiveImage((current) => {
      return (current + direction + images.length) % images.length;
    });
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  const availabilityLabel: Record<string, string> = {
    "in-stock": "Available",
    "out-of-stock": "Currently unavailable",
    "on-request": "Availability on request",
  };

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <Link to="/products" className="product-back-link">
          <i className="bi bi-arrow-left" style={{ fontSize: 17 }} aria-hidden="true" /> Back to Products
        </Link>

        <div className="product-details-grid">
          {/* Product Images */}
          <div className="product-gallery">
            <div className="product-main-image">
              {hasImages ? (
                <img
                  src={images[activeImage]}
                  alt={product.name}
                />
              ) : (
                <div className="product-image-placeholder">
                  Product Image
                </div>
              )}

              {discount > 0 && (
                <span className="product-discount-badge">
                  {discount}% OFF
                </span>
              )}

              {images.length > 1 && (
                <>
                  <button
                    className="gallery-arrow gallery-prev"
                    onClick={() => changeImage(-1)}
                    aria-label="Previous image"
                  >
                    <i className="bi bi-chevron-left" aria-hidden="true" />
                  </button>

                  <button
                    className="gallery-arrow gallery-next"
                    onClick={() => changeImage(1)}
                    aria-label="Next image"
                  >
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="product-image-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    className={activeImage === index ? "active" : ""}
                    onClick={() => setActiveImage(index)}
                    aria-label={`View image ${index + 1}`}
                  >
                    <img src={image} alt={product.name} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="product-information">
            {product.brand && (
              <p className="product-brand">{product.brand}</p>
            )}

            <h1>{product.name}</h1>

            <p className={`product-availability ${currentAvailability}`}>
              {availabilityLabel[currentAvailability] ??
                currentAvailability}
            </p>

            <div className="product-price">
              {currentPrice !== undefined ? (
                <>
                  <strong>{formatPrice(currentPrice)}</strong>

                  {originalPrice !== undefined &&
                    originalPrice > currentPrice && (
                      <del>{formatPrice(originalPrice)}</del>
                    )}
                </>
              ) : (
                <strong>Price on request</strong>
              )}
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="product-variants">
                <h3>Select Variant</h3>

                <div className="variant-options">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      className={
                        selectedVariant?.id === variant.id ? "selected" : ""
                      }
                      onClick={() => setSelectedVariantId(variant.id)}
                    >
                      {variant.label}
                    </button>
                  ))}
                </div>

                {selectedVariant && (
                  <div className="selected-variant-details">
                    {Object.entries(selectedVariant.attributes).map(
                      ([key, value]) => (
                        <p key={key}>
                          <span>{key}</span>
                          <strong>{value}</strong>
                        </p>
                      )
                    )}
                  </div>
                )}
              </div>
            )}

            {product.description && (
              <div className="product-short-description">
                <h3>Product Description</h3>
                <p>{product.description}</p>
              </div>
            )}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="product-enquiry-button"
              >
                <i className="bi bi-whatsapp" style={{ fontSize: 20 }} aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            )}

            <p className="product-enquiry-note">
              Contact us on WhatsApp for product details and availability.
            </p>
          </div>
        </div>

        {/* Specifications */}
        {product.specifications?.length > 0 && (
          <section className="product-specifications">
            <h2>Specifications</h2>

            <div className="specifications-table">
              {product.specifications.map((specification, index) => (
                <div className="specification-row" key={index}>
                  <span>{specification.label}</span>
                  <strong>{String(specification.value)}</strong>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        {getProductsByCategory(product.categoryId).filter((p) => p.id !== product.id).length > 0 && (
          <section className="product-related-section">
            <div className="product-related-header">
              <div>
                <h2>Related Products</h2>
                <p>More recommendations in this collection</p>
              </div>
              <Link to={`/category/${product.categoryId}`} className="product-related-link">
                <span>View Full Category</span>
                <i className="bi bi-chevron-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="product-related-grid">
              {getProductsByCategory(product.categoryId)
                .filter((p) => p.id !== product.id)
                .slice(0, 4)
                .map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default ProductDetailsPage;