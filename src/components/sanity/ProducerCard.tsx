import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/i18n/translations";
import type { ProducerSummary } from "@/interfaces/home";
import { urlFor } from "@/sanity/image";

interface ProducerCardProps {
  producer: ProducerSummary;
  language: Language;
  className?: string;
}

export default function ProducerCard({
  producer,
  language,
  className = "",
}: ProducerCardProps) {
  const { mainImage } = producer;

  return (
    <Link
      href={`/${language}/producer/${producer.slug.current}`}
      className={`group rounded-panel relative block h-[340px] desk:h-[clamp(230px,21vw,300px)] min-w-0 overflow-hidden bg-dt-wine text-dt-cream ${className}`}
    >
      {mainImage && (
        <Image
          src={urlFor(mainImage).width(1200).url()}
          alt={mainImage.alt || producer.name}
          fill
          sizes="(min-width: 860px) 45vw, 90vw"
          className="object-cover transition-transform duration-600 motion-safe:group-hover:scale-[1.035]"
        />
      )}
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-dt-espresso/86 to-70% px-[clamp(22px,2.2vw,32px)] pt-[120px] desk:pt-[84px] pb-[clamp(24px,2vw,28px)]">
        <strong className="block text-[clamp(20px,1.6vw,22px)] leading-[1.05]">
          {producer.name}
        </strong>
        {producer.location && (
          <span className="mt-2.5 desk:mt-2 block text-[18px]">
            {producer.location}
          </span>
        )}
      </span>
    </Link>
  );
}
