export type SeoProps = {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
};

const DEFAULT_OG = "/og-default.png";

export function absoluteUrl(path: string, site: URL): string {
  if (path.startsWith("http")) return path;
  return new URL(path.startsWith("/") ? path : `/${path}`, site).href;
}

export function buildSeo({
  title,
  description,
  path = "/",
  ogImage = DEFAULT_OG,
}: SeoProps) {
  const fullTitle =
    title === "Unfound Audio" ? title : `${title} · Unfound Audio`;

  return {
    title: fullTitle,
    description,
    canonicalPath: path,
    ogImage,
  };
}