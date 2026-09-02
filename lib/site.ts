export const company = {
  name: "PayZero",
  legalName: "PayZero Labs, Inc.",
  tagline: "The infrastructure for frictionless non-custodial payments.",
  hq: {
    city: "New York",
    line1: "200 Park Avenue, Suite 1700",
    line2: "New York, NY 10166",
    country: "United States",
    mapsQuery: "200 Park Avenue, New York, NY 10166",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;
