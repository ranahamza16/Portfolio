import { useId } from "react";

// Magic UI DotPattern, tiled in SVG so dots are present in the static export.
export function DotPattern({ width = 16, height = 16, cr = 1 } = {}) {
  const id = useId();
  return (
    <svg aria-hidden="true" focusable="false"
      className="pointer-events-none absolute inset-0 size-full text-hairline-strong">
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse">
          <circle cx={width / 2} cy={height / 2} r={cr} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
