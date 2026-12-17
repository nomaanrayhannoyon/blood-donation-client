import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import type { ContactDetail, FooterSection, NavItem } from "@/types/site";

export const siteName = "VitalDrop";
export const siteTagline = "Blood Donation Network";

export const mainNav: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Contact", href: "#contact" },
];

export const footerNav: FooterSection[] = [
  {
    title: "Explore",
    items: [
      { label: "Home", href: "#home" },
      { label: "Why donate", href: "#about" },
      { label: "How it works", href: "#how-it-works" },
    ],
  },
  {
    title: "Get involved",
    items: [
      { label: "Become a donor", href: "#contact" },
      { label: "Request blood", href: "#contact" },
      { label: "Host a drive", href: "#contact" },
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
