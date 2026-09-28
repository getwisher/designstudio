"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Движение сайта в одном месте (спокойная архитектурная подача, без «цирка»):
 * - [data-split="scroll"] — заголовок поднимается построчно из-под маски;
 * - [data-clip] — кадр раскрывается сверху вниз, как штора; img[data-zoom] выдыхает 1.12 → 1;
 * - [data-parallax] — лёгкий сдвиг внутри кадра yPercent -6 → 6 (не параллакс страницы);
 * - [data-line] — тонкая линия прорисовывается по ширине; соседние линии в группе идут друг за другом;
 * - [data-count] — число досчитывает до значения (скидки).
 * Всё только transform / opacity / clip-path, once или scrub. Без JS и при reduced-motion всё видно сразу.
 * Порядок секций меняет редактор: при перестановке блоков в <main> настройка пересобирается.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ease = "expo.out";
    let ctx: gsap.Context | null = null;
    let alive = true;

    const setup = () => {
      if (!alive) return;
      ctx?.revert();
      ctx = gsap.context(() => {
        // play once, без обратного хода (once: true в GSAP убивает триггер прямо в init, если он уже пройден)
        const once = (el: Element, start = "top 88%") => ({ trigger: el, start, toggleActions: "play none none none" });

        gsap.utils.toArray<HTMLElement>('[data-split="scroll"]').forEach((el) => {
          const inner = [...el.querySelectorAll<HTMLElement>(".sl-i")];
          if (!inner.length) return;
          const tops = [...new Set(inner.map((s) => Math.round(s.parentElement!.offsetTop)))];
          gsap.fromTo(
            inner,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 1,
              ease,
              delay: (i) => tops.indexOf(Math.round(inner[i].parentElement!.offsetTop)) * 0.09,
              scrollTrigger: once(el),
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          const img = el.querySelector("[data-zoom]");
          const tl = gsap.timeline({ scrollTrigger: once(el, "top 90%") });
          tl.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power4.inOut" });
          if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.8, ease }, 0);
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            { yPercent: 6, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        // линии: внутри одного родителя-группы [data-line-group] рисуются по очереди
        const lines = gsap.utils.toArray<HTMLElement>("[data-line]");
        lines.forEach((el) => {
          const group = el.closest("[data-line-group]");
          const index = group ? [...group.querySelectorAll("[data-line]")].indexOf(el) : 0;
          gsap.fromTo(
            el,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.1, ease, delay: index * 0.14, scrollTrigger: once(group ?? el, "top 92%") },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const to = Number(el.dataset.count);
          if (!Number.isFinite(to)) return;
          const suffix = el.dataset.suffix ?? "";
          const width = Number(el.dataset.pad ?? 0);
          // пишем в тот же текстовый узел, которым владеет React, чтобы не ломать его обновления
          const node = el.firstChild;
          if (!node || node.nodeType !== Node.TEXT_NODE || el.childNodes.length !== 1) return;
          const fmt = (x: number) => String(Math.round(x)).padStart(width, "0") + suffix;
          const v = { n: 0 };
          node.nodeValue = fmt(0);
          gsap.to(v, {
            n: to,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: once(el),
            onUpdate: () => {
              node.nodeValue = fmt(v.n);
            },
            onComplete: () => {
              node.nodeValue = fmt(to);
            },
          });
        });
      });
      ScrollTrigger.refresh();
    };

    // после загрузки шрифта строки заголовков могут переноситься иначе
    if (document.fonts) void document.fonts.ready.then(setup);
    else setup();

    // Пересобрать только если изменился состав или порядок секций (редактор /edit).
    // Сравниваем по id: pin-spacer ScrollTrigger тоже меняет детей <main>, на него не реагируем, иначе будет цикл.
    const main = document.querySelector("main");
    const order = () => [...(main?.querySelectorAll("section[id]") ?? [])].map((s) => s.id).join(",");
    let last = order();
    let t: ReturnType<typeof setTimeout>;
    const mo = new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => {
        const now = order();
        if (now === last) return;
        last = now;
        setup();
      }, 200);
    });
    if (main) mo.observe(main, { childList: true });

    return () => {
      alive = false;
      mo.disconnect();
      clearTimeout(t);
      ctx?.revert();
    };
  }, []);

  return null;
}
