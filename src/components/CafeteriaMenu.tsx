import { Award, Coffee, Leaf } from "lucide-react";
import type { Language, Translation } from "@/i18n/translations";
import type {
  CafeteriaMenuCategory,
  CafeteriaMenuItem,
} from "@/interfaces/cafeteria-menu";
import {
  cafeteriaMenuCategories,
  coffeeOfTheDay,
  signatureShake,
} from "@/data/cafeteria-menu";
import { formatPrice } from "@/lib/format";

type MenuText = Translation["cafeteriaMenu"];

/** Each category keeps the panel color it has on the printed menu. */
const categoryPanelStyles: Record<string, string> = {
  "cafe-caliente": "bg-dt-red",
  "cafe-frio": "bg-dt-red",
  batidos: "bg-dt-red",
  "refrescos-y-jugos": "bg-dt-wine",
  "mini-taza": "bg-dt-wine",
  reposteria: "bg-dt-wine",
  waffles: "bg-dt-brown md:col-span-2",
};

// Prices are always in colones: the café only charges in colones.
const formatColones = (amount: number) => formatPrice(amount, "es");

function SizeTag({ size }: { size: string }) {
  return (
    <span className="rounded-full border border-dt-cream/40 px-2 py-0.5 text-xs font-medium text-dt-cream/80">
      {size}
    </span>
  );
}

function IngredientList({ ingredients }: { ingredients: string[] }) {
  return (
    <p className="mt-1 text-sm text-dt-cream/75">{ingredients.join(" · ")}</p>
  );
}

function MenuItemRow({
  item,
  text,
}: {
  item: CafeteriaMenuItem;
  text: MenuText;
}) {
  return (
    <li className="py-3 first:pt-0 last:pb-0">
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-medium text-dt-cream">{item.name}</h3>
          {item.isVegetarian && (
            <Leaf
              size={16}
              className="text-dt-cream"
              aria-label={text.vegetarian}
              role="img"
            />
          )}
          {item.size && <SizeTag size={item.size} />}
        </div>
        <span className="shrink-0 text-lg font-bold text-dt-cream tabular-nums">
          {formatColones(item.price)}
        </span>
      </div>
      {item.ingredients && <IngredientList ingredients={item.ingredients} />}
    </li>
  );
}

function MenuCategorySection({
  category,
  language,
  text,
}: {
  category: CafeteriaMenuCategory;
  language: Language;
  text: MenuText;
}) {
  const headingId = `${category.id}-title`;

  return (
    <section
      id={category.id}
      aria-labelledby={headingId}
      className={`scroll-mt-24 rounded-2xl p-6 shadow-lg shadow-dt-wine/20 ${categoryPanelStyles[category.id] ?? "bg-dt-red"}`}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id={headingId} className="font-titan text-2xl text-dt-cream">
          {category.title[language]}
        </h2>
        {category.size && <SizeTag size={category.size} />}
      </div>
      {category.subtitle && (
        <p className="-mt-3 mb-4 text-sm text-dt-cream/80">
          {category.subtitle[language]}
        </p>
      )}
      {category.note ? (
        <p className="font-medium text-dt-cream/90">
          {category.note[language]}
        </p>
      ) : (
        <ul className="divide-y divide-dt-cream/15">
          {category.items.map((item) => (
            <MenuItemRow key={item.name} item={item} text={text} />
          ))}
        </ul>
      )}
    </section>
  );
}

function CategoryNav({
  language,
  text,
}: {
  language: Language;
  text: MenuText;
}) {
  return (
    <nav
      aria-label={text.categoriesLabel}
      className="sticky top-(--header) z-30 -mx-4 mb-8 bg-white/95 px-4 py-3 backdrop-blur-md"
    >
      <ul className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center">
        {cafeteriaMenuCategories.map((category) => (
          <li key={category.id} className="shrink-0">
            <a
              href={`#${category.id}`}
              className="block rounded-full border border-dt-red/30 bg-white/40 px-4 py-2 text-sm font-medium text-dt-wine transition-colors hover:bg-dt-red hover:text-dt-cream focus-visible:outline-2 focus-visible:outline-dt-red"
            >
              {category.title[language]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function FeaturedItems({ text }: { text: MenuText }) {
  return (
    <div className="mb-6 grid gap-6 md:grid-cols-2">
      <section
        aria-labelledby="cafe-del-dia-title"
        className="flex items-center gap-4 rounded-2xl bg-dt-red p-6 shadow-lg shadow-dt-wine/20"
      >
        <Coffee size={40} className="shrink-0 text-dt-cream" aria-hidden />
        <div className="flex-1">
          <h2
            id="cafe-del-dia-title"
            className="font-titan text-2xl text-dt-cream"
          >
            {coffeeOfTheDay.name}
          </h2>
          <p className="text-dt-cream/80">{text.coffeeOfTheDayNote}</p>
        </div>
        <span className="text-2xl font-bold text-dt-cream tabular-nums">
          {formatColones(coffeeOfTheDay.price)}
        </span>
      </section>

      <section
        aria-labelledby="signature-shake-title"
        className="rounded-2xl border-2 border-dt-red bg-white/40 p-6 shadow-lg shadow-dt-wine/10"
      >
        <p className="mb-1 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-dt-red">
          <Award size={18} aria-hidden />
          {text.signatureLabel}
        </p>
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="signature-shake-title"
            className="font-titan text-2xl text-dt-wine"
          >
            {signatureShake.name}
          </h2>
          <span className="rounded-full bg-dt-red px-4 py-1 text-xl font-bold text-dt-cream tabular-nums">
            {formatColones(signatureShake.price)}
          </span>
        </div>
        {signatureShake.ingredients && (
          <p className="mt-2 text-dt-wine">
            {signatureShake.ingredients.join(" · ")}
          </p>
        )}
      </section>
    </div>
  );
}

/** The cafeteria's full menu, grouped by category, with a sticky category jump bar. */
export default function CafeteriaMenu({
  language,
  text,
}: {
  language: Language;
  text: MenuText;
}) {
  return (
    <>
      <CategoryNav language={language} text={text} />
      <FeaturedItems text={text} />
      <div className="grid gap-6 md:grid-cols-2">
        {cafeteriaMenuCategories.map((category) => (
          <MenuCategorySection
            key={category.id}
            category={category}
            language={language}
            text={text}
          />
        ))}
      </div>
      <p className="mt-8 flex items-center justify-center gap-2 text-dt-wine">
        <Leaf size={18} aria-hidden />
        {text.vegetarianLegend}
      </p>
    </>
  );
}
