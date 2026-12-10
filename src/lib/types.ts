export type BeautyGroup =
  | "wax"
  | "wax-kits"
  | "press-on-nails"
  | "manicure-pedicure"
  | "lash-brow"
  | "makeup";

export type WaxSubtype =
  | "hard-wax"
  | "roll-on"
  | "sugar-wax"
  | "wax-kit"
  | "heater"
  | "pre-post-care"
  | "wax-care";

export interface DeliveryZone {
  id: string;
  title: string;
  description: string;
  fee: number;
  freeThreshold: number | null;
  isCountryside: boolean;
  isPickup?: boolean;
  eta: string;
}

export interface ShopMeta {
  id: number;
  name: string;
  logo: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  deliveryRule: string;
  paymentRule: string;
  deliveryTimeframe: string;
  deliveryZones: DeliveryZone[];
}

export interface SubCategory {
  id: number;
  name: string;
  parentId: number;
  productCount: number;
  image: string;
}

export interface Category {
  id: number;
  name: string;
  productCount: number;
  image: string;
  children: SubCategory[];
}

export interface Brand {
  id: number;
  name: string;
  productCount: number;
  image: string;
}

export interface Banner {
  id: number;
  title: string;
  image: string;
  url: string;
}

export interface ProductVideo {
  productId: number;
  title: string;
  videoUrl: string;
  thumbnail: string;
  categoryId: number | null;
}

export interface ProductVariant {
  id: number | string;
  label: string;
  price: number | null;
  salePrice: number | null;
  stock: number | null;
}

export interface Product {
  id: number;
  name: string;
  sku: string;
  price: number | null;
  salePrice: number | null;
  stock: number;
  inStock: boolean;
  featured: boolean;
  isBestseller: boolean;
  categoryId: number | null;
  categoryName: string;
  parentCategoryId: number | null;
  parentCategoryName: string;
  beautyGroup: BeautyGroup;
  waxSubtype: WaxSubtype | null;
  brandId: number | null;
  brandName: string;
  thumbnail: string;
  hoverImage: string;
  images: string[];
  description: string;
  videoUrl: string | null;
  options: unknown[];
  variants: ProductVariant[];
  createdAt: string;
  sourceUrl: string;
}

export interface Catalog {
  importedAt: string;
  source: string;
  shop: ShopMeta;
  categories: Category[];
  brands: Brand[];
  banners: Banner[];
  videos: ProductVideo[];
  bestsellerIds: number[];
  products: Product[];
}

export interface CartItem {
  productId: number;
  variantId?: string | number;
  variantLabel?: string;
  name: string;
  image: string;
  unitPrice: number;
  originalPrice?: number | null;
  quantity: number;
}

export type OrderStatus =
  | "pending_payment"
  | "payment_confirmed"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface LocalOrder {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  paymentMode: "qpay_pending_admin_setup" | "bank_transfer_pending";
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  district?: string;
  note?: string;
  deliveryZoneId: string;
  deliveryZoneTitle: string;
  deliveryFee: number;
  subtotal: number;
  total: number;
  items: CartItem[];
}
