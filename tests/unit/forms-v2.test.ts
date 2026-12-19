import { describe, expect, it } from "vitest";
import { submitJobApplication } from "@/app/actions/apply";
import { submitRequestTalent } from "@/app/actions/request-talent";
import { submitResume } from "@/app/actions/submit-resume";
import { candidateForm, formCopy } from "@/content/forms";
import { requestTalentForm } from "@/content/hireTalent";
import { deliverSubmission } from "@/lib/forms/deliver";
import { echoValues, errorMessage } from "@/lib/forms/messages";
import {
  limits,
  parseJobApplication,
  parseRequestTalent,
  parseResume,
  readFormData,
  type ParseResult,
} from "@/lib/forms/schemas";
import { initialFormState } from "@/lib/forms/state";

function pdf(name = "resume.pdf", bytes = 1024, type = "application/pdf"): File {
  return new File([new Uint8Array(bytes)], name, { type });
}

function toFormData(values: Record<string, string | File | string[]>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    if (Array.isArray(value)) value.forEach((item) => formData.append(key, item));
    else formData.append(key, value);
  }
  return formData;
}

function errorsOf<Data, Field extends string>(result: ParseResult<Data, Field>) {
  if (result.ok || result.spam) throw new Error("expected field errors");
  return result.errors;
}

const validRequest = {
  name: "Sample Person",
  email: "person@example.com",
  phone: "",
  company: "Sample Co",
  yourRole: "",
  roles: "Two sample roles",
  engagement: "contract",
  headcount: "2",
  location: "Sample City, MI",
  workArrangement: "hybrid",
  start: "within-30-days",
  details: "Line one\nLine two",
  website: "",
  elapsedMs: "8000",
};

describe("request talent schema", () => {
  it("accepts valid input, converts the head count and drops optional blanks", () => {
    const result = parseRequestTalent(validRequest);
    expect(result).toEqual({
      ok: true,
      data: {
        name: "Sample Person",
        email: "person@example.com",
        phone: undefined,
        company: "Sample Co",
        yourRole: undefined,
        roles: "Two sample roles",
        engagement: "contract",
        headcount: 2,
        location: "Sample City, MI",
        workArrangement: "hybrid",
        start: "within-30-days",
        details: "Line one\nLine two",
      },
    });
  });

  it("requires name, email, company, roles, engagement, location and start", () => {
    const errors = errorsOf(
      parseRequestTalent({ ...validRequest, name: "", email: "", company: " ", roles: "", engagement: "", location: "", start: "" }),
    );
    expect(errors).toEqual({
      name: "required",
      email: "required",
      company: "required",
      roles: "required",
      engagement: "required",
      location: "required",
      start: "required",
    });
  });

  it("rejects unknown options, short text and head counts of 0 or 100", () => {
    expect(errorsOf(parseRequestTalent({ ...validRequest, engagement: "msp", start: "never", workArrangement: "moon" }))).toEqual({
      engagement: "invalid_option",
      start: "invalid_option",
      workArrangement: "invalid_option",
    });
    expect(errorsOf(parseRequestTalent({ ...validRequest, roles: "x", location: "y" }))).toEqual({
      roles: "too_short",
      location: "too_short",
    });
    for (const headcount of ["0", "100", "1.5", "-2", "two"]) {
      expect(errorsOf(parseRequestTalent({ ...validRequest, headcount }))).toEqual({ headcount: "out_of_range" });
    }
    expect(parseRequestTalent({ ...validRequest, headcount: "99" }).ok).toBe(true);
    expect(parseRequestTalent({ ...validRequest, headcount: "" }).ok).toBe(true);
  });

  it("rejects details over 3,000 and phone numbers with letters or the wrong length", () => {
    expect(errorsOf(parseRequestTalent({ ...validRequest, details: "a".repeat(limits.details + 1) }))).toEqual({ details: "too_long" });
    for (const phone of ["123", "call me maybe", "1".repeat(41), "248\r\n662"]) {
      expect(errorsOf(parseRequestTalent({ ...validRequest, phone }))).toEqual({ phone: "invalid_phone" });
    }
    expect(parseRequestTalent({ ...validRequest, phone: "+1 (248) 555-0100" }).ok).toBe(true);
  });

  it("rejects CR/LF in single-line fields", () => {
    expect(errorsOf(parseRequestTalent({ ...validRequest, company: "Co\r\nBcc: x", roles: "a\nb" }))).toEqual({
      company: "header_injection",
      roles: "header_injection",
    });
  });

  it("treats a filled honeypot or a fast valid submit as spam", () => {
    expect(parseRequestTalent({ ...validRequest, website: "x" })).toEqual({ ok: false, spam: true });
    expect(parseRequestTalent({ ...validRequest, elapsedMs: "500" })).toEqual({ ok: false, spam: true });
    expect(errorsOf(parseRequestTalent({ ...validRequest, name: "", elapsedMs: "500" }))).toEqual({ name: "required" });
  });
});

