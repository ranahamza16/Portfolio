"use client";

// Magic UI · number-ticker. The scroll position already supplies every step.
import { useEffect, useRef } from "react";
import { type MotionValue, useMotionValueEvent } from "motion/react";

export function NumberTicker({ value }: { value: MotionValue<number> }) {
  const ref = useRef<HTMLSpanElement>(null);

  function display(latest: number) {
    const digits = String(Math.round(latest)).padStart(3, "0");
    if (ref.current && ref.current.textContent !== digits) ref.current.textContent = digits;
  }

  useMotionValueEvent(value, "change", display);
  useEffect(() => display(value.get()), [value]);
  return <span ref={ref} className="inline-block tabular-nums">001</span>;
}
