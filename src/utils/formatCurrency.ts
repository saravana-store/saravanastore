
import { storeConfig } from "../config/store";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(
    storeConfig.currency.locale,
    {
      style: "currency",
      currency: storeConfig.currency.code,
      maximumFractionDigits: 0,
    }
  ).format(amount);
}
