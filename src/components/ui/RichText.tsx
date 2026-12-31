import Image from "next/image";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import type { PhotoWithAlt } from "@/interfaces/home";
import { urlFor } from "@/sanity/image";

type TextImage = PhotoWithAlt & { asset?: { _ref?: string }; caption?: string };

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: TextImage }) => {
      if (!value.asset?._ref) return null;
      return (
        <figure>
          <Image
            src={urlFor(value).width(1200).fit("max").auto("format").url()}
            alt={value.alt ?? ""}
            width={1200}
            height={800}
            sizes="(min-width: 860px) 760px, 100vw"
            className="h-auto w-full rounded-[28px]"
          />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
  },
};

/** Long text written in the Studio: blog posts and producer stories. */
export default function RichText({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="prose prose-lg max-w-none text-dt-espresso prose-headings:font-gotham prose-headings:font-bold prose-headings:text-dt-espresso prose-p:text-dt-espresso prose-a:text-dt-red prose-blockquote:border-dt-red prose-blockquote:text-dt-espresso prose-strong:text-dt-espresso prose-li:marker:text-dt-red prose-figcaption:text-dt-wine">
      <PortableText value={value} components={components} />
    </div>
  );
}
