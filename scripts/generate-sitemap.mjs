import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const baseUrl = "https://saravanmoblies.in";
const today = new Date().toISOString().split("T")[0];

const categories = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/categories.json"), "utf8")
);
const products = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/products.json"), "utf8")
);

const staticPages = [
  { url: "/", changefreq: "daily", priority: "1.0" },
  { url: "/categories", changefreq: "weekly", priority: "0.9" },
  { url: "/products", changefreq: "daily", priority: "0.9" },
  { url: "/offers", changefreq: "daily", priority: "0.85" },
  { url: "/contact", changefreq: "monthly", priority: "0.8" },
];

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

for (const page of staticPages) {
  xml += `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`;
}

for (const category of categories) {
  xml += `  <url>
    <loc>${baseUrl}/category/${category.slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
`;
}

for (const product of products) {
  const lastmod = product.createdAt ? product.createdAt.split("T")[0] : today;
  xml += `  <url>
    <loc>${baseUrl}/product/${product.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.70</priority>
  </url>
`;
}

xml += `</urlset>
`;

const outputPath = path.join(rootDir, "public/sitemap.xml");
fs.writeFileSync(outputPath, xml, "utf8");
console.log(`Generated sitemap.xml with ${staticPages.length + categories.length + products.length} URLs at ${outputPath}`);
