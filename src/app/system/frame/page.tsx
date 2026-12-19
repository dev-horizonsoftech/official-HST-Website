import { previewFrame as p } from "@/content/preview-frame";
import { buildMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { DarkBand } from "@/components/sections/DarkBand";
import { Highlight } from "@/components/sections/Highlight";
import { HeroFramed } from "@/components/sections/HeroFramed";
import { StackingCards } from "@/components/sections/StackingCards";
import { StatementPin } from "@/components/sections/StatementPin";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata(p.meta, { noIndex: true });

const L = p.buttonLabels;

/** Every button variant and state on one surface. Accent is not allowed on ember. */
function ButtonSet({ surface }: { surface: "paper" | "ink" | "ember" }) {
  return (
    <div
      className={cn(
        "rounded-panel p-6 md:p-8",
        surface === "paper" && "border border-line",
        surface === "ink" && "surface-ink",
        surface === "ember" && "surface-ember",
      )}
    >
      <p className="eyebrow">{p.surfaces[surface]}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {surface !== "ember" ? (
          <Button variant="accent" arrow>
            {L.accent}
          </Button>
        ) : null}
        <Button variant="primary" arrow>
          {L.primary}
        </Button>
        <Button variant="secondary">{L.secondary}</Button>
        <Button variant="ghost">{L.ghost}</Button>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button variant={surface === "ember" ? "primary" : "accent"} size="lg">
          {L.large}
        </Button>
        <Button variant="secondary" size="sm">
          {L.small}
        </Button>
        <Button variant="primary" disabled>
          {L.disabled}
        </Button>
        <Button variant="secondary" loading>
          {L.loading}
        </Button>
      </div>
    </div>
  );
}

export default function SystemFramePreview() {
  const s = p.sections;
  return (
    <>
      <HeroFramed
        eyebrow={p.heroFramed.eyebrow}
        title={p.heroFramed.title}
        lead={p.heroFramed.lead}
        primary={p.heroFramed.primary}
        secondary={p.heroFramed.secondary}
        pipeline={p.heroFramed.pipeline}
      >
        <Section id={s.buttons.id} labelledBy={`${s.buttons.id}-title`}>
          <h2 id={`${s.buttons.id}-title`}>{s.buttons.title}</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <ButtonSet surface="paper" />
            <ButtonSet surface="ink" />
            <ButtonSet surface="ember" />
          </div>
        </Section>
      </HeroFramed>

      <Section id={s.links.id} labelledBy={`${s.links.id}-title`}>
        <h2 id={`${s.links.id}-title`}>{s.links.title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col items-start gap-4">
            <ArrowLink href="/system/frame">{L.arrowLink}</ArrowLink>
            <p className="text-lead">
              <Highlight>{s.reveal.highlight}</Highlight>
            </p>
          </div>
          <a
            href="#preview-links"
            className="group flex min-h-24 items-center justify-between rounded-lg border border-line bg-card p-6"
          >
            <span className="font-display text-title">{L.circleCard}</span>
            <ArrowCircle />
          </a>
        </div>
      </Section>

      <Section id={s.reveal.id} labelledBy={`${s.reveal.id}-title`}>
        <TextReveal id={`${s.reveal.id}-title`} text={s.reveal.title} highlight={s.reveal.highlight} className="max-w-[22ch]" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {p.revealBlocks.map((block, index) => (
            <Reveal key={block} delay={index * 0.12}>
              <p className="text-soft">{block}</p>
            </Reveal>
          ))}
        </div>
        <Reveal as="ul" stagger className="mt-10 grid gap-3 md:grid-cols-3" itemClassName="rounded-lg border border-line bg-card p-6">
          {p.staggerItems.map((item) => (
            <p key={item} className="font-display text-title">
              {item}
            </p>
          ))}
        </Reveal>
      </Section>

      <StatementPin
        id={p.statement.id}
        eyebrow={p.statement.eyebrow}
        text={p.statement.text}
        caption={p.statement.caption}
      />

      <Section id={s.stack.id} labelledBy={`${s.stack.id}-title`}>
        <h2 id={`${s.stack.id}-title`}>{s.stack.title}</h2>
        <div className="mt-10">
          <StackingCards items={p.stack} />
        </div>
      </Section>

      <DarkBand id={p.darkBand.id} eyebrow={p.darkBand.eyebrow} title={p.darkBand.title} lead={p.darkBand.lead}>
        <Reveal>
          <p className="text-lead">{p.darkBand.body}</p>
        </Reveal>
      </DarkBand>

      <Container className="pb-section">
        <nav aria-label={p.subpages.label} className="flex flex-wrap gap-6">
          {p.subpages.links.map((link) => (
            <ArrowLink key={link.href} href={link.href}>
              {link.label}
            </ArrowLink>
          ))}
        </nav>
      </Container>
    </>
  );
}
