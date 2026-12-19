import { fraudAlert } from "@/content/fraud";
import { isShown, resolveText, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Cells, CloseBand, NightBlocks, PageHero, RowList, type CellItem, type RowItem } from "@/components/home/night";

export const metadata = buildMetadata(fraudAlert.meta);

/** What Horizon will never do (C7) and what it may ask after an offer (C7): each cell only once confirmed. */
function promiseCells(): CellItem[] {
  const { never, mayAsk } = fraudAlert;
  const neverItems = shown(never.items).map((item) => resolveText(item.text)).filter(Boolean);
  return [
    ...(neverItems.length > 0
      ? [{ label: never.label, title: never.heading, body: `${never.intro} ${neverItems.join(" ")}` }]
      : []),
    ...(isShown(mayAsk) ? [{ label: mayAsk.label, title: mayAsk.heading, body: mayAsk.body }] : []),
  ];
}

/** Tell Horizon, the two .gov reporting sites, then the bank. */
function reportRows(): RowItem[] {
  const { report } = fraudAlert;
  return [
    {
      title: report.contactLink.label,
      kind: report.kinds.horizon,
      description: resolveText(report.body),
      href: report.contactLink.href,
    },
    ...report.authorityLinks.map((link) => ({
      title: link.label,
      kind: report.kinds.authority,
      description: link.description,
      href: link.href,
    })),
    { title: report.bank.title, kind: report.kinds.bank, description: report.bank.description },
  ];
}

/** How we contact you: the domain sentence or its fallback, then the C7 practices once confirmed. */
function contactBlurb(): string {
  const { contact } = fraudAlert;
  const practices = shown(contact.practices).map((item) => resolveText(item.text));
  return [resolveText(contact.body), ...practices].filter(Boolean).join(" ");
}

/**
 * /fraud-alert (prd-compliance.md; v3 per docs/design/v3/pages.md): the night PageHero, the
 * signs as rows, the C7 promises as cells (absent until confirmed), how to check a message, how
 * to report it, and the close band on how we contact you. Gated text is absent (strict gate).
 */
export default function FraudAlertPage() {
  const { signs, promises, check, report, contact } = fraudAlert;

  return (
    <>
      <PageHero
        id="fraud-alert-title"
        label={fraudAlert.eyebrow}
        title={fraudAlert.h1}
        lead={`${fraudAlert.lead} ${fraudAlert.leadLine}`}
      />
      <NightBlocks>
        <RowList
          head={{ id: `${signs.id}-heading`, label: signs.label, title: signs.heading, blurb: signs.intro }}
          rows={signs.items.map((item) => ({ title: item }))}
        />
        <Cells
          tone="night"
          columns={2}
          head={{ id: `${promises.id}-heading`, label: promises.label, title: promises.heading }}
          cells={promiseCells()}
        />
        <RowList
          head={{ id: `${check.id}-heading`, label: check.label, title: check.heading }}
          rows={check.steps.map((step) => ({ title: resolveText(step) })).filter((row) => row.title.length > 0)}
        />
        <RowList
          head={{ id: `${report.id}-heading`, label: report.label, title: report.heading }}
          rows={reportRows()}
        />
        <CloseBand
          head={{ id: `${contact.id}-heading`, label: contact.label, title: contact.heading, blurb: contactBlurb() }}
          doors={[contact.contactLink]}
        />
      </NightBlocks>
    </>
  );
}
