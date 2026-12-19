/*
 * The v3 night/day blocks, for every page (docs/design/v3/pages.md section 1). Wrap a page's
 * blocks once in `NightBlocks` (motion provider and the no-JS rule). Content always comes in
 * as props from src/content.
 */
export {
  BlockHead,
  drawLineClass,
  drawLinkClass,
  h2Class,
  Hairlines,
  Hatch,
  SectionLabel,
  toneClass,
  type Tone,
} from "./Block";
export { Cells, type CellItem, type CellsProps } from "./Cells";
export { CloseBand, type CloseBandProps } from "./CloseBand";
export { CompareTable, type CompareTableProps } from "./CompareTable";
export { FactRail, type FactRailProps, type FactRow } from "./FactRail";
export { FaqAccordion } from "./FaqAccordion";
export { FaqSplit, type FaqSplitProps } from "./FaqSplit";
export { Grain } from "./Grain";
export * from "./Illustrations";
export { ModelsSplit, type ModelsSplitItem, type ModelsSplitProps } from "./ModelsSplit";
export { NightBlocks } from "./NightBlocks";
export { NightBody } from "./NightBody";
export { HeadIn, SectionVideo, useStill } from "./NightMotion";
export { PageHero, type PageHeroProps } from "./PageHero";
export { ProcessBlock, type ProcessBlockProps } from "./ProcessBlock";
export { ProcessTabs, type ProcessStep } from "./ProcessTabs";
export { Prose, proseSections, type ProseBlock, type ProseProps, type ProseSection } from "./Prose";
export { RowList, type RowItem, type RowListProps } from "./RowList";
export { Statement, STATEMENT_NO_SCRIPT, type StatementProps } from "./Statement";
export { DoorButton, HeroMotionProvider, PixelChevron } from "../NightHeroMotion";
export type { FaqTab, FaqTabItem } from "../FaqTabs";
export { strictFaqTab } from "./faqTab";
export { ClientWall, type ClientWallProps } from "./ClientWall";
