/*
 * Section components (design v2, components.md). Job components live in
 * src/components/jobs/ and forms in src/components/forms/; import those by path.
 * Compatibility aliases kept until part 2 pages switch (build plan 0):
 * `Hero` (HeroFramed), `FactList` (FactRows), `JobList`/`JobCard` (v1 /careers shim).
 */

/* Content components (Engineer 2) */
export { AudienceDoors, type AudienceDoor } from "./AudienceDoors";
export { CapabilityList } from "./CapabilityList";
export { EmptyState } from "./EmptyState";
export { Eyebrow, IndexNumeral } from "./Eyebrow";
export { FactList, FactRows } from "./FactRows";
export { FaqList, FaqSection } from "./FaqList";
export { FeatureList } from "./FeatureList";
export { FormSplit } from "./FormSplit";
export { IndustryGrid } from "./IndustryGrid";
export { JobCard, JobList } from "./JobList";
export { LegalBody } from "./LegalBody";
export { ProcessSteps } from "./ProcessSteps";
export { Prose } from "./Prose";
export { RailSection } from "./RailSection";
export { RichTextView } from "./RichTextView";
export { SectionAction, SectionHeading, sectionContentSpacing } from "./SectionHeading";
export { ServiceCard, ServiceGrid, servicesAfter } from "./ServiceGrid";
export { SkillAreaGrid, skillAreaCounts } from "./SkillAreaGrid";
export { SplitStatement } from "./SplitStatement";
export { Timeline, type Milestone } from "./Timeline";
export { FactValue, Gate, RevealList, revealedItems, UnconfirmedTag, type RevealListItem } from "./Unconfirmed";

/* Frame, heroes and scenes (Engineer 1) */
export { CtaBand } from "./CtaBand";
export { DarkBand } from "./DarkBand";
export { Hero } from "./Hero";
export { HeroCentered, type HeroCenteredActions, type HeroCenteredProps } from "./HeroCentered";
export { HeroFramed, type HeroFramedProps, type HeroPipeline } from "./HeroFramed";
export { Highlight } from "./Highlight";
export { HorizonField, HorizonRule } from "./Horizon";
export { PageHeader } from "./PageHeader";
export { Schematic, type SchematicProps } from "./Schematic";
export { StackingCards, type StackItem } from "./StackingCards";
export { StatementPin } from "./StatementPin";
export { StickyAsk, type StickyAskProps } from "./StickyAsk";
