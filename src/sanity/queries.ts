/** Shared GROQ pieces, so every page reads the same fields. */

export const COFFEE_FIELDS = `
  _id, name, slug, price, presentations, image, cutoutImage, tastingNotes,
  origin, variety, process, roastLevel, producer, altitude
`;

export const KIT_ITEMS = `"items": items[]->{_id, _type, name, image, cutoutImage}`;

export const SEASON_QUERY = `*[_type == "seasonalCoffee" && _id == "seasonalCoffee-" + $lang][0]{
  status, availableFrom, hideAfter, label, text,
  "coffee": coffee->{${COFFEE_FIELDS}}
}`;

/** Accessories and kits first show their own summary; coffee shows farm and process. */
export const MARKET_FIELDS = `
  _id,
  _type,
  name,
  slug,
  image,
  _type == "product" => {
    cutoutImage,
    tastingNotes,
    "category": "coffee",
    "price": coalesce(presentations[0].price, price, 0),
    "detail": array::join([producer, lower(process)][defined(@)], ", "),
    "inStock": true
  },
  _type == "equipment" => {
    category,
    price,
    "detail": summary,
    "inStock": coalesce(inStock, true)
  },
  _type == "kit" => {
    "category": "kit",
    price,
    "detail": description,
    "inStock": coalesce(inStock, true),
    ${KIT_ITEMS}
  }
`;
