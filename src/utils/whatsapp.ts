import type { Product, ProductVariant } from "../types/product.types";
import { storeConfig } from "../config/store";

export function buildWhatsAppUrl(message: string): string | null {
  const number = storeConfig.whatsapp.number;

  if (!/^\d{10,15}$/.test(number)) {
    return null;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryMessage(
  product: Product,
  variant?: ProductVariant
): string {
  let message = `Hello! I am interested in this product from ${storeConfig.name}.\n\n`;
  message += `Product: ${product.name}\n`;

  if (product.brand) {
    message += `Brand: ${product.brand}\n`;
  }

  if (variant) {
    message += `Variant: ${variant.label}\n`;

    Object.entries(variant.attributes).forEach(([key, value]) => {
      message += `${key}: ${value}\n`;
    });
  }

  message += "\nPlease share more details and availability.";

  return message;
}