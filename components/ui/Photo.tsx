import Image from "next/image";
import type { Photo as PhotoData } from "@/content/site";

/**
 * Фото интерьера: прямоугольное, без скругления, object-fit cover с точкой кадрирования.
 * reveal — кадр раскрывается сверху вниз, как штора (clip-path), с лёгким «выдохом» масштаба.
 * parallax — лёгкий сдвиг внутри кадра (±6%), рамка при этом стоит на месте.
 * Анимации ставит components/ui/Motion.tsx; без JS и при reduced-motion кадр просто виден.
 */
export function Photo({
  photo,
  sizes,
  priority = false,
  reveal = false,
  parallax = false,
  className = "",
  imgClassName = "",
}: {
  photo: PhotoData;
  sizes: string;
  priority?: boolean;
  reveal?: boolean;
  parallax?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const img = (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      data-zoom={reveal ? "" : undefined}
      className={`object-cover ${imgClassName}`}
      style={{ objectPosition: photo.focus || "50% 50%" }}
    />
  );
  return (
    <div data-clip={reveal ? "" : undefined} className={`relative overflow-hidden bg-surface ${className}`}>
      {parallax ? (
        <div data-parallax="" className="absolute inset-x-0 -top-[7%] -bottom-[7%]">
          {img}
        </div>
      ) : (
        img
      )}
    </div>
  );
}
