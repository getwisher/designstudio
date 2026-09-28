import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import type { ContactSection } from "@/content/site";
import { actions, business } from "@/content/site";
import { telLink } from "@/lib/links";
import { AskButton } from "@/components/ui/AskButton";
import { Split } from "@/components/ui/Split";

/**
 * Контактный блок на тёмном фоне. Без формы: сайт не собирает данные,
 * связь идёт напрямую по телефону или в сообщения сообщества VK.
 */
export function Contact({ section }: { section: ContactSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="on-dark section-y bg-dark text-on-dark">
      <div className="wrap grid-12 gap-y-14">
        <div className="col-span-full lg:col-span-7">
          <Split id={`${section.id}-title`} text={section.title} className="text-display font-medium" />
          <p data-reveal className="mt-6 max-w-[48ch] text-lead text-on-dark-muted">{section.text}</p>
          <a
            href={telLink}
            className="mt-10 inline-block text-title font-medium underline decoration-on-dark-muted decoration-1 underline-offset-[10px] transition-colors hover:decoration-on-dark"
          >
            {business.phoneDisplay}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={telLink} className="btn btn-on-dark">
              <Phone aria-hidden className="size-4" strokeWidth={1.5} />
              {actions.call}
            </a>
            <a href={business.vkMessage} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
              <MessageCircle aria-hidden className="size-4" strokeWidth={1.5} />
              {actions.write}
            </a>
          </div>
          <AskButton className="mt-6 text-on-dark-muted hover:text-on-dark" />
        </div>

        <div data-reveal className="col-span-full grid content-start gap-10 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
          {business.offices.map((o) => (
            <address key={o.city} className="border-t border-on-dark-muted/40 pt-5 not-italic">
              <p className="text-heading font-medium">{o.city}</p>
              <p className="mt-1 text-on-dark-muted">{o.address}</p>
              <a href={o.map} target="_blank" rel="noopener noreferrer" className="link mt-4 text-small">
                Маршрут на Яндекс Картах
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </a>
            </address>
          ))}
          <p className="text-small text-on-dark-muted">{section.hoursNote}</p>
        </div>
      </div>
    </section>
  );
}
