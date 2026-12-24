import { systems } from "@/data/portfolio";
import { EduigRig } from "./eduig-rig";

export function EduigFlow() {
  return (
    <EduigRig>
      <svg viewBox="0 0 400 176" className="block w-full font-mono text-label-md">
        <path d="M24 144 200 56 376 144 M24 104 200 16 376 104" className="fill-none stroke-chart-4 orchid:stroke-current"
          style={{ color: "var(--edge-" + systems.edu.steps[0].id + ", var(--chart-4))" }} />
        {systems.edu.steps.map(({ id }, index) => (
          <g key={id} data-step={id} id={"eduig-layer-" + id} className="cursor-pointer"
            transform={`translate(${80 + 120 * index} ${105 - index * 20})`}>
            <path d="M-60 0 0 30 60 0 V24 L0 54 -60 24Z" className="fill-chart-4" />
            <path d="M0 30 60 0 V24 L0 54Z" className="fill-chart-3" />
            <path d="M-60 0 0 -30 60 0 0 30Z" fill={`var(--step-${id}, var(--chart-2))`} />
            <path d="M-60 12 0 42 60 12" className="fill-none stroke-chart-1" />
            <text y="4" textAnchor="middle" className="fill-bg">{String(index + 1).padStart(2, "0")}</text>
          </g>
        ))}
      </svg>
    </EduigRig>
  );
}
