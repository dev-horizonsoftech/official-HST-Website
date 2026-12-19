/**
 * The v3 surface's two shared layers (hero-motion-spec.md section 2, direction.md section 3):
 * our own grain tile and the 25/50/75% hairlines. Both are decorative and ignore the pointer.
 */

/**
 * Our own grain (HS-080): a 256px opaque tile, shown at 93.5px and 0.13 opacity OVER a section's
 * content, as the reference lays its grain. SVG turbulence, greyed, then a colour matrix (x0.5,
 * -0.2, alpha 1) sets the tone: tile mean 57 of 255 (reference 54). Rendered at 1440, a white
 * section reads 229, night 12.6, spread 2.5 (reference 229, 12, 2.6). The reference's speckle
 * contrast is lower here on purpose: Chrome rasterises an SVG tile at its shown size, so a
 * speckled tile renders with no averaging and about 2.5 times the reference's spread.
 * The one definition: src/components/home/night/Grain.tsx imports it.
 */
export const GRAIN_TILE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feColorMatrix type='matrix' values='0.5 0 0 0 -0.2 0.5 0 0 0 -0.2 0.5 0 0 0 -0.2 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/**
 * Classes of the grain layer: above everything inside its section (z-30; the section is
 * `relative isolate`, so it never leaves it), no pointer, no blend mode.
 */
export const GRAIN_LAYER = "pointer-events-none absolute inset-0 z-30 bg-[length:93.5px_auto] bg-repeat opacity-[0.13]";

/** Grain over a section or panel. The parent needs `relative isolate`. */
export function NightGrain() {
  return <div aria-hidden="true" className={GRAIN_LAYER} style={{ backgroundImage: GRAIN_TILE }} />;
}

/** Hairlines at 25/50/75% (only the 50% line from md, none on phone). The parent needs `relative`. */
export function NightHairlines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      <span className="absolute inset-y-0 left-1/4 hidden w-px bg-night-hairline lg:block" />
      <span className="absolute inset-y-0 left-1/2 w-px bg-night-hairline" />
      <span className="absolute inset-y-0 left-3/4 hidden w-px bg-night-hairline lg:block" />
    </div>
  );
}
