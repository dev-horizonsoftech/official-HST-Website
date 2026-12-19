import { describe, expect, it } from "vitest";
import { accessibilityPage } from "@/content/accessibility";
import { compliance } from "@/content/compliance";
import { eeoPage } from "@/content/eeo";
import { candidateForm, formCopy } from "@/content/forms";
import { fraudAlert } from "@/content/fraud";
import { jobs } from "@/content/jobs";
import { jobSeekers } from "@/content/jobSeekers";
import { privacy, terms } from "@/content/legal";
import { sampleJobs } from "@/content/preview-content";
import type { Job } from "@/content/types";
import { isShown, resolveText, shown } from "@/lib/content";
import { findJobByKey, jobKey } from "@/lib/jobs";
import { candidateCopy } from "@/app/jobs/_lib/forms";
import {
  applyMetaTitle,
  faqTeaserLinks,
  fitTitle,
  jobKeyParams,
  jobMetaTitle,
  NO_JOBS_KEY,
  openRoleCount,
} from "@/app/jobs/_lib/routes";

const sample = sampleJobs[0] as Job;

/** Every string in a value, for marker and banned-term sweeps. */
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => strings(item, out));
  else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) if (key !== "confirm") strings(child, out);
  }
  return out;
}

const pageContent = { jobSeekers, compliance, fraudAlert, eeoPage, accessibilityPage, privacy, terms, candidateForm, formCopy };

describe("job route params", () => {
  it("prerenders a key that matches no job when the board is empty (Cache Components needs one param)", () => {
    expect(jobs).toEqual([]);
    expect(jobKeyParams([])).toEqual([{ key: NO_JOBS_KEY }]);
    expect(findJobByKey(NO_JOBS_KEY, sampleJobs)).toBeUndefined();
  });

  it("prerenders every role, closed ones included", () => {
    const params = jobKeyParams(sampleJobs);
    expect(params).toHaveLength(sampleJobs.length);
    expect(params).toContainEqual({ key: "j9100-sample-closed-role" });
    expect(params[0]).toEqual({ key: jobKey(sample) });
  });
});

describe("meta titles", () => {
  it("fits the title into the template under 60 characters, cutting only the title", () => {
    expect(fitTitle("Apply: {title} | Horizon Softech", "Short", 60)).toBe("Apply: Short | Horizon Softech");
    const long = fitTitle("Apply: {title} | Horizon Softech", "A".repeat(80), 60);
    expect(long.length).toBeLessThanOrEqual(60);
    expect(long.endsWith("… | Horizon Softech")).toBe(true);
  });

  it("builds the detail and apply titles from the role", () => {
    const onsite = sampleJobs.find((job) => job.remotePolicy === "onsite") as Job;
    expect(jobMetaTitle(onsite)).toBe(`${onsite.title} - ${onsite.location?.city}, ${onsite.location?.state} | Horizon Softech`);
    const remote = sampleJobs.find((job) => job.remotePolicy === "remote") as Job;
    expect(jobMetaTitle(remote)).toBe(`${remote.title} - Remote | Horizon Softech`);
    expect(applyMetaTitle(sample)).toBe(`Apply: ${sample.title} | Horizon Softech`);
    for (const job of sampleJobs) {
      expect(jobMetaTitle(job).length).toBeLessThanOrEqual(60);
      expect(applyMetaTitle(job).length).toBeLessThanOrEqual(60);
    }
  });
});

describe("/jobs copy", () => {
  it("hides the count at zero and pluralises", () => {
    expect(openRoleCount(0)).toBeUndefined();
    expect(openRoleCount(1)).toBe("1 open role");
    expect(openRoleCount(12)).toBe("12 open roles");
  });

  it("links the FAQ teaser only to visible questions, on /jobs/faq", () => {
    const links = faqTeaserLinks();
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link.href).toBe("/jobs/faq");
    // The fee question is gated on C6, so it is not linked.
    expect(links.map((link) => link.label)).not.toContain("Do I pay anything to apply?");
    expect(links.map((link) => link.label)).toContain("What happens after I apply?");
  });

  it("keeps at least six visible FAQ questions (prd-jobs.md page 5)", () => {
    const visible = jobSeekers.faq.groups.flatMap((group) => shown(group.items));
    expect(visible.length).toBeGreaterThanOrEqual(6);
    for (const item of visible) expect(resolveText(item.answer).length).toBeGreaterThan(0);
  });
});

describe("candidate form copy", () => {
  it("fills the role title into the apply success text and never promises a reply while C2 is open", () => {
    const copy = candidateCopy("job", "Sample role");
    expect(copy.outcome.successBody).toBe("Thank you. We have your application for Sample role.");
    expect(copy.outcome.consent.link.href).toBe("/privacy#applicants");
    expect(candidateCopy("resume").outcome.successBody).toBe("Thank you.");
  });

  it("says plainly that the forms are not switched on", () => {
    const copy = candidateCopy("resume");
    expect(copy.outcome.notLive).toBe(
      "Applications and resumes are not switched on yet. Nothing you attach or enter here will be sent. Please check back soon.",
    );
    expect(copy.outcome.directEmail).toBeUndefined();
    expect(copy.options.workAuthorization).toEqual([]);
  });
});

describe("compliance gating", () => {
  it("keeps counsel-pending documents gated", () => {
    expect(isShown(privacy)).toBe(false);
    expect(isShown(terms)).toBe(false);
    expect(resolveText([compliance.eeo.jobFooter])).toBe("");
    expect(resolveText([compliance.payNote.text])).toBe("");
    expect(resolveText(eeoPage.commitment.paragraphs[0])).toBe("");
  });

  it("falls back to the general fraud sentence until C7 confirms the promise", () => {
    expect(resolveText(compliance.fraudNotice.sentence)).toBe("Be careful with job offers.");
    expect(resolveText([compliance.fraudNotice.domainSentence])).toBe("");
    expect(resolveText(fraudAlert.contact.body)).toMatch(/^If you are not sure whether a message is from us/);
    expect(resolveText(fraudAlert.report.body)).toBe(
      'Tell us if you received a message that claims to be from Horizon and you think it is fake. Send us what you received, including the sender\'s address, using the contact form and choose "Something else".',
    );
    expect(shown(fraudAlert.never.items)).toEqual([]);
  });

  it("keeps the privacy anchors the forms link to", () => {
    const ids = privacy.sections.map((section) => section.id);
    for (const id of ["scope", "visitors", "employers", "applicants", "california", "ai", "rights", "security", "changes", "contact"]) {
      expect(ids).toContain(id);
    }
  });

  it("links out only to .gov hosts", () => {
    const external = strings(pageContent).filter((text) => /^https?:\/\//.test(text));
    expect(external.length).toBeGreaterThan(0);
    for (const url of external) expect(new URL(url).hostname).toMatch(/(^|\.)[a-z0-9-]+\.gov$/);
  });

  it("has no visa, W-2, corp-to-corp or E-Verify wording and no literal markers", () => {
    for (const text of strings(pageContent)) {
      expect(text).not.toMatch(/\bvisa\b|H-1B|\bW-2\b|\b1099\b|corp-to-corp|\bC2C\b|E-Verify/i);
      expect(text).not.toMatch(/\[(confirm|counsel)/);
      expect(text).not.toMatch(/\{(response time|legal name|retention period|domain|report contact)\}/);
    }
  });
});
