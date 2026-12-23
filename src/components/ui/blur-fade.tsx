"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

// Magic UI BlurFade. Keep server output visible before hydration and without JS.
export function BlurFade({ children, className, reduced }: {
  children: ReactNode;
  className?: string;
  reduced: boolean;
}) {
  return (
    <m.div className={className} initial={false}
      animate={reduced ? { opacity: 1, filter: "blur(0px)" } : {
        opacity: [0.65, 1], filter: ["blur(4px)", "blur(0px)"],
      }}
      transition={{ duration: reduced ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </m.div>
  );
}
