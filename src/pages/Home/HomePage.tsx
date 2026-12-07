import HeroSlider from "./HeroSlider";
import CategoryShortcuts from "./CategoryShortcuts";
import DisplayRepairBanner from "../../components/home/DisplayRepairBanner";
import PromotionalBanners from "./PromotionalBanners";
import ProductCatalogueSection from "./ProductCatalogueSection";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import NewsletterSection from "../../components/home/NewsletterSection";
import LocalShowroomSection from "../../components/home/LocalShowroomSection";
import SEO from "../../components/common/SEO";
import { siteFAQs } from "../../data/faqs";
import {
  generateLocalBusinessSchema,
  generateWebSiteSchema,
  generateFAQSchema,
} from "../../utils/schemaGenerators";

function HomePage() {
  const localBusinessSchema = generateLocalBusinessSchema();
  const webSiteSchema = generateWebSiteSchema();
  const faqSchema = generateFAQSchema(siteFAQs.homepage);

  const schemas = [
    localBusinessSchema,
    webSiteSchema,
    ...(faqSchema ? [faqSchema] : []),
  ];

  return (
    <>
      <SEO
        title="Saravana Store | Mobiles, Furniture & Electronics Showroom in Jaggampeta"
        description="Discover 5G smartphones, solid wood furniture, washing machines, refrigerators, split inverter ACs, 4K Smart TVs and electronics at Saravana Store, Jaggampeta, Andhra Pradesh."
        canonicalPath="/"
        keywords="mobile shop in Jaggampeta, electronics shop in Jaggampeta, furniture shop in Jaggampeta, home appliances Jaggampeta, Saravan Mobiles, best smartphone showroom Jaggampeta"
        schema={schemas}
      />

      {/* Semantic Top-Level Heading for Search Engines */}
      <div className="sr-only">
        <h1>Saravana Store – Mobiles, Furniture &amp; Electronics Showroom in Jaggampeta, Andhra Pradesh</h1>
      </div>

      <HeroSlider />
      <CategoryShortcuts />
      <DisplayRepairBanner />
      <PromotionalBanners />
      <ProductCatalogueSection />
      <WhyChooseUs />
      <NewsletterSection />
      <LocalShowroomSection />
    </>
  );
}

export default HomePage;
