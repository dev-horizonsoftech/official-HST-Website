"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useHeroMotion } from "@/components/home/NightHeroMotion";

/*
 * Client pieces of the About page (sponsor 2026-12-19; spec.md in
 * .gstack/browse-reports/2026-12-19-armory-about): the hero photo strip and the dial mark.
 * Both read the shared pause and reduced-motion state from NightBlocks' provider.
 */

/** Measured: a linear loop to the left at 50 px/s; hover does not stop it. */
const STRIP_SPEED = 50;
/** Copies of the set so the strip is always longer than the widest viewport. */
const STRIP_SETS = 3;

/**
 * The hero strip: 600 x 400 photographs 40 apart, edge to edge, in an endless leftward loop
 * (Web Animations, transform only). The photos are decorative sample imagery, so the whole
 * strip is hidden from assistive tech. Paused by the shared control; reduced motion holds it.
 */
export function AboutStrip({ pictures }: { pictures: readonly string[] }) {
  const { paused, still } = useHeroMotion();
  const track = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLDivElement>(null);
  const run = useRef<Animation | null>(null);
  const pausedRef = useRef(paused);
  const [loop, setLoop] = useState(0);

  useEffect(() => {
    const set = firstSet.current;
    const row = track.current;
    if (!set || !row) return;
    const measure = () => setLoop(set.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || "0"));
    const observer = new ResizeObserver(measure);
    observer.observe(set);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || still || loop <= 0) return;
    const animation = el.animate([{ transform: "translateX(0)" }, { transform: `translateX(-${loop}px)` }], {
      duration: (loop / STRIP_SPEED) * 1000,
      iterations: Infinity,
      easing: "linear",
    });
    if (pausedRef.current) animation.pause();
    run.current = animation;
    return () => {
      animation.cancel();
      run.current = null;
    };
  }, [still, loop]);

  useEffect(() => {
    pausedRef.current = paused;
    if (paused) run.current?.pause();
    else run.current?.play();
  }, [paused]);

  const row = "flex shrink-0 gap-10";
  const photo = (src: string, key: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- hot-linked sample photographs, plain <img> as MediaSlot does
    <img key={key} src={src} alt="" width={600} height={400} decoding="async" className="h-[400px] w-[600px] max-w-none shrink-0 object-cover" />
  );

  return (
    <div aria-hidden="true" className="overflow-hidden">
      <div ref={track} className={cn("w-max", row)}>
        <div ref={firstSet} className={row}>
          {pictures.map((src, index) => photo(src, `a${index}`))}
        </div>
        {Array.from({ length: STRIP_SETS - 1 }, (_, set) => (
          <div key={set} className={row}>
            {pictures.map((src, index) => photo(src, `${set}-${index}`))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** The strip's pause control on the light hero: the night control's square, in day colours. */
export function AboutStripPause({ labels }: { labels: { pause: string; play: string } }) {
  const { paused, setPaused, still } = useHeroMotion();
  const stopped = paused || still;
  return (
    <button
      type="button"
      aria-pressed={stopped}
      aria-label={stopped ? labels.play : labels.pause}
      onClick={() => setPaused(!paused)}
      disabled={still}
      className="grid size-10 place-items-center bg-day text-on-day ring-1 ring-day-line ring-inset transition-colors duration-300 hover:ring-on-day focus-visible:outline-offset-3 disabled:opacity-60"
    >
      {stopped ? (
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
          <path d="M3 1.5v9l7.5-4.5z" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
          <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />
        </svg>
      )}
    </button>
  );
}

/** 39 ticks from r = 61 to r = 100 in a 200 box, from 12 o'clock clockwise (measured). */
const TICKS = Array.from({ length: 39 }, (_, index) => {
  const angle = (index / 39) * Math.PI * 2;
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  const round = (value: number) => Math.round(value * 1000) / 1000;
  return { x1: round(100 + 61 * sin), y1: round(100 - 61 * cos), x2: round(100 + 100 * sin), y2: round(100 - 100 * cos) };
});
/** Measured fill: an ease-out cubic over about 1.5 s, once, when the dial enters view. */
const FILL_MS = 1500;

/**
 * The dial as a mark only (rule 9: no percentage). On entering view the ticks light clockwise
 * from 0 to all 39 on the measured ease-out; each tick's 0.1 s opacity transition leaves the
 * reference's short fading trail. Reduced motion, or no JS (the section's noscript rule): lit.
 */
export function AboutDial() {
  const { still } = useHeroMotion();
  const ref = useRef<SVGSVGElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (still) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / FILL_MS);
          setLit(Math.round((1 - (1 - t) ** 3) * TICKS.length));
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    observer.observe(svg);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [still]);

  return (
    <svg ref={ref} aria-hidden="true" focusable="false" viewBox="0 0 200 200" data-about-dial="" className="size-[110px] text-on-day">
      {TICKS.map((tick, index) => (
        <line
          key={index}
          {...tick}
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          strokeOpacity={still || index < lit ? 1 : 0.06}
          className="transition-[stroke-opacity] duration-100 ease-in-out motion-reduce:transition-none"
        />
      ))}
    </svg>
  );
}

/** Dither cell in CSS px, the sphere's spin in radians per second, and the frame cap. */
const DOT = 5;
const SPIN = 0.08;
const FRAME_MS = 1000 / 24;
/** 4 x 4 ordered-dither thresholds (0 to 1). */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

/** Smooth value noise on a wrapped longitude/latitude grid, so the surface has land-like patches. */
function surface(lon: number, lat: number): number {
  const hash = (x: number, y: number) => {
    const n = Math.sin(((x % 24) + 24) % 24 * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const fx = (lon / (Math.PI * 2)) * 24;
  const fy = (lat / Math.PI + 0.5) * 12;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const sx = fx - x0;
  const sy = fy - y0;
  const ease = (t: number) => t * t * (3 - 2 * t);
  const top = hash(x0, y0) + (hash(x0 + 1, y0) - hash(x0, y0)) * ease(sx);
  const bottom = hash(x0, y0 + 1) + (hash(x0 + 1, y0 + 1) - hash(x0, y0 + 1)) * ease(sx);
  return top + (bottom - top) * ease(sy);
}

/**
 * The mission grid's night cell: a slowly turning, dithered greyscale sphere rising from the
 * cell (written for Horizon; the reference draws its own on a canvas). The globe's top sits 64
 * below the cell top, its radius 72% of the cell width; lit from the upper left, quantised to
 * four levels through a 4 x 4 ordered dither on a 5 px grid, in the on-night colour at falling
 * opacity, fading out to nothing 20 above the cell's text (`data-sphere-stop`), so no dot sits behind the text or the button. Runs only while on screen and not paused; reduced motion
 * draws one still frame. Decorative.
 */
export function AboutSphere() {
  const { paused, still } = useHeroMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const [r, g, b] = (getComputedStyle(canvas).color.match(/[\d.]+/g) ?? ["255", "255", "255"]).map(Number);
    let width = 0;
    let height = 0;
    /** Lowest row the sphere may paint: 20 above the cell's text (`data-sphere-stop`), as measured. */
    let floor = 0;
    let angle = 0.6;
    let frame = 0;
    let last = 0;
    let visible = false;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const radius = width * 0.72;
      const cx = width / 2;
      const cy = 64 + radius;
      for (let y = 0; y + DOT <= floor; y += DOT) {
        const fade = Math.max(0, 1 - (y / floor) ** 2);
        if (fade <= 0) break;
        for (let x = 0; x < width; x += DOT) {
          const nx = (x + DOT / 2 - cx) / radius;
          const ny = (y + DOT / 2 - cy) / radius;
          const d2 = nx * nx + ny * ny;
          if (d2 > 1) continue;
          const nz = Math.sqrt(1 - d2);
          const light = 0.2 + 0.8 * Math.max(0, -0.45 * nx - 0.55 * ny + 0.7 * nz);
          const lon = Math.atan2(nx, nz) + angle;
          const lat = Math.asin(-ny);
          const shade = Math.min(1, 1.25 * light * (0.4 + 0.6 * surface(lon, lat)) * fade);
          const threshold = BAYER[((y / DOT) % 4) * 4 + ((x / DOT) % 4)] ?? 0.5;
          const level = Math.floor(shade * 4 + threshold) / 4;
          if (level <= 0) continue;
          context.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(1, level) * 0.8})`;
          context.fillRect(x, y, DOT - 1, DOT - 1);
        }
      }
    };

    const size = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      width = Math.round(box.width);
      height = Math.round(box.height);
      const text = canvas.parentElement?.querySelector("[data-sphere-stop]");
      floor = text ? Math.max(0, Math.floor(text.getBoundingClientRect().top - box.top - 20)) : height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      if (last) angle += (SPIN * (now - last)) / 1000;
      last = now;
      draw();
    };
    const start = () => {
      if (still || paused || !visible || frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = new ResizeObserver(size);
    resize.observe(canvas);
    const text = canvas.parentElement?.querySelector("[data-sphere-stop]");
    if (text) resize.observe(text);
    const view = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) start();
      else stop();
    });
    view.observe(canvas);
    return () => {
      stop();
      resize.disconnect();
      view.disconnect();
    };
  }, [paused, still]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 -z-10 size-full text-on-night" />;
}
