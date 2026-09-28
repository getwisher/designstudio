import type { StudioSection } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { Rule, Split } from "@/components/ui/Split";

/** О мастерской и подходе: вертикальный кадр слева, текст и факты справа. */
export function Studio({ section }: { section: StudioSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="section-y">
      <div className="wrap grid-12 gap-y-12">
        <div className="col-span-full md:col-span-5 lg:col-span-4">
          <Photo
            reveal
            parallax
            photo={section.photo}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 60vw, 100vw"
            className="aspect-[3/4] max-md:max-w-md"
          />
        </div>
        <div className="col-span-full md:col-span-8 lg:col-span-7 lg:col-start-6">
          <Split id={`${section.id}-title`} text={section.title} className="text-title font-medium" />
          <p data-reveal className="mt-6 max-w-[56ch] text-lead">
            {section.text}
          </p>

          <dl data-line-group className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-3">
            {section.facts.map((f) => (
              <div key={f.title}>
                <Rule />
                <dt className="mt-4 font-semibold">{f.title}</dt>
                <dd className="mt-2 text-small text-ink-muted">{f.text}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal className="mt-16">
            <h3 className="text-heading font-medium">{section.teamTitle}</h3>
            <ul data-line-group className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {section.team.map((name) => (
                <li key={name} className="flex flex-col">
                  <span className="pt-3 font-medium">{name}</span>
                  <span className="pb-3 text-small text-ink-muted">{section.teamRole}</span>
                  <Rule className="bg-line" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
