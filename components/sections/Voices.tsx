import type { VoicesSection } from "@/content/site";
import { Rule } from "@/components/ui/Split";

/** Отклики из комментариев VK: дословно, без должностей и фото, как они и были оставлены. */
export function Voices({ section }: { section: VoicesSection }) {
  const [first, ...rest] = section.voices;
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="section-y bg-surface">
      <div className="wrap grid-12 gap-y-10">
        <div data-reveal className="col-span-full lg:col-span-3">
          <h2 id={`${section.id}-title`} className="text-heading font-medium">
            {section.title}
          </h2>
          <p className="mt-2 text-small text-ink-muted">{section.note}</p>
        </div>
        <div className="col-span-full lg:col-span-8 lg:col-start-5">
          {first ? (
            <figure data-reveal>
              <blockquote className="max-w-[24ch] text-title font-medium">«{first.text}»</blockquote>
              <figcaption className="mt-5 text-ink-muted">{first.author}</figcaption>
            </figure>
          ) : null}
          {rest.length ? (
            <div className="mt-14 grid gap-10 md:grid-cols-2 lg:mt-20">
              {rest.map((v) => (
                <figure key={v.author + v.text} data-reveal>
                  <Rule />
                  <blockquote className="mt-5 text-lead">«{v.text}»</blockquote>
                  <figcaption className="mt-4 text-small text-ink-muted">{v.author}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
