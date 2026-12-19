import { about } from "@/content/about";
import { confirmed } from "@/lib/content";
import { BlockHead, FactRail, type FactRow, Grain, Hairlines, toneClass } from "@/components/home/night";
import { aboutStats } from "./aboutStats";

/**
 * About's facts (HS-090; pages.md section 2, "FactRail-style rows"), day: the BlockHead at
 * x = 390 over plain fact rows. Strict gate in every mode (the night blocks cannot tag): only
 * confirmed facts, and the figure row's stats only once confirmed. Renders nothing until at
 * least one company fact is confirmed, so a lone computed count never stands as the block.
 */
export function AboutFacts() {
  const facts: FactRow[] = about.facts.items.flatMap((item) => {
    const value = confirmed(item.value);
    if (!value) return [];
    const href = item.href ? confirmed(item.href) : undefined;
    return [{ label: item.label, value, ...(href ? { href } : {}) }];
  });
  if (facts.length === 0) return null;

  const stats: FactRow[] = aboutStats().flatMap((stat) => {
    const value = confirmed(stat.value);
    return value ? [{ label: stat.label, value }] : [];
  });
  const id = "about-facts-title";

  return (
    <section
      aria-labelledby={id}
      data-theme="day"
      className={`${toneClass.day} pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[170px] lg:pb-[170px]`}
    >
      <Grain />
      <BlockHead
        id={id}
        tone="day"
        label={about.factsLabel}
        title={about.facts.heading}
        className="px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:px-0"
      />
      <div className="mt-14 lg:mt-[68px] lg:ml-[calc(25%-10px)] lg:w-1/2">
        <FactRail label={about.facts.heading} facts={[...facts, ...stats]} sticky={false} />
      </div>
      <Hairlines tone="day" />
    </section>
  );
}
