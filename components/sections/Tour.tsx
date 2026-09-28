"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TourSection } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { Split } from "@/components/ui/Split";

/**
 * Одна квартира комната за комнатой — горизонтальная лента кадров.
 * Desktop (≥1024px, без reduced-motion): секция закрепляется, вертикальная прокрутка ведёт ленту
 * вбок (pin + scrub), счётчик и линия прогресса показывают комнату.
 * Телефон, планшет, reduced-motion и без JS: обычная горизонтальная лента со snap, листается пальцем.
 */
const pad = (n: number) => String(n).padStart(2, "0");

export function Tour({ section }: { section: TourSection }) {
  const [current, setCurrent] = useState(0);
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const n = section.rooms.length;

  // Текущая комната: какая панель больше всего в кадре (работает и при pin, и при свайпе)
  useEffect(() => {
    const items = track.current ? [...track.current.querySelectorAll("[data-index]")] : [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.index));
      },
      { threshold: 0.6 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [n]);

  // Pin + горизонтальная прокрутка на desktop
  useEffect(() => {
    const wrap = root.current;
    const list = track.current;
    if (!wrap || !list) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, list.scrollWidth - list.clientWidth);
      gsap.set(list, { overflow: "visible" });
      gsap.to(list, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      });
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [n]);

  return (
    <section
      ref={root}
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="overflow-hidden bg-surface py-16 md:py-24 lg:flex lg:min-h-dvh lg:flex-col lg:justify-center lg:py-12"
    >
      <div className="wrap grid-12 items-end gap-y-6">
        <div className="col-span-full lg:col-span-7">
          <p className="text-small text-ink-muted">{section.meta}</p>
          <Split id={`${section.id}-title`} text={section.title} className="mt-3 text-title font-medium" />
          <p className="mt-4 max-w-[52ch] text-ink-muted">{section.lead}</p>
        </div>
        <div className="col-span-full flex items-end justify-between gap-6 lg:col-span-4 lg:col-start-9 lg:flex-col lg:items-end">
          <p className="text-small tabular-nums text-ink-muted" aria-live="polite">
            <span className="text-title font-medium text-ink">{pad(current + 1)}</span> / {pad(n)}
            <span className="sr-only">: {section.rooms[current]?.name}</span>
          </p>
          <span aria-hidden className="block h-px w-40 bg-line lg:w-64">
            <span
              className="block h-px w-full origin-left bg-accent transition-transform duration-500 ease-[var(--ease-soft)]"
              style={{ transform: `scaleX(${(current + 1) / n})` }}
            />
          </span>
        </div>
      </div>

      <ol
        ref={track}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] md:gap-6 lg:mt-12 lg:gap-8 lg:px-[max(var(--gutter),calc((100vw-1320px)/2))]"
      >
        {section.rooms.map((r, i) => (
          <li
            key={r.name}
            data-index={i}
            className="w-[82vw] shrink-0 snap-start sm:w-[62vw] lg:w-[min(48vw,calc((100dvh-24rem)*4/3))]"
          >
            <Photo photo={r.photo} sizes="(min-width: 1024px) 48vw, 82vw" className="aspect-[4/3]" />
            <div className="mt-4 grid grid-cols-[2.5rem_1fr] gap-x-3">
              <span className="pt-1 text-small text-ink-muted tabular-nums">{pad(i + 1)}</span>
              <div>
                <h3 className="text-heading font-medium">{r.name}</h3>
                <p className="mt-1 max-w-[46ch] text-small text-ink-muted">{r.text}</p>
              </div>
            </div>
          </li>
        ))}
        {/* поле справа, чтобы последняя комната доезжала до края контейнера */}
        <li aria-hidden className="w-px shrink-0 lg:w-[max(0px,calc((100vw-1320px)/2-var(--gutter)))]" />
      </ol>
    </section>
  );
}
