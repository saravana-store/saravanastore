/**
 * Represents a product-linked showroom offer in `src/data/offers.json`.
 * Set `valid` to `true` for a Valid offer or `false` when Expired.
 */
export interface Offer {
  id: string;
  productSlug: string;
  title?: string;
  description?: string;
  /** true = Valid, false = Expired */
  valid: boolean;
}

/**
 * Represents a category promotional offer card on the Offers page.
 * Set `valid` to `true` for a Valid offer or `false` when Expired.
 */
export interface PromoOffer {
  id: string;
  title: string;
  subtitle: string;
  theme: "blue" | "orange" | "navy" | "rose" | "indigo" | "teal";
  image: string;
  link: string;
  /** true = Valid, false = Expired */
  valid: boolean;
}

/**
 * Represents the featured spotlight banner on the Offers page.
 * Set `valid` to `true` for a Valid offer or `false` when Expired.
 */
export interface FeaturedOffer {
  tag: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaLink: string;
  discountPercent: string;
  /** true = Valid, false = Expired */
  valid: boolean;
}
