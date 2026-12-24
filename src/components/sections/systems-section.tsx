import { Eyebrow } from "@/components/ui/eyebrow";
import { Figure } from "@/components/charts/figure";
import { EduigFlow } from "@/components/diagrams/eduig-flow";
import { LeadMapFlow } from "@/components/diagrams/leadmap-flow";
import { portfolio, systems } from "@/data/portfolio";

export function SystemsSection() {
  return (
    <section id="systems" tabIndex={-1} aria-labelledby="systems-title"
      className="scroll-mt-16 border-t border-hairline px-4 py-16 md:px-6 md:py-24 lg:scroll-mt-[72px] lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-label-md text-muted-strong"><Eyebrow>{systems.eyebrow}</Eyebrow></p>
        <h2 id="systems-title" className="mt-2 font-display text-headline-lg">{systems.heading}</h2>
        <div className="mt-4 grid md:grid-cols-12 md:gap-6">
          <p className="text-body-md text-fg-soft md:col-span-8">{systems.abstract}</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <LeadMapFlow instance="section" />
          <EduigFlow />
        </div>
        {portfolio.chartRows.length > 0 && <Figure rows={portfolio.chartRows} />}
      </div>
    </section>
  );
}
