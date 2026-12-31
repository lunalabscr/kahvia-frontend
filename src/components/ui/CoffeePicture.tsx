import Image from "next/image";
import CupsBadge from "@/components/ui/CupsBadge";
import type { Product } from "@/interfaces/product";
import { urlFor } from "@/sanity/image";

interface CoffeePictureProps {
  coffee: Pick<Product, "name" | "image" | "cutoutImage">;
  alt?: string;
  sizes: string;
  priority?: boolean;
}

/** The bag, filling its parent: whole when it has no background, cropped when it does. */
export default function CoffeePicture({
  coffee,
  alt = coffee.name,
  sizes,
  priority,
}: CoffeePictureProps) {
  if (coffee.cutoutImage) {
    return (
      <Image
        src={urlFor(coffee.cutoutImage).width(1100).url()}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain drop-shadow-[0_18px_20px_rgba(65,5,5,0.25)]"
      />
    );
  }
  if (!coffee.image) {
    return (
      <span className="flex size-full items-center justify-center">
        <CupsBadge className="h-[56%]" />
      </span>
    );
  }
  return (
    <Image
      src={urlFor(coffee.image).width(1200).url()}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="rounded-[20px] object-cover"
    />
  );
}
