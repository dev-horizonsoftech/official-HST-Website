import { describe, expect, it } from "vitest";
import { submitApplication } from "@/app/actions/application";
import { submitContact } from "@/app/actions/contact";
import { careers } from "@/content/careers";
import { contact } from "@/content/contact";
import { deliverSubmission } from "@/lib/forms/deliver";
import { limits, parseApplication, parseContact } from "@/lib/forms/schemas";
import { initialFormState } from "@/lib/forms/state";

const validContact = {
  topic: "hiring",
  name: "  Dana Reyes ",
  email: "dana@example.com",
  company: "Example Co",
  message: "We want to use AI on claims intake.",
  website: "",
  elapsedMs: "8000",
};

function pdf(name = "resume.pdf", bytes = 1024, type = "application/pdf"): File {
  return new File([new Uint8Array(bytes)], name, { type });
}

const validApplication = {
  name: "Sam Patel",
  email: "sam@example.com",
  phone: "",
  link: "https://example.com/sam",
  role: "",
  message: "Data engineering on cloud platforms.",
  website: "",
  elapsedMs: "8000",
};

function toFormData(values: Record<string, string | File>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) formData.append(key, value);
  return formData;
}

function errorsOf(result: ReturnType<typeof parseContact> | ReturnType<typeof parseApplication>) {
  if (result.ok || result.spam) throw new Error("expected field errors");
  return result.errors;
}

describe("contact schema", () => {
  it("requires a known topic; supplier stays out until C18 confirms it", () => {
    expect(errorsOf(parseContact({ ...validContact, topic: "" }))).toMatchObject({ topic: "required" });
    expect(errorsOf(parseContact({ ...validContact, topic: "supplier" }))).toMatchObject({ topic: "invalid_option" });
    for (const topic of ["hiring", "job", "consultant", "verification", "project", "other"]) {
      expect(parseContact({ ...validContact, topic }).ok, topic).toBe(true);
    }
  });

  it("requires Company only for hiring, project and verification (server side, so it holds without JS)", () => {
    for (const topic of ["hiring", "project", "verification"]) {
      expect(errorsOf(parseContact({ ...validContact, topic, company: "" })), topic).toMatchObject({ company: "required" });
    }
    for (const topic of ["job", "consultant", "other"]) {
      expect(parseContact({ ...validContact, topic, company: "" }).ok, topic).toBe(true);
    }
  });

  it("accepts an optional phone and rejects a malformed one", () => {
    expect(parseContact({ ...validContact, phone: "+1 (248) 555-0100" }).ok).toBe(true);
    expect(errorsOf(parseContact({ ...validContact, phone: "call me" }))).toMatchObject({ phone: "invalid_phone" });
  });

  it("accepts valid input and trims fields", () => {
    const result = parseContact(validContact);
    expect(result.ok).toBe(true);
    if (result.ok)
      expect(result.data).toEqual({
        topic: "hiring",
        name: "Dana Reyes",
      email: "dana@example.com",
      company: "Example Co",
      message: "We want to use AI on claims intake.",
    });
  });

  it("allows a missing timing field (no JavaScript)", () => {
    const { elapsedMs: _omit, ...noTiming } = validContact;
    void _omit;
    expect(parseContact(noTiming).ok).toBe(true);
  });

  it("rejects missing and blank required fields", () => {
    const errors = errorsOf(parseContact({ ...validContact, name: "   ", company: undefined, message: "" }));
    expect(errors).toMatchObject({ name: "required", company: "required", message: "required" });
  });

  it("rejects overlong fields", () => {
    const errors = errorsOf(
      parseContact({
        ...validContact,
        name: "a".repeat(limits.name + 1),
        message: "a".repeat(limits.message + 1),
      }),
    );
    expect(errors).toMatchObject({ name: "too_long", message: "too_long" });
  });

  it("rejects a bad email", () => {
    expect(errorsOf(parseContact({ ...validContact, email: "dana@" }))).toMatchObject({ email: "invalid_email" });
  });

  it("rejects CR/LF header injection in name, email and company", () => {
    const errors = errorsOf(
      parseContact({
        ...validContact,
        name: "Dana\r\nBcc: victim@example.com",
        email: "dana@example.com\nBcc: victim@example.com",
        company: "Example\rCo",
      }),
    );
    expect(errors).toMatchObject({ name: "header_injection", email: "header_injection", company: "header_injection" });
  });

  it("allows line breaks in the message", () => {
    expect(parseContact({ ...validContact, message: "Line one\nLine two" }).ok).toBe(true);
  });

  it("treats a filled honeypot as spam", () => {
    expect(parseContact({ ...validContact, website: "https://spam.example" })).toEqual({ ok: false, spam: true });
  });

  it("treats a too-fast or garbage timing value as spam when the fields are valid", () => {
    expect(parseContact({ ...validContact, elapsedMs: "400" })).toEqual({ ok: false, spam: true });
    expect(parseContact({ ...validContact, elapsedMs: "soon" })).toEqual({ ok: false, spam: true });
  });

  it("shows field errors, not spam, for an invalid submit sent too fast", () => {
    const errors = errorsOf(parseContact({ ...validContact, name: "", email: "nope", elapsedMs: "400" }));
    expect(errors).toEqual({ name: "required", email: "invalid_email" });
  });

  it("treats a filled honeypot as spam even when fields are invalid or the submit is fast", () => {
    expect(parseContact({ ...validContact, website: "x", name: "", elapsedMs: "400" })).toEqual({
      ok: false,
      spam: true,
    });
  });
});

