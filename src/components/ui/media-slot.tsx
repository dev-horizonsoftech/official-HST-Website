import { mediaSource, media, type MediaSlotName } from "@/content/media";
import { cn } from "@/lib/utils";

type MediaSlotProps = {
  slot: MediaSlotName;
  className?: string;
  /** Above-the-fold slots (the hero) load eagerly with high priority. */
  priority?: boolean;
};

/**
 * One photograph slot (kora-replica.md section 6). Fills its parent (`size-full`,
 * object-cover). Plain <img>, no next/image optimisation. With no image for the
 * slot (production without a licensed file) it renders the CSS colour-field artwork.
 */
export function MediaSlot({ slot, className, priority = false }: MediaSlotProps) {
  const src = mediaSource(slot);
  const entry = media[slot];

  if (!src) {
    return <div aria-hidden="true" data-media-fallback={slot} className={cn("art-horizon size-full", className)} />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- spec: plain <img>, no optimisation for hot-linked dev placeholders
    <img
      src={src}
      alt={entry.alt}
      width={entry.width}
      height={entry.height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      data-media-slot={slot}
      className={cn("size-full object-cover", className)}
    />
  );
}
