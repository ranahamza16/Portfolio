"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { cancelFrame, domAnimation, frame, LazyMotion, MotionConfig } from "motion/react";
import {
  createContext, useContext, useEffect, useRef, useState, useSyncExternalStore,
  type ReactNode,
} from "react";

type Theme = "dark" | "light";
type Accent = "default" | "orchid";
type Preferences = {
  theme: Theme;
  accent: Accent;
  setTheme: (theme: Theme) => void;
  setAccent: (accent: Accent) => void;
};

const PreferencesContext = createContext<Preferences | null>(null);

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error("Missing AppProviders");
  return value;
}

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const readReducedMotion = () => window.matchMedia(query).matches;
const useNativeDuringSSR = () => true;

function ScrollDriver() {
  const reduced = useSyncExternalStore(subscribe, readReducedMotion, useNativeDuringSSR);
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    if (reduced) return;
    const update = ({ timestamp }: { timestamp: number }) => {
      lenisRef.current?.lenis?.raf(timestamp);
    };
    frame.update(update, true);
    return () => cancelFrame(update);
  }, [reduced]);

  // Keep page state and focus intact when the OS preference changes.
  if (reduced) return null;
  return <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, duration: 1.2 }} />;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [accent, updateAccent] = useState<Accent>("default");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("hamza.accent");
        if (saved === "default" || saved === "orchid") updateAccent(saved);
      } catch { /* Keep the in-memory preference when storage is blocked. */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function setAccent(next: Accent) {
    updateAccent(next);
    try { localStorage.setItem("hamza.accent", next); }
    catch { /* The current session still reflects the choice. */ }
  }

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.accent = accent;
  }, [theme, accent]);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <PreferencesContext.Provider value={{ theme, setTheme, accent, setAccent }}>
          <ScrollDriver />
          {children}
        </PreferencesContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}
