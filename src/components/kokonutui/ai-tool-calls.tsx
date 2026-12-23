"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ToolCallState =
  | "input-streaming"
  | "input-available"
  | "approval-requested"
  | "approval-responded"
  | "output-available"
  | "output-error"
  | "output-denied";

export interface ToolCallItem {
  id: string;
  tool: string;
  running?: string;
  done?: string;
  detail?: string;
  result?: string;
  state?: ToolCallState;
  error?: string;
  duration?: number;
  icon?: ReactNode;
}

export interface AIToolCallsProps {
  label: string;
  calls?: readonly ToolCallItem[];
  emptyLabel: string;
  pendingLabel: string;
  errorLabel: string;
  className?: string;
}

const pendingStates = new Set<ToolCallState>([
  "input-streaming", "input-available", "approval-requested", "approval-responded",
]);

export function AIToolCalls({
  label,
  calls = [],
  emptyLabel,
  pendingLabel,
  errorLabel,
  className,
}: AIToolCallsProps) {
  if (!calls.length) {
    return <p role="status" className={cn("text-body-sm text-muted-strong", className)}>{emptyLabel}</p>;
  }

  return (
    <ol aria-label={label} className={cn("grid gap-0", className)}>
      {calls.map((call, index) => {
        const failed = call.state === "output-error" || call.state === "output-denied";
        const pending = call.state ? pendingStates.has(call.state) : false;
        return (
          <li key={call.id} data-state={failed ? "error" : pending ? "loading" : "step"}
            className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-l border-hairline-strong pb-5 pl-4 last:border-transparent last:pb-0">
            <span aria-hidden="true" className="-ml-[2.125rem] grid size-7 place-items-center rounded-full border border-hairline-strong bg-bg font-mono text-label-sm text-muted-strong">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h4 className="font-medium text-fg">{call.done ?? call.running ?? call.tool}</h4>
              {call.detail && <p className="mt-1 text-body-sm text-muted-strong">{call.detail}</p>}
              {pending && <p role="status" className="mt-1 text-label-md text-muted-strong">{pendingLabel}</p>}
              {failed && <p role="alert" className="mt-1 text-body-sm text-muted-strong">{call.error ?? errorLabel}</p>}
              {call.result && <p className="mt-1 text-body-sm text-muted-strong">{call.result}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
