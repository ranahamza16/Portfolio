"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { systems, type Portfolio } from "@/data/portfolio";

const copy = systems.figure;
export type ChartProps = { rows: Portfolio["chartRows"] };

function HairlineSkeleton() {
  return <div role="status" className="h-48 rounded-md border border-hairline bg-surface">
    <span className="sr-only">{copy.loading}</span>
  </div>;
}

type PanelProps = ChartProps & { onFailure: () => void };

function Unavailable({ onFailure }: PanelProps) {
  useEffect(onFailure, [onFailure]);
  return <HairlineSkeleton />;
}

const loaders = {
  bar: () => import("./bar-chart"),
  spark: () => import("./sparkline"),
};
const charts = {
  bar: dynamic<PanelProps>(() => loaders.bar().then(module => module.default).catch(() => Unavailable),
    { ssr: false, loading: HairlineSkeleton }),
  spark: dynamic<PanelProps>(() => loaders.spark().then(module => module.default).catch(() => Unavailable),
    { ssr: false, loading: HairlineSkeleton }),
};

function Panel({ rows, kind }: ChartProps & { kind: keyof typeof charts }) {
  const frame = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [recovered, setRecovered] = useState<ComponentType<ChartProps>>();
  const Chart = recovered ?? charts[kind];

  useEffect(() => {
    const target = frame.current;
    if (!target) return;
    if (!window.IntersectionObserver) {
      const check = () => {
        const { top, bottom } = target.getBoundingClientRect();
        if (top <= window.innerHeight + 240 && bottom >= -240) setNear(true);
      };
      check();
      window.addEventListener("scroll", check);
      return () => window.removeEventListener("scroll", check);
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "240px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Load again directly because a lazy component caches its first result.
  async function retry() {
    setRetrying(true);
    try {
      const loaded = await loaders[kind]();
      setRecovered(() => loaded.default);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setRetrying(false);
    }
  }

  return (
    <div>
      <h4 className="mb-4 font-mono text-label-md">{copy[kind]}</h4>
      <div ref={frame} className="h-48">
        {failed ? (
          <div role="alert" className="p-4">
            <p>{copy.failed}</p>
            <button type="button" disabled={retrying} onClick={retry}
              className="mt-2 min-h-11 border border-hairline-strong px-4 hover:underline active:bg-surface disabled:opacity-60">
              {retrying ? copy.loading : copy.retry}
            </button>
          </div>
        ) : near ? <Chart rows={rows} onFailure={() => setFailed(true)} /> : <HairlineSkeleton />}
      </div>
      <table className={failed ? "w-full text-left text-body-sm" : "sr-only"}>
        <caption>{copy[kind]}</caption>
        <thead><tr>{copy.columns.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map(({ label, value, unit }, index) => (
          <tr key={index}><th scope="row">{label}</th><td>{value}</td><td>{unit}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export function Figure({ rows }: ChartProps) {
  if (!rows.length) return null;
  return (
    <figure className="mt-12">
      <figcaption className="mb-6 font-mono text-label-md">{copy.title}</figcaption>
      <div className="grid gap-6 md:grid-cols-2">
        <Panel kind="bar" rows={rows} />
        <Panel kind="spark" rows={rows} />
      </div>
    </figure>
  );
}
