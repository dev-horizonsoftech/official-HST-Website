import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { privacy } from "@/content/legal";
import { CompareTable, FactRail, PageHero, Prose, proseSections, RowList } from "@/components/home/night";

const head = { id: "h", label: "Label", title: "Title" };

describe("v3 shared blocks (batch 0b)", () => {
  it("Prose renders resolved legal sections with contents, h2s and hatch bullets", () => {
    const sections = proseSections(privacy.sections);
    expect(sections.length).toBeGreaterThan(0);
    const html = renderToStaticMarkup(createElement(Prose, { label: "Contents", sections, updated: "Updated 1 Jan" }));
    expect(html).toContain('data-theme="day"');
    expect(html).toContain(`href="#${sections[0]?.id}"`);
    expect(html.match(/<h2 /g)?.length).toBe(sections.length);
    expect(html).toContain("Updated 1 Jan");
    expect(html).toContain("max-w-[700px]");
  });

  it("Prose renders nothing without sections and uses the aside when given", () => {
    expect(renderToStaticMarkup(createElement(Prose, { label: "x", sections: [] }))).toBe("");
    const aside = createElement(FactRail, { label: "Facts", facts: [{ label: "Location", value: "Remote" }] });
    const html = renderToStaticMarkup(
      createElement(Prose, { label: "x", sections: [{ id: "a", heading: "A", blocks: [{ kind: "paragraph", text: "p" }] }], aside }),
    );
    expect(html).not.toContain("<nav");
    expect(html).toContain("<dt");
    expect(html).toContain("lg:sticky");
  });

  it("FactRail renders nothing without facts", () => {
    expect(renderToStaticMarkup(createElement(FactRail, { label: "F", facts: [] }))).toBe("");
  });

  it("CompareTable renders a captioned table with row headers, and nothing without rows", () => {
    const props = {
      head,
      caption: "Cap",
      rowHeader: "Model",
      columns: [{ key: "a", label: "A" }, { key: "b", label: "B" }, { key: "c", label: "C" }],
      rows: [{ label: "Best for", cells: ["x", "y", "z"] }],
    };
    const html = renderToStaticMarkup(createElement(CompareTable, props));
    expect(html).toContain("<caption");
    expect(html).toContain('scope="row"');
    expect(html.match(/scope="col"/g)?.length).toBe(4);
    expect(renderToStaticMarkup(createElement(CompareTable, { ...props, rows: [] }))).toBe("");
  });

  it("RowList shows the empty line when there are no rows, and nothing without one", () => {
    expect(renderToStaticMarkup(createElement(RowList, { head, rows: [] }))).toBe("");
    const rows = [{ title: "Plain row" }, { title: "Linked", href: "/jobs", kind: "Jobs" }];
    const html = renderToStaticMarkup(createElement(RowList, { head, rows }));
    expect(html.match(/<a /g)?.length).toBe(1);
  });

  it("RowList keys rows by index and title, so two rows with one link render both", () => {
    const html = renderToStaticMarkup(
      createElement(RowList, { head, rows: [{ title: "A", href: "/jobs" }, { title: "B", href: "/jobs" }] }),
    );
    expect(html.match(/href="\/jobs"/g)?.length).toBe(2);
  });

  it("PageHero renders the optional mono meta line under the h1", () => {
    const html = renderToStaticMarkup(createElement(PageHero, { id: "t", label: "L", title: "Role", meta: "Remote · Contract" }));
    expect(html).toMatch(/<\/h1><p class="[^"]*font-label[^"]*text-on-night[^"]*">Remote · Contract<\/p>/);
    expect(renderToStaticMarkup(createElement(PageHero, { id: "t", label: "L", title: "Role" }))).not.toContain("font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px] text-on-night\">");
  });
});
