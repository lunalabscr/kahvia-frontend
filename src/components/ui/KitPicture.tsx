import Image from "next/image";
import CoffeePicture from "@/components/ui/CoffeePicture";
import type { Kit } from "@/interfaces/kit";
import { urlFor } from "@/sanity/image";

interface KitPictureProps {
  kit: Pick<Kit, "name" | "image" | "items">;
  sizes: string;
}

/** The kit's own photo, or the photos of what it includes side by side. */
export default function KitPicture({ kit, sizes }: KitPictureProps) {
  if (kit.image) {
    return (
      <Image
        src={urlFor(kit.image).width(1200).url()}
        alt={kit.name}
        fill
        sizes={sizes}
        className="object-cover"
      />
    );
  }

  return (
    <span className="flex size-full items-end justify-center gap-3 p-6">
      {kit.items.map((item) => (
        <span
          key={item._id}
          className={`relative min-w-0 flex-1 ${item._type === "product" ? "h-[74%]" : "h-full"}`}
        >
          {item._type === "product" ? (
            <CoffeePicture coffee={item} sizes={sizes} />
          ) : (
            item.image && (
              <Image
                src={urlFor(item.image).width(800).url()}
                alt={item.name}
                fill
                sizes={sizes}
                className="object-contain object-bottom mix-blend-multiply"
              />
            )
          )}
        </span>
      ))}
    </span>
  );
}
