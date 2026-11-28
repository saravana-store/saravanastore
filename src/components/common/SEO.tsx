import { Helmet } from "react-helmet-async";
import { storeConfig } from "../../config/store";

export interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  robots?: string;
  ogType?: "website" | "product" | "article";
  ogImage?: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function SEO({
  title,
  description,
  canonicalPath = "",
  keywords,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  ogType = "website",
  ogImage,
  schema,
}: SEOProps) {
  const siteUrl = storeConfig.website.url.replace(/\/$/, "");
  const canonicalUrl = canonicalPath
    ? `${siteUrl}${canonicalPath.startsWith("/") ? "" : "/"}${canonicalPath}`
    : siteUrl;

  const defaultOgImage = `${siteUrl}/images/saravan-mobiles-logo.png`;
  const resolvedOgImage = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${siteUrl}${ogImage.startsWith("/") ? "" : "/"}${ogImage}`
    : defaultOgImage;

  return (
    <Helmet>
      {/* Primary HTML Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Geographic / Local SEO Meta Tags */}
      <meta name="geo.region" content="IN-AP" />
      <meta name="geo.placename" content="Jaggampeta, Andhra Pradesh" />
      <meta name="geo.position" content={`${storeConfig.contact.geo.latitude};${storeConfig.contact.geo.longitude}`} />
      <meta name="ICBM" content={`${storeConfig.contact.geo.latitude}, ${storeConfig.contact.geo.longitude}`} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={resolvedOgImage} />
      <meta property="og:site_name" content={storeConfig.name} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedOgImage} />

      {/* Structured Data (JSON-LD) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(schema) ? schema : [schema])}
        </script>
      )}
    </Helmet>
  );
}

export default SEO;
