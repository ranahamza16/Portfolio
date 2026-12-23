"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import { BorderBeam } from "@/components/ui/border-beam";

const reducedQuery = "(prefers-reduced-motion: reduce)";

type Rect = { left: number; top: number; width: number; height: number };

function subscribeMotion(notify: () => void) {
  const media = window.matchMedia(reducedQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function reducedMotion() {
  return window.matchMedia(reducedQuery).matches;
}

function flipTransform(from: Rect, to: Rect) {
  const x = from.left - to.left;
  const y = from.top - to.top;
  const scaleX = from.width / to.width;
  const scaleY = from.height / to.height;
  return `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`;
}

function readRect(rect: DOMRect): Rect {
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
}

export function MorphingDialog({
  trigger,
  triggerLabel,
  title,
  description,
  closeLabel,
  children,
}: {
  trigger: ReactNode;
  triggerLabel: string;
  title: string;
  description: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const origin = useRef<Rect | null>(null);
  const entryAnimation = useRef<Animation | null>(null);
  const closing = useRef(false);
  const focusTimer = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [beamActive, setBeamActive] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => true);
  const reducedAtOpen = useRef(true);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [lenis, open]);

  useLayoutEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const panel = panelRef.current;
    if (!dialog || !panel) return;
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();

    const from = origin.current;
    if (!reducedAtOpen.current && from) {
      const to = readRect(panel.getBoundingClientRect());
      const easing = getComputedStyle(document.documentElement)
        .getPropertyValue("--ease-surface-enter").trim() || "ease-out";
      entryAnimation.current = panel.animate([
        { transform: flipTransform(from, to), opacity: 0.84 },
        { transform: "none", opacity: 1 },
      ], { duration: 320, easing, fill: "both" });
      entryAnimation.current.onfinish = () => {
        panel.style.transform = "";
        panel.style.opacity = "";
        entryAnimation.current = null;
      };
    }
    return () => {
      entryAnimation.current?.cancel();
      entryAnimation.current = null;
    };
  }, [open]);

  const startOpen = () => {
    if (open) return;
    const triggerElement = triggerRef.current;
    if (!triggerElement) return;
    origin.current = readRect(triggerElement.getBoundingClientRect());
    reducedAtOpen.current = reduced;
    closing.current = false;
    setOpen(true);
  };

  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    closing.current = false;
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const restoreTriggerFocus = useCallback(() => {
    if (focusTimer.current !== null) window.clearTimeout(focusTimer.current);
    focusTimer.current = window.setTimeout(() => {
      triggerRef.current?.focus({ preventScroll: true });
      focusTimer.current = null;
    }, 0);
  }, []);

  const close = useCallback(() => {
    if (!open || closing.current) return;
    closing.current = true;
    entryAnimation.current?.cancel();
    entryAnimation.current = null;
    const panel = panelRef.current;
    const from = origin.current;
    if (reduced || !panel || !from) {
      finishClose();
      return;
    }
    const to = readRect(panel.getBoundingClientRect());
    const easing = getComputedStyle(document.documentElement)
      .getPropertyValue("--ease-surface-exit").trim() || "ease-in";
    const animation = panel.animate([
      { transform: "none", opacity: 1 },
      { transform: flipTransform(from, to), opacity: 0.84 },
    ], { duration: 150, easing, fill: "both" });
    animation.onfinish = finishClose;
    animation.oncancel = () => { closing.current = false; };
  }, [finishClose, open, reduced]);

  function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab") return;
    const dialog = event.currentTarget;
    const controls = Array.from(dialog.querySelectorAll<HTMLElement>(
      'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
    ));
    if (!controls.length) {
      event.preventDefault();
      panelRef.current?.focus();
      return;
    }
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <button ref={triggerRef} type="button" aria-haspopup="dialog" aria-expanded={open}
        aria-controls={`case-study-${id}`} aria-label={triggerLabel}
        onClick={startOpen}
        onPointerEnter={() => setBeamActive(true)} onPointerLeave={() => setBeamActive(false)}
        onFocus={() => setBeamActive(true)} onBlur={() => setBeamActive(false)}
        className="group relative block w-full rounded-md border border-hairline bg-surface text-left transition-[border-color,transform] duration-180 hover:border-hairline-strong focus-visible:border-hairline-strong active:translate-y-px motion-reduce:transition-none">
        <span className="relative z-10 block h-full">{trigger}</span>
        <BorderBeam active={beamActive} />
      </button>
      <dialog ref={dialogRef} id={`case-study-${id}`} aria-labelledby={`case-title-${id}`} aria-describedby={`case-description-${id}`}
        onKeyDown={trapFocus}
        onCancel={event => { event.preventDefault(); close(); }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}
        onClose={() => { setOpen(false); closing.current = false; restoreTriggerFocus(); }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-fg backdrop:bg-bg/80 backdrop:backdrop-blur-[8px]">
        <div className="flex h-full w-full items-center justify-center p-4"
          onClick={event => { if (event.target === event.currentTarget) close(); }}>
          <div ref={panelRef} tabIndex={-1} className="max-h-[calc(100dvh-32px)] w-[min(800px,calc(100vw-32px))] overflow-hidden rounded-md border border-hairline-strong bg-bg shadow-lg">
          <div className="flex min-h-14 items-center justify-between gap-4 border-b border-hairline px-4 py-2 sm:px-6">
            <p className="font-mono text-label-md text-muted-strong">{triggerLabel}</p>
            <button ref={closeRef} type="button" aria-label={closeLabel} onClick={close}
              className="min-h-11 min-w-11 rounded-sm border border-hairline-strong hover:bg-surface active:underline">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div data-lenis-prevent="" className="max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain px-4 py-5 sm:px-6 sm:py-6">
            <h2 id={`case-title-${id}`} className="font-display text-headline-lg">{title}</h2>
            <p id={`case-description-${id}`} className="mt-4 text-body-md text-muted-strong">{description}</p>
            <div className="mt-6">{children}</div>
          </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
