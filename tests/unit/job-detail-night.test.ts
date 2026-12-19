import { writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { sampleJobs, sampleSkillNames, sampleToday } from "@/content/preview-content";
import type { Job } from "@/content/types";
import { jobKey, similarJobs } from "@/lib/jobs";
import { JobDetailNight, jobNoticeRows } from "@/components/jobs/JobDetailNight";

/*
 * /jobs/[key] in v3 (HS-088). jobs.ts is empty at launch, so the detail page is exercised
 * with the labelled preview fixtures only. Set HS_DUMP_JOB=<path> to write the open role's
 * markup for a visual check injected into a served page.
 */

const open = sampleJobs.find((job) => job.status === "open") as Job;
const closed = sampleJobs.find((job) => job.status === "closed") as Job;

function render(job: Job) {
  return renderToStaticMarkup(
    createElement(JobDetailNight, {
      job,
      today: sampleToday,
      skillName: sampleSkillNames[job.skillArea],
      similar: similarJobs(job, sampleJobs),
    }),
  );
}

describe("JobDetailNight", () => {
  it("an open role: one h1, facts rail, description, apply doors and JSON-LD", () => {
    const html = render(open);
    if (process.env.HS_DUMP_JOB) writeFileSync(process.env.HS_DUMP_JOB, html);
    expect(html.match(/<h1 /g)?.length).toBe(1);
    expect(html).toContain(open.title);
    expect(html).toContain('aria-label="Role facts"');
    expect(html).toContain(`href="/jobs/${jobKey(open)}/apply"`);
    expect(html).toContain('"@type":"JobPosting"');
    expect(html).toContain('href="/fraud-alert"');
    expect(html).not.toMatch(/\[confirm|\[counsel|confirm:/);
    expect(html).not.toContain("Sample work authorization note.");
  });

  it("a closed role: no apply action, no JSON-LD, the closed notice and the similar-roles door", () => {
    const html = render(closed);
    expect(html).not.toContain("/apply");
    expect(html).not.toContain("JobPosting");
    expect(html).toContain("This role is closed");
    expect(html).toContain("skill=");
  });

  it("notices keep counsel-gated text out until confirmed", () => {
    const rows = jobNoticeRows(open);
    expect(rows.map((row) => row.title)).not.toContain("Equal opportunity");
    expect(rows.map((row) => row.title)).not.toContain("About the pay range");
    expect(rows[0]?.href).toBe("/fraud-alert");
  });
});
