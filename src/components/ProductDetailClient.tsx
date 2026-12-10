"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Check,
  ChevronRight,
  Expand,
  Heart,
  MapPin,
  Minus,
  Play,
  Plus,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { BEAUTY_CATEGORIES, formatMnt, getEffectivePricing } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "./ProductCard";

const BEAUTY_FAQS = [
  {
    q: "Хүргэлт хэд хоногт, ямар үнэтэй хийгддэг вэ?",
    a: "Захиалга баталгаажсанаас хойш 24–72 цагийн дотор хүргэнэ. Хотын А, В, С бүсэд 10,000₮, С бүсээс гадагш 18,000₮, орон нутгийн унаанд хүргэхэд 15,000₮. 250,000₮-с дээш хот дотор хүргэлт үнэгүй.",
  },
  {
    q: "Дэлгүүр дээрээс өөрөө очиж авч болох уу?",
    a: "Тийм, PEACE MALL shopping center 1 давхар 101 тоот дахь WAXKISS дэлгүүрээс хүргэлтийн төлбөргүйгээр өөрөө очиж авах боломжтой (Утас: 77006620).",
  },
  {
    q: "Захиалга хэрхэн баталгаажих вэ?",
    a: STORE_CONFIG.paymentRule,
  },
];

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const images = product.images.length > 0 ? product.images : [product.thumbnail].filter(Boolean);
  const [activeImage, setActiveImage] = useState(images[0] || "");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const selectedVariant = product.variants[selectedVariantIdx];
  const pricing = getEffectivePricing(product);
  const wishlisted = isWishlisted(product.id);
  const groupMeta = BEAUTY_CATEGORIES.find((c) => c.slug === product.beautyGroup);

  const handleAdd = () => {
    addToCart(product, qty, selectedVariant);
  };

  return (
    <div className="container" style={{ paddingTop: 26, paddingBottom: 92 }}>
      {/* Breadcrumb */}
      <nav
        aria-label="Замчлал"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 6,
          fontSize: 12.5,
          color: "var(--cocoa-soft)",
          marginBottom: 22,
        }}
      >
        <Link href="/">Нүүр</Link>
        <ChevronRight size={13} />
        <Link href="/products">Дэлгүүр</Link>
        {groupMeta && (
          <>
            <ChevronRight size={13} />
            <Link href={`/products?group=${groupMeta.slug}`}>{groupMeta.titleMn}</Link>
          </>
        )}
        <ChevronRight size={13} />
        <span style={{ color: "var(--cocoa)", fontWeight: 600 }}>{product.name}</span>
      </nav>

      {/* Main Split Gallery + Info */}
      <div className="split-2" style={{ alignItems: "start", gap: 40 }}>
        {/* Left: Large Gallery + Zoom */}
        <div style={{ display: "grid", gap: 12 }}>
          <div
            style={{
              position: "relative",
              aspectRatio: "4 / 5",
              borderRadius: 26,
              overflow: "hidden",
              background: "linear-gradient(145deg, #FFF7F9 0%, #F9EFEA 100%)",
              border: "1px solid var(--pearl-strong)",
              boxShadow: "var(--shadow-soft)",
            }}
          >
            {activeImage && (
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 48vw"
                style={{ objectFit: "cover", cursor: "zoom-in" }}
                onClick={() => setZoomOpen(true)}
              />
            )}
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Зураг томруулах"
              style={{
                position: "absolute",
                right: 14,
                bottom: 14,
                zIndex: 2,
                padding: "8px 13px",
                borderRadius: 999,
                border: "1px solid var(--pearl)",
                background: "rgba(255, 248, 242, 0.92)",
                fontSize: 12,
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Expand size={14} /> Томруулах
            </button>
          </div>

          {images.length > 1 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  style={{
                    position: "relative",
                    width: 74,
                    height: 92,
                    borderRadius: 14,
                    overflow: "hidden",
                    padding: 0,
                    border:
                      activeImage === img
                        ? "2px solid var(--cherry)"
                        : "1px solid var(--pearl-strong)",
                    background: "#FFFFFF",
                  }}
                >
                  <Image src={img} alt={`${product.name} ${i + 1}`} fill sizes="74px" style={{ objectFit: "cover" }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Purchase Panel */}
        <div style={{ display: "grid", gap: 18 }}>
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 8 }}>
              {product.brandName && (
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: "var(--blush-tint)",
                    color: "var(--cherry)",
                    fontSize: 11.5,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                  }}
                >
                  {product.brandName}
                </span>
              )}
              {product.categoryName && (
                <span style={{ fontSize: 12.5, color: "var(--cocoa-soft)", fontWeight: 500 }}>
                  {product.categoryName}
                </span>
              )}
            </div>

            <h1
              className="font-serif"
              style={{
                fontSize: "clamp(26px, 3.2vw, 40px)",
                margin: "0 0 12px",
                lineHeight: 1.12,
              }}
            >
              {product.name}
            </h1>

            {/* Price & Genuine Discount */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 28, fontWeight: 700, color: "var(--cherry)" }}>
                {formatMnt(pricing.currentPrice)}
              </strong>
              {pricing.originalPrice !== null && (
                <>
                  <span style={{ fontSize: 16, color: "var(--cocoa-soft)", textDecoration: "line-through" }}>
                    {formatMnt(pricing.originalPrice)}
                  </span>
                  <span
                    style={{
                      background: "var(--cherry)",
                      color: "#FFFFFF",
                      fontSize: 12,
                      fontWeight: 700,
                      padding: "3px 10px",
                      borderRadius: 999,
                    }}
                  >
                    -{pricing.discountPercent}%
                  </span>
                </>
              )}
            </div>

            {/* Verified Inventory Status */}
            <div
              style={{
                marginTop: 12,
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "6px 12px",
                borderRadius: 999,
                background: product.inStock ? "#EEF8F1" : "#F8EEF0",
                color: product.inStock ? "#236B3D" : "var(--cherry)",
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              <Check size={14} />
              {product.inStock ? "Бэлэн байгаа" : "Одоогоор дууссан"}
            </div>
          </div>

          {/* Variants if available */}
          {product.variants.length > 0 && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Сонголт</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {product.variants.map((v, idx) => (
                  <button
                    key={String(v.id)}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`filter-pill ${selectedVariantIdx === idx ? "active" : ""}`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Bag + Wishlist */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: 999,
                border: "1.5px solid var(--pearl-strong)",
                background: "#FFFFFF",
                height: 48,
              }}
            >
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{ width: 42, height: 48, border: "none", background: "none" }}
                aria-label="Тоо хасах"
              >
                <Minus size={15} />
              </button>
              <span style={{ minWidth: 34, textAlign: "center", fontWeight: 700, fontSize: 15 }}>
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                style={{ width: 42, height: 48, border: "none", background: "none" }}
                aria-label="Тоо нэмэх"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock || pricing.currentPrice === null}
              onClick={handleAdd}
              className="btn btn-primary"
              style={{ flex: "1 1 200px", minHeight: 48 }}
            >
              <ShoppingBag size={16} /> {product.inStock ? "Сагсанд нэмэх" : "Дууссан"}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Хадгалах"
              className="icon-btn"
              style={{
                width: 48,
                height: 48,
                background: wishlisted ? "var(--cherry)" : "#FFFFFF",
                color: wishlisted ? "#FFFFFF" : "var(--cocoa)",
              }}
            >
              <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Product Video Link if present */}
          {product.videoUrl && (
            <a
              href={product.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-soft"
              style={{ width: "fit-content", minHeight: 42, fontSize: 12.5 }}
            >
              <Play size={14} fill="currentColor" /> Бүтээгдэхүүний бичлэг үзэх
            </a>
          )}

          {/* Description */}
          {product.description && (
            <div
              style={{
                padding: 20,
                borderRadius: 20,
                background: "#FFFFFF",
                border: "1px solid var(--pearl)",
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--cherry)", letterSpacing: "0.12em", marginBottom: 8 }}>
                БҮТЭЭГДЭХҮҮНИЙ ТАЙЛБАР
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  color: "var(--cocoa-soft)",
                  lineHeight: 1.75,
                  whiteSpace: "pre-line",
                }}
              >
                {product.description}
              </p>
            </div>
          )}

          {/* Zone Delivery Summary Card */}
          <div
            style={{
              padding: 20,
              borderRadius: 20,
              background: "var(--blush-tint)",
              border: "1px solid var(--strawberry)",
              display: "grid",
              gap: 10,
              fontSize: 13.5,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, color: "var(--cocoa)" }}>
              <Truck size={17} color="var(--cherry)" /> Хүргэлт ба дэлгүүрээс авах
            </div>
            <div style={{ color: "var(--cocoa-soft)", lineHeight: 1.6 }}>
              • {STORE_CONFIG.deliveryTimeframe}
              <br />
              • Хотын А, В, С бүс: <strong>10,000₮</strong> · С бүсээс гадагш: <strong>18,000₮</strong> · Орон нутаг: <strong>15,000₮</strong>
              <br />
              • <strong>250,000₮</strong>-с дээш захиалгад хот дотор хүргэлт үнэгүй.
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: "var(--cocoa)" }}>
              <MapPin size={15} color="var(--cherry)" />
              <span>{STORE_CONFIG.officialStore.address} (Үнэгүй очиж авах)</span>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--cherry)", letterSpacing: "0.12em" }}>
              ТҮГЭЭМЭЛ АСУУЛТУУД
            </div>
            {BEAUTY_FAQS.map((item) => (
              <details
                key={item.q}
                style={{
                  padding: "13px 16px",
                  borderRadius: 16,
                  background: "#FFFFFF",
                  border: "1px solid var(--pearl)",
                }}
              >
                <summary style={{ fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
                  {item.q}
                </summary>
                <p style={{ margin: "10px 0 0", fontSize: 13, color: "var(--cocoa-soft)", lineHeight: 1.65 }}>
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section style={{ marginTop: 72 }}>
          <span className="eyebrow">
            <span className="eyebrow-dot" /> YOU MAY ALSO LOVE
          </span>
          <h2 className="font-serif" style={{ fontSize: "clamp(26px, 3vw, 38px)", margin: "6px 0 22px" }}>
            Төстэй бүтээгдэхүүнүүд
          </h2>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Add-to-Bag Bar */}
      <div className="mobile-sticky-pdp">
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 11.5, color: "var(--cocoa-soft)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {product.name}
          </div>
          <strong style={{ fontSize: 16, color: "var(--cherry)" }}>
            {formatMnt(pricing.currentPrice)}
          </strong>
        </div>
        <button
          type="button"
          disabled={!product.inStock || pricing.currentPrice === null}
          onClick={handleAdd}
          className="btn btn-primary"
          style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
        >
          <ShoppingBag size={14} /> Сагслах
        </button>
      </div>

      {/* Fullscreen Image Zoom Lightbox */}
      {zoomOpen && activeImage && (
        <div
          onClick={() => setZoomOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 110,
            background: "rgba(73, 50, 47, 0.86)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Хаах"
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "none",
              background: "#FFFFFF",
              color: "var(--cocoa)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <X size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(760px, 92vw)",
              height: "min(84vh, 820px)",
              borderRadius: 24,
              overflow: "hidden",
              background: "#FFF8F2",
            }}
          >
            <Image src={activeImage} alt={product.name} fill sizes="92vw" style={{ objectFit: "contain" }} />
          </div>
        </div>
      )}
    </div>
  );
}
