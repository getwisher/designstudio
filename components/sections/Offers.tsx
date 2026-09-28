import type { OffersSection } from "@/content/site";
import { Rule, Split } from "@/components/ui/Split";

/** «15%» → досчитывание 0 → 15 при появлении (Motion.tsx). Нечисловые значения показываются как есть. */
function countProps(value: string) {
  const m = value.match(/^(\d+)(\D*)$/);
  return m ? { "data-count": m[1], "data-suffix": m[2] } : {};
}

/** Текущие предложения с явным сроком действия, чтобы не «протухли» молча. */
export function Offers({ section }: { section: OffersSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="section-y">
      <div className="wrap grid-12 gap-y-10">
        <div className="col-span-full lg:col-span-4">
          <Split id={`${section.id}-title`} text={section.title} className="text-title font-medium" />
          <p className="mt-5 inline-block rounded-[var(--radius-ui)] border border-control px-3 py-1.5 text-small font-medium">
            Действуют {section.until}
          </p>
          <p className="mt-6 max-w-[40ch] text-small text-ink-muted">{section.note}</p>
        </div>
        <ul data-line-group className="col-span-full grid grid-cols-2 lg:col-span-7 lg:col-start-6">
          {section.offers.map((o) => (
            <li key={o.title} className="flex flex-col gap-1 pb-7 odd:pr-4 even:pl-4 sm:odd:pr-8 sm:even:pl-8">
              <Rule />
              <span className="mt-7 text-display font-medium tabular-nums">
                <span className="sr-only">Скидка {o.value}</span>
                <span aria-hidden {...countProps(o.value)}>
                  {o.value}
                </span>
              </span>
              <span className="mt-3 font-semibold">{o.title}</span>
              <span className="text-small text-ink-muted">{o.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
