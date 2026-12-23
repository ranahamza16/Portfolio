"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const reducedQuery = "(prefers-reduced-motion: reduce)";
const coarseQuery = "(any-pointer: coarse)";
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function subscribeMotion(notify: () => void) {
  const reduced = window.matchMedia(reducedQuery);
  const coarse = window.matchMedia(coarseQuery);
  reduced.addEventListener("change", notify);
  coarse.addEventListener("change", notify);
  return () => {
    reduced.removeEventListener("change", notify);
    coarse.removeEventListener("change", notify);
  };
}

function motionAllowed() {
  return !window.matchMedia(reducedQuery).matches
    && !window.matchMedia(coarseQuery).matches
    && navigator.maxTouchPoints === 0;
}

export function TextScramble({ children, className }: { children: string; className?: string }) {
  const allowed = useSyncExternalStore(subscribeMotion, motionAllowed, () => false);
  const [frame, setFrame] = useState({ source: children, value: children });
  const interval = useRef<number | null>(null);
  const animating = useRef(false);
  const mounted = useRef(false);

  const scramble = useCallback(() => {
    if (!allowed || animating.current || !children) return;
    animating.current = true;
    let step = 0;
    const steps = Math.max(1, Math.min(13, Math.ceil(children.length / 2)));
    interval.current = window.setInterval(() => {
      step += 1;
      const progress = step / steps;
      const output = Array.from(children, (character, index) => {
        if (character === " " || index < progress * children.length) return character;
        return characters[Math.floor(Math.random() * characters.length)];
      }).join("");
      setFrame({ source: children, value: output });
      if (step >= steps) {
        if (interval.current !== null) window.clearInterval(interval.current);
        interval.current = null;
        animating.current = false;
        setFrame({ source: children, value: children });
      }
    }, 30);
  }, [allowed, children]);

  useEffect(() => {
    if (!allowed) {
      if (interval.current !== null) window.clearInterval(interval.current);
      interval.current = null;
      animating.current = false;
      return;
    }
    if (allowed && !mounted.current) {
      mounted.current = true;
      scramble();
    }
  }, [allowed, children, scramble]);

  useEffect(() => {
    if (interval.current !== null) window.clearInterval(interval.current);
    interval.current = null;
    animating.current = false;
  }, [children]);

  useEffect(() => () => {
    if (interval.current !== null) window.clearInterval(interval.current);
  }, []);

  return (
    <span className={className} onPointerEnter={scramble}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">{allowed && frame.source === children ? frame.value : children}</span>
    </span>
  );
}
