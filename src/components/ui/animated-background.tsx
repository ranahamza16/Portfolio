"use client";

// Motion Primitives · animated-background. Measure a single highlight so
// changing sections works with LazyMotion domAnimation, without domMax.
import { Children, cloneElement, useLayoutEffect, useRef, type ReactElement } from "react";
import { useSpring } from "motion/react";
import * as m from "motion/react-m";

type Item = ReactElement<{ "data-id": string; className?: string }>;
const spring = { stiffness: 450, damping: 34 };

export function AnimatedBackground({ children, activeId }: {
  children: Item[];
  activeId: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const x = useSpring(0, spring);
  const width = useSpring(0, spring);

  useLayoutEffect(() => {
    const root = track.current!;
    const target = Array.from(root.querySelectorAll<HTMLElement>("[data-id]"))
      .find(item => item.dataset.id === activeId);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const left = target?.offsetLeft ?? x.get();
      const size = target?.offsetWidth ?? 0;
      if (media.matches || !width.get() || !size) {
        x.jump(left);
        width.jump(size);
      } else {
        x.set(left);
        width.set(size);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    if (target) observer.observe(target);
    media.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
    };
  }, [activeId, x, width]);

  return (
    <div ref={track} className="relative flex gap-1">
      <m.span aria-hidden="true" style={{ x, width }}
        className="pointer-events-none absolute inset-y-1 left-0 rounded-sm bg-surface" />
      {Children.map(children, child => cloneElement(child, {
        className: `relative inline-flex ${child.props.className ?? ""}`,
      }))}
    </div>
  );
}
