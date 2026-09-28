"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Project } from "@/content/site";

/**
 * Полноэкранная галерея проекта в нативном <dialog> (фокус, Escape, возврат фокуса — браузер).
 * Открытие: кадр «вырастает» из карточки, по которой нажали (FLIP: призрак-копия летит из
 * прямоугольника карточки в итоговый прямоугольник кадра). Листание: стрелки, клавиши ← →, свайп.
 * При prefers-reduced-motion кадр просто появляется.
 */

export type LightboxView = { project: Project; index: number; from: HTMLImageElement | null };

const pad = (n: number) => String(n).padStart(2, "0");

export function Lightbox({ view, onIndex, onClose }: { view: LightboxView | null; onIndex: (i: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const chrome = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const opened = useRef(false);

  const total = view?.project.photos.length ?? 0;
  const go = useCallback((d: number) => view && onIndex((view.index + d + total) % total), [view, total, onIndex]);

  // Открытие + FLIP из карточки
  useLayoutEffect(() => {
    const dlg = dialog.current;
    if (!view || !dlg || opened.current) return;
    opened.current = true;
    dlg.showModal();
    window.__lenis?.stop();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const src = view.from;
    if (reduce || !src || !src.naturalWidth || !stage.current || !ghost.current || !frame.current) {
      gsap.set([shade.current, chrome.current, frame.current], { opacity: 1 });
      return;
    }
    const a = src.getBoundingClientRect();
    const s = stage.current.getBoundingClientRect();
    const r = src.naturalWidth / src.naturalHeight;
    const w = Math.min(s.width, s.height * r);
    const h = w / r;
    const target = { left: s.left + (s.width - w) / 2, top: s.top + (s.height - h) / 2, width: w, height: h };

    const img = ghost.current.querySelector("img")!;
    img.src = src.currentSrc || src.src;
    img.style.objectPosition = getComputedStyle(src).objectPosition;
    gsap.set(frame.current, { opacity: 0 });
    gsap.set(ghost.current, { display: "block", left: a.left, top: a.top, width: a.width, height: a.height });
    const tl = gsap.timeline();
    tl.fromTo(shade.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 0)
      .to(ghost.current, { ...target, duration: 0.85, ease: "expo.inOut" }, 0)
      .to(img, { objectPosition: "50% 50%", duration: 0.85, ease: "expo.inOut" }, 0)
      .fromTo(chrome.current, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.55)
      .set(frame.current, { opacity: 1 })
      .set(ghost.current, { display: "none" });
    return () => {
      tl.kill();
    };
  }, [view]);

  useEffect(() => {
    if (!view) opened.current = false;
  }, [view]);

  function onKey(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }
  function onDown(e: PointerEvent) {
    startX.current = e.clientX;
  }
  function onUp(e: PointerEvent) {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
  }

  const photo = view?.project.photos[view.index];

  return (
    <dialog
      ref={dialog}
      aria-labelledby="lightbox-title"
      onKeyDown={onKey}
      onClose={() => {
        window.__lenis?.start();
        onClose();
      }}
      data-lenis-prevent
      className="on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-on-dark backdrop:bg-transparent"
    >
      <div ref={shade} aria-hidden className="absolute inset-0 bg-dark" />
      {view && photo ? (
        <div className="relative flex h-full flex-col">
          <div ref={chrome} className="flex shrink-0 items-start justify-between gap-4 px-4 pt-4 md:px-8 md:pt-6">
            <div className="min-w-0">
              <p className="text-small text-on-dark-muted">
                {[view.project.kind, view.project.designer && `дизайнер ${view.project.designer}`].filter(Boolean).join(" · ")}
              </p>
              <h2 id="lightbox-title" className="text-heading font-medium">
                {view.project.title}
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-small tabular-nums text-on-dark-muted" aria-live="polite">
                <span className="text-on-dark">{pad(view.index + 1)}</span> / {pad(total)}
              </p>
              <button type="button" onClick={() => dialog.current?.close()} className="-mr-2 inline-flex size-11 items-center justify-center" autoFocus>
                <X aria-hidden className="size-6" strokeWidth={1.5} />
                <span className="sr-only">Закрыть галерею</span>
              </button>
            </div>
          </div>

          <div ref={stage} onPointerDown={onDown} onPointerUp={onUp} className="relative m-4 flex-1 touch-pan-y select-none md:mx-24 md:my-6">
            <div ref={frame} key={photo.src} className="anim-fade absolute inset-0">
              <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" draggable={false} />
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-8 md:pb-6">
            <p className="max-w-[60ch] text-small text-on-dark-muted">{photo.alt}</p>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => go(-1)} className="inline-flex size-11 items-center justify-center rounded-[var(--radius-ui)] border border-on-dark-muted/50 transition-colors hover:bg-white/10">
                <ArrowLeft aria-hidden className="size-5" strokeWidth={1.5} />
                <span className="sr-only">Предыдущий кадр</span>
              </button>
              <button type="button" onClick={() => go(1)} className="inline-flex size-11 items-center justify-center rounded-[var(--radius-ui)] border border-on-dark-muted/50 transition-colors hover:bg-white/10">
                <ArrowRight aria-hidden className="size-5" strokeWidth={1.5} />
                <span className="sr-only">Следующий кадр</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {/* Призрак для FLIP: летит из карточки в кадр */}
      <div ref={ghost} aria-hidden className="pointer-events-none fixed hidden overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="size-full object-cover" />
      </div>
    </dialog>
  );
}
