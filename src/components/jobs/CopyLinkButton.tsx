"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type CopyLinkButtonProps = {
  label: string;
  /** Shown for 2 seconds after copying, and announced. */
  copiedLabel: string;
  className?: string;
};

/**
 * Copies the page URL (ApplyAside, components.md E6). The label becomes
 * "Link copied" for 2 s; a polite live region announces it. Needs JavaScript,
 * so it renders nothing in the server HTML's no-JS path beyond the button.
 */
export function CopyLinkButton({ label, copiedLabel, className }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard refused (permissions, insecure origin): the URL bar still has the link.
    }
  }

  return (
    <>
      <Button type="button" variant="ghost" size="sm" onClick={copy} className={className}>
        {copied ? (
          <Check aria-hidden="true" focusable="false" size={16} strokeWidth={1.5} />
        ) : (
          <Link2 aria-hidden="true" focusable="false" size={16} strokeWidth={1.5} />
        )}
        {copied ? copiedLabel : label}
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
