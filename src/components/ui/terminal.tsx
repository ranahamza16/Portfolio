import type { ReactNode } from "react";

export function Terminal({
  path,
  command,
  label,
  children,
}: {
  path: string;
  command: string;
  label: string;
  children?: ReactNode;
}) {
  return (
    <div role="group" aria-label={label} className="overflow-hidden rounded-md border border-hairline bg-bg">
      <div className="flex min-h-11 items-center gap-2 border-b border-hairline px-4">
        <span aria-hidden="true" className="size-2 rounded-full border border-hairline-strong bg-surface" />
        <span aria-hidden="true" className="size-2 rounded-full border border-hairline-strong bg-surface" />
        <span aria-hidden="true" className="size-2 rounded-full border border-hairline-strong bg-surface" />
        <code className="ml-2 min-w-0 truncate font-mono text-label-md text-muted-strong">{path}</code>
      </div>
      <div className="space-y-3 p-4 font-mono text-body-sm text-fg-soft">
        <p>
          <code>{command}</code><span aria-hidden="true" className="caret-blink ml-1 text-dot">▍</span>
        </p>
        {children}
      </div>
    </div>
  );
}
