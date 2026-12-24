"use client";

import { useId, useState } from "react";
import { PlusIcon } from "@phosphor-icons/react";
import * as m from "motion/react-m";

export function Disclosure({ index, question, answer }: {
  index: number;
  question: string;
  answer: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);

  return (
    <li className="border-b border-hairline">
      <h3 className="font-display text-headline-md">
        <button type="button" aria-expanded={open} aria-controls={id}
          onClick={() => {
            setInstant(matchMedia("(prefers-reduced-motion: reduce)").matches);
            setOpen(value => !value);
          }}
          className="flex min-h-14 w-full items-center gap-4 py-6 text-left hover:underline active:decoration-double active:underline">
          <span className="font-mono text-label-md text-muted-strong">{String(index + 1).padStart(2, "0")}</span>
          {question}
          <PlusIcon size={24} aria-hidden="true"
            className={`ml-auto shrink-0 transition-transform duration-180 motion-reduce:transition-none [@media(scripting:none)]:hidden ${open ? "rotate-45 text-accent-text" : ""}`} />
        </button>
      </h3>
      <m.div id={id} initial={false} aria-hidden={!open} className="overflow-hidden"
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: instant ? 0 : open ? 0.32 : 0.15 }}>
        <p className="max-w-prose pb-6 pl-8 text-body-md text-fg-soft">{answer}</p>
      </m.div>
      <noscript><p className="pb-6 text-body-md text-fg-soft">{answer}</p></noscript>
    </li>
  );
}
