import { NavItem } from "./types";

export const navItems: NavItem[] = [
  { label: "About", children: [{ label: "Our Story", href: "/about" }] },
  { label: "What We Do", children: [{ label: "Services", href: "/services" }] },
  { label: "Jobs", children: [{ label: "Latest Jobs", href: "/jobs" }] },
  { label: "Projects", href: "/projects" },
  { label: "TG Academy", href: "/academy" },
  { label: "Strategic Partnership", href: "/partnership" },
  { label: "Pricing", href: "/pricing" },
  { label: "Book a Consultation", href: "/consultation" },
];
