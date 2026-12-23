"use client";

import { systems } from "@/data/portfolio";
import { RouteRig } from "./eduig-rig";

export function LeadMapFlow({ instance }: { instance: "section" | "dialog" }) {
  const route = systems.lead;
  return (
    <RouteRig route={route} prefix={"leadmap-" + instance}>
      <svg viewBox="0 0 400 176" className="block w-full font-mono text-label-md">
        {route.steps.map(({ id }, index) => {
          const y = index % 2 ? 112 : 64;
          return (
            <g key={id} transform={`translate(${50 + index * 100} ${y})`}
              data-step={id} className="cursor-pointer" fill={`var(--step-${id}, var(--chart-3))`}>
              {index < route.steps.length - 1 && (
                <path d={`M24 0 H50 v${y === 64 ? 48 : -48} H76 m-6 -5 6 5 -6 5`}
                  fill="none" stroke={`var(--edge-${id}, var(--chart-3))`} />
              )}
              <rect x="-32" y="-32" width="64" height="64" fill="transparent" />
              <rect x="-24" y="-24" width="48" height="48" rx="4" />
              <rect x="-21" y="-21" width="42" height="42" className="fill-surface" />
              <text textAnchor="middle" y="4" className="fill-chart-1">{String(index + 1).padStart(2, "0")}</text>
              <circle cy={y === 64 ? -36 : 36} r="4" />
            </g>
          );
        })}
      </svg>
    </RouteRig>
  );
}
