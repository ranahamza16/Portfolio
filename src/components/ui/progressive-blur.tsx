// UI.Unlumen Progressive Blur, horizontal edges only. Alpha mask follows the theme.
export function ProgressiveBlur({ side, size = 32, strength = 4 }: {
  side: "left" | "right";
  size?: number;
  strength?: number;
}) {
  const direction = side === "left" ? "right" : "left";
  const maskImage = `linear-gradient(to ${direction}, var(--fg), transparent)`;
  const backdropFilter = `blur(${strength}px)`;
  return (
    <div aria-hidden="true" data-edge={side}
      className="pointer-events-none absolute inset-y-0 bg-bg/60"
      style={{
        [side]: 0, width: size, maskImage, WebkitMaskImage: maskImage,
        backdropFilter, WebkitBackdropFilter: backdropFilter,
      }} />
  );
}
