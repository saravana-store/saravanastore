import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../../types/product.types";
import { getProductImages } from "../../utils/productHelpers";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  const images = getProductImages(product);
  const image = images[0];

  return (
    <article className="catalogue-product-card">
      <Link
        to={`/product/${product.slug}`}
        className="catalogue-product-card__image-link"
        aria-label={`View details for ${product.name}`}
      >
        <div className="catalogue-product-card__image">
          {image && !imageError ? (
            <img
              src={image}
              alt={product.name}
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="catalogue-product-card__placeholder">
              <i className="bi bi-box-seam" aria-hidden="true" />
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}

export default ProductCard;
