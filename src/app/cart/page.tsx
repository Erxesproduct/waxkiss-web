"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG, calculateZoneDeliveryFee } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const {
    cart,
    subtotal,
    selectedZoneId,
    setSelectedZoneId,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const activeZone =
    STORE_CONFIG.deliveryZones.find((z) => z.id === selectedZoneId) ||
    STORE_CONFIG.deliveryZones[0];
  const fee = cart.length === 0 ? 0 : calculateZoneDeliveryFee(activeZone, subtotal);

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "84px 24px", textAlign: "center" }}>
        <span className="eyebrow">
          <span className="eyebrow-dot" /> SHOPPING BAG
        </span>
        <h1 className="font-serif" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: "10px 0 14px" }}>
          Таны сагс хоосон байна
        </h1>
        <p style={{ color: "var(--cocoa-soft)", marginBottom: 24 }}>
          Вакс, хиймэл хумс, гель лак, сормуус &amp; хөмсөгний сонголтуудаас дуртай бүтээгдэхүүнээ сонгоорой.
        </p>
        <Link href="/products" className="btn btn-primary">
          Дэлгүүрээ үзэх <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 72 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 12,
          paddingBottom: 18,
          borderBottom: "1px solid var(--pearl-strong)",
          marginBottom: 26,
        }}
      >
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" /> SHOPPING BAG
          </span>
          <h1 className="font-serif" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: "6px 0 0" }}>
            Миний сагс ({cart.reduce((s, i) => s + i.quantity, 0)})
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          style={{
            border: "none",
            background: "none",
            color: "var(--cocoa-soft)",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Сагс цэвэрлэх
        </button>
      </div>

      <div
        className="split-2"
        style={{ gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 0.78fr)", alignItems: "start" }}
      >
        <div style={{ display: "grid", gap: 14 }}>
          {cart.map((item) => (
            <div key={`${item.productId}-${item.variantId || "base"}`} className="cart-row">
              <div
                style={{
                  position: "relative",
                  width: 88,
                  height: 108,
                  borderRadius: 14,
                  overflow: "hidden",
                  background: "var(--blush-tint)",
                }}
              >
                {item.image && (
                  <Image src={item.image} alt={item.name} fill sizes="88px" style={{ objectFit: "cover" }} />
                )}
              </div>

              <div style={{ minWidth: 0 }}>
                <Link
                  href={`/products/${item.productId}`}
                  style={{ fontSize: 15, fontWeight: 600, display: "block", lineHeight: 1.35 }}
                >
                  {item.name}
                </Link>
                {item.variantLabel && (
                  <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)", marginTop: 4 }}>
                    {item.variantLabel}
                  </div>
                )}
                <div style={{ fontSize: 13, color: "var(--cocoa-soft)", marginTop: 6 }}>
                  Нэгж үнэ: {formatMnt(item.unitPrice)}
                </div>
              </div>

              <div className="cart-row-price" style={{ display: "grid", gap: 10, justifyItems: "end" }}>
                <strong style={{ fontSize: 16.5, color: "var(--cherry)" }}>
                  {formatMnt(item.unitPrice * item.quantity)}
                </strong>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      borderRadius: 999,
                      border: "1px solid var(--pearl-strong)",
                      background: "var(--milky-cream)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                      style={{ width: 32, height: 32, border: "none", background: "none" }}
                      aria-label="Хасах"
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ minWidth: 26, display: "grid", placeItems: "center", fontSize: 13, fontWeight: 600 }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                      style={{ width: 32, height: 32, border: "none", background: "none" }}
                      aria-label="Нэмэх"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.variantId)}
                    style={{ border: "none", background: "none", color: "var(--cocoa-soft)", padding: 6 }}
                    aria-label="Устгах"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card with Zone Selector */}
        <div
          style={{
            background: "#FFFFFF",
            border: "1px solid var(--pearl-strong)",
            borderRadius: 24,
            padding: 24,
            boxShadow: "var(--shadow-soft)",
            display: "grid",
            gap: 14,
          }}
        >
          <h2 className="font-serif" style={{ fontSize: 24, margin: 0 }}>
            Захиалгын тооцоо
          </h2>

          <div>
            <label htmlFor="cart-zone" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
              Хүргэлтийн бүс сонгох
            </label>
            <select
              id="cart-zone"
              value={selectedZoneId}
              onChange={(e) => setSelectedZoneId(e.target.value)}
              className="soft-input"
              style={{ fontSize: 13.5 }}
            >
              {STORE_CONFIG.deliveryZones.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.title} ({z.fee === 0 ? "Үнэгүй" : formatMnt(z.fee)})
                </option>
              ))}
            </select>
            <div style={{ fontSize: 12, color: "var(--cocoa-soft)", marginTop: 6, lineHeight: 1.5 }}>
              {activeZone.description}
            </div>
          </div>

          <div style={{ display: "grid", gap: 8, paddingTop: 8, borderTop: "1px solid var(--pearl)", fontSize: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--cocoa-soft)" }}>
              <span>Барааны дүн</span>
              <span>{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--cocoa-soft)" }}>
              <span>Хүргэлтийн төлбөр</span>
              <span>{fee === 0 ? "Үнэгүй" : formatMnt(fee)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 18,
                fontWeight: 700,
                paddingTop: 10,
                borderTop: "1px solid var(--pearl)",
              }}
            >
              <span>Нийт төлөх</span>
              <span style={{ color: "var(--cherry)" }}>{formatMnt(subtotal + fee)}</span>
            </div>
          </div>

          <Link href="/checkout" className="btn btn-primary" style={{ width: "100%" }}>
            Захиалга баталгаажуулах <ArrowRight size={15} />
          </Link>

          <div style={{ fontSize: 12, color: "var(--cocoa-soft)", lineHeight: 1.55 }}>
            {STORE_CONFIG.deliveryTimeframe}
          </div>
        </div>
      </div>
    </div>
  );
}
