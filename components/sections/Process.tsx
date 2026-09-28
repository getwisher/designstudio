import type { CSSProperties } from "react";
import type { ProcessSection } from "@/content/site";
import { Rule, Split } from "@/components/ui/Split";

/** Этапы сотрудничества: 01–05, на desktop в одну строку, на mobile столбиком. */
export function Process({ section }: { section: ProcessSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="section-y bg-surface">
      <div className="wrap">
        <Split id={`${section.id}-title`} text={section.title} className="max-w-[20ch] text-title font-medium" />
        <ol data-line-group className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-5">
          {section.steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--d": `${i * 140}ms` } as CSSProperties}>
              <Rule className="bg-accent" />
              <span aria-hidden data-count={i + 1} data-pad="2" className="mt-5 block text-title font-medium text-accent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[1.1875rem] leading-snug font-semibold">{s.title}</h3>
              <p className="mt-2 text-small text-ink-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
