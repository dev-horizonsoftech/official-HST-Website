import { contact } from "@/content/contact";
import { confirmed, resolveText, shown } from "@/lib/content";
import { fieldCopy, formChrome, formOutcome } from "@/lib/forms/copy";
import { buildMetadata } from "@/lib/metadata";
import { ContactForm, type ContactTopicCopy } from "@/components/forms/ContactForm";
import { Cells, NightBlocks, PageHero, RowList, type RowItem } from "@/components/home/night";
import { ArrowLink } from "@/components/ui/arrow-link";
import { FormSplit } from "@/components/sections";

export const metadata = buildMetadata(contact.meta);

const { form, offices, shortcuts, fraud } = contact;

/*
 * Topic options: strict on purpose. A gated topic (supplier, C18) stays out of
 * the select even in review mode, because an option cannot carry the review
 * tag and the server rejects the value until formOptions lists it.
 */
const topicCopy: ContactTopicCopy = {
  options: shown(form.topics).map(({ value, label }) => ({ value, label })),
  placeholder: form.placeholder,
  companyRequiredFor: form.companyRequiredFor,
  notes: form.topicNotes,
  messageHelp: { verification: form.verificationHelp },
};

/* Strict gate (HS-089): the reply promise and every office row show only once confirmed. */
const lead = resolveText([contact.lead, ...contact.replyLine]);
const officeRows: RowItem[] = offices.items.flatMap((item) => {
  const value = confirmed(item.value);
  if (!value) return [];
  const href = confirmed(item.href);
  return [{ kind: item.label, title: value, href: href ?? undefined }];
});

function Form() {
  return (
    <ContactForm
      fields={fieldCopy(form.fields)}
      topics={topicCopy}
      outcome={formOutcome(form)}
      chrome={formChrome()}
    />
  );
}

/** pages.md section 2: night hero, then Cells (`.shortcuts`), FormSplit (`.form`), RowList (`.offices`). */
export default function ContactPage() {
  return (
    <NightBlocks>
      <PageHero id="contact-title" label={contact.eyebrow} title={contact.h1} lead={lead} />

      <Cells
        tone="day"
        columns={4}
        head={{ id: `${shortcuts.id}-title`, label: shortcuts.label, title: shortcuts.heading }}
        cells={shortcuts.items.map((item) => ({ title: item.title, body: item.body, links: [item.link] }))}
      />

      <FormSplit
        id={`${form.id}-title`}
        anchor={form.id}
        label={contact.eyebrow}
        title={form.heading}
        aside={
          <p className="flex flex-col items-start gap-1 text-base/[1.7] font-light">
            {fraud.text}
            <ArrowLink href={fraud.link.href}>{fraud.link.label}</ArrowLink>
          </p>
        }
      >
        {/* One form; the `?topic=` prefill is read on the client (useQueryParam). */}
        <Form />
      </FormSplit>

      <RowList
        tone="night"
        head={{ id: `${offices.id}-title`, label: contact.eyebrow, title: offices.heading }}
        rows={officeRows}
        empty={offices.fallback}
      />
    </NightBlocks>
  );
}
