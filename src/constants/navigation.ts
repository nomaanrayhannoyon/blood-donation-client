import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import type { ContactDetail, FooterSection, NavItem } from "@/types/site";

export const siteName = "VitalDrop";
export const siteTagline = "Blood Donation Network";

// Absolute paths keep links working from every route; homepage anchors are
// expressed as "/#id" so they still resolve when the user is on a subpage.
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Find donors", href: "/donors" },
  { label: "Requests", href: "/donations" },
  { label: "Contact", href: "/#contact" },
];

export const footerNav: FooterSection[] = [
  {
    title: "Explore",
    items: [
      { label: "Home", href: "/" },
      { label: "Featured requests", href: "/#about" },
      { label: "How it works", href: "/#how-it-works" },
    ],
  },
  {
    title: "Get involved",
    items: [
      { label: "Become a donor", href: "/register" },
      { label: "Request blood", href: "/donations" },
      { label: "Find donors", href: "/donors" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export const contactDetails: ContactDetail[] = [
  {
    label: "Email us",
    value: "hello@vitaldrop.org",
    href: "mailto:hello@vitaldrop.org",
    icon: Mail,
  },
  {
    label: "Call us",
    value: "+1 (800) 555-0199",
    href: "tel:+18005550199",
    icon: Phone,
  },
  {
    label: "Visit us",
    value: "120 Hope Street, Suite 200",
    icon: MapPin,
  },
  {
    label: "Support hours",
    value: "Mon–Sat, 8:00 AM – 8:00 PM",
    icon: Clock3,
  },
];
