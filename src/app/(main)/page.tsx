import { ContactSection } from "@/components/home/contact-section";
import { CtaSection } from "@/components/home/cta-section";
import { FeaturedSection } from "@/components/home/featured-section";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <HowItWorksSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
