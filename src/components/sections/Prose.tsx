import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Long-form text (Privacy, Terms, job descriptions). Legal is quiet: h2 in the
 * sans face at h3 size. Children are rendered elements; no motion.
 */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "max-w-prose text-body",
        "[&_h2]:mt-14 [&_h2]:mb-4 [&_h2]:font-sans [&_h2]:text-h3 [&_h2]:font-semibold [&_h2:first-child]:mt-0",
        "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-h4",
        "[&_p]:mb-5 [&_p]:text-soft",
        "[&_ul]:mb-5 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 [&_ul]:text-soft",
        "[&_ol]:mb-5 [&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:pl-5 [&_ol]:text-soft",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_table]:w-full [&_table]:text-small [&_td]:border-b [&_td]:py-3 [&_th]:border-b [&_th]:py-3 [&_th]:text-left",
        className,
      )}
    >
      {children}
    </div>
  );
}
