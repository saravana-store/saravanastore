import { Link } from "react-router-dom";
import { getFeaturedProducts } from "../../utils/productHelpers";
import ProductCard from "./ProductCard";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts();

  const mobileProducts = featuredProducts
    .filter((product) => product.categoryId === "mobiles")
    .slice(0, 4);

  const furnitureProducts = featuredProducts
    .filter((product) => product.categoryId === "furniture")
    .slice(0, 4);

  const electronicsProducts = featuredProducts
    .filter((product) =>
      ["washing-machines", "refrigerators", "led-tvs", "air-conditioners"].includes(
        product.categoryId
      )
    )
    .slice(0, 4);

  const collections = [
    {
      id: "mobiles",
      title: "Featured Smartphones & 5G Mobiles",
      description: "Explore the latest smartphones, iPhones, and popular brands.",
      link: "/category/mobiles",
      products: mobileProducts,
    },
    {
      id: "furniture",
      title: "Handcrafted Teak & Diwan Cots",
      description: "Solid wood living cots, teak beds, and home furniture.",
      link: "/category/furniture",
      products: furnitureProducts,
    },
    {
      id: "electronics",
      title: "Home Appliances & Smart TVs",
      description: "Energy-saving refrigerators, washing machines, and 4K TVs.",
      link: "/products",
      products: electronicsProducts,
    },
  ];

  return (
    <section className="featured-section section">
      <div className="container">
        <div className="featured-section__header">
          <div>
            <span className="featured-section__eyebrow">TOP PICKS FOR YOU</span>
            <h2 className="section-heading">Featured Collections</h2>
            <p className="section-description">
              Handpicked customer favourites with best-in-market prices and store warranty.
            </p>
          </div>
          <Link to="/products" className="featured-section__all-link">
            <span>Explore All Catalogue</span>
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <div className="featured-collections-list">
          {collections.map((collection) => (
            <div className="featured-collection" key={collection.id}>
              <div className="featured-collection__heading">
                <div>
                  <h3 className="featured-collection__title">{collection.title}</h3>
                  <p className="featured-collection__subtitle">{collection.description}</p>
                </div>

                <Link to={collection.link} className="featured-collection__view-all">
                  <span>View All</span>
                  <i className="bi bi-chevron-right" aria-hidden="true" />
                </Link>
              </div>

              {collection.products.length > 0 ? (
                <div className="featured-collection__products">
                  {collection.products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="featured-collection__empty">
                  <div className="featured-collection__empty-icon">
                    <i className="bi bi-stars" aria-hidden="true" />
                  </div>
                  <h3>Collection Updating</h3>
                  <p>Check out our catalogue for more exciting products.</p>
                  <Link to={collection.link}>Browse {collection.title}</Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
