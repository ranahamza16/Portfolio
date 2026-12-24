"use client";

import { usePreferences } from "@/components/providers/app-providers";
import { useSyncExternalStore } from "react";
import * as m from "motion/react-m";

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribe(notify: () => void) {
  const media = window.matchMedia(reducedQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function reducedMotion() {
  return window.matchMedia(reducedQuery).matches;
}

export function BorderBeam({ active }: { active: boolean }) {
  const { accent } = usePreferences();
  const orchid = accent === "orchid";
  const reduced = useSyncExternalStore(subscribe, reducedMotion, () => true);
  if (reduced) return null;

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      <m.rect
        x="0.5"
        y="0.5"
        width="99%"
        height="99%"
        rx="8"
        fill="none"
        stroke={orchid ? "var(--accent)" : "var(--hairline-strong)"}
        strokeWidth="1"
        pathLength="100"
        strokeDasharray="18 82"
        initial={false}
        animate={{
          strokeDashoffset: active ? -100 : 0,
          opacity: active ? (orchid ? [0, 1, 1, 0] : [0, 0.8, 0]) : 0,
        }}
        transition={active ? { duration: 1.1, ease: "linear", times: orchid ? [0, 0.01, 0.99, 1] : undefined } : { duration: 0 }}
      />
    </svg>
  );
}
