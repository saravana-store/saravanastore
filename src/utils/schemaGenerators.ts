import { storeConfig } from "../config/store";
import type { Product } from "../types/product.types";
import type { FAQItem } from "../data/faqs";

const siteUrl = storeConfig.website.url.replace(/\/$/, "");

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ElectronicsStore", "FurnitureStore", "LocalBusiness"],
    "@id": `${siteUrl}/#store`,
    name: storeConfig.name,
    legalName: storeConfig.legalName,
    alternateName: storeConfig.alternateName,
    url: siteUrl,
    logo: `${siteUrl}/images/saravan-mobiles-logo.png`,
    image: `${siteUrl}/images/saravan-mobiles-logo.png`,
    description: storeConfig.description,
    telephone: storeConfig.contact.phone,
    email: storeConfig.contact.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, Debit Card, UPI, PhonePe, Google Pay, Net Banking",
    address: {
      "@type": "PostalAddress",
      streetAddress: storeConfig.contact.streetAddress,
      addressLocality: storeConfig.contact.addressLocality,
      addressRegion: storeConfig.contact.addressRegion,
      postalCode: storeConfig.contact.postalCode,
      addressCountry: storeConfig.contact.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: storeConfig.contact.geo.latitude,
      longitude: storeConfig.contact.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:30",
        closes: "21:30",
      },
    ],
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Jaggampeta",
      },
      {
        "@type": "AdministrativeArea",
        name: "Peddapuram",
      },
      {
        "@type": "AdministrativeArea",
        name: "Kakinada District",
      },
      {
        "@type": "AdministrativeArea",
        name: "East Godavari",
      },
      {
        "@type": "AdministrativeArea",
        name: "Andhra Pradesh",
      },
    ],
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: storeConfig.name,
    description: storeConfig.description,
    publisher: {
      "@id": `${siteUrl}/#store`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/products?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http")
        ? item.path
        : `${siteUrl}${item.path.startsWith("/") ? "" : "/"}${item.path}`,
    })),
  };
}

export function generateProductSchema(
  product: Product,
  selectedPrice?: number
) {
  const productUrl = `${siteUrl}/product/${product.slug}`;
  const price = selectedPrice ?? product.price;

  const availabilityMap: Record<string, string> = {
    "in-stock": "https://schema.org/InStock",
    "out-of-stock": "https://schema.org/OutOfStock",
    "on-request": "https://schema.org/PreOrder",
  };

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    url: productUrl,
    description: product.description,
  };

  if (product.brand) {
    schema.brand = {
      "@type": "Brand",
      name: product.brand,
    };
  }

  if (product.images && product.images.length > 0) {
    schema.image = product.images.map((img: string) =>
      img.startsWith("http")
        ? img
        : `${siteUrl}${img.startsWith("/") ? "" : "/"}${img}`
    );
  }

  // Offer schema only with verified information
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: productUrl,
    priceCurrency: "INR",
    availability:
      availabilityMap[product.availability] ?? "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: {
      "@id": `${siteUrl}/#store`,
    },
  };

  if (price !== undefined && price > 0) {
    offer.price = price;
  }

  schema.offers = offer;

  return schema;
}

export function generateFAQSchema(faqs: FAQItem[]) {
  if (!faqs || faqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
