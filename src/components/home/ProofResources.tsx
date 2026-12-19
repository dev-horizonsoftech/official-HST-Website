import Link from "next/link";
import { homeResources as r } from "@/content/homeSample";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { ButtonLink } from "@/components/ui/button";
import { MediaSlot } from "@/components/ui/media-slot";
import { resourceIcons } from "./ProofIcons";
import styles from "./ProofMotion.module.css";

/**
 * Reference A's insights block (kora-motion-and-flow.md row 9) as resources: title,
 * lead and dark pill in a 423px column, then two tall image cards (413x551, radius 30)
 * with a tag chip, a meta line and a 30px title over the photo (40% ink overlay).
 * Hover scales the photo 1.1. Real content: ships in production.
 */
export function ProofResources() {
  const headingId = `${r.id}-heading`;
  return (
    <section id={r.id} aria-labelledby={headingId} className="px-gutter py-section">
      <div className="mx-auto flex max-w-page flex-col gap-7.5 lg:flex-row lg:gap-12.5">
        <div className="flex flex-col gap-7.5 lg:h-137.75 lg:w-105.75 lg:shrink-0 lg:justify-between">
          <div className="flex flex-col gap-5 lg:gap-7.5">
            <TextReveal text={r.title} id={headingId} className="text-h2 text-ink" />
            <Reveal>
              <p className="text-h4 text-grey">{r.lead}</p>
            </Reveal>
          </div>
          <ButtonLink href={r.cta.href} variant="primary" size="md" className="self-start">
            {r.cta.label}
          </ButtonLink>
        </div>

        <Reveal as="ul" stagger className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-2">
          {r.cards.map((card) => {
            const Icon = resourceIcons[card.icon];
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group relative isolate flex h-116.75 flex-col justify-between overflow-clip rounded-lg p-5 md:p-7.5 lg:h-137.75"
              >
                <span aria-hidden="true" className="absolute inset-0 -z-10 overflow-clip">
                  <span className={cn("block size-full", styles.zoom)}>
                    <MediaSlot slot={card.image} />
                  </span>
                  <span className="absolute inset-0 bg-ink opacity-40" />
                </span>

                <span className="inline-flex h-7.25 w-fit items-center gap-1.75 rounded-sm bg-ink py-0.5 pr-2.75 pl-0.5 text-small text-page">
                  <span aria-hidden="true" className="inline-flex size-6.25 items-center justify-center rounded-full bg-white">
                    <Icon size={17} strokeWidth={1.5} className="text-ink" />
                  </span>
                  {card.tag}
                </span>

                <div className="flex flex-col gap-1.75">
                  <p className="text-small text-hairline">{card.meta}</p>
                  <h3 className="text-title text-page">{card.title}</h3>
                </div>
              </Link>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
