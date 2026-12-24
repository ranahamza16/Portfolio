"use client";

import {
  Component, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode,
} from "react";
import { Dithering } from "@paper-design/shaders-react";
import { ArrowDownRightIcon, MapPinIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { SlidingNumber } from "@/components/ui/sliding-number";
import { hero, portfolio } from "@/data/portfolio";

const preference = "(prefers-reduced-motion: reduce)";
const pauseKey = "hamza.pause";
const button = "inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-sm border px-5 py-3 font-mono text-label-lg tabular-nums active:underline motion-safe:transition-colors motion-safe:duration-180 aria-disabled:pointer-events-none";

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
  const [hasPlayed, setHasPlayed] = useState(false);
  const [colors, setColors] = useState<ReturnType<typeof palette>>();
  const [phase, setPhase] = useState<"initial" | "ready" | "failed">("initial");
  const frozen = paused || reduced || !active;
  const speed = frozen ? 0 : 0.18;
  const frame = frozen ? ((paused || reduced || !hasPlayed) ? 4200 : undefined) : undefined;

  useEffect(() => {
    if (!frozen) {
      // This one-way latch records that the shader has rendered an active frame.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasPlayed(true);
    }
  }, [frozen]);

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
      try { setPaused(localStorage.getItem(pauseKey) === "true"); }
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
    const next = !paused;
    setPaused(next);
    try { localStorage.setItem(pauseKey, String(next)); }
    catch { /* Keep the explicit choice in memory. */ }
  }, [paused]);

  const retry = useCallback(() => {
    if (!probe()) return;
    setColors(palette());
    setPhase("ready");
    pauseButton.current?.focus({ preventScroll: true });
  }, []);

  return { layer, pauseButton, phase, colors, paused, reduced, speed, frame, toggle, retry };
}

type Backdrop = ReturnType<typeof useBackdrop>;

// Full-bleed decorative layer. The veil keeps every text slot above 4.5:1.
function BackdropLayer({ state }: { state: Backdrop }) {
  const { layer, phase, colors, speed, frame } = state;
  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-bg">
      {phase === "ready" && colors ? (
        <ShaderBoundary fail={() => state.retry()}>
          <Dithering {...colors} className="size-full" shape="warp" size={2} scale={1.4}
            type="4x4" minPixelRatio={1} maxPixelCount={1600000}
            speed={speed} frame={frame} />
        </ShaderBoundary>
      ) : <DotPattern />}
      <div className="absolute inset-0 bg-bg/70" />
    </div>
  );
}

function BackdropControls({ state }: { state: Backdrop }) {
  const { pauseButton, phase, paused, reduced, toggle, retry } = state;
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
      {!reduced && !paused && <span className="font-mono text-label-md text-muted-strong">{hero.hoverHint}</span>}
      <button ref={pauseButton} aria-pressed={paused}
        aria-disabled={reduced || phase !== "ready"}
        aria-describedby={reduced ? "motion-note" : undefined}
        onClick={() => { if (!reduced && phase === "ready") toggle(); }}
        className={button + " cursor-pointer border-hairline-strong bg-bg hover:bg-surface"}>
        {paused ? <PlayIcon size={16} aria-hidden /> : <PauseIcon size={16} aria-hidden />}
        {paused ? hero.resume : hero.pause}
      </button>
      {reduced && <span id="motion-note" className="sr-only">{hero.reduced}</span>}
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
      onPointerEnter={e => { if (e.pointerType === "mouse") setActive(true); }}
      onPointerLeave={e => { if (e.pointerType === "mouse") setActive(false); }}
      onFocus={() => setActive(true)}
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
