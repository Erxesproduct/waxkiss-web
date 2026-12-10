import rawCatalog from "@/data/catalog.json";
import type { BeautyGroup, Catalog, Product, WaxSubtype } from "./types";

export const catalog = rawCatalog as unknown as Catalog;

export interface BeautyCategoryMeta {
  slug: BeautyGroup;
  titleMn: string;
  titleEn: string;
  eyebrow: string;
  description: string;
  editorialImage: string;
  accentTint: string;
  zochilCategoryId: number;
}

export const BEAUTY_CATEGORIES: BeautyCategoryMeta[] = [
  {
    slug: "wax",
    titleMn: "Вакс",
    titleEn: "WAX",
    eyebrow: "01 · WAX RITUAL",
    description: "Хатуу вакс, өнхрүүш, натурал сахар болон халаагч аппарат.",
    editorialImage: "/images/wax-ritual.webp",
    accentTint: "#FDECEF",
    zochilCategoryId: 151181,
  },
  {
    slug: "wax-kits",
    titleMn: "Вакс багц",
    titleEn: "WAX KIT",
    eyebrow: "02 · COMPLETE KITS",
    description: "Гэртээ болон салонд бүрэн хэрэглэх иж бүрэн ваксны багцууд.",
    editorialImage: "/images/wax-ritual.webp",
    accentTint: "#FDF0E7",
    zochilCategoryId: 177682,
  },
  {
    slug: "press-on-nails",
    titleMn: "Хиймэл хумс",
    titleEn: "PRESS ON & UV NAIL",
    eyebrow: "03 · SWEET NAILS",
    description: "Алмонд, коффин, балерина хэлбэрийн хиймэл хумс ба UV гель наалт.",
    editorialImage: "/images/nail-lash.webp",
    accentTint: "#FCE7EE",
    zochilCategoryId: 154442,
  },
  {
    slug: "manicure-pedicure",
    titleMn: "Маникюр & педикюр",
    titleEn: "MANICURE & PEDICURE",
    eyebrow: "04 · NAIL STUDIO",
    description: "CANNI гель лак, поли гель, маникюрийн мэргэжлийн хэрэглэл.",
    editorialImage: "/images/nail-lash.webp",
    accentTint: "#F9EEF2",
    zochilCategoryId: 151180,
  },
  {
    slug: "lash-brow",
    titleMn: "Сормуус & хөмсөг",
    titleEn: "LASH & BROW",
    eyebrow: "05 · LASH STUDIO",
    description: "DIY өөрөө наадаг сормуус, сормуус хөмсөгний хими, цавуу.",
    editorialImage: "/images/nail-lash.webp",
    accentTint: "#FBF0EC",
    zochilCategoryId: 151177,
  },
  {
    slug: "makeup",
    titleMn: "Нүүр будалт",
    titleEn: "MAKEUP",
    eyebrow: "06 · BEAUTY EDIT",
    description: "Өдөр тутмын нүүр будалт болон гоо сайхны сонгомол хэрэглэл.",
    editorialImage: "/images/hero-campaign.webp",
    accentTint: "#FDEEE8",
    zochilCategoryId: 153707,
  },
];

export const WAX_SUBFILTERS: { slug: WaxSubtype | "all"; label: string }[] = [
  { slug: "all", label: "Бүгд" },
  { slug: "hard-wax", label: "Хатуу вакс" },
  { slug: "roll-on", label: "Өнхрүүш вакс" },
  { slug: "sugar-wax", label: "Натурал вакс" },
  { slug: "wax-kit", label: "Вакс багц" },
  { slug: "heater", label: "Халаагч аппарат" },
  { slug: "pre-post-care", label: "Арчилгаа & туслах" },
];

export function formatMnt(amount: number | null | undefined): string {
  if (amount == null || !Number.isFinite(amount)) return "Үнэ лавлах";
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export interface EffectivePricing {
  currentPrice: number | null;
  originalPrice: number | null;
  isOnSale: boolean;
  discountPercent: number;
}

export function getEffectivePricing(product: Product): EffectivePricing {
  const base = product.price;
  const sale = product.salePrice;
  if (sale !== null && base !== null && sale > 0 && sale < base) {
    const discountPercent = Math.round(((base - sale) / base) * 100);
    return {
      currentPrice: sale,
      originalPrice: base,
      isOnSale: true,
      discountPercent,
    };
  }
  return {
    currentPrice: base,
    originalPrice: null,
    isOnSale: false,
    discountPercent: 0,
  };
}

export function getAllProducts(): Product[] {
  return catalog.products;
}

export function getProductById(id: number): Product | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductsByGroup(group: BeautyGroup): Product[] {
  return catalog.products.filter((p) => p.beautyGroup === group);
}

export function getGroupCount(group: BeautyGroup): number {
  return getProductsByGroup(group).length;
}

export function getGroupSampleImage(group: BeautyGroup): string {
  const meta = BEAUTY_CATEGORIES.find((c) => c.slug === group);
  // Prefer official Zochil category image if imported, otherwise first product thumbnail
  for (const cat of catalog.categories) {
    if (cat.id === meta?.zochilCategoryId && cat.image) return cat.image;
    for (const ch of cat.children) {
      if (ch.id === meta?.zochilCategoryId && ch.image) return ch.image;
    }
  }
  const prod = getProductsByGroup(group).find((p) => Boolean(p.thumbnail));
  return prod?.thumbnail || meta?.editorialImage || "/images/wax-ritual.webp";
}

export function getBestSellers(limit = 8): Product[] {
  const ordered: Product[] = [];
  const seen = new Set<number>();
  const allBest = catalog.bestsellerIds
    .map((id) => catalog.products.find((x) => x.id === id && Boolean(x.thumbnail)))
    .filter((p): p is Product => Boolean(p))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock));

  for (const p of allBest) {
    if (!seen.has(p.id)) {
      ordered.push(p);
      seen.add(p.id);
    }
    if (ordered.length >= limit) break;
  }
  if (ordered.length < limit) {
    for (const p of catalog.products) {
      if (p.featured && p.inStock && p.thumbnail && !seen.has(p.id)) {
        ordered.push(p);
        seen.add(p.id);
      }
      if (ordered.length >= limit) break;
    }
  }
  return ordered;
}

export function getSaleProducts(limit = 8): Product[] {
  return catalog.products
    .filter((p) => getEffectivePricing(p).isOnSale && Boolean(p.thumbnail))
    .slice(0, limit);
}

export function getNewArrivals(limit = 8, excludeIds: number[] = []): Product[] {
  const excluded = new Set(excludeIds);
  return [...catalog.products]
    .filter((p) => Boolean(p.thumbnail) && !excluded.has(p.id))
    .sort((a, b) => {
      if (a.inStock !== b.inStock) return Number(b.inStock) - Number(a.inStock);
      return Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0");
    })
    .slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return catalog.products
    .filter(
      (p) =>
        p.id !== product.id &&
        Boolean(p.thumbnail) &&
        (p.categoryId === product.categoryId || p.beautyGroup === product.beautyGroup)
    )
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, limit);
}
