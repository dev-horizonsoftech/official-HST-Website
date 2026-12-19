"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Plus, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { MediaSlotName } from "@/content/media";
import { indexLabel } from "@/lib/content";
import { cn } from "@/lib/utils";
import { UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { MediaSlot } from "@/components/ui/media-slot";

export type TeamListMember = {
  name: string;
  role: string;
  bio: string;
  portrait: MediaSlotName;
  /** Shown only because of review mode: tag it. */
  unconfirmed: boolean;
};

/**
 * Reference A's team rows and member dialog (measured live).
 *
 * Row (1440): 645x100, padding 10, gap 30: 80px round portrait, 20px name over a
 * 15px role (7 apart), a 13px index and a 20px cream plus; a 1px hairline at
 * rgb(227 227 227 / .45) under it. Hover: a cream circle grows from the row's
 * bottom centre to fill it (transform only) and the plus turns green. 390: 80px
 * rows, 60px portrait, 17px name, no index.
 *
 * Click opens a modal: a cream frame (800 wide, radius 40, padding 10) holding the
 * portrait (237 wide, radius 30) and a tile card (radius 30, padding 30) with role,
 * 30px name and bio, a 35px close button top right; it enters with opacity, scale
 * .9, a small tilt and 24px rise. Ours is a native <dialog> (focus moves in and is
 * trapped, Escape and a click on the backdrop close it, focus returns to the row).
 * Each row is a real button with aria-expanded and aria-haspopup="dialog".
 *
 * Without JavaScript the rows render and read in full; only the dialog needs JS.
 */
export function TeamList({
  members,
  closeLabel,
  className,
}: {
  members: readonly TeamListMember[];
  closeLabel: string;
  className?: string;
}) {
  const base = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const dialogId = `${base}-dialog`;
  const titleId = `${base}-title`;
  const member = open === null ? undefined : members[open];

  // Open after the member's content has rendered, so showModal() moves focus to the close button.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open !== null && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <>
      <ul data-reveal="group" className={cn("grid gap-y-3.75 lg:grid-cols-2 lg:gap-x-7.5", className)}>
        {members.map((person, index) => (
          <li
            key={`${person.portrait}-${index}`}
            data-reveal-item=""
            style={{ "--i": index } as CSSProperties}
            className="border-b border-glass-grey"
          >
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={open === index}
              aria-controls={dialogId}
              onClick={() => setOpen(index)}
              className="group/row relative isolate flex w-full items-center gap-5 overflow-clip rounded-full px-2.5 pt-2.5 pb-2.25 text-left md:gap-7.5"
            >
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 -z-10 size-12.5 -translate-x-1/2 translate-y-1/2 scale-0 rounded-full bg-cream transition-transform duration-(--dur-base) ease-snap group-hover/row:scale-[22] motion-reduce:transition-none"
              />
              <span className="size-15 shrink-0 overflow-clip rounded-full md:size-20">
                <MediaSlot slot={person.portrait} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1.75">
                <span className="text-lead md:text-h4">
                  {person.name}
                  {person.unconfirmed ? <UnconfirmedTag className="ml-2" /> : null}
                </span>
                <span className="text-body text-ink/80">{person.role}</span>
              </span>
              <span aria-hidden="true" className="hidden text-small text-ink/80 md:inline">
                {indexLabel(index + 1)}
              </span>
              <span
                aria-hidden="true"
                className="grid size-5 shrink-0 place-items-center rounded-full bg-cream transition-colors duration-(--dur-base) ease-snap group-hover/row:bg-green"
              >
                <Plus className="size-3" strokeWidth={2.5} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[calc(100dvh-2*var(--spacing-frame))] w-[calc(100vw-2*var(--spacing-frame))] max-w-200 overflow-visible bg-transparent p-0 text-ink backdrop:bg-overlay backdrop:backdrop-blur-sm"
      >
        {member ? (
          <motion.div
            key={open}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, rotate: -3, y: 24 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
            transition={reduce ? { duration: 0.15 } : { type: "spring", duration: 0.4, bounce: 0.15 }}
            className="grid max-h-[calc(100dvh-2*var(--spacing-frame))] gap-2.5 overflow-y-auto rounded-panel bg-cream p-2.5 md:grid-cols-[237fr_533fr]"
          >
            <div className="aspect-square overflow-clip rounded-lg md:aspect-[237/382]">
              <MediaSlot slot={member.portrait} />
            </div>
            <div className="relative rounded-lg bg-tile p-7.5">
              <p className="pr-12.5 text-body text-grey">{member.role}</p>
              <h2 id={titleId} className="mt-1.25 text-h3">
                {member.name}
                {member.unconfirmed ? <UnconfirmedTag className="ml-2" /> : null}
              </h2>
              <p className="mt-5 text-body text-grey">{member.bio}</p>
              <button
                type="button"
                aria-label={closeLabel}
                onClick={() => dialogRef.current?.close()}
                className="absolute top-2.5 right-2.5 grid size-8.75 place-items-center rounded-full bg-cream transition-colors duration-(--dur-instant) ease-snap hover:bg-hairline"
              >
                <X aria-hidden="true" className="size-4" strokeWidth={2.5} />
              </button>
            </div>
          </motion.div>
        ) : null}
      </dialog>
    </>
  );
}
