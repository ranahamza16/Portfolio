"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

// Motion Primitives SlidingNumber adapted to fixed-width clock digits.
// Percentage travel replaces per-digit measurement and preserves leading zeros.
const transition = { type: "spring", stiffness: 280, damping: 18, mass: 0.3 } as const;

export function SlidingNumber({ value, reduced }: { value: string; reduced: boolean }) {
  if (reduced) return <span>{value}</span>;
  return (
    <span className="inline-flex tabular-nums">
      {Array.from(value, (digit, i) => (
        <span key={i} className="relative inline-grid overflow-clip">
          <AnimatePresence initial={false}>
            <m.span key={digit} className="col-start-1 row-start-1"
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }}
              transition={transition}>
              {digit}
            </m.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}
