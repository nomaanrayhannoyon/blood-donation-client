import {
  Building2,
  HeartHandshake,
  Search,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";

import type { FeatureItem, StatItem, StepItem } from "@/types/site";

export const heroStats: StatItem[] = [
  { value: "12k+", label: "Registered donors" },
  { value: "38k", label: "Lives impacted" },
  { value: "140+", label: "Partner blood banks" },
  { value: "24/7", label: "Urgent request support" },
];

export const features: FeatureItem[] = [
  {
    title: "Become a donor",
    description:
      "Share your blood type and availability so local banks can reach you when a patient needs a match.",
    icon: HeartHandshake,
    href: "#contact",
  },
  {
    title: "Request blood",
    description:
      "Tell us what you need and we help connect your care team with verified donors nearby.",
    icon: Search,
    href: "#contact",
  },
  {
    title: "Host a blood drive",
    description:
      "Bring your workplace, school, or community together and turn a group into a lifesaving team.",
    icon: Building2,
    href: "#contact",
  },
];

export const steps: StepItem[] = [
  {
    title: "Share your details",
    description:
      "Sign up with your blood type, location, and the times you are available to give.",
    icon: UserPlus,
  },
  {
    title: "Get matched",
    description:
      "We notify you when a verified request matches your profile and location.",
    icon: ShieldCheck,
  },
  {
    title: "Give and save a life",
    description:
      "Visit a partner blood bank, donate safely, and know your gift went to someone in need.",
    icon: Users,
  },
];

export const urgentBloodTypes = ["O−", "O+", "A−", "B+", "AB+"];
