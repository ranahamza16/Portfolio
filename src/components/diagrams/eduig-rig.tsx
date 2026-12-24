"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { systems } from "@/data/portfolio";

// The SVG owns geometry. Both renderers expose the same data-step hooks.
export function RouteRig({ route, prefix, children }: {
  route: typeof systems.edu;
  prefix: string;
  children: ReactNode;
}) {
  const [preview, setPreview] = useState<string>();
  const [pinned, setPinned] = useState<string>();
  const selected = pinned ?? preview;
  const step = route.steps.find(item => item.id === selected);
  const highlights: Record<string, string> = {};
  if (step) {
    highlights["--step-" + step.id] = "var(--accent-text)";
    for (const item of route.steps) {
      if (item === step) break;
      highlights["--edge-" + item.id] = "var(--accent-text)";
    }
  }
  const details = prefix + "-detail";

  return (
    <section aria-labelledby={prefix} className="min-w-0 rounded-md border border-hairline bg-surface p-6"
      onKeyDown={event => {
        if (event.key === "Escape" && selected) {
          event.preventDefault();
          event.stopPropagation();
          setPinned(undefined);
          setPreview(undefined);
        }
      }}>
      <h3 id={prefix} className="font-display text-headline-md">{route.title}</h3>
      <div aria-hidden="true" className="my-6 border-y border-hairline bg-bg"
        style={highlights as CSSProperties}
        onPointerOver={event => {
          const id = (event.target as Element).closest("[data-step]")?.getAttribute("data-step");
          if (id && event.pointerType === "mouse") setPreview(id);
        }}
        onPointerLeave={event => { if (event.pointerType === "mouse") setPreview(undefined); }}
        onClick={event => {
          const id = (event.target as Element).closest("[data-step]")?.getAttribute("data-step");
          if (id) {
            document.getElementById(prefix + "-" + id)?.focus({ preventScroll: true });
            setPinned(undefined);
            setPreview(id);
          }
        }}>
        {children}
      </div>
      <ol aria-label={route.title} className="divide-y divide-hairline">
        {route.steps.map(({ id, title, detail }, index) => (
          <li key={id}>
            <button type="button" id={prefix + "-" + id} aria-controls={details} aria-pressed={pinned === id}
              className="flex min-h-11 w-full items-center gap-4 text-left text-body-md hover:underline active:opacity-80 aria-pressed:underline"
              onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(id); }}
              onPointerLeave={event => { if (event.pointerType === "mouse") setPreview(undefined); }}
              onFocus={() => setPreview(id)} onBlur={() => setPreview(undefined)}
              onClick={() => { setPinned(pinned === id ? undefined : id); setPreview(id); }}>
              <span className="font-mono text-label-md text-muted-strong">{String(index + 1).padStart(2, "0")}</span>
              {title}
              {selected === id && <span aria-hidden="true" className="ml-auto">←</span>}
            </button>
            <noscript><p className="pb-4 text-body-sm text-muted-strong">{detail}</p></noscript>
          </li>
        ))}
      </ol>
      <p id={details} aria-live="polite" className="[@media(scripting:none)]:hidden mt-4 min-h-24 border-t border-hairline pt-4 text-body-sm text-muted-strong">
        {pinned && <span className="mr-2 font-mono text-label-md">{systems.pinned}</span>}
        {step ? step.detail : systems.inspect}
      </p>
    </section>
  );
}

export function EduigRig({ children }: { children: ReactNode }) {
  return <RouteRig route={systems.edu} prefix="eduig-route">{children}</RouteRig>;
}
