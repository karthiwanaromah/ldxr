import { site } from "./site";

const homeUrl = `${site.url}/`;
const imageUrl = `${site.url}${site.image.path}`;

export const siteMetadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  creator: site.name,
  publisher: site.name,
  category: "Technology & Design",
  alternates: { canonical: homeUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: homeUrl,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{
      url: imageUrl,
      width: site.image.width,
      height: site.image.height,
      alt: site.image.alt,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [imageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Describe only the studio information that is present on this website.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${homeUrl}#organization`,
      name: site.name,
      url: homeUrl,
      email: site.email,
      description: site.description,
      image: imageUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: site.name,
      url: homeUrl,
      description: site.description,
      publisher: { "@id": `${homeUrl}#organization` },
    },
  ],
};
