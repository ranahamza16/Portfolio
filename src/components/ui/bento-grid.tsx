import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type BentoGridProps = ComponentPropsWithoutRef<"ul"> & {
  children: ReactNode;
};

type BentoGridItemProps = ComponentPropsWithoutRef<"li"> & {
  children: ReactNode;
};

export function BentoGrid({ className, children, ...props }: BentoGridProps) {
  return (
    <ul
      className={cn(
        "grid w-full grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-4",
        className,
      )}
      {...props}
    >
      {children}
    </ul>
  );
}

export function BentoGridItem({ className, children, ...props }: BentoGridItemProps) {
  return (
    <li className={cn("min-w-0 bg-surface p-6", className)} {...props}>
      {children}
    </li>
  );
}
