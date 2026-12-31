import SectionHeading from "@/components/ui/SectionHeading";
import ProducerCard from "@/components/sanity/ProducerCard";
import type { Language, Translation } from "@/i18n/translations";
import type { HomeSection, ProducerSummary } from "@/interfaces/home";

interface ProducersProps {
  section: HomeSection;
  producers: ProducerSummary[];
  language: Language;
  t: Translation;
}

export default function Producers({
  section,
  producers,
  language,
  t,
}: ProducersProps) {
  if (producers.length === 0) return null;

  return (
    <section id="producers" className="pt-section bg-dt-cream pb-px">
      <div className="px-page pb-[clamp(26px,2.8vw,44px)]">
        <SectionHeading
          title={section.title || t.producers.title}
          subtitle={section.subtitle || t.producers.subtitle}
          link={{
            href: `/${language}/producers`,
            label: t.producers.seeAll,
          }}
        />
      </div>
      <div className="rail px-page">
        {producers.map((producer) => (
          <ProducerCard
            key={producer._id}
            producer={producer}
            language={language}
            className="flex-[0_0_82%] first:flex-[0_0_94%] desk:flex-1 desk:first:flex-[1.75]"
          />
        ))}
      </div>
    </section>
  );
}
