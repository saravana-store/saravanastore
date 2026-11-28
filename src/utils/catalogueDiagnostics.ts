import { categories, products } from "./productHelpers";
import { validateCatalogue } from "./categoryValidator";

export function runCatalogueDiagnostics(): void {
  const result = validateCatalogue(categories, products);

  console.log("SARAVANA STORE - CATALOGUE VALIDATION");

  console.log("Categories:", result.categoryCount);
  console.log("Products:", result.productCount);
  console.log("Valid:", result.valid);

  if (result.issues.length === 0) {
    console.log("No catalogue errors found.");
    return;
  }

  console.table(result.issues);
}
