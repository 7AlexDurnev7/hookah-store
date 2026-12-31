import type { Product, ProductCategory } from "@/types/product";

const FRAME_COUNT = 24;

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function silhouette(
  category: ProductCategory,
  width: number,
  facing: string,
  highlightX: number,
) {
  const half = width / 2;
  const shine = `<rect x="${highlightX - 6}" y="-210" width="12" height="300" rx="6" fill="#FFFFFF" opacity="0.28"/>`;

  switch (category) {
    case "bases":
      return `<ellipse cx="0" cy="132" rx="${half + 18}" ry="18" fill="#E4E4E7"/><path d="M ${-half} -40 C ${-half} 90 ${-half - 10} 140 0 148 C ${half + 10} 140 ${half} 90 ${half} -40 Z" fill="none" stroke="${facing}" stroke-width="8"/><ellipse cx="0" cy="-48" rx="${Math.max(18, half * 0.42)}" ry="10" fill="${facing}"/>${shine}`;
    case "bowls":
      return `<ellipse cx="0" cy="88" rx="${half + 10}" ry="12" fill="#E4E4E7"/><path d="M ${-half} -70 L ${-half * 0.42} 70 Q 0 96 ${half * 0.42} 70 L ${half} -70 Z" fill="none" stroke="${facing}" stroke-width="8"/><ellipse cx="0" cy="-74" rx="${half}" ry="12" fill="none" stroke="${facing}" stroke-width="8"/><circle cx="0" cy="-8" r="8" fill="${facing}"/>${shine}`;
    case "tongs":
      return `<ellipse cx="0" cy="120" rx="${half + 8}" ry="12" fill="#E4E4E7"/><path d="M ${-half} -130 Q ${-half * 0.2} 20 ${-18} 110" fill="none" stroke="${facing}" stroke-width="10" stroke-linecap="round"/><path d="M ${half} -130 Q ${half * 0.2} 20 18 110" fill="none" stroke="${facing}" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="-20" r="12" fill="${facing}"/>${shine}`;
    case "hoses":
      return `<ellipse cx="0" cy="128" rx="${half + 24}" ry="14" fill="#E4E4E7"/><path d="M ${-half} -90 C ${-half - 40} -10 ${half + 40} -10 ${half} 40 C ${-half} 80 ${-half} 20 ${half * 0.2} 110" fill="none" stroke="${facing}" stroke-width="14" stroke-linecap="round"/><circle cx="${half * 0.2}" cy="110" r="10" fill="${facing}"/>${shine}`;
    case "tobacco":
      return `<ellipse cx="0" cy="110" rx="${half + 16}" ry="14" fill="#E4E4E7"/><rect x="${-half}" y="-90" width="${width}" height="180" rx="28" fill="none" stroke="${facing}" stroke-width="8"/><path d="M -18 -20 C -8 -70 18 -70 18 -18 C 18 22 0 38 0 70" fill="none" stroke="${facing}" stroke-width="6"/><circle cx="${highlightX}" cy="-40" r="7" fill="${facing}"/>${shine}`;
    case "accessories":
      return `<ellipse cx="0" cy="96" rx="${half + 20}" ry="14" fill="#E4E4E7"/><ellipse cx="0" cy="-20" rx="${half}" ry="${Math.max(16, half * 0.35)}" fill="none" stroke="${facing}" stroke-width="10"/><ellipse cx="0" cy="-20" rx="${Math.max(16, half * 0.42)}" ry="${Math.max(8, half * 0.16)}" fill="${facing}"/><rect x="${-half * 0.18}" y="-78" width="${Math.max(12, half * 0.36)}" height="58" rx="6" fill="${facing}"/>${shine}`;
    default:
      return `<ellipse cx="0" cy="168" rx="${half + 28}" ry="16" fill="#E4E4E7"/><rect x="${-half}" y="-28" width="${width}" height="168" rx="18" fill="none" stroke="${facing}" stroke-width="8"/><rect x="-5" y="-246" width="10" height="228" fill="#52525B"/><rect x="${-half * 0.7}" y="-272" width="${Math.max(48, width * 0.7)}" height="26" rx="8" fill="${facing}"/>${shine}`;
  }
}

function studioFrame(
  label: string,
  category: ProductCategory,
  index: number,
) {
  const degrees = Math.round((index / FRAME_COUNT) * 360) % 360;
  const turn = (index / FRAME_COUNT) * Math.PI * 2;
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);
  const shiftX = Math.round(sin * 86);
  const width = Math.round(36 + Math.abs(cos) * 58);
  const highlightX = Math.round(sin * (width / 2 - 8));
  const facing = cos >= 0 ? "#111827" : "#3F3F46";
  const orbitX = Math.round(400 + Math.cos(turn) * 268);
  const orbitY = Math.round(400 + Math.sin(turn) * 268);
  const object = silhouette(category, width, facing, highlightX);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><rect width="800" height="800" fill="#F8F9FA"/><rect x="28" y="28" width="744" height="744" rx="28" fill="#F4F4F5" stroke="#E4E4E7" stroke-width="2"/><circle cx="400" cy="400" r="268" fill="none" stroke="#E4E4E7" stroke-width="2" stroke-dasharray="8 10"/><circle cx="${orbitX}" cy="${orbitY}" r="8" fill="#111827"/><g transform="translate(${400 + shiftX} 400)">${object}</g><text x="52" y="70" fill="#52525B" font-family="Manrope, sans-serif" font-size="22">${escapeXml(label)}</text><text x="748" y="70" text-anchor="end" fill="#111827" font-family="Manrope, sans-serif" font-size="28" font-weight="600">${degrees}°</text></svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function withStudioArt(
  product: Omit<Product, "imageUrl" | "frames360">,
): Product {
  const frames360 = Array.from({ length: FRAME_COUNT }, (_, index) =>
    studioFrame(product.name, product.category, index),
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
  withStudioArt({
    id: "ember-ring",
    slug: "ember-ring",
    name: "Калауд Ember Ring",
    category: "accessories",
    price: 1890,
    currency: "₽",
    shortDescription: "Кольцо жара с ровным прогревом и съёмной крышкой.",
    fullDescription:
      "Компактный калауд для глиняных фанелов: корпус держит кубики угля над табаком, а боковые прорези дают стабильный жар без пережога кромки.",
    specs: [
      { label: "Диаметр", value: "75 мм" },
      { label: "Материал", value: "Нержавеющая сталь" },
      { label: "Крышка", value: "Съёмная" },
      { label: "Вес", value: "190 г" },
    ],
    inStock: true,
  }),
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 4) {
  const current = getProductBySlug(slug);
  if (!current) {
    return products.slice(0, limit);
  }

  const sameCategory = products.filter(
    (product) => product.slug !== slug && product.category === current.category,
  );
  const others = products.filter(
    (product) => product.slug !== slug && product.category !== current.category,
  );

  return [...sameCategory, ...others].slice(0, limit);
}