const skillAreas = ["sample-area-one", "sample-area-two"];

const validResume = {
  firstName: "Sample",
  lastName: "Person",
  email: "person@example.com",
  phone: "248 555 0100",
  cityState: "Sample City, MI",
  skillArea: "sample-area-one",
  preferredEngagement: ["contract", "direct-hire"],
  preferredWork: ["remote"],
  resume: pdf(),
  link: "",
  notes: "",
  website: "",
  elapsedMs: "8000",
};

describe("submit resume schema", () => {
  it("accepts valid input and keeps only resume metadata", () => {
    const result = parseResume(validResume, { skillAreas });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.resume).toEqual({ name: "resume.pdf", type: "application/pdf", size: 1024 });
      expect(result.data.preferredEngagement).toEqual(["contract", "direct-hire"]);
      expect(result.data).not.toHaveProperty("website");
      expect(result.data).not.toHaveProperty("workAuthorization");
    }
  });

  it("accepts Other as a skill area and rejects areas that are not confirmed", () => {
    expect(parseResume({ ...validResume, skillArea: "other" }, { skillAreas: [] }).ok).toBe(true);
    expect(errorsOf(parseResume({ ...validResume, skillArea: "sample-area-three" }, { skillAreas }))).toEqual({
      skillArea: "invalid_option",
    });
    expect(errorsOf(parseResume({ ...validResume, skillArea: "" }, { skillAreas }))).toEqual({ skillArea: "required" });
  });

  it("requires the resume file (a link alone is not enough)", () => {
    const empty = new File([], "", { type: "application/octet-stream" });
    expect(errorsOf(parseResume({ ...validResume, resume: empty, link: "https://example.com/me" }, { skillAreas }))).toEqual({
      resume: "required",
    });
  });

  it("rejects a 6 MB PDF and a PNG, accepts a 4 MB DOCX", () => {
    expect(errorsOf(parseResume({ ...validResume, resume: pdf("cv.pdf", 6 * 1024 * 1024) }, { skillAreas }))).toEqual({
      resume: "file_size",
    });
    expect(errorsOf(parseResume({ ...validResume, resume: pdf("cv.png", 1024, "image/png") }, { skillAreas }))).toEqual({
      resume: "file_type",
    });
    const docx = pdf("cv.docx", 4 * 1024 * 1024, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    expect(parseResume({ ...validResume, resume: docx }, { skillAreas }).ok).toBe(true);
  });

  it("requires names, phone and city; rejects unknown preference values", () => {
    expect(
      errorsOf(parseResume({ ...validResume, firstName: "", lastName: "", phone: "", cityState: "" }, { skillAreas })),
    ).toEqual({ firstName: "required", lastName: "required", phone: "required", cityState: "required" });
    expect(errorsOf(parseResume({ ...validResume, preferredWork: ["moon"] }, { skillAreas }))).toEqual({
      preferredWork: "invalid_option",
    });
    expect(errorsOf(parseResume({ ...validResume, firstName: "a".repeat(51) }, { skillAreas }))).toEqual({
      firstName: "too_long",
    });
  });

  it("ignores a posted work-authorisation answer while the question is gated, and requires it once options exist", () => {
    const posted = { ...validResume, workAuthorization: "anything" };
    const gated = parseResume(posted, { skillAreas });
    expect(gated.ok && "workAuthorization" in gated.data).toBe(false);
    expect(errorsOf(parseResume(validResume, { skillAreas, workAuthorizationOptions: ["yes", "no"] }))).toEqual({
      workAuthorization: "required",
    });
    expect(parseResume({ ...validResume, workAuthorization: "yes" }, { skillAreas, workAuthorizationOptions: ["yes", "no"] }).ok).toBe(true);
  });

  it("treats a filled honeypot as spam", () => {
    expect(parseResume({ ...validResume, website: "x" }, { skillAreas })).toEqual({ ok: false, spam: true });
  });
});

