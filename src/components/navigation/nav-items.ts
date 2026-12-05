/** Primary navigation. Home is reached through the logo on desktop; it is listed in the mobile menu. */
export const navItems = [
  { href: "/", label: "Home", desktop: false },
  { href: "/about", label: "About", desktop: true },
  { href: "/cybersecurity", label: "Cybersecurity", desktop: true },
  { href: "/networking", label: "Networking", desktop: true },
  { href: "/cloud", label: "Cloud & Infrastructure", short: "Cloud", desktop: true },
  { href: "/projects", label: "Projects & Labs", short: "Projects", desktop: true },
  { href: "/skills", label: "Skills", desktop: true },
  { href: "/research", label: "Research", desktop: true },
  { href: "/certifications", label: "Certifications & Education", short: "Certifications", desktop: true },
  { href: "/contact", label: "Contact", desktop: false },
] as const;
