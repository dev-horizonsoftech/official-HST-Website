"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { m } from "motion/react";
import { fadeSpring, heroSpring } from "@/lib/motion";
import { cn } from "@/lib/utils";

/*
 * Client leaves shared by the Home body blocks (HS-060; body-spec.md "Shared").
 * Rendered under HeroMotionProvider (LazyMotion strict, MotionConfig reducedMotion="user").
 */

const REDUCE = "(prefers-reduced-motion: reduce)";
function subscribeReduce(listener: () => void) {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}
const readReduce = () => window.matchMedia(REDUCE).matches;
const serverFalse = () => false;

/** prefers-reduced-motion on the client; false on the server and while hydrating. */
export function useStill(): boolean {
  return useSyncExternalStore(subscribeReduce, readReduce, serverFalse);
}

/**
 * A scroll-in fade (HS-073; motion-audit.md section 2): opacity 0.001 to 1, once, starting as the
 * element's top edge reaches the viewport bottom. `spring` "slow" (400/60/1) everywhere but the
 * row block, which uses "quick" (bounce 0.2, duration 0.4). Nothing moves. Reduced motion and
 * no-JS (the `data-load-in` noscript rule) render it at rest. `as="li"` keeps list markup valid.
 */
export function HeadIn({
  children,
  delay = 0,
  spring = "slow",
  as = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  spring?: "slow" | "quick";
  as?: "div" | "li";
  className?: string;
}) {
  const Tag = as === "li" ? m.li : m.div;
  return (
    <Tag
      data-load-in=""
      initial={{ opacity: 0.001 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        ...(spring === "slow" ? fadeSpring : heroSpring.hover),
        delay,
      }}
      className={cn("motion-reduce:!opacity-100", className)}
    >
      {children}
    </Tag>
  );
}

/**
 * A below-the-fold background loop (blocks B and F): muted, looped, inline, `preload="metadata"`,
 * played only while on screen and never under reduced motion. Decorative, so hidden from
 * assistive tech and never focusable.
 */
export function SectionVideo({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useStill();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (still) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [still]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      className={cn("block size-full object-cover object-center", className)}
    />
  );
}
