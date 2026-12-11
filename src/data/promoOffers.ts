import { offerImages } from "./offerImages";
import type { FeaturedOffer, PromoOffer } from "../types/offer.types";
import { getCategoryImages } from "../utils/productHelpers";

export const featuredOfferImage =
  offerImages.find((img) => img.id.includes("general-offers"))?.src ??
  offerImages[0]?.src ??
  "";

/**
 * Spotlight banner offer on `/offers`.
 * Set `valid` to `true` (Valid) or `false` (Expired) and redeploy.
 */
export const featuredOffer: FeaturedOffer = {
  tag: "Limited Time Offer",
  title: "Big Savings on Top Products!",
  subtitle: "Grab the best deals before they're gone!",
  ctaLabel: "Shop Now",
  ctaLink: "/products",
  discountPercent: "50%",
  valid: false,
};

/**
 * 6-card category promotional offers on `/offers`.
 * Set `valid` to `true` (Valid) or `false` (Expired) for each offer and redeploy.
 */
export const promoOffers: PromoOffer[] = [
  {
    id: "mobile-mania",
    title: "Mobile Mania",
    subtitle: "Latest 5G Smartphones & Deals",
    theme: "blue",
    image:
      offerImages.find((img) => img.id.includes("mobile"))?.src ??
      getCategoryImages("mobiles")[0] ??
      "",
    link: "/category/mobiles",
    valid: false,
  },
  {
    id: "home-appliances",
    title: "Home Appliances",
    subtitle: "Best Showroom Deals Everyday",
    theme: "orange",
    image:
      offerImages.find((img) => img.id.includes("appliance-offers"))?.src ??
      getCategoryImages("small-home-appliances")[0] ??
      featuredOfferImage,
    link: "/category/small-home-appliances",
    valid: false,
  },
  {
    id: "cool-acs",
    title: "Cool Deals",
    subtitle: "on Energy-Saving ACs",
    theme: "navy",
    image: getCategoryImages("air-conditioners")[0] ?? featuredOfferImage,
    link: "/category/air-conditioners",
    valid: false,
  },
  {
    id: "upgrade-home",
    title: "Upgrade Your Home",
    subtitle: "with Solid Wood Furniture",
    theme: "rose",
    image:
      offerImages.find((img) => img.id.includes("furniture"))?.src ??
      getCategoryImages("furniture")[0] ??
      "",
    link: "/category/furniture",
    valid: false,
  },
  {
    id: "save-tvs",
    title: "Save More",
    subtitle: "on 4K Smart LED TVs",
    theme: "indigo",
    image: getCategoryImages("led-tvs")[0] ?? featuredOfferImage,
    link: "/category/led-tvs",
    valid: false,
  },
  {
    id: "more-categories",
    title: "Special Offers",
    subtitle: "on More Categories",
    theme: "teal",
    image: getCategoryImages("washing-machines")[0] ?? featuredOfferImage,
    link: "/categories",
    valid: false,
  },
];
