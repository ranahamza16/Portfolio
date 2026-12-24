"use client";

import {
  Component, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode,
} from "react";
import { ShaderMount, getShaderColorFromString } from "@paper-design/shaders-react";
import { ArrowDownRightIcon, MapPinIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { SlidingNumber } from "@/components/ui/sliding-number";
import { hero, portfolio } from "@/data/portfolio";

const preference = "(prefers-reduced-motion: reduce)";
const HOVER_SPEED = 0.6;
const IDLE_FRAME = 4200;
const restingTransform = "translate3d(0, 0, 0) scale(1.06)";
const consentKey = "hamza.motionOptIn";
const pauseKey = "hamza.pause";
const button = "inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-sm border px-5 py-3 font-mono text-label-lg tabular-nums active:underline motion-safe:transition-colors motion-safe:duration-180 aria-disabled:pointer-events-none aria-disabled:opacity-60";

function destination(href: string) {
  return href && href !== "#" ? { href } : { role: "link", "aria-disabled": true };
}

function subscribeMotion(notify: () => void) {
  const media = matchMedia(preference);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => matchMedia(preference).matches, () => true);
}

class ShaderBoundary extends Component<{ children: ReactNode; fail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.fail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function probe() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl || gl.isContextLost()) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

// Backdrop ink follows the personal accent, not the neutral ramp.
function palette() {
  const root = document.documentElement;
  const css = getComputedStyle(root);
  const token = (name: string) => css.getPropertyValue(name).trim();
  return { colorBack: token("--bg"), colorFront: token("--accent") };
}

function useBackdrop(reduced: boolean, active: boolean) {
  const layer = useRef<HTMLDivElement>(null);
  const pauseButton = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  const [optIn, setOptIn] = useState(false);
  const [held, setHeld] = useState(IDLE_FRAME);
  const enteredAt = useRef<number | null>(null);
  const shiftRef = useRef<HTMLDivElement>(null);
  const [colors, setColors] = useState<ReturnType<typeof palette>>();
  const [phase, setPhase] = useState<"initial" | "ready" | "failed">("initial");
  const motionAllowed = !paused && (!reduced || optIn);
  const running = motionAllowed && active && phase === "ready";
  const frame = running ? undefined : held;
  const rest = reduced && !optIn ? "none" : restingTransform;

  useLayoutEffect(() => {
    if (running) {
      enteredAt.current = performance.now();
      return;
    }
    if (shiftRef.current) shiftRef.current.style.transform = rest;
    const start = enteredAt.current;
    if (start !== null) {
      enteredAt.current = null;
      const elapsed = performance.now() - start;
      // Commit the elapsed time before the first pinned paint.
      setHeld(previous => previous + elapsed * HOVER_SPEED);
    }
  }, [running, rest]);

  useEffect(() => {
    const element = layer.current!;
    const fail = () => setPhase("failed");
    const updateColors = () => setColors(palette());
    const observer = new MutationObserver(updateColors);
    observer.observe(document.documentElement, {
      attributes: true, attributeFilter: ["data-theme", "data-accent"],
    });
    element.addEventListener("webglcontextlost", fail, true);
    element.addEventListener("webglcontextcreationerror", fail, true);
    function onInitializationError(event: PromiseRejectionEvent) {
      const canvas = element.querySelector("canvas");
      if (canvas && !canvas.parentElement?.hasAttribute("data-paper-shader")
          && event.reason instanceof Error && event.reason.message.startsWith("Paper Shaders:")) {
        event.preventDefault();
        fail();
      }
    }
    window.addEventListener("unhandledrejection", onInitializationError);
    const start = window.setTimeout(() => {
      try {
        setPaused(localStorage.getItem(pauseKey) === "true");
        setOptIn(localStorage.getItem(consentKey) === "true");
      }
      catch { /* Storage is optional. */ }
      updateColors();
      setPhase(probe() ? "ready" : "failed");
    }, 0);
    return () => {
      clearTimeout(start);
      observer.disconnect();
      element.removeEventListener("webglcontextlost", fail, true);
      element.removeEventListener("webglcontextcreationerror", fail, true);
      window.removeEventListener("unhandledrejection", onInitializationError);
    };
  }, []);

  const toggle = useCallback(() => {
    const consent = !motionAllowed && reduced;
    setPaused(motionAllowed);
    setOptIn(consent);
    try {
      localStorage.setItem(pauseKey, String(motionAllowed));
      localStorage.setItem(consentKey, String(consent));
    } catch { /* Keep the explicit choice in memory. */ }
  }, [motionAllowed, reduced]);

  const retry = useCallback(() => {
    if (!probe()) return;
    setColors(palette());
    setPhase("ready");
    pauseButton.current?.focus({ preventScroll: true });
  }, []);

  return { layer, pauseButton, phase, colors, shiftRef, rest, motionAllowed, running, reduced, held, frame, toggle, retry };
}

