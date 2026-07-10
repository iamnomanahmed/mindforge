import { Nav } from "@/components/landing/nav";
import { Hero } from "@/components/landing/hero";
import { SkillsSection } from "@/components/landing/skills-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { Faq } from "@/components/landing/faq";
import { CtaFooter } from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <main>
      <Nav />
      <Hero />
      <SkillsSection />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <Faq />
      <CtaFooter />
    </main>
  );
}
