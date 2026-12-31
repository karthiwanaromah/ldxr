# Four Stripes design reference for LDXR

LDXR’s Unity and web development services can use the reference’s editorial rhythm. Let a visitor read one clear proposition, inspect a visual example, then choose a service or start an enquiry.

## Evidence

The desktop capture shows a 1,440 px wide homepage. The saved band map records computed backgrounds, section positions and the source URL. Firecrawl rejected the keyless request from this network. The screenshot and structure data come from Awwwards live capture, and the font declarations and image URLs come directly from the site. [Reference homepage](https://www.fourstripes.com.au/) · [Full-page screenshot](.firecrawl/design-reference.png) · [Computed band map](.firecrawl/reference-structure.json)

## Visual system

| Element | Source observation | LDXR application |
| --- | --- | --- |
| Surface and text | Computed page background is #F8F7F5. The feature section and footer use #171717. White cards stand out against both surfaces. | Use warm paper for reading, charcoal for the lab and contact section, and white text over dark artwork. |
| Accent | A yellow-green accent marks small controls, category tabs and a testimonial panel in the screenshot. | Reserve signal orange for LDXR’s mark, punctuation and study indicators. |
| Typography | The shared stylesheet declares Saans Regular (400) and Medium (500). The large introductory statement has tight spacing and open line breaks. Serif display text appears in the culture section. | Use a system sans for headings and body, with a monospace face for study metadata. Set the headline size fluidly with CSS clamp(). |
| Containers and spacing | At 1,440 px the visible side gutter is approximately 45 px. The hero media spans the viewport. Card groups have narrow internal gaps and generous space between sections. These are desktop visual estimates. | Keep one fluid gutter across navigation, text and lab artwork. Stack service descriptions on narrow screens. |
| Borders and controls | Compact pill buttons, thin card outlines and softly rounded media corners repeat across sections. Boundaries rely chiefly on surface contrast and strokes. | Use a pill enquiry link, circular gallery controls and thin rules between service entries. |

[Shared stylesheet and font declarations](https://cdn.prod.website-files.com/6a67f4e2fd788fdf48fff955/css/staging-4s.shared.986a79792.min.css)

## Section order and media

The desktop page opens with a compact header, a two-line proposition and a large media band with a pause control. A dark section introduces the work and displays project cards with previous and next controls. The light section opens with an expertise index, moves through studio culture and editorial cards, then closes with a testimonial. The dark footer combines a project enquiry with grouped navigation. [Desktop capture](.firecrawl/design-reference.png)

The homepage HTML includes a showreel poster and a feature image for Acova. They document two different roles for imagery, a broad studio introduction and an individual project preview. For LDXR, use original wireframe artwork as a studio study and label it accordingly. [Showreel poster](https://cdn.prod.website-files.com/6a67f4e2fd788fdf48fff955/6aa38603ac1ba450b7107615_poster-sr-26.1.jpg) · [Acova feature image](https://cdn.prod.website-files.com/6a6805d7a928ac41c9260ba6/6a9067cd71b928216fcd6223_6a90667a2f70c1cb614265d2_acova-digital-01-feature-hero-960.avif)

## Next.js static export

Keep the proposition, both service descriptions, studio introduction and contact destination in prerendered HTML. The lab selector needs only local client state and two keyboard-operable buttons. Ship the artwork locally, configure output as export and build with the confirmed enquiry address. Serve the generated out directory from a static host.

## Evidence limits

The desktop still supports the layout and component observations. Mobile breakpoints, hover transitions, animation timing and the complete asset inventory remain unverified for the reference. The orange accent, wireframe studies and LDXR type scale are project choices.


## Shared spacing system

Use the spacing variables in app/globals.css: 4, 8, 12, 16, 24, 32, 48 and 64px. Section padding scales from 40 to 72px; section headings use a 24 to 40px gap before content. Studio and process share one section gap on a continuous surface.

Service and process grids use a 16px gap. Service cards use shallow images, 12px horizontal content padding and natural content height. Keep links and buttons at least 44px tall. Avoid auto margins that push buttons down and create empty space.

Mobile layouts retain this scale, safe-area-aware gutters and wrapping text. Review against the installed Vercel web-design-guidelines skill for focus, anchor offsets, touch interaction and reduced motion.


## Split-reference adaptation

Visual reference: https://www.fourstripes.com.au/ . Content topics: https://madrasmindworks.com/solution/our-services . The December 31 review used the user-selected split browser view, live desktop token extraction and expertise component measurements. Paper #f8f7f5, ink #171717, approximately 45px gutters at 1440px, 51px editorial display type and 16px body text come from that evidence. LDXR uses a softer citron #e3f29a accent, local abstract artwork and system fonts. Reference imagery, font files, logos, videos and audio are not copied.

The service card grid is replaced by four exclusive panels: Immersive, Digital, Experiences and Enablement. All eleven original services remain in nested disclosures. Ten industry applications use an editorial scrolling rail; descriptions are original and do not claim completed client work. The studio statement replaces unsupported experience statistics and testimonials.
