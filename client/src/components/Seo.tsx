import { Helmet } from "react-helmet-async";

type SeoProps = {
  title: string;
  description: string;
  canonicalPath?: string;
};

export function Seo({ title, description, canonicalPath }: SeoProps) {
  const origin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : "";
  const canonical = canonicalPath ? `${origin}${canonicalPath}` : undefined;

  const ogTitle = title;
  const ogDescription = description;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />

      {canonical ? <link rel="canonical" href={canonical} /> : null}

      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:type" content="website" />
      {canonical ? <meta property="og:url" content={canonical} /> : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="theme-color" content="#00E5FF" />
    </Helmet>
  );
}
