export type ProductCategory =
  | 'hookahs'     // Кальяны
  | 'bases'       // Колбы
  | 'bowls'       // Чаши
  | 'tongs'       // Щипцы
  | 'hoses'       // Шланги
  | 'tobacco'     // Табаки
  | 'accessories';// Прочее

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
  frames360?: string[];                // Массив URL кадров для 360°-прокрутки (24–36 кадров)
  modelUrl?: string;                   // Опционально: путь к .glb файлу
  inStock: boolean;
}
