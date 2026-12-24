"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { useRef, useState } from "react";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { engineering, portfolio } from "@/data/portfolio";

export function ProcessSection() {
  const [selected, setSelected] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const stages = engineering.stages;

  function select(index: number) {
    const tab = strip.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index];
    if (!tab) return;
    setSelected(index);
    tab.focus({ preventScroll: true });
    tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  }

  return (
    <section id="process" tabIndex={-1} aria-labelledby="process-title"
      className="scroll-mt-16 border-t border-hairline px-4 py-16 md:px-6 md:py-24 lg:scroll-mt-[72px] lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-label-md text-muted-strong"><Eyebrow>{engineering.eyebrow}</Eyebrow></p>
        <h2 id="process-title" className="mt-2 font-display text-headline-lg">{engineering.heading}</h2>
        <p className="mt-4 text-body-md text-fg-soft">{engineering.thesis}</p>
        <div ref={strip} role="tablist" aria-label={engineering.tabs}
          className="mt-8 overflow-x-auto border-y border-hairline [@media(scripting:none)]:hidden">
          <AnimatedBackground activeId={stages[selected].label}>
            {stages.map(({ label }, index) => (
              <button key={label} type="button" role="tab" data-id={label} id={"stage-" + label}
                aria-selected={selected === index} aria-controls={"panel-" + label}
                tabIndex={selected === index ? 0 : -1} onClick={() => select(index)}
                onKeyDown={event => {
                  const targets: Record<string, number> = {
                    ArrowLeft: (index + stages.length - 1) % stages.length,
                    ArrowRight: (index + 1) % stages.length,
                    Home: 0, End: stages.length - 1,
                  };
                  if (Object.hasOwn(targets, event.key)) {
                    event.preventDefault();
                    select(targets[event.key]);
                  }
                }}
                className="min-h-14 min-w-32 flex-1 scroll-mx-1 items-center justify-center gap-2 font-mono text-label-md text-muted-strong hover:underline focus-visible:-outline-offset-4 active:opacity-80 aria-selected:text-accent md:min-w-0">
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{label}
              </button>
            ))}
          </AnimatedBackground>
        </div>
        <ol className="mt-8 space-y-6">
          {stages.map(({ label, explanation, handoff }, index) => (
            <li key={label} className={selected === index ? undefined : "hidden [@media(scripting:none)]:block"}>
              <div id={"panel-" + label} role="tabpanel" aria-labelledby={"stage-" + label} tabIndex={0}
                className="rounded-md border border-hairline bg-surface p-6">
                <h3 className="font-display text-headline-md">{portfolio.process[index]}</h3>
                <p className="mt-4 text-body-md text-muted-strong">{explanation}</p>
                <p className="mt-4 text-body-md text-muted-strong"><strong className="mr-2 text-fg">{engineering.handoff}</strong>{handoff}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
