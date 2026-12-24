"use client";

import { useEffect, useRef, useState } from "react";
import { CopyIcon } from "@phosphor-icons/react";
import * as m from "motion/react-m";
import { contact } from "@/data/portfolio";

export function ButtonCopy() {
  const [state, setState] = useState<"copy" | "pending" | "copied" | "retry">("copy");
  const busy = useRef(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (state !== "copied") return;
    const timer = window.setTimeout(() => setState("copy"), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    if (busy.current || state === "copied") return;
    busy.current = true;
    setState("pending");
    try {
      await navigator.clipboard.writeText(contact.mail.label);
      setState("copied");
    } catch {
      setState("retry");
    } finally {
      busy.current = false;
    }
  }

  useEffect(() => {
    if ((state === "retry" || state === "copied") && document.activeElement === document.body) {
      button.current?.focus({ preventScroll: true });
    }
  }, [state]);

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-4">
      <span className="cursor-text font-mono text-label-lg wrap-anywhere select-text">{contact.mail.label}</span>
      <m.button ref={button} type="button" onClick={copy} disabled={state === "pending"}
        aria-disabled={state === "copied"} aria-describedby={state === "retry" ? "copy-help" : undefined}
        className="inline-flex min-h-11 min-w-44 items-center justify-center gap-2 rounded-sm border border-hairline-strong px-4 font-mono text-label-lg hover:bg-surface active:underline disabled:cursor-wait disabled:text-muted-strong [@media(scripting:none)]:hidden">
        <CopyIcon aria-hidden="true" size={18} />
        {contact[state]}
      </m.button>
      <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {state === "copied" ? contact.copied : state === "retry" ? contact.manual : ""}
      </span>
      {state === "retry" && <p id="copy-help" className="basis-full text-body-md text-muted-strong">{contact.manual}</p>}
    </div>
  );
}
