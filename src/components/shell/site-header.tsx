"use client";

import { useEffect, useState } from "react";
import { FlowerIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { usePreferences } from "@/components/providers/app-providers";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { CommandMenu } from "@/components/ui/command-menu";
import { NumberTicker } from "@/components/ui/number-ticker";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { portfolio, shell } from "@/data/portfolio";

const lines = Array.from({ length: 168 }, (_, i) => i + 1);
const utility = "grid size-11 cursor-pointer place-items-center rounded-sm hover:bg-surface active:bg-hairline";

function TerminalGutter() {
  const { scrollYProgress } = useScroll();
  const current = useTransform(scrollYProgress, [0, 1], [1, lines.length]);
  const shift = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const offset = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      <aside aria-hidden="true" className="pointer-events-none fixed inset-y-0 left-0 top-16 hidden w-10 overflow-hidden border-r border-hairline bg-bg text-center font-mono text-label-sm text-muted tabular-nums lg:block">
        <m.div className="h-full" style={{ y: offset }}>
          <m.div style={{ y: shift }} className="py-3">
            {lines.map(n => (
              <div key={n} className="flex h-10 flex-col items-center justify-center">
                {String(n).padStart(3, "0")}
                {shell.markers[n] && <span className="bg-accent text-accent-ink">{shell.markers[n]}</span>}
              </div>
            ))}
          </m.div>
        </m.div>
      </aside>
      <span aria-hidden="true" className="hidden whitespace-nowrap font-mono text-label-sm text-muted tabular-nums min-[360px]:block">
        <NumberTicker value={current} /> / {lines.length}
      </span>
    </>
  );
}

export function SiteHeader() {
  const { theme, setTheme, accent, setAccent } = usePreferences();
  const [activeId, setActiveId] = useState("hero");
  const ThemeIcon = theme === "dark" ? SunIcon : MoonIcon;
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const toggleAccent = () => setAccent(accent === "orchid" ? "default" : "orchid");

  useEffect(() => {
    const sections = shell.sections.map(({ id }) => document.getElementById(id));
    const spy = () => {
      const limit = window.innerWidth >= 1024 ? 73 : 65;
      const active = sections.findLast(section => section && section.getBoundingClientRect().top <= limit);
      setActiveId(active?.id ?? "hero");
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    return () => {
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, []);

  const groups = [
    { heading: shell.jumps, items: shell.sections.map(({ number, label, id }) =>
      ({ label: `${number} ${label}`, href: `#${id}` })) },
    { heading: shell.actions, items: [
      { label: shell.cv, href: portfolio.identity.resume, download: true },
      { label: shell.copy, copy: portfolio.contact.email },
      { label: shell.theme, action: toggleTheme },
      { label: shell.accent, action: toggleAccent },
    ] },
    { heading: shell.links, items: [
      { label: shell.github, href: portfolio.contact.github },
      { label: shell.linkedin, href: portfolio.contact.linkedin },
    ] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-bg px-4 md:px-6 lg:pl-16">
      <a href="#main" className="sr-only focus:fixed focus:top-2 focus:left-4 focus:z-10 focus:h-11 focus:w-auto focus:overflow-visible focus:bg-bg focus:p-3 focus:[clip:auto]">
        {shell.skip}
      </a>
      <div className="mx-auto flex h-[55px] max-w-[1200px] items-center justify-between gap-1 lg:h-[63px]">
        <a href="#hero" className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-xl font-semibold tracking-tight hover:underline active:decoration-double active:underline lg:text-2xl">
          <span className="font-mono text-dot">{shell.brand[0]}</span>{shell.brand.slice(1)}
        </a>
        <nav aria-label={shell.navigation} className="hidden lg:block">
          <AnimatedBackground activeId={activeId}>
            {shell.sections.slice(1).map(({ id, label }) => (
              <a key={id} data-id={id} href={`#${id}`}
                aria-current={activeId === id ? "location" : undefined}
                className="min-h-11 items-center rounded-sm px-2 font-mono text-label-md text-muted-strong hover:text-fg hover:underline active:underline aria-[current=location]:text-accent-text xl:px-3">
                {label}
              </a>
            ))}
          </AnimatedBackground>
        </nav>
        <div className="flex items-center">
          <TerminalGutter />
          <div className="mx-3 hidden h-4 w-px bg-hairline lg:block" />
          <button className={utility} aria-label={shell.theme} aria-pressed={theme === "light"} onClick={toggleTheme}>
            <ThemeIcon weight="regular" size={16} aria-hidden="true" />
          </button>
          <button className={utility} aria-label={shell.accent}
            aria-pressed={accent === "orchid"} onClick={toggleAccent}>
            <FlowerIcon weight="regular" size={16} aria-hidden="true" />
          </button>
          <CommandMenu groups={groups} />
        </div>
      </div>
      <noscript>
        <nav aria-label={shell.navigation} className="flex overflow-x-auto lg:hidden">
          {shell.sections.map(({ id, label }) => (
            <a key={id} className="inline-flex min-h-11 items-center px-3 font-mono text-label-md" href={`#${id}`}>{label}</a>
          ))}
        </nav>
      </noscript>
      <ScrollProgress />
    </header>
  );
}
