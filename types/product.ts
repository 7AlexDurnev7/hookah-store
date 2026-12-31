export type ProductCategory =
  | "hookahs"
  | "bases"
  | "bowls"
  | "tongs"
  | "hoses"
  | "tobacco"
  | "accessories";

export const productCategories = [
  "hookahs",
  "bases",
  "bowls",
  "tongs",
  "hoses",
  "tobacco",
  "accessories",
] as const satisfies readonly ProductCategory[];

export const categoryLabels: Record<ProductCategory, string> = {
  hookahs: "Кальяны",
  bases: "Колбы",
  bowls: "Чаши",
  tongs: "Щипцы",
  hoses: "Шланги",
  tobacco: "Табаки",
  accessories: "Прочее",
};

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  currency: string;                    // '₽' или '$'
  shortDescription: string;
  fullDescription: string;
  specs: { label: string; value: string }[]; // Высота, материал, тяга, вес и т.д.
  imageUrl: string;                    // Основное фото в высоком разрешении (карточка + Hover Zoom)
  frames360: string[];                 // Обязательная секвенция для 360° (24–36 кадров)
  modelUrl?: string;                   // Опционально: путь к .glb файлу
  inStock: boolean;
}
