import { services } from "./services";

// Group the complete service list into four clear areas of expertise.
export const expertise = [
  {
    title: "Immersive",
    description: "Put people inside the experience. We connect virtual environments and the physical world through VR, AR and mixed reality.",
    services: services.filter((service) => ["VR Development", "AR Development", "MR Development"].includes(service.title)),
  },
  {
    title: "Digital",
    description: "Make technology useful in everyday life. Intelligent tools, mobile applications and websites built around the way your business works.",
    services: services.filter((service) => ["AI Integration", "Mobile Apps", "Website Development"].includes(service.title)),
  },
  {
    title: "Experiences",
    description: "Open a window into somewhere new. Interactive tours and immersive video help people explore spaces from wherever they are.",
    services: services.filter((service) => ["360 Virtual Tours", "360° VR Video"].includes(service.title)),
  },
  {
    title: "Enablement",
    description: "Give your team the confidence to move forward. Practical XR training, clear technical guidance and support beyond launch.",
    services: services.filter((service) => ["XR Training", "XR Consulting", "VR / AR Tech Support"].includes(service.title)),
  },
];