describe("job application schema", () => {
  const { skillArea: _skill, preferredEngagement: _engagement, preferredWork: _work, ...candidate } = validResume;
  void _skill;
  void _engagement;
  void _work;
  const isOpenJob = (id: string) => id === "j9001";

  it("accepts an open job id", () => {
    const result = parseJobApplication({ ...candidate, jobId: "j9001" }, { isOpenJob });
    expect(result.ok && result.data.jobId).toBe("j9001");
  });

  it("returns job_closed for a closed, unknown or malformed id", () => {
    for (const jobId of ["j9100", "j1234", "", "drop table"]) {
      expect(errorsOf(parseJobApplication({ ...candidate, jobId }, { isOpenJob }))).toEqual({ jobId: "job_closed" });
    }
  });
});

describe("messages and form data", () => {
  it("fills min, max and range placeholders from the limits", () => {
    expect(errorMessage("roles", "too_short", undefined)).toBe("Please enter at least 2 characters.");
    expect(errorMessage("details", "too_long", undefined)).toBe("Please keep this to 3000 characters or fewer.");
    expect(errorMessage("headcount", "out_of_range", undefined)).toBe("Please enter a whole number from 1 to 99.");
    expect(errorMessage("jobId", "job_closed", candidateForm.fields.jobId)).toBe(formCopy.errors.job_closed);
  });

  it("reads checkbox groups as arrays and echoes them as a list", () => {
    const raw = readFormData(toFormData({ a: "1", b: ["x", "y"] }), ["a", "b", "c"], ["b"]);
    expect(raw).toEqual({ a: "1", b: ["x", "y"] });
    expect(echoValues(raw, ["a", "b"] as const)).toEqual({ a: "1", b: "x,y" });
  });
});

describe("v2 actions never claim success", () => {
  it("delivery stub returns not_configured for every new kind", async () => {
    await expect(deliverSubmission("request-talent", { ...validRequest, headcount: 2 } as never)).resolves.toEqual({
      ok: false,
      reason: "not_configured",
    });
  });

  it("request talent: valid input is not_configured; invalid input gets messages from content", async () => {
    const ok = await submitRequestTalent(initialFormState(), toFormData(validRequest));
    expect(ok.status).toBe("not_configured");
    expect(ok.values.company).toBe("Sample Co");
    const bad = await submitRequestTalent(initialFormState(), toFormData({ ...validRequest, roles: "", start: "" }));
    expect(bad.status).toBe("invalid");
    expect(bad.errors).toEqual({ roles: requestTalentForm.fields.roles.error, start: requestTalentForm.fields.start.error });
    const bot = await submitRequestTalent(initialFormState(), toFormData({ ...validRequest, website: "x", name: "" }));
    expect(bot).toMatchObject({ status: "error", errors: {} });
  });

  it("submit resume: Other is accepted while no skill area is confirmed; the file is never echoed", async () => {
    const state = await submitResume(initialFormState(), toFormData({ ...validResume, skillArea: "other" }));
    expect(state.status).toBe("not_configured");
    expect(state.values).not.toHaveProperty("resume");
    expect(state.values.preferredEngagement).toBe("contract,direct-hire");
    const bad = await submitResume(initialFormState(), toFormData({ ...validResume, skillArea: "sample-area-one" }));
    expect(bad.errors.skillArea).toBe(formCopy.errors.invalid_option);
  });

  it("job application: with no open roles in content every id is closed", async () => {
    const { skillArea: _s, preferredEngagement: _e, preferredWork: _w, ...candidate } = validResume;
    void _s;
    void _e;
    void _w;
    const state = await submitJobApplication(initialFormState(), toFormData({ ...candidate, jobId: "j1001" }));
    expect(state.status).toBe("invalid");
    expect(state.errors.jobId).toBe(formCopy.errors.job_closed);
  });
});