describe("application schema", () => {
  it("accepts valid input with a link and no resume", () => {
    const result = parseApplication(validApplication);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.phone).toBeUndefined();
      expect(result.data.resume).toBeUndefined();
    }
  });

  it("accepts a PDF, DOC or DOCX resume and keeps only its metadata", () => {
    for (const file of [
      pdf(),
      pdf("cv.doc", 2048, "application/msword"),
      pdf("cv.docx", 2048, "application/vnd.openxmlformats-officedocument.wordprocessingml.document"),
      pdf("cv.docx", 2048, ""),
    ]) {
      const result = parseApplication({ ...validApplication, link: "", resume: file });
      expect(result.ok).toBe(true);
      if (result.ok) expect(result.data.resume).toEqual({ name: file.name, type: file.type, size: file.size });
    }
  });

  it("treats an empty file input as no resume", () => {
    const empty = new File([], "", { type: "application/octet-stream" });
    expect(errorsOf(parseApplication({ ...validApplication, link: "", resume: empty }))).toMatchObject({
      resume: "resume_or_link",
    });
  });

  it("rejects a wrong file type", () => {
    for (const file of [pdf("resume.exe", 1024, "application/octet-stream"), pdf("resume.pdf", 1024, "image/png")]) {
      expect(errorsOf(parseApplication({ ...validApplication, resume: file }))).toMatchObject({ resume: "file_type" });
    }
  });

  it("rejects a file over 5 MB", () => {
    const big = pdf("resume.pdf", limits.resumeBytes + 1);
    expect(errorsOf(parseApplication({ ...validApplication, resume: big }))).toMatchObject({ resume: "file_size" });
  });

  it("requires a resume or a link", () => {
    expect(errorsOf(parseApplication({ ...validApplication, link: "" }))).toMatchObject({ resume: "resume_or_link" });
  });

  it("rejects a link that is not http(s)", () => {
    expect(errorsOf(parseApplication({ ...validApplication, link: "javascript:alert(1)" }))).toMatchObject({
      link: "invalid_url",
    });
  });

  it("rejects missing fields, bad email and header injection", () => {
    const errors = errorsOf(
      parseApplication({ ...validApplication, name: "", email: "sam@example.com\r\nCc: x@example.com", message: "" }),
    );
    expect(errors).toMatchObject({ name: "required", email: "header_injection", message: "required" });
  });

  it("treats a filled honeypot or too-fast submit as spam", () => {
    expect(parseApplication({ ...validApplication, website: "x" })).toEqual({ ok: false, spam: true });
    expect(parseApplication({ ...validApplication, elapsedMs: "100" })).toEqual({ ok: false, spam: true });
  });

  it("shows field errors for an invalid submit sent too fast, but spam for a filled honeypot", () => {
    expect(errorsOf(parseApplication({ ...validApplication, message: "", elapsedMs: "100" }))).toEqual({
      message: "required",
    });
    expect(parseApplication({ ...validApplication, message: "", website: "x", elapsedMs: "100" })).toEqual({
      ok: false,
      spam: true,
    });
  });
});

describe("delivery and actions", () => {
  it("delivery reports not_configured until a route is wired", async () => {
    await expect(
      deliverSubmission("contact", { topic: "other", name: "a", email: "a@b.co", company: "c", phone: undefined, message: "m" }),
    ).resolves.toEqual({ ok: false, reason: "not_configured" });
  });

  it("contact action returns not_configured, never success, for valid input", async () => {
    const state = await submitContact(initialFormState(), toFormData(validContact));
    expect(state.status).toBe("not_configured");
    expect(state.values.name).toBe(validContact.name);
  });

  it("contact action returns field messages from content for invalid input", async () => {
    const state = await submitContact(initialFormState(), toFormData({ ...validContact, name: "", email: "nope" }));
    expect(state.status).toBe("invalid");
    expect(state.errors.name).toBe(contact.form.fields.name.error);
    expect(state.errors.email).toBe(contact.form.fields.email.errors.invalid_email);
  });

  it("contact action returns field errors for an empty submit sent too fast", async () => {
    const state = await submitContact(
      initialFormState(),
      toFormData({ ...validContact, name: "", message: "", elapsedMs: "500" }),
    );
    expect(state.status).toBe("invalid");
    expect(state.errors.name).toBe(contact.form.fields.name.error);
  });

  it("contact action does not reveal field errors to a bot", async () => {
    const state = await submitContact(initialFormState(), toFormData({ ...validContact, website: "x", name: "" }));
    expect(state).toMatchObject({ status: "error", errors: {} });
  });

  it("application action returns not_configured, never success, for valid input", async () => {
    const state = await submitApplication(
      initialFormState(),
      toFormData({ ...validApplication, link: "", resume: pdf() }),
    );
    expect(state.status).toBe("not_configured");
    expect(state.values).not.toHaveProperty("resume");
  });

  it("application action returns field messages from content for invalid input", async () => {
    const state = await submitApplication(initialFormState(), toFormData({ ...validApplication, message: "" }));
    expect(state.status).toBe("invalid");
    expect(state.errors.message).toBe(careers.apply.fields.message.error);
  });
});
