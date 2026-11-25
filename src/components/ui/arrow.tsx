import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** The 16px, 1.5px-stroke trailing arrow used by buttons, ArrowLink and cards. Decorative. */
export function Arrow({ className }: { className?: string }) {
  return (
    <ArrowRight
      aria-hidden="true"
      focusable="false"
      size={16}
      strokeWidth={1.5}
      className={cn("shrink-0 transition-transform duration-(--dur-fast) ease-out", className)}
    />
  );
}
