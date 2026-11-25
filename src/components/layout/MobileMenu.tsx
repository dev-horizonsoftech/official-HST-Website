"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Link as NavLink } from "@/content/types";
import { indexLabel } from "@/lib/content";
import { duration, ease, menu } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "./Container";
import { isCurrentPath } from "./NavLinks";
import { Wordmark } from "./Wordmark";

type MobileMenuProps = {
  items: readonly NavLink[];
  cta: NavLink;
  companyName: string;
  labels: { menu: string; close: string; title: string };
  /** Confirmed contact email, or undefined to omit the line. */
  email?: string;
};

/**
 * Full-screen menu below `lg`, built on the native modal <dialog>: the rest of
 * the page is inert while open (focus stays inside), Escape closes it, and
 * focus returns to the Menu button. Page scroll is locked while open.
 */
export function MobileMenu({ items, cta, companyName, labels, email }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const dialogId = useId();

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const show = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    setOpen(true);
  };

  // Native "close" fires for Escape and for close(); restore scroll and focus.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      document.documentElement.style.overflow = "";
      setOpen(false);
      triggerRef.current?.focus();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  // Close when the route changes (a link inside the menu was followed).
  useEffect(() => {
    close();
  }, [pathname, close]);

  // Close if the viewport grows to desktop while the menu is open.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const handleChange = () => {
      if (desktop.matches) close();
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, [close]);

  // Content stays mounted (so focus can land on Close at once) and animates on `open`.
  const itemMotion = (index: number) =>
    reduceMotion
      ? {}
      : {
          initial: false as const,
          animate: open ? { opacity: 1, y: 0 } : { opacity: 0, y: menu.y },
          transition: open
            ? { duration: menu.itemDuration, ease: ease.out, delay: index * menu.stagger }
            : { duration: 0 },
        };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-haspopup="dialog"
        onClick={show}
        className="-mr-3 inline-flex min-h-11 min-w-11 items-center gap-2 px-3 text-[0.9375rem] font-medium text-foreground"
      >
        {labels.menu}
        <MenuIcon />
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label={labels.title}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper p-0 text-foreground backdrop:bg-transparent"
      >
        <motion.div
          initial={false}
          animate={reduceMotion || open ? { opacity: 1 } : { opacity: 0 }}
          transition={open ? { duration: duration.fast, ease: ease.inOut } : { duration: 0 }}
          className="min-h-full pb-12"
        >
            <Container className="flex h-header items-center justify-between">
              <Wordmark name={companyName} />
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="-mr-3 inline-flex min-h-11 min-w-11 items-center gap-2 px-3 text-[0.9375rem] font-medium text-foreground"
              >
                {labels.close}
                <CloseIcon />
              </button>
            </Container>

            <Container>
              <nav aria-label={labels.title}>
                <ul className="mt-4 border-t border-border">
                  {items.map((item, index) => {
                    const current = isCurrentPath(pathname, item.href);
                    return (
                      <motion.li key={item.href} {...itemMotion(index)}>
                        <Link
                          href={item.href}
                          onClick={close}
                          aria-current={current ? "page" : undefined}
                          className="flex h-16 items-center gap-4 border-b border-border"
                        >
                          <span aria-hidden="true" className="w-6 font-mono text-eyebrow text-signal-text">
                            {indexLabel(index + 1)}
                          </span>
                          <span
                            className={cn(
                              "font-display text-[2rem] leading-[1.1] tracking-[-0.015em]",
                              current && "underline decoration-signal decoration-2 underline-offset-[0.2em]",
                            )}
                          >
                            {item.label}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div {...itemMotion(items.length)} className="mt-10">
                <Link
                  href={cta.href}
                  onClick={close}
                  data-motion="transform"
                  className={cn(buttonVariants({ variant: "primary", size: "md" }), "w-full")}
                >
                  {cta.label}
                </Link>
              </motion.div>

              {email ? (
                <p className="mt-6 font-mono text-meta text-soft">
                  <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center">
                    {email}
                  </a>
                </p>
              ) : null}
            </Container>
        </motion.div>
      </dialog>
    </>
  );
}

/** Two-line menu icon: 16px lines, 6px apart. */
function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M2 7h16M2 13h16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
