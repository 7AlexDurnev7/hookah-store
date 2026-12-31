import type { Product, ProductCategory } from "@/types/product";

export const categoryLabels: Record<ProductCategory, string> = {
  hookahs: "Кальяны",
  bases: "Колбы",
  bowls: "Чаши",
  tongs: "Щипцы",
  hoses: "Шланги",
  tobacco: "Табаки",
  accessories: "Прочее",
};

const FRAME_COUNT = 24;

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function studioFrame(label: string, index: number) {
  const angle = (index / FRAME_COUNT) * Math.PI * 2;
  const shift = Math.round(Math.sin(angle) * 56);
  const width = Math.round(46 + Math.abs(Math.cos(angle)) * 38);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><rect width="800" height="800" fill="#F8F9FA"/><rect x="28" y="28" width="744" height="744" rx="28" fill="#F4F4F5" stroke="#E4E4E7" stroke-width="2"/><g transform="translate(${400 + shift} 400)"><ellipse cx="0" cy="168" rx="${width + 48}" ry="16" fill="#E4E4E7"/><rect x="${-width / 2}" y="-36" width="${width}" height="176" rx="16" fill="none" stroke="#111827" stroke-width="8"/><rect x="-5" y="-246" width="10" height="220" fill="#52525B"/><rect x="-64" y="-272" width="128" height="26" rx="8" fill="#111827"/></g><text x="52" y="70" fill="#52525B" font-family="Manrope, sans-serif" font-size="22">${escapeXml(label)}</text></svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function withStudioArt(
  product: Omit<Product, "imageUrl" | "frames360">,
): Product {
  const frames360 = Array.from({ length: FRAME_COUNT }, (_, index) =>
    studioFrame(product.name, index),
  );

  return {
    ...product,
    imageUrl: frames360[0],
    frames360,
  };
}

export const products: Product[] = [
  withStudioArt({
    id: "alpha-noir-63",
    slug: "alpha-noir-63",
    name: "Alpha Noir 63",
    category: "hookahs",
    price: 18900,
    currency: "₽",
    shortDescription: "Нержавеющая шахта и матовая колба для плотной тяги.",
    fullDescription:
      "Флагман студии: цельная шахта из нержавеющей стали, продуманный продув и колба с затемнённым стеклом. Собирается без люфта и остаётся устойчивой на низком столе.",
    specs: [
      { label: "Высота", value: "63 см" },
      { label: "Материал", value: "Нержавеющая сталь, стекло" },
      { label: "Тяга", value: "Средне-плотная" },
      { label: "Вес", value: "2.4 кг" },
    ],
    inStock: true,
  }),
  withStudioArt({
    id: "studio-column-71",
    slug: "studio-column-71",
    name: "Studio Column 71",
    category: "hookahs",
    price: 24600,
    currency: "₽",
    shortDescription: "Высокая шахта с мягкой, почти открытой тягой.",
    fullDescription:
      "Ровная колонна 71 см с полированной муфтой и утяжелённым основанием. Подходит для длинных сессий: конденсат уходит в колбу, а вкус остаётся чистым.",
    specs: [
      { label: "Высота", value: "71 см" },
      { label: "Материал", value: "Сталь, анодированный алюминий" },
      { label: "Тяга", value: "Лёгкая" },
      { label: "Вес", value: "2.9 кг" },
    ],
    inStock: true,
  }),
  withStudioArt({
    id: "crystal-drop",
    slug: "crystal-drop",
    name: "Колба Crystal Drop",
    category: "bases",
    price: 4200,
    currency: "₽",
    shortDescription: "Прозрачное стекло с каплей на дне и широким горлом.",
    fullDescription:
      "Сменная колба под стандартную посадку. Толстое стекло держит температуру, а форма капли облегчает промывку после крепких смесей.",
    specs: [
      { label: "Объём", value: "1.2 л" },
      { label: "Материал", value: "Боросиликатное стекло" },
      { label: "Посадка", value: "Стандарт" },
      { label: "Вес", value: "780 г" },
    ],
    inStock: true,
  }),
  withStudioArt({
    id: "phunnel-clay",
    slug: "phunnel-clay",
    name: "Чаша Phunnel Clay",
    category: "bowls",
    price: 1650,
    currency: "₽",
    shortDescription: "Глиняный фанел, который держит жар и не отдаёт запах.",
    fullDescription:
      "Плотная шамотная чаша с глубоким соком и ровным бортом под калауд. Глина прогревается медленно и не пересушивает верхний слой табака.",
    specs: [
      { label: "Материал", value: "Шамотная глина" },
      { label: "Тип", value: "Фанел" },
      { label: "Вместимость", value: "18–22 г" },
      { label: "Вес", value: "240 г" },
    ],
    inStock: true,
  }),
  withStudioArt({
    id: "brass-arc",
    slug: "brass-arc",
    name: "Щипцы Brass Arc",
    category: "tongs",
    price: 980,
    currency: "₽",
    shortDescription: "Латунные щипцы с пружиной и узким захватом угля.",
    fullDescription:
      "Короткие щипцы для калауда: латунь не греет руку так быстро, как тонкая сталь, а загнутые концы удерживают кубик, не кроша его.",
    specs: [
      { label: "Длина", value: "22 см" },
      { label: "Материал", value: "Латунь" },
      { label: "Механизм", value: "Пружина" },
      { label: "Вес", value: "140 г" },
    ],
    inStock: true,
  }),
  withStudioArt({
    id: "soft-silicone",
    slug: "soft-silicone",
    name: "Шланг Soft Silicone",
    category: "hoses",
    price: 2150,
    currency: "₽",
    shortDescription: "Мягкий силикон в тканевой оплётке, без своего вкуса.",
    fullDescription:
      "Лёгкий шланг, который не заламывается на краю стола. Внутренний канал моется насквозь, поэтому смесь не остаётся в оплётке.",
    specs: [
      { label: "Длина", value: "160 см" },
      { label: "Материал", value: "Пищевой силикон, текстиль" },
      { label: "Мундштук", value: "Съёмный, алюминий" },
      { label: "Вес", value: "210 г" },
    ],
    inStock: true,
  }),
  withStudioArt({
    id: "dark-leaf",
    slug: "dark-leaf",
    name: "Табак Dark Leaf",
    category: "tobacco",
    price: 720,
    currency: "₽",
    shortDescription: "Крепкий листовой табак с холодным древесным дымом.",
    fullDescription:
      "Нарезка для плотной набивки. Дым сухой и тёмный, без сиропа: раскрывается на хорошо прогретой глиняной чаше и держится всю сессию.",
    specs: [
      { label: "Вес", value: "50 г" },
      { label: "Крепость", value: "Высокая" },
      { label: "Нарезка", value: "Лист" },
      { label: "Профиль", value: "Древесина, холодный дым" },
    ],
    inStock: false,
  }),
  withStudioArt({
    id: "amber-night",
    slug: "amber-night",
    name: "Табак Amber Night",
    category: "tobacco",
    price: 690,
    currency: "₽",
    shortDescription: "Средняя крепость, тёплая сладость и сухая горчинка.",
    fullDescription:
      "Смесь для вечерней сессии: умеренный никотин, ровный жар и вкус, который не перебивает лёгкую тягу высокой шахты. Упаковка фольгированная.",
    specs: [
      { label: "Вес", value: "50 г" },
      { label: "Крепость", value: "Средняя" },
      { label: "Нарезка", value: "Средний лист" },
      { label: "Профиль", value: "Янтарь, тёплое дерево" },
    ],
    inStock: true,
  }),
];
