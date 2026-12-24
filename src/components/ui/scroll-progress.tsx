"use client"

// Magic UI · scroll-progress
import * as m from "motion/react-m"
import { useScroll, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

interface ScrollProgressProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  keyof MotionProps
> {
  /** Ref to the root element. */
  ref?: React.Ref<HTMLDivElement>
}

export function ScrollProgress({
  className,
  ref,
  ...props
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll()

  return (
    <m.div aria-hidden="true"
      ref={ref}
      className={cn(
        "pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left bg-accent-mark",
        className
      )}
      style={{
        scaleX: scrollYProgress,
      }}
      {...props}
    />
  )
}
