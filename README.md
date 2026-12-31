# LDXR Studio

A static Next.js website. `grid-master` is the reference for separating routes,
components and shared data, and for canonical URLs, social metadata and crawl files.

## Run locally

```sh
npm install
npm run dev
```

## Build and deploy

Copy `.env.example` to `.env.local` and set the production domain and contact email.
The default domain is `https://ldxr.studio`; replace it if the live site uses another
domain. These values are embedded at build time, so rebuild after changing them.

```sh
npm run build
```

Upload the contents of `out/` to a static host. No Node.js server is required.
The build includes `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, and assets.
Configure the host to serve `404.html` for missing pages. Email links open the
visitor's email app; there is no form backend.

## Where to edit

```text
app/                  Routes, root layout, global styles, robots and sitemap
components/           Shared header, footer, menu, brand and responsive artwork
components/home/      Individual homepage sections, in page order
lib/site.js           Studio details, production URL, contact email and navigation
lib/seo.js            Metadata and Organization / WebSite structured data
lib/services.js       Service descriptions and bullet points
lib/expertise.js      Four capability groups built from the service list
lib/industries.js     Industry applications and original use-case descriptions
lib/studies.js        Lab study titles, images and descriptions
public/               Local responsive WebP images
```

`app/page.jsx` lists the homepage sections. Most components render during the build;
Menu, Reel, Lab, Industries and the shared MotionRoot use client JavaScript for interaction. SEO metadata and
structured data are included in the exported HTML. The sitemap lists the homepage
only because the other destinations are sections on that page.

`app/globals.css` contains the visual styles and responsive rules. Image variants
use `name-480.webp`, `name-960.webp` and `name.webp`; update the dimensions in
`components/Artwork.jsx` when adding artwork.

## Reference adaptation

The visual reference is [Four Stripes](https://www.fourstripes.com.au/): warm paper
and charcoal surfaces, editorial typography, a study carousel, expanding expertise
panels, layered studio imagery and a large closing wordmark. The service and
industry topics follow the brief's [content reference](https://madrasmindworks.com/solution/our-services).
Copy is written for LDXR. No reference logos, photography, video, music or proprietary
fonts are included; the existing local LDXR artwork and system fonts are used.

The expertise panels use native exclusive `details` elements, with nested service
details. They stack vertically on mobile and work with a keyboard without JavaScript.
Industry cards support scrolling, keyboard focus, and previous / next controls.

Motion details and reference measurements are in `MOTION.md`. `app/motion.css`
contains the interaction styles; `lib/motion/` owns page motion, the expertise
timer and circular gallery. GSAP and Lenis are self-hosted by the predev/prebuild
script, with package notices in `public/vendor/`. Reduced-motion preferences
disable automatic and scroll-driven effects. The native details remain the
fallback; automatic panels add progress and a pause control when motion runs.
