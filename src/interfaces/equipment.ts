export type EquipmentCategory = "grinder" | "scale";

export interface EquipmentSpec {
  _key?: string;
  label: string;
  value: string;
}

export interface Equipment {
  _id: string;
  language: "en" | "es";
  name: string;
  slug: { current: string };
  category: EquipmentCategory;
  brand?: string;
  price: number;
  inStock?: boolean;
  image: any;
  images?: Array<{
    _key: string;
    asset: any;
    altText: string;
  }>;
  body?: any[];
  specs?: EquipmentSpec[];
}
