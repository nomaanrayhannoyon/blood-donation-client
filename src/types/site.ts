import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  items: NavItem[];
}

export interface ContactDetail {
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export interface StepItem {
  title: string;
  description: string;
  icon: LucideIcon;
}
