import type { ChartProps } from "./figure";
import { systems } from "@/data/portfolio";

export default function Sparkline({ rows }: ChartProps) {
  const values = rows.map(row => row.value);
  const low = Math.min(0, ...values);
  const range = Math.max(0, ...values) - low || 1;
  const y = (value: number) => 150 - 132 * (value - low) / range;
  const band = 400 / rows.length;
  const x = (index: number) => (index + 0.5) * band;
  return (
    <svg role="img" aria-label={systems.figure.spark} viewBox="0 0 400 192" className="size-full">
      <path d={`M0 ${y(0)}H400`} className="stroke-chart-3" />
      <polyline points={values.map((value, i) => [x(i), y(value)].join(",")).join(" ")}
        className="fill-none stroke-chart-2" strokeWidth="2" />
      {rows.map(({ label, value, unit }, index) => (
        <g key={index} transform={`translate(${x(index)} 0)`}>
          <title>{`${label} ${value} ${unit}`}</title>
          <circle cy={y(value)} r="4" className={index === rows.length - 1 ? "fill-chart-5" : "fill-chart-1"} />
          <text y="178" textAnchor="middle" className="fill-chart-1 font-mono text-label-md">{label}</text>
        </g>
      ))}
    </svg>
  );
}
