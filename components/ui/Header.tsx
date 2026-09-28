"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { actions, business, type NavItem } from "@/content/site";
import { telLink } from "@/lib/links";
import { CHAT_OPEN_EVENT } from "@/lib/assistant/shared";

/**
 * Шапка: светлый фон и тонкий разделитель (DESIGN-SYSTEM §8 Header).
 * Прячется при прокрутке вниз и возвращается при прокрутке вверх, чтобы не отнимать высоту у фото.
 * Мобила: логотип + кнопка меню; меню — диалог с удержанием фокуса и Escape.
 */
export function Header({ nav, contactHref, withAssistant }: { nav: NavItem[]; contactHref: string; withAssistant: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y < 120) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => toggle.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  function onPanelKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") return close();
    if (e.key !== "Tab" || !panel.current) return;
    const items = [...panel.current.querySelectorAll<HTMLElement>("a[href], button")];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 h-[var(--header-h)] border-b border-line bg-canvas transition-transform duration-300 ease-[var(--ease-soft)] data-[hidden=true]:-translate-y-full"
        data-hidden={hidden && !open}
      >
        <div className="wrap flex h-full items-center justify-between gap-6">
          <a href="#top" className="flex items-baseline gap-3" aria-label={`${business.name}, ${business.descriptor.toLowerCase()}: в начало страницы`}>
            {/* Временная текстовая надпись: файла логотипа пока нет */}
            <span className="text-[1.25rem] font-semibold tracking-[0.14em]">{business.name}</span>
            <span className="hidden text-small text-ink-muted sm:inline">{business.descriptor.toLowerCase()}</span>
          </a>

          <nav aria-label="Основное меню" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="py-2 text-[0.9375rem] font-medium underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-current"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={contactHref} className="btn btn-primary hidden min-h-11 px-5 text-[0.9375rem] md:inline-flex">
              {actions.discuss}
            </a>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-mr-2.5 inline-flex size-11 items-center justify-center lg:hidden"
            >
              <Menu aria-hidden className="size-6" strokeWidth={1.5} />
              <span className="sr-only">Открыть меню</span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
          onKeyDown={onPanelKey}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-canvas lg:hidden"
        >
          <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line">
            <span className="text-[1.25rem] font-semibold tracking-[0.14em]">{business.name}</span>
            <button type="button" onClick={close} className="-mr-2.5 inline-flex size-11 items-center justify-center">
              <X aria-hidden className="size-6" strokeWidth={1.5} />
              <span className="sr-only">Закрыть меню</span>
            </button>
          </div>
          <nav aria-label="Меню" className="wrap flex-1 py-8">
            <ul className="border-t border-line">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <a href={item.href} onClick={() => setOpen(false)} className="flex min-h-16 items-center text-heading font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="wrap flex flex-col gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <a href={contactHref} onClick={() => setOpen(false)} className="btn btn-primary w-full">
              {actions.discuss}
            </a>
            <a href={telLink} className="btn btn-secondary w-full">
              <Phone aria-hidden className="size-4" strokeWidth={1.5} />
              {business.phoneDisplay}
            </a>
            {withAssistant ? (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new Event(CHAT_OPEN_EVENT));
                }}
                className="btn w-full text-ink-muted underline underline-offset-4"
              >
                {actions.ask}
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
