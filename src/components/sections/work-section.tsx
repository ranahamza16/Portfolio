"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { LeadMapFlow } from "@/components/diagrams/leadmap-flow";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { AIToolCalls } from "@/components/kokonutui/ai-tool-calls";
import { CardStack, type DeckCard } from "@/components/kokonutui/card-stack";
import { MorphingDialog } from "@/components/ui/morphing-dialog";
import { Terminal } from "@/components/ui/terminal";
import { TextScramble } from "@/components/ui/text-scramble";
import { portfolio, work } from "@/data/portfolio";

function ProjectMedia({ src, alt, name }: { src: string; alt: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (failed) {
    return (
      <div role="img" aria-label={alt} className="grid aspect-video place-items-center rounded-sm border border-hairline bg-bg p-4 text-center font-mono text-label-md text-muted-strong">
        {work.imageFallback}<span className="sr-only"> {name}</span>
      </div>
    );
  }
  const size = name === "LeadMap" ? { width: 1536, height: 1024 } : { width: 275, height: 183 };
  return (
    <div className="relative aspect-video overflow-hidden rounded-sm border border-hairline bg-bg">
      {!loaded && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-surface motion-reduce:animate-none" />}
      {!loaded && <span role="status" className="sr-only">{work.states.loadingImage}</span>}
      <Image src={src} alt={alt} width={size.width} height={size.height} unoptimized
        onLoad={() => setLoaded(true)} onError={() => { setLoaded(true); setFailed(true); }}
        className="size-full object-cover" />
    </div>
  );
}

function CaseStudyBody({ projectName, reportedResult }: { projectName: string; reportedResult?: string }) {
  if (projectName === "LeadMap") {
    const calls = work.workflowSteps.map(step => ({
      id: step.id,
      tool: step.tool,
      running: step.running,
      done: step.done,
      detail: step.detail,
    }));
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <Terminal path={work.leadMapPath} command={work.leadMapCommand} label={work.terminalLabel} />
          {reportedResult && <p className="mt-4 border-l border-hairline-strong pl-4 text-body-sm text-muted-strong">{reportedResult}</p>}
        </div>
        <section aria-labelledby="leadmap-workflow-title" className="min-w-0 rounded-md border border-hairline bg-surface p-4 sm:p-5">
          <p className="font-mono text-label-md text-muted-strong">{work.illustrativeWorkflow}</p>
          <h3 id="leadmap-workflow-title" className="mt-2 font-display text-headline-md">LeadMap</h3>
          <AIToolCalls label={work.terminalLabel} calls={calls} emptyLabel={work.workflowEmpty}
            pendingLabel={work.states.workflowLoading} errorLabel={work.states.workflowErrorLabel} className="mt-5" />
        </section>
        <div className="lg:col-span-2"><LeadMapFlow instance="dialog" /></div>
      </div>
    );
  }

  return (
    <ol aria-label={projectName} className="grid gap-4 sm:grid-cols-3">
      {work.eduigStages.map((stage, index) => (
        <li key={stage.title} className="border-t border-hairline-strong pt-4">
          <span className="font-mono text-label-md text-muted-strong">0{index + 1} / {stage.title}</span>
          <p className="mt-3 text-body-sm text-muted-strong">{stage.detail}</p>
        </li>
      ))}
    </ol>
  );
}

function ProjectCard({ project, index, alt, triggerLabel }: {
  project: (typeof portfolio.projects)[number];
  index: number;
  alt: string;
  triggerLabel: string;
}) {
  const detail = (
    <article className="p-4 sm:p-6">
      <ProjectMedia src={project.image} alt={alt} name={project.name} />
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="font-mono text-label-md text-muted-strong">{String(index + 1).padStart(2, "0")}</span>
        <span className="rounded-full border border-hairline-strong bg-bg px-3 py-1 font-mono text-label-md text-muted-strong orchid:text-accent">{work.featured}</span>
      </div>
      <h3 className="mt-3 font-display text-headline-md">{project.name}</h3>
      <p className="mt-3 text-body-sm text-muted-strong">{project.summary}</p>
      <ul aria-label={`${project.name} ${work.stackLabel}`} className="mt-4 flex flex-wrap gap-2">
        {project.stack.map(item => (
          <li key={item} className="rounded-sm border border-hairline px-2 py-1 font-mono text-label-md text-muted-strong">
            <TextScramble>{item}</TextScramble>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex min-h-11 items-center justify-between border-t border-hairline pt-3 font-mono text-label-md">
        <span>{triggerLabel}</span><ArrowUpRightIcon aria-hidden="true" size={16} />
      </div>
    </article>
  );

  return (
    <MorphingDialog trigger={detail} triggerLabel={triggerLabel} title={project.name} description={project.summary}
      closeLabel={work.closeCaseStudy}>
      <CaseStudyBody projectName={project.name} reportedResult={project.reportedResult} />
    </MorphingDialog>
  );
}

function archiveCards(): DeckCard[] {
  return portfolio.archive.map(project => ({
    id: project.name,
    title: project.name,
    subtitle: work.archive.label,
    description: project.summary,
    specs: project.stack.map(value => ({ label: work.archive.stack, value })),
  }));
}

export function WorkSection() {
  const leadMap = portfolio.projects.find(project => project.name === "LeadMap");
  const eduig = portfolio.projects.find(project => project.name === "EduIG-Pipeline");
  if (!leadMap || !eduig) return null;

  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title"
      className="scroll-mt-16 border-t border-hairline px-4 py-16 md:px-6 md:py-24 lg:scroll-mt-[72px] lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-y-2 md:grid-cols-12">
          <p className="font-mono text-label-md text-muted-strong md:col-span-12"><Eyebrow>{work.eyebrow}</Eyebrow></p>
          <h2 id="work-title" className="font-display text-headline-lg md:col-span-12">{work.heading}</h2>
          <p className="text-body-md text-muted-strong md:col-span-8">{work.thesis}</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <ProjectCard project={leadMap} index={0} alt={work.leadMapAlt} triggerLabel={work.openLeadMap} />
          <ProjectCard project={eduig} index={1} alt={work.eduigAlt} triggerLabel={work.openEduIG} />
        </div>
        {portfolio.archive.length > 0 && (
          <section aria-labelledby="work-archive-title" className="mt-12 border-t border-hairline pt-8">
            <h3 id="work-archive-title" className="mb-5 font-display text-headline-md">{work.archive.heading}</h3>
            <CardStack cards={archiveCards()} label={work.archive.label}
              previousLabel={work.archive.previous} nextLabel={work.archive.next} positionLabel={work.archive.position} />
          </section>
        )}
      </div>
    </section>
  );
}
