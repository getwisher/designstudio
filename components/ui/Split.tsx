import { Fragment, type ElementType } from "react";

/**
 * Заголовок, который поднимается построчно из-под маски.
 * Каждое слово в своей маске (overflow hidden), поэтому DOM не перестраивается скриптом:
 * Motion.tsx группирует слова по строкам и поднимает строку целиком (yPercent 100 → 0).
 * mode="load" — анимация на CSS при загрузке (первый экран, не ждёт JS).
 * Без JS и при reduced-motion текст просто виден.
 */
export function Split({
  as: Tag = "h2",
  text,
  id,
  className = "",
  mode = "scroll",
}: {
  as?: ElementType;
  text: string;
  id?: string;
  className?: string;
  mode?: "scroll" | "load";
}) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag id={id} className={className} data-split={mode} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="sl-w">
            <span className="sl-i" style={mode === "load" ? { animationDelay: `${120 + i * 45}ms` } : undefined}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Тонкая линия, которая прорисовывается по ширине при появлении. */
export function Rule({ className = "bg-control" }: { className?: string }) {
  return <span aria-hidden data-line className={`block h-px w-full origin-left ${className}`} />;
}
