export function Eyebrow({ children }: { children: string }) {
  return <><span className="orchid:text-accent">{children.slice(0, 2)}</span>{children.slice(2)}</>;
}
