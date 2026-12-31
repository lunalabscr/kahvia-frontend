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
      className={`group rounded-panel relative block h-[clamp(340px,33vw,520px)] min-w-0 overflow-hidden bg-dt-wine text-dt-cream ${className}`}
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
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-dt-espresso/86 to-70% px-[clamp(22px,3vw,48px)] pt-[120px] pb-[clamp(26px,3vw,44px)]">
        <strong className="block text-[clamp(20px,1.75vw,27px)] leading-[1.05]">
          {producer.name}
        </strong>
        {producer.location && (
          <span className="mt-2.5 block text-[18px]">{producer.location}</span>
        )}
      </span>
    </Link>
  );
}
