import type { ChartProps } from "./figure";
import { systems } from "@/data/portfolio";

export default function BarChart({ rows }: ChartProps) {
  const values = rows.map(row => row.value);
  const low = Math.min(0, ...values);
  const range = Math.max(0, ...values) - low || 1;
  const y = (value: number) => 150 - 132 * (value - low) / range;
  const band = 400 / rows.length;
  const x = (index: number) => (index + 0.5) * band;
  return (
    <svg role="img" aria-label={systems.figure.bar} viewBox="0 0 400 192" className="size-full">
      <path d={`M0 ${y(0)}H400`} className="stroke-chart-3" />
      {rows.map(({ label, value, unit }, index) => (
        <g key={index} transform={`translate(${x(index)} 0)`}>
          <title>{`${label} ${value} ${unit}`}</title>
          <rect x={-band / 3} width={band * 2 / 3} y={Math.min(y(0), y(value))}
            height={Math.abs(y(0) - y(value))} className={index === rows.length - 1 ? "fill-chart-5" : "fill-chart-1"} />
          <text y="178" textAnchor="middle" className="fill-chart-1 font-mono text-label-md">{label}</text>
        </g>
      ))}
    </svg>
  );
}
