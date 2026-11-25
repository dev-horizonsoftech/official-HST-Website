import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  /** Index numeral, e.g. "01", shown in the accent text color. */
  index?: string;
  children: ReactNode;
  className?: string;
};

/** Mono, uppercase label above a heading. */
export function Eyebrow({ index, children, className }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", className)}>
      {index ? <span className="text-signal-text">{index}</span> : null}
      <span>{children}</span>
    </p>
  );
}

/** Index numeral on its own ("01"), mono and in the accent text color. */
export function IndexNumeral({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("block font-mono text-eyebrow text-signal-text uppercase", className)}>{children}</span>;
}
