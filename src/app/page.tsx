import { ContactFooter } from "@/components/sections/contact-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { WorkSection } from "@/components/sections/work-section";
import { ServicesSection } from "@/components/sections/services-section";
import { SystemsSection } from "@/components/sections/systems-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ProfileFaqSection } from "@/components/sections/profile-faq-section";
import { UptimeCard } from "@/components/kokonutui/uptime-card";
import { portfolio } from "@/data/portfolio";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="mt-2 scroll-mt-16 lg:scroll-mt-[72px]">
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <SystemsSection />
      <ProcessSection />
      <ProfileFaqSection>
        {portfolio.activity.length > 0 ? <UptimeCard activity={portfolio.activity} /> : null}
      </ProfileFaqSection>
      <ContactFooter />
    </main>
  );
}
