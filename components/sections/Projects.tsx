"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectsSection } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { Rule, Split } from "@/components/ui/Split";
import { Lightbox, type LightboxView } from "@/components/ui/Lightbox";

/**
 * Портфолио как редакционный разворот: у каждого проекта номер, крупная обложка на всю ширину
 * контейнера (раскрывается шторой, лёгкий параллакс внутри кадра), ниже текст и лента кадров.
 * Любой кадр открывает полноэкранную галерею, кадр «вырастает» из карточки (FLIP).
 * Проекты без фото — архивный указатель в две колонки: реализованные объекты и дизайн-проекты.
 */

const pad = (n: number) => String(n).padStart(2, "0");
const imgOf = (e: MouseEvent<HTMLElement>) => e.currentTarget.querySelector("img");

export function Projects({ section }: { section: ProjectsSection }) {
  const [view, setView] = useState<LightboxView | null>(null);
  const frames = section.projects.reduce((n, p) => n + p.photos.length, 0);

  // Архив: сначала реализованные объекты, потом дизайн-проекты; номера продолжают 01–03
  const isDone = (status: string) => /реализ/i.test(status);
  const ordered = [...section.more.filter((m) => isDone(m.status)), ...section.more.filter((m) => !isDone(m.status))].map((m, k) => ({
    ...m,
    no: section.projects.length + k + 1,
  }));
  const groups = [
    { title: "Реализованные объекты", items: ordered.filter((m) => isDone(m.status)) },
    { title: "Дизайн-проекты", items: ordered.filter((m) => !isDone(m.status)) },
  ].filter((g) => g.items.length);

  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="section-y">
      <div className="wrap">
        <div className="grid-12 items-end gap-y-6">
          <Split id={`${section.id}-title`} text={section.title} className="col-span-full text-display font-medium lg:col-span-7" />
          <div data-reveal className="col-span-full lg:col-span-4 lg:col-start-9">
            <p className="text-lead text-ink-muted">{section.lead}</p>
            <p className="mt-3 text-small text-ink-muted tabular-nums">
              {section.projects.length} проекта · {frames} кадров
            </p>
          </div>
        </div>

        {section.projects.map((p, i) => {
          const meta = [
            { k: "Объект", v: p.kind },
            { k: "Дизайнер", v: p.designer },
            { k: "Статус", v: p.status },
          ].filter((m) => m.v);
          const coverIndex = Math.max(0, p.photos.findIndex((ph) => ph.src === p.cover.src));
          return (
            <article key={p.title} aria-labelledby={`${section.id}-p${i}`} className="mt-20 md:mt-28">
              <Rule />
              <header className="grid-12 gap-y-4 pt-5 pb-8 md:pb-10">
                <span aria-hidden className="col-span-1 pt-2 text-small font-medium text-ink-muted tabular-nums">
                  {pad(i + 1)}
                </span>
                <Split as="h3" id={`${section.id}-p${i}`} text={p.title} className="col-span-3 text-title font-medium md:col-span-7 lg:col-span-6" />
                <dl className="col-span-full grid grid-cols-3 gap-4 text-small md:col-span-7 md:col-start-2 lg:col-span-5 lg:col-start-8">
                  {meta.map((m) => (
                    <div key={m.k}>
                      <dt className="text-ink-muted">{m.k}</dt>
                      <dd className="mt-1 font-medium">{m.v}</dd>
                    </div>
                  ))}
                </dl>
              </header>

              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(e) => setView({ project: p, index: coverIndex, from: imgOf(e) })}
                className="group block w-full cursor-zoom-in text-left"
              >
                <span className="sr-only">Открыть галерею проекта «{p.title}»</span>
                <Photo
                  photo={p.cover}
                  sizes="(min-width: 1400px) 1320px, 100vw"
                  reveal
                  parallax
                  className="aspect-[4/3] md:aspect-[16/9]"
                  imgClassName="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.025]"
                />
              </button>

              <div className="grid-12 mt-6 gap-y-6 md:mt-8">
                <div data-reveal className="col-span-full md:col-span-4">
                  <p className="max-w-[46ch]">{p.text}</p>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setView({ project: p, index: 0, from: null })}
                    className="link mt-4"
                  >
                    Все кадры проекта, {p.photos.length}
                    <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
                  </button>
                </div>
                <ul
                  aria-label={`Кадры проекта «${p.title}»`}
                  className="col-span-full -mx-[var(--gutter)] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] md:col-span-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:col-span-7 lg:col-start-6 lg:grid-cols-6"
                >
                  {p.photos.map((ph, k) => (
                    <li key={ph.src} className="w-[38%] shrink-0 snap-start md:w-auto">
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={(e) => setView({ project: p, index: k, from: imgOf(e) })}
                        className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-surface"
                      >
                        <Image
                          src={ph.src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 110px, (min-width: 768px) 12vw, 38vw"
                          className="object-cover transition-[transform,opacity] duration-500 ease-[var(--ease-soft)] group-hover:scale-[1.05] [@media(hover:hover)]:opacity-80 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100"
                        />
                        <span className="sr-only">
                          Кадр {k + 1}: {ph.alt}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}

        {groups.length ? (
          <div className="mt-24 md:mt-36">
            <Split as="h3" text={section.moreTitle} className="text-title font-medium" />
            <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {groups.map((g) => (
                <div key={g.title} data-line-group>
                  <p className="pb-4 text-small font-medium text-ink-muted">{g.title}</p>
                  <Rule />
                  <ul>
                    {g.items.map((m) => (
                        <li key={m.title}>
                          <a
                            href={section.moreLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-3 py-5"
                          >
                            <span className="pt-1 text-small text-ink-muted tabular-nums">{pad(m.no)}</span>
                            <span className="transition-transform duration-300 ease-[var(--ease-soft)] [@media(hover:hover)]:group-hover:translate-x-2">
                              <span className="block text-[1.1875rem] leading-snug font-medium">{m.title}</span>
                              <span className="mt-1 block text-small text-ink-muted">{[m.kind, m.designer].filter(Boolean).join(" · ")}</span>
                            </span>
                            <ArrowUpRight
                              aria-hidden
                              className="mt-1 size-5 text-ink-muted transition-[opacity,transform] duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100"
                              strokeWidth={1.5}
                            />
                            <span className="sr-only">(публикация во ВКонтакте)</span>
                          </a>
                          <Rule className="bg-line" />
                        </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a href={section.moreLink} target="_blank" rel="noopener noreferrer" className="link mt-10">
              Все публикации о проектах во ВКонтакте
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
            </a>
          </div>
        ) : null}
      </div>

      <Lightbox view={view} onIndex={(index) => setView((v) => (v ? { ...v, index, from: null } : v))} onClose={() => setView(null)} />
    </section>
  );
}
