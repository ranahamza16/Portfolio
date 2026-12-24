import { Eyebrow } from "@/components/ui/eyebrow";
import { BracketsCurly, ChartLineUp, Code, HardDrives } from "@phosphor-icons/react/ssr";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { portfolio, servicesCopy } from "@/data/portfolio";

const serviceIcons = [Code, BracketsCurly, ChartLineUp, HardDrives] as const;

export function ServicesSection() {
  return (
    <section
      id="services" tabIndex={-1}
      aria-labelledby="services-title"
      className="scroll-mt-16 border-t border-hairline px-4 py-16 md:px-6 md:py-24 lg:scroll-mt-[72px] lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="grid grid-cols-1 md:grid-cols-12">
          <p className="font-mono text-label-md text-muted-strong md:col-span-12">
            <Eyebrow>{servicesCopy.eyebrow}</Eyebrow>
          </p>
          <h2 id="services-title" className="mt-2 font-display text-headline-lg md:col-span-12">
            {servicesCopy.heading}
          </h2>
          <p className="mt-4 text-body-md text-muted-strong md:col-span-8">
            {servicesCopy.thesis}
          </p>
        </header>

        <BentoGrid aria-label={servicesCopy.matrixLabel} className="mt-8">
          {portfolio.services.map((service, index) => {
            const Icon = serviceIcons[index];
            if (!Icon) return null;
            return (
              <BentoGridItem key={service.name} aria-label={service.accessibleName}>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-label-md text-muted-strong orchid:text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon aria-hidden="true" size={24} weight="duotone" className="shrink-0 text-fg-soft" />
                </div>
                <h3 className="mt-4 font-display text-headline-md">{service.name}</h3>
                <p className="mt-2 text-body-md text-muted-strong">{service.description}</p>
                <ul aria-label={servicesCopy.skillsLabel} className="mt-4 flex flex-wrap gap-2">
                  {service.skills.map(skill => (
                    <li key={skill} className="border border-hairline px-2 py-1 font-mono text-label-md text-muted-strong">
                      {skill}
                    </li>
                  ))}
                </ul>
              </BentoGridItem>
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}
