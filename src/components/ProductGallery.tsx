"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { urlFor } from "@/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";

interface ProductGalleryProps {
  /** Main image first, then any gallery images. Falsy entries are filtered upstream. */
  images: SanityImageSource[];
  alt: string;
}

/** Single-slide carousel with arrows and a thumbnail strip, shared by the coffee
 *  and equipment detail pages. */
export default function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedImageIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  if (images.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="bg-gray-100 rounded-lg relative group">
        {/* Embla Viewport */}
        <div ref={emblaRef} className="overflow-hidden rounded-lg aspect-square">
          <div className="flex h-full">
            {images.map((img, index) => (
              <div className="flex-[0_0_100%] min-w-0 relative" key={index}>
                <Image
                  src={urlFor(img).width(800).height(800).url()}
                  alt={`${alt} - View ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={scrollPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#791216]/80 p-2 rounded-full shadow hover:bg-[#791216] transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={scrollNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#791216]/80 p-2 rounded-full shadow hover:bg-[#791216] transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={`relative w-20 h-20 shrink-0 rounded-md overflow-hidden border-2 transition-all ${
                selectedImageIndex === idx
                  ? "border-[#b82324] ring-2 ring-[#b82324]/30"
                  : "border-transparent hover:border-gray-300"
              }`}
            >
              <Image
                src={urlFor(img).width(100).height(100).url()}
                alt={`${alt} - View ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
