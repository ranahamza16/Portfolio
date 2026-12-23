import { ProcessSection } from "@/components/sections/process-section";
import { ProfileFaqSection } from "@/components/sections/profile-faq-section";
import { UptimeCard } from "@/components/kokonutui/uptime-card";
import { SystemsSection } from "@/components/sections/systems-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WorkSection } from "@/components/sections/work-section";
import { portfolio, shell } from "@/data/portfolio";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="scroll-mt-20">
      <HeroSection />
      {/* Temporary jump targets only. Replace individually as M3–M8 land. */}
      {shell.sections.slice(1).map(({ id, number, label }) => id === "work" ? (
        <WorkSection key={id} />
      ) : id === "services" ? (
        <ServicesSection key={id} />
      ) : id === "systems" ? (
        <SystemsSection key={id} />
      ) : id === "process" ? (
        <ProcessSection key={id} />
      ) : id === "profile" ? (
        <ProfileFaqSection key={id}>
          {portfolio.activity.length > 0 ? <UptimeCard activity={portfolio.activity} /> : null}
        </ProfileFaqSection>
      ) : (
        <section key={id} id={id} tabIndex={-1} aria-label={label}
          className="min-h-[calc(100svh-64px)] scroll-mt-16 border-b border-hairline px-4 py-16 md:px-6 lg:scroll-mt-[72px] lg:py-28">
          <div className="mx-auto max-w-[1200px] font-mono text-label-md uppercase text-muted-strong">
            {number} / {label}
          </div>
        </section>
      ))}
    </main>
  );
}
