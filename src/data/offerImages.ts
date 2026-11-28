export interface OfferImage {
  id: string;
  src: string;
  alt: string;
}

const imageModules = import.meta.glob(
  "../assets/offers/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    import: "default",
    query: "?url",
  }
) as Record<string, string>;

const toOfferName = (path: string) =>
  path
    .split("/")
    .pop()
    ?.replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase()) ?? "Store offer";

export const offerImages: OfferImage[] = Object.entries(imageModules)
  .sort(([first], [second]) => first.localeCompare(second))
  .map(([path, src]) => ({
    id: path,
    src,
    alt: toOfferName(path),
  }));
