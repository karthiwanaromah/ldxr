import { site } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  // Sections are anchors on the homepage, rather than separate pages.
  return [{ url: `${site.url}/`, changeFrequency: "monthly", priority: 1 }];
}
