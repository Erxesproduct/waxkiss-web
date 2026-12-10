"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

const FREE_DELIVERY_GOAL = 250000;

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    subtotal,
    deliveryFee,
    setCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!cartOpen) return null;

  const remainingForFree = Math.max(0, FREE_DELIVERY_GOAL - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_GOAL) * 100));

  return (
    <>
      <div className="overlay-backdrop" onClick={() => setCartOpen(false)} />
      <aside className="drawer-panel" aria-label="Миний сагс">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 20px",
            borderBottom: "1px solid var(--pearl)",
            background: "#FFFFFF",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <ShoppingBag size={18} color="var(--cherry)" />
            <strong style={{ fontSize: 15, fontWeight: 700 }}>
              Миний сагс ({cart.reduce((s, i) => s + i.quantity, 0)})
            </strong>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Хаах"
          >
            <X size={18} />
          </button>
        </div>

        {/* Free Delivery Progress Bar (verified 250,000₮ threshold from waxkiss.mn) */}
        {cart.length > 0 && (
          <div
            style={{
              padding: "12px 20px",
              background: "var(--blush-tint)",
              borderBottom: "1px solid var(--pearl)",
              fontSize: 12.5,
            }}
          >
            {remainingForFree > 0 ? (
              <span>
                Хот дотор <strong>үнэгүй хүргүүлэхэд</strong> {formatMnt(remainingForFree)} дутуу байна
              </span>
            ) : (
              <span style={{ color: "var(--cherry)", fontWeight: 700 }}>
                Баяр хүргэе! Таны захиалга хот дотор үнэгүй хүргэгдэх нөхцөл хангалаа.
              </span>
            )}
            <div
              style={{
                marginTop: 7,
                height: 6,
                borderRadius: 999,
                background: "#FFFFFF",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progressPct}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, var(--soft-pink), var(--cherry))",
                  borderRadius: 999,
                  transition: "width 0.25s ease",
                }}
              />
            </div>
          </div>
        )}

        <div style={{ flex: 1, overflowY: "auto", padding: 18 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 16px" }}>
              <p style={{ color: "var(--cocoa-soft)", marginBottom: 18, fontSize: 14.5 }}>
                Таны сагс одоогоор хоосон байна.
              </p>
              <Link
                href="/products"
                className="btn btn-primary"
                onClick={() => setCartOpen(false)}
              >
                Дэлгүүрээ үзэх
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 14 }}>
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || "base"}`}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "74px minmax(0, 1fr)",
                    gap: 14,
                    padding: 12,
                    borderRadius: 16,
                    background: "#FFFFFF",
                    border: "1px solid var(--pearl)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: 74,
                      height: 92,
                      borderRadius: 12,
                      overflow: "hidden",
                      background: "var(--blush-tint)",
                    }}
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="74px"
                        style={{ objectFit: "cover" }}
                      />
                    )}
                  </div>

                  <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                    <Link
                      href={`/products/${item.productId}`}
                      onClick={() => setCartOpen(false)}
                      style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.35 }}
                    >
                      {item.name}
                    </Link>
                    {item.variantLabel && (
                      <div style={{ fontSize: 12, color: "var(--cocoa-soft)" }}>
                        {item.variantLabel}
                      </div>
                    )}

                    <div
                      style={{
                        marginTop: "auto",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          borderRadius: 999,
                          border: "1px solid var(--pearl-strong)",
                          background: "var(--milky-cream)",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1, item.variantId)
                          }
                          style={{ width: 28, height: 28, border: "none", background: "none" }}
                          aria-label="Хасах"
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ minWidth: 24, textAlign: "center", fontSize: 12.5, fontWeight: 600 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1, item.variantId)
                          }
                          style={{ width: 28, height: 28, border: "none", background: "none" }}
                          aria-label="Нэмэх"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <strong style={{ fontSize: 13.5 }}>
                          {formatMnt(item.unitPrice * item.quantity)}
                        </strong>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          style={{ border: "none", background: "none", color: "var(--cocoa-soft)", padding: 4 }}
                          aria-label="Устгах"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div
            style={{
              padding: 20,
              borderTop: "1px solid var(--pearl)",
              background: "#FFFFFF",
              display: "grid",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, color: "var(--cocoa-soft)" }}>
              <span>Барааны дүн</span>
              <span>{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--cocoa-soft)" }}>
              <span>Хүргэлт (бүсчлэлээр)</span>
              <span>{deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 16.5,
                fontWeight: 700,
                paddingTop: 8,
                borderTop: "1px solid var(--pearl)",
              }}
            >
              <span>Нийт дүн</span>
              <span style={{ color: "var(--cherry)" }}>{formatMnt(subtotal + deliveryFee)}</span>
            </div>
            <div style={{ fontSize: 11.5, color: "var(--cocoa-soft)" }}>
              {STORE_CONFIG.deliveryTimeframe}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 4 }}>
              <Link
                href="/cart"
                className="btn btn-outline"
                style={{ minHeight: 42 }}
                onClick={() => setCartOpen(false)}
              >
                Сагс
              </Link>
              <Link
                href="/checkout"
                className="btn btn-primary"
                style={{ minHeight: 42 }}
                onClick={() => setCartOpen(false)}
              >
                Захиалах
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
