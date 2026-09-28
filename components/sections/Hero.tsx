import type { HeroSection } from "@/content/site";
import { actions } from "@/content/site";
import { HeroImage } from "@/components/ui/HeroImage";
import { Split } from "@/components/ui/Split";

export function Hero({ section }: { section: HeroSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="pt-[var(--header-h)]">
      <div className="wrap grid-12 gap-y-8 pt-10 pb-10 md:pt-14 lg:pt-16 lg:pb-14">
        <p className="eyebrow anim-fade col-span-full text-ink-muted">{section.eyebrow}</p>
        <Split as="h1" mode="load" id={`${section.id}-title`} text={section.title} className="col-span-full text-display font-medium lg:col-span-8" />
        <div className="anim-fade col-span-full flex flex-col gap-8 self-end [--d:420ms] md:col-span-6 lg:col-span-4">
          <p className="max-w-[34ch] text-lead text-ink-muted">{section.lead}</p>
          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <a href="#kontakty" className="btn btn-primary">
              {actions.discuss}
            </a>
            <a href="#proekty" className="btn btn-secondary">
              {actions.projects}
            </a>
          </div>
        </div>
      </div>
      <figure>
        <HeroImage photo={section.photo} />
        {section.photo.caption ? (
          <figcaption className="wrap pt-4 text-small text-ink-muted">{section.photo.caption}</figcaption>
        ) : null}
      </figure>
    </section>
  );
}
