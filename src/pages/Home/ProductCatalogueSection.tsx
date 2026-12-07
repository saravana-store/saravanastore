import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { categories, products } from "../../utils/productHelpers";
import ProductCard from "./ProductCard";
import "./ProductCatalogueSection.css";

const PRODUCTS_PER_PAGE = 12;

function ProductCatalogueSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const visibleCategories = useMemo(() => categories.slice(0, 5), []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") {
      return products;
    }

    return products.filter(
      (product) => product.categoryId === selectedCategory
    );
  }, [selectedCategory]);

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  return (
    <section className="product-catalogue section">
      <div className="container">
        <h2 className="section-heading section-heading--decorated">
          Our Products
        </h2>

        <div className="product-catalogue__categories">
          <button
            type="button"
            className={`product-catalogue__category ${
              selectedCategory === "all" ? "active" : ""
            }`}
            onClick={() => handleCategoryChange("all")}
          >
            All
          </button>

          {visibleCategories.map((category) => (
            <button
              type="button"
              key={category.id}
              className={`product-catalogue__category ${
                selectedCategory === category.id ? "active" : ""
              }`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.name}
            </button>
          ))}

          <Link to="/products" className="product-catalogue__category product-catalogue__category--more">
            More
          </Link>
        </div>

        {currentProducts.length > 0 ? (
          <div className="product-catalogue__grid">
            {currentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="product-catalogue__empty">
            <h3>No products available yet</h3>
            <p>
              Products in this collection will appear here once they are
              added to the catalogue.
            </p>
          </div>
        )}

        {totalPages > 1 && (
          <nav
            className="product-catalogue__pagination"
            aria-label="Product pagination"
          >
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              aria-label="Previous page"
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>

            <span className="product-catalogue__page-info">
              Page {currentPage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              aria-label="Next page"
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>

            <Link to="/products" className="product-catalogue__view-all-pill">
              View All Products <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
          </nav>
        )}
      </div>
    </section>
  );
}

export default ProductCatalogueSection;
