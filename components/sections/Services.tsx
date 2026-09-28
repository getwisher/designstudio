import type { ServicesSection } from "@/content/site";
import { Rule, Split } from "@/components/ui/Split";

/** Направления работы: крупные горизонтальные строки с номером, разделённые тонкими линиями. */
export function Services({ section }: { section: ServicesSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="section-y">
      <div className="wrap">
        <Split id={`${section.id}-title`} text={section.title} className="text-title font-medium" />
        <Rule className="mt-12 bg-control md:mt-16" />
        <ol>
          {section.directions.map((d, i) => (
            <li key={d.title} data-reveal className="group grid-12 relative gap-y-4 py-8 md:py-10">
              <span aria-hidden className="col-span-full text-small font-medium text-ink-muted tabular-nums md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="col-span-full md:col-span-7 lg:col-span-4">
                <h3 className="text-heading font-medium transition-transform duration-300 ease-[var(--ease-soft)] [@media(hover:hover)]:group-hover:translate-x-2">{d.title}</h3>
                <p className="mt-2 text-small text-ink-muted">{d.intent}</p>
              </div>
              <p className="col-span-full max-w-[52ch] md:col-span-7 md:col-start-2 lg:col-span-4 lg:col-start-6">{d.text}</p>
              <ul className="col-span-full flex flex-col gap-1.5 text-small text-ink-muted md:col-span-7 md:col-start-2 lg:col-span-3 lg:col-start-10">
                {d.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <span className="absolute inset-x-0 bottom-0">
                <Rule className="bg-line" />
              </span>
            </li>
          ))}
        </ol>
        <p data-reveal className="mt-8 text-ink-muted">
          {section.note}
        </p>
      </div>
    </section>
  );
}
