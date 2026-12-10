"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, LocalOrder, Product, ProductVariant } from "./types";
import { getEffectivePricing } from "./catalog";
import { STORE_CONFIG, calculateZoneDeliveryFee } from "./store-config";

const CART_KEY = "waxkiss_cart_v1";
const WISHLIST_KEY = "waxkiss_wishlist_v1";
const ORDERS_KEY = "waxkiss_orders_v1";
const ZONE_KEY = "waxkiss_zone_v1";

interface StoreContextValue {
  cart: CartItem[];
  wishlist: number[];
  orders: LocalOrder[];
  selectedZoneId: string;
  cartCount: number;
  subtotal: number;
  deliveryFee: number;
  cartOpen: boolean;
  searchOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setSelectedZoneId: (zoneId: string) => void;
  addToCart: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  updateQuantity: (productId: number, quantity: number, variantId?: string | number) => void;
  removeFromCart: (productId: number, variantId?: string | number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  placeOrder: (input: {
    customerName: string;
    phone: string;
    email?: string;
    address: string;
    district?: string;
    note?: string;
    deliveryZoneId: string;
    paymentMode: "qpay_pending_admin_setup" | "bank_transfer_pending";
  }) => LocalOrder;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<LocalOrder[]>([]);
  const [selectedZoneId, setSelectedZoneId] = useState<string>(STORE_CONFIG.deliveryZones[0].id);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const rawCart = localStorage.getItem(CART_KEY);
        if (rawCart) setCart(JSON.parse(rawCart));
        const rawWish = localStorage.getItem(WISHLIST_KEY);
        if (rawWish) setWishlist(JSON.parse(rawWish));
        const rawOrders = localStorage.getItem(ORDERS_KEY);
        if (rawOrders) setOrders(JSON.parse(rawOrders));
        const rawZone = localStorage.getItem(ZONE_KEY);
        if (rawZone && STORE_CONFIG.deliveryZones.some((z) => z.id === rawZone)) {
          setSelectedZoneId(rawZone);
        }
      } catch {
        // Ignore corrupted local storage
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ZONE_KEY, selectedZoneId);
    } catch {}
  }, [selectedZoneId, hydrated]);

  const addToCart = useCallback(
    (product: Product, quantity = 1, variant?: ProductVariant) => {
      const pricing = getEffectivePricing(product);
      const unitPrice =
        variant?.salePrice && variant.salePrice > 0
          ? variant.salePrice
          : variant?.price ?? pricing.currentPrice ?? 0;
      if (unitPrice <= 0) return;

      const keyVariantId = variant?.id;
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.variantId === keyVariantId
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId: keyVariantId,
            variantLabel: variant?.label,
            name: product.name,
            image: product.thumbnail,
            unitPrice,
            originalPrice: pricing.originalPrice,
            quantity,
          },
        ];
      });
      setCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: number, quantity: number, variantId?: string | number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter((i) => !(i.productId === productId && i.variantId === variantId))
        );
        return;
      }
      setCart((prev) =>
        prev.map((i) =>
          i.productId === productId && i.variantId === variantId
            ? { ...i, quantity }
            : i
        )
      );
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: number, variantId?: string | number) => {
      setCart((prev) =>
        prev.filter((i) => !(i.productId === productId && i.variantId === variantId))
      );
    },
    []
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const activeZone =
    STORE_CONFIG.deliveryZones.find((z) => z.id === selectedZoneId) ||
    STORE_CONFIG.deliveryZones[0];

  const deliveryFee = useMemo(
    () => (cart.length === 0 ? 0 : calculateZoneDeliveryFee(activeZone, subtotal)),
    [activeZone, cart.length, subtotal]
  );

  const placeOrder: StoreContextValue["placeOrder"] = useCallback(
    (input) => {
      const zone =
        STORE_CONFIG.deliveryZones.find((z) => z.id === input.deliveryZoneId) ||
        STORE_CONFIG.deliveryZones[0];
      const fee = calculateZoneDeliveryFee(zone, subtotal);
      const orderNumber = `WK-${Date.now().toString().slice(-6)}`;
      const order: LocalOrder = {
        orderNumber,
        createdAt: new Date().toISOString(),
        status: "pending_payment",
        paymentMode: input.paymentMode,
        customerName: input.customerName.trim(),
        phone: input.phone.trim(),
        email: input.email?.trim() || undefined,
        address: input.address.trim(),
        district: input.district?.trim() || undefined,
        note: input.note?.trim() || undefined,
        deliveryZoneId: zone.id,
        deliveryZoneTitle: zone.title,
        deliveryFee: fee,
        subtotal,
        total: subtotal + fee,
        items: [...cart],
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      return order;
    },
    [cart, subtotal]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      selectedZoneId,
      cartCount,
      subtotal,
      deliveryFee,
      cartOpen,
      searchOpen,
      setCartOpen,
      setSearchOpen,
      setSelectedZoneId,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
    }),
    [
      cart,
      wishlist,
      orders,
      selectedZoneId,
      cartCount,
      subtotal,
      deliveryFee,
      cartOpen,
      searchOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
