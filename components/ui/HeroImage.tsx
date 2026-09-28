"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Photo as PhotoData } from "@/content/site";
import { Photo } from "./Photo";

/**
 * Главное фото первого экрана. Стартует в границах контейнера и при прокрутке
 * раскрывается на всю ширину окна: переход от «проекта» к «пространству».
 * Без JS и при prefers-reduced-motion остаётся в границах контейнера.
 */
export function HeroImage({ photo }: { photo: PhotoData }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const start = () => {
        const gutter = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gutter")) || 16;
        return `${Math.max(gutter, (el.clientWidth - 1320) / 2)}px`;
      };
      gsap.fromTo(
        el,
        { "--inset": start },
        {
          "--inset": "0px",
          ease: "none",
          scrollTrigger: { trigger: el, start: 0, end: "top 12%", scrub: 0.6, invalidateOnRefresh: true },
        },
      );
      gsap.fromTo(
        el.querySelector("img"),
        { scale: 1.05 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={frame}
      className="[--inset-start:max(var(--gutter),calc((100%-1320px)/2))] [--inset:var(--inset-start)] [clip-path:inset(0_var(--inset))]"
    >
      <Photo photo={photo} sizes="100vw" priority className="aspect-[4/3] md:aspect-[16/9]" />
    </div>
  );
}
