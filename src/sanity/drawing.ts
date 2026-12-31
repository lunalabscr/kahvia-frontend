import type { SanityImageSource } from "@sanity/image-url";
import sharp from "sharp";
import { urlFor } from "@/sanity/image";

const SAMPLE_WIDTH = 500;

/** Address of a drawing without the empty margin many PNGs come with. */
export async function drawingUrl(drawing: SanityImageSource): Promise<string> {
  const image = urlFor(drawing).width(1400);
  const size = image.url().match(/-(\d+)x\d+\.png/);
  if (!size) return image.url();

  try {
    const sample = await fetch(urlFor(drawing).width(SAMPLE_WIDTH).url(), {
      cache: "force-cache",
    });
    const { info } = await sharp(await sample.arrayBuffer())
      .trim()
      .toBuffer({ resolveWithObject: true });
    const scale = Number(size[1]) / SAMPLE_WIDTH;
    const toFullSize = (pixels = 0) => Math.floor(Math.abs(pixels) * scale);
    return image
      .rect(
        toFullSize(info.trimOffsetLeft),
        toFullSize(info.trimOffsetTop),
        toFullSize(info.width),
        toFullSize(info.height),
      )
      .url();
  } catch (error) {
    console.error("Could not trim the cover drawing", error);
    return image.url();
  }
}
