import HeroSlider from "./HeroSlider";
import CategoryShortcuts from "./CategoryShortcuts";
import FeaturedProducts from "./FeaturedProducts";
import PromotionalBanners from "./PromotionalBanners";
import ProductCatalogueSection from "./ProductCatalogueSection";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import CustomerReviews from "../../components/home/CustomerReviews";

function HomePage() {
  return (
    <>
      <HeroSlider />
      <CategoryShortcuts />
      <FeaturedProducts />
      <PromotionalBanners />
      <ProductCatalogueSection />
      <WhyChooseUs />
      <CustomerReviews />
    </>
  );
}

export default HomePage;