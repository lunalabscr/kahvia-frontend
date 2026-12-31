"use client";

import { useState } from "react";
import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";
import CupsBadge from "@/components/ui/CupsBadge";
import { useLanguage } from "@/context/LanguageContext";
import { urlFor } from "@/sanity/image";

export interface GalleryPhoto {
  image: SanityImageSource;
  /** "whole" keeps the product complete on the panel; "cover" fills the panel. */
  fit: "whole" | "cover";
}

interface ProductGalleryProps {
  photos: GalleryPhoto[];
  alt: string;
  background: "cream" | "stone";
}

export default function ProductGallery({
  photos,
  alt,
  background,
}: ProductGalleryProps) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const photo = photos[selected];
  const isStone = background === "stone";

  return (
    <>
      <div
        className={`rounded-panel relative h-[clamp(380px,33vw,480px)] overflow-hidden ${isStone ? "bg-dt-stone" : "bg-dt-cream"}`}
      >
        {!photo && (
          <span className="flex size-full items-center justify-center">
            <CupsBadge className="h-1/2" />
          </span>
        )}
        {photo && (
          <Image
            key={selected}
            src={urlFor(photo.image).width(1400).url()}
            alt={alt}
            fill
            priority
            sizes="(min-width: 860px) 50vw, 100vw"
            className={
              photo.fit === "cover"
                ? "object-cover"
                : `object-contain p-[clamp(24px,2.6vw,40px)] ${isStone ? "mix-blend-multiply" : "drop-shadow-[0_18px_20px_rgba(65,5,5,0.25)]"}`
            }
          />
        )}
      </div>
      {photos.length > 1 && (
        <div className="mt-3.5 flex flex-wrap gap-2.5">
          {photos.map(({ image }, index) => (
            <button
              key={index}
              type="button"
              aria-label={t.product.photo.replace(
                "{number}",
                String(index + 1),
              )}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className="relative size-[84px] overflow-hidden rounded-[20px] border-3 border-transparent bg-dt-stone aria-pressed:border-dt-red"
            >
              <Image
                src={urlFor(image).width(200).height(200).url()}
                alt=""
                fill
                sizes="84px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
