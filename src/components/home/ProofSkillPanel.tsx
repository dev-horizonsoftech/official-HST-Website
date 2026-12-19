import { homeSkillPanel as s } from "@/content/homeSample";
import { skillAreas } from "@/content/skillAreas";
import { isUnconfirmed, revealed } from "@/lib/content";
import { UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { ButtonLink } from "@/components/ui/button";
import { CheckIcon, skillIcon } from "./ProofIcons";
import { TwoToneHeading } from "./TwoToneHeading";

const RADIO = `${s.id}-option`;

/**
 * CSS-only switch: the first area's detail shows by default; when another radio is
 * checked, `:has()` hides the first and shows that one. No JavaScript, so selection
 * works with scripts off; browsers without `:has()` keep showing the first area.
 */
function switchCss(count: number): string {
  let css = `#${s.id} [data-skill-detail]:not([data-skill-detail="0"]){display:none}`;
  for (let i = 1; i < count; i += 1) {
    css += `#${s.id}:has(#${RADIO}-${i}:checked) [data-skill-detail="0"]{display:none}`;
    css += `#${s.id}:has(#${RADIO}-${i}:checked) [data-skill-detail="${i}"]{display:flex}`;
  }
  return css;
}

/**
 * Reference A's pricing block (kora-motion-and-flow.md row 7) as skill areas: charcoal
 * panel inset 20px, radius 40; two-tone h2; selector (cream frame 516 wide, radius 30,
 * tiles radius 25) left; detail tile 784 wide on #3D3D3D right with the area's name as
 * the large figure, the cream pill, its one line and its roles as the checklist.
 * Selection is a native radio group (arrow keys, one tab stop). The areas keep their
 * C3 gate, so with none confirmed (production today) the panel renders nothing.
 */
export function ProofSkillPanel() {
  const areas = revealed(skillAreas);
  if (areas.length === 0) return null;
  const headingId = `${s.id}-heading`;

  return (
    <section id={s.id} aria-labelledby={headingId} className="p-frame">
      <style>{switchCss(areas.length)}</style>
      <div className="surface-ink rounded-panel px-5 py-15 md:px-10 md:py-30">
        <div className="mx-auto flex max-w-page flex-col gap-7.5 md:gap-20">
          <TwoToneHeading
            text={s.heading}
            id={headingId}
            className="max-w-150 text-h2 text-page"
            restClassName="text-on-dark-soft"
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[32.25rem_1fr]">
            {/* Selector and reassurance line */}
            <div className="flex flex-col justify-between gap-10">
              <fieldset className="flex flex-col gap-2.5 rounded-lg bg-cream p-2.5">
                <legend className="sr-only">{s.legend}</legend>
                {areas.map((area, i) => {
                  const Icon = skillIcon(area.slug);
                  return (
                    <label
                      key={area.slug}
                      htmlFor={`${RADIO}-${i}`}
                      className="group relative flex cursor-pointer items-center gap-2.5 rounded-[1.5625rem] bg-tile p-3.75 has-checked:bg-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
                    >
                      <input
                        id={`${RADIO}-${i}`}
                        type="radio"
                        name={RADIO}
                        value={area.slug}
                        defaultChecked={i === 0}
                        className="peer sr-only"
                      />
                      <span className="flex flex-1 items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="inline-flex size-5.75 shrink-0 items-center justify-center rounded-full bg-cream p-0.75 group-has-checked:bg-green"
                        >
                          <Icon size={17} strokeWidth={1.5} className="text-black" />
                        </span>
                        <span className="flex flex-col gap-0.75">
                          <span className="text-h4 text-ink">{area.name}</span>
                          <span className="text-body text-grey">
                            {s.roleCount.replace("{n}", String(area.exampleRoles.length))}
                          </span>
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-hairline text-tile group-has-checked:bg-ink"
                      >
                        <CheckIcon size={13} strokeWidth={2.5} className="opacity-0 group-has-checked:opacity-100" />
                      </span>
                      {isUnconfirmed(area) ? <UnconfirmedTag className="absolute top-2 right-10" /> : null}
                    </label>
                  );
                })}
              </fieldset>

              <p className="pt-5 text-h4 text-hairline lg:pt-15">
                {s.reassurance.before} <span className="text-green">{s.reassurance.accent}</span>
              </p>
            </div>

            {/* Detail tile per area; CSS shows the checked one */}
            <div>
              {areas.map((area, i) => (
                  <div
                    key={area.slug}
                    data-skill-detail={i}
                    className="flex h-full flex-col gap-12.5 rounded-lg bg-ink-deep p-7.5 md:p-12.5"
                  >
                    <div className="flex flex-col gap-7.5">
                      <div className="flex flex-col gap-7.5 md:flex-row md:items-end">
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <p className="text-small text-page opacity-75">{s.detailLabel}</p>
                          <h3 className="text-panel text-page">{area.name}</h3>
                        </div>
                        <ButtonLink
                          href={s.cta.href}
                          variant="cream"
                          size="lg"
                          className="w-full shrink-0 md:w-81.75"
                        >
                          {s.cta.label}
                        </ButtonLink>
                      </div>
                      <p className="max-w-100 text-body text-page">{area.summary}</p>
                    </div>
                    <ul aria-label={s.rolesLabel} className="grid grid-cols-1 gap-x-3.75 gap-y-3.75 sm:grid-cols-2">
                      {area.exampleRoles.map((role) => (
                        <li key={role} className="flex items-center gap-2.5 py-1.25 text-small text-page">
                          <span
                            aria-hidden="true"
                            className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-cream p-0.75 text-ink"
                          >
                            <CheckIcon size={14} strokeWidth={2.5} />
                          </span>
                          {role}
                        </li>
                      ))}
                    </ul>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