type Backdrop = ReturnType<typeof useBackdrop>;

// Full-bleed decorative layer. The veil keeps every text slot above 4.5:1.
function BackdropLayer({ state }: { state: Backdrop }) {
  const { layer, phase, colors, shiftRef, rest, held, frame } = state;
  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-bg">
      {phase === "ready" && colors ? (
        <ShaderBoundary fail={() => state.retry()}>
          <div ref={shiftRef} className="size-full will-change-transform" style={{ transform: rest }}>
            {/* Paper seeks once on frame changes. Pin the pattern independently of its clock. */}
            <ShaderMount className="size-full" fragmentShader={process.env.HERO_DITHER!}
              minPixelRatio={1} maxPixelCount={1600000} speed={HOVER_SPEED} frame={frame}
              uniforms={{
                u_held: held / 1000, u_running: frame === undefined ? 1 : 0,
                u_colorBack: getShaderColorFromString(colors.colorBack),
                u_colorFront: getShaderColorFromString(colors.colorFront),
                u_shape: 2, u_type: 3, // Paper warp and 4x4 Bayer
                u_pxSize: 3, u_scale: 1.1, u_fit: 0, u_rotation: 0,
                u_offsetX: 0, u_offsetY: 0, u_originX: 0.5, u_originY: 0.5,
                u_worldWidth: 0, u_worldHeight: 0,
              }} />
          </div>
        </ShaderBoundary>
      ) : <DotPattern />}
      <div className="absolute inset-0 bg-bg/50 [[data-theme=dark]_&]:bg-bg/70 [[data-accent=orchid]_&]:bg-bg/70 [[data-theme=dark][data-accent=orchid]_&]:bg-bg/60" />
    </div>
  );
}

function BackdropControls({ state }: { state: Backdrop }) {
  const { pauseButton, phase, motionAllowed, running, reduced, toggle, retry } = state;
  return (
    <div className="mt-8 flex min-h-11 flex-wrap items-end justify-end gap-2">
      <span role="status" className="rounded-sm bg-bg px-2 py-1 text-body-sm text-muted-strong">
        {phase === "failed" ? hero.fallback : ""}
      </span>
      {phase === "failed" && (
        <button onClick={retry} aria-label={hero.retryName}
          className={button + " cursor-pointer border-hairline-strong bg-bg hover:bg-surface"}>
          {hero.retry}
        </button>
      )}
      <span className={"font-mono text-label-md text-muted-strong" + (running ? " invisible" : "")}>
        {motionAllowed ? hero.hoverHint : hero.motionOff}
      </span>
      <button ref={pauseButton} aria-pressed={motionAllowed}
        aria-disabled={phase !== "ready"}
        aria-describedby={reduced && !motionAllowed ? "motion-note" : undefined}
        onClick={() => { if (phase === "ready") toggle(); }}
        className={button + " cursor-pointer border-hairline-strong bg-bg hover:bg-surface"}>
        {!motionAllowed ? <PlayIcon size={16} aria-hidden /> : <PauseIcon size={16} aria-hidden />}
        {!motionAllowed ? hero.resume : hero.pause}
      </button>
      {reduced && !motionAllowed && <span id="motion-note" className="sr-only">{hero.reduced}</span>}
    </div>
  );
}

