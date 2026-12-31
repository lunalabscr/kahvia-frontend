import Image, { type ImageProps } from "next/image";
import dripper from "@/assets/images/brand/decoration-lines/PINTOGRAMA-33.svg";
import frenchPress from "@/assets/images/brand/decoration-lines/PINTOGRAMA-28.svg";
import kettle from "@/assets/images/brand/decoration-lines/PINTOGRAMA-26.svg";
import mokaPot from "@/assets/images/brand/decoration-lines/PINTOGRAMA-31.svg";
import mug from "@/assets/images/brand/decoration-lines/PINTOGRAMA-34.svg";
import saucer from "@/assets/images/brand/decoration-lines/PINTOGRAMA-35.svg";
import chemex from "@/assets/images/brand/decoration-lines/PINTOGRAMA-25.svg";

const DRAWINGS: { image: ImageProps["src"]; className: string }[] = [
  {
    image: kettle,
    className:
      "top-[38%] -right-10 w-44 rotate-12 desk:top-[12%] desk:right-auto desk:left-[45%] desk:w-60 desk:-rotate-12",
  },
  {
    image: frenchPress,
    className:
      "top-[36%] -left-12 w-48 -rotate-12 desk:top-auto desk:bottom-[4%] desk:left-[52%] desk:w-72 desk:rotate-6",
  },
  { image: mug, className: "top-[7%] right-[2%] w-56 rotate-12 desk:hidden" },
  {
    image: mokaPot,
    className: "hidden desk:block top-[14%] -right-10 w-64 rotate-12",
  },
  {
    image: saucer,
    className: "hidden desk:block -bottom-20 left-[30%] w-72 -rotate-6",
  },
  {
    image: dripper,
    className: "hidden desk:block bottom-[2%] -right-10 w-72 -rotate-12",
  },
  {
    image: chemex,
    className: "hidden desk:block top-[10%] left-[27%] w-56 rotate-12",
  },
];

/** The brand's line drawings, in a darker red behind the seasonal coffee. */
export default function HeroDecorations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {DRAWINGS.map(({ image, className }, index) => (
        <Image
          key={className}
          src={image}
          alt=""
          className={`sway absolute h-auto max-w-none brightness-80 ${className}`}
          // Different paces and starting points, so they never move in step.
          style={{
            animationDuration: `${3 + (index % 3) * 0.7}s`,
            animationDelay: `${index * -1.3}s`,
          }}
        />
      ))}
    </div>
  );
}
