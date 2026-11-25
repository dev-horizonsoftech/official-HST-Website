import { Reveal } from "@/components/motion/Reveal";

type CapabilityListProps = {
  items: readonly string[];
};

/** Plain list in two columns from md, each row ruled with a short signal dash. */
export function CapabilityList({ items }: CapabilityListProps) {
  if (items.length === 0) return null;

  return (
    <Reveal as="ul" stagger className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8" itemClassName="border-t border-border">
      {items.map((item) => (
        <div key={item} className="flex gap-4 py-4 text-body">
          <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-signal" />
          <span>{item}</span>
        </div>
      ))}
    </Reveal>
  );
}