function clock(zone: string | null) {
  const format = (timeZone: string) => new Intl.DateTimeFormat("en-GB", {
    timeZone, hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  try {
    return format(zone ?? Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return format(hero.utc);
  }
}

function Dial({ time }: { time: string }) {
  const [hours, minutes] = time.split(":").map(Number);
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <circle cx="16" cy="16" r="14.5" className="text-muted" />
      <path d="M16 3v2M16 27v2M3 16h2M27 16h2" className="text-muted" />
      {Number.isFinite(hours) && <>
        <path d="M16 16V9" strokeWidth="2" transform={`rotate(${hours * 30 + minutes / 2} 16 16)`} />
        <path d="M16 17V5" transform={`rotate(${minutes * 6} 16 16)`} />
      </>}
    </svg>
  );
}

function Timezones({ reduced }: { reduced: boolean }) {
  const strip = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [times, setTimes] = useState<string[]>([]);

  useEffect(() => {
    const formats = hero.zones.map(city => clock(city.zone));
    function tick() {
      const now = Date.now();
      setTimes(formats.map(format => format.format(now)));
    }
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const list = strip.current!;
    function measure() {
      const left = list.scrollLeft > 1;
      const right = list.scrollWidth - list.clientWidth - list.scrollLeft > 1;
      setEdges(old => old.left === left && old.right === right ? old : { left, right });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", measure);
    };
  }, []);

  return (
    <div className="relative mt-8 border-y border-hairline">
      <ul ref={strip} aria-label={hero.clockLabel} tabIndex={edges.left || edges.right ? 0 : undefined}
        className="flex overflow-x-auto overscroll-x-contain py-6 font-mono text-label-lg tabular-nums">
        {hero.zones.map(({ label }, i) => {
          const time = times[i] ?? hero.placeholder;
          return (
            <li key={label} className="flex min-w-48 flex-1 items-center gap-3 border-l border-hairline pl-5 first:border-0 first:pl-0 lg:min-w-0 lg:nth-3:grow-[1.16] lg:gap-2 lg:pl-3 xl:gap-3 xl:pl-6">
              <Dial time={time} />
              <div className="whitespace-nowrap">
                <div className="mb-1 text-label-md text-muted-strong">{label}</div>
                <time className="bg-ink text-clock-ink" aria-label={time} dateTime={times[i]}>
                  <span aria-hidden="true"><SlidingNumber value={time} reduced={reduced} /></span>
                </time>
              </div>
            </li>
          );
        })}
      </ul>
      {edges.left && <ProgressiveBlur side="left" />}
      {edges.right && <ProgressiveBlur side="right" />}
    </div>
  );
}

export function HeroSection() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const backdrop = useBackdrop(reduced, active);
  const canAnimate = () => !document.hidden && !matchMedia("(pointer: coarse)").matches;
  const { identity } = portfolio;

  useEffect(() => {
    const off = () => { if (document.visibilityState === "hidden") setActive(false); };
    const blur = () => setActive(false);
    document.addEventListener("visibilitychange", off);
    window.addEventListener("blur", blur);
    return () => {
      document.removeEventListener("visibilitychange", off);
      window.removeEventListener("blur", blur);
    };
  }, []);

  return (
    <section id="hero" tabIndex={-1} aria-labelledby="hero-title"
      onPointerEnter={e => { if (e.pointerType === "mouse" && canAnimate()) setActive(true); }}
      onPointerLeave={e => {
        if (e.pointerType !== "mouse") return;
        backdrop.shiftRef.current?.style.setProperty("transform", backdrop.rest);
        setActive(false);
      }}
      onPointerMove={e => {
        const shift = backdrop.shiftRef.current;
        if (!shift || e.pointerType !== "mouse" || !backdrop.motionAllowed || !canAnimate()) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        shift.style.setProperty("transform", `translate3d(${-x * 16}px, ${-y * 16}px, 0) scale(1.06)`);
      }}
      onFocus={() => setActive(canAnimate())}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(false); }}
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-hairline bg-bg px-4 py-16 md:px-6 md:py-24 lg:scroll-mt-[72px] lg:py-28">
      <BackdropLayer state={backdrop} />
      <div className="relative mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-x-6 gap-y-2 md:grid-cols-2 lg:grid-cols-12">
          <BlurFade reduced={reduced} className="min-w-0 lg:col-span-8">
            <h1 id="hero-title" className="font-display text-headline-display"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.25rem)" }}>{identity.name}</h1>
            <p className="mt-4 max-w-[50ch] text-body-lg text-fg-soft">{hero.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <a {...destination(hero.work.href)} className={button + " motion-safe:transition-none border-fg bg-cta text-cta-text hover:bg-cta-text hover:text-cta"}>
                {hero.work.label}<ArrowDownRightIcon size={16} aria-hidden />
              </a>
              <a {...destination(identity.resume)} download className={button + " border-hairline-strong bg-bg hover:bg-surface"}>
                {hero.cv}
              </a>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-2 font-mono text-label-md text-muted-strong">
              <MapPinIcon size={16} aria-hidden />{identity.location}
              {identity.available === true && <span className="rounded-full bg-surface px-3 py-1">{hero.available}</span>}
            </p>
          </BlurFade>
          <ul className="mt-6 self-start border-t border-hairline md:mt-0 lg:col-span-4">
            {hero.facts.map(({ label, detail }, i) => (
              <li key={label} className="flex items-center gap-3 border-b border-hairline py-4">
                <span className="font-mono text-label-sm text-muted-strong">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium">{label}</span>
                <span className="ml-auto text-right text-body-sm text-muted-strong">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <BackdropControls state={backdrop} />
        <Timezones reduced={reduced} />
      </div>
    </section>
  );
}
