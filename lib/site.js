// Set these values before building for a different production domain.
export const site = {
  name: "LDXR",
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ldxr.studio").origin,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@ldxr.studio",
  title: "LDXR — XR Development, Training & Web Studio",
  description:
    "LDXR builds VR, AR, MR, AI integrations, 360 virtual tours, mobile apps and websites, with XR training, consulting and technical support.",
  image: {
    path: "/aperture.webp",
    width: 1774,
    height: 887,
    alt: "LDXR Aperture architectural environment study",
  },
};

export const navigation = [
  { id: "top", label: "Home" },
  { id: "lab", label: "Work" },
  { id: "studio", label: "Studio" },
  { id: "services", label: "Expertise" },
  { id: "industries", label: "Industries" },
  { id: "process", label: "Our process" },
  { id: "contact", label: "Contact" },
];
