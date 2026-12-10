"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import {
  BEAUTY_CATEGORIES,
  catalog,
  getAllProducts,
  getEffectivePricing,
  getGroupCount,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 24;

export function CatalogBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [group, setGroup] = useState<string>(searchParams.get("group") || "");
  const [catId, setCatId] = useState<string>(searchParams.get("cat") || "");
  const [brandId, setBrandId] = useState<string>(searchParams.get("brand") || "");
  const [saleOnly, setSaleOnly] = useState<boolean>(searchParams.get("sale") === "1");
  const [inStockOnly, setInStockOnly] = useState<boolean>(searchParams.get("instock") === "1");
  const [sort, setSort] = useState<string>(searchParams.get("sort") || "newest");
  const [query, setQuery] = useState<string>(searchParams.get("q") || "");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const searchKey = searchParams.toString();
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);
  if (prevSearchKey !== searchKey) {
    setPrevSearchKey(searchKey);
    setGroup(searchParams.get("group") || "");
    setCatId(searchParams.get("cat") || "");
    setBrandId(searchParams.get("brand") || "");
    setSaleOnly(searchParams.get("sale") === "1");
    setInStockOnly(searchParams.get("instock") === "1");
    setSort(searchParams.get("sort") || "newest");
    setQuery(searchParams.get("q") || "");
    setVisibleCount(PAGE_SIZE);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = getAllProducts().filter((p) => {
      if (group && p.beautyGroup !== group) return false;
      if (catId && String(p.categoryId) !== catId && String(p.parentCategoryId) !== catId) {
        return false;
      }
      if (brandId && String(p.brandId) !== brandId) return false;
      if (saleOnly && !getEffectivePricing(p).isOnSale) return false;
      if (inStockOnly && !p.inStock) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.brandName} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = getEffectivePricing(a).currentPrice ?? Number.MAX_SAFE_INTEGER;
      const pb = getEffectivePricing(b).currentPrice ?? Number.MAX_SAFE_INTEGER;
      if (sort === "price_asc") return pa - pb;
      if (sort === "price_desc") return pb - pa;
      if (sort === "bestseller") {
        const ba = Number(a.isBestseller) * 2 + Number(a.featured);
        const bb = Number(b.isBestseller) * 2 + Number(b.featured);
        if (bb !== ba) return bb - ba;
      }
      return Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0");
    });
  }, [group, catId, brandId, saleOnly, inStockOnly, sort, query]);

  const activeGroupMeta = BEAUTY_CATEGORIES.find((c) => c.slug === group);
  const heading = saleOnly
    ? "Хямдралтай бүтээгдэхүүн"
    : activeGroupMeta
      ? activeGroupMeta.titleMn
      : query
        ? `Хайлт: “${query}”`
        : "Бүх бүтээгдэхүүн";

  const clearAll = () => {
    setGroup("");
    setCatId("");
    setBrandId("");
    setSaleOnly(false);
    setInStockOnly(false);
    setQuery("");
    setSort("newest");
    setVisibleCount(PAGE_SIZE);
    router.replace("/products", { scroll: false });
  };

  const hasFilters = Boolean(group || catId || brandId || saleOnly || inStockOnly || query);

  return (
    <div className="container" style={{ paddingTop: 34, paddingBottom: 72 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          paddingBottom: 22,
          borderBottom: "1px solid var(--pearl-strong)",
          marginBottom: 22,
        }}
      >
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" /> WAXKISS CATALOG · {filtered.length} БҮТЭЭГДЭХҮҮН
          </span>
          <h1
            className="font-serif"
            style={{ fontSize: "clamp(30px, 4.2vw, 48px)", margin: "6px 0 0", lineHeight: 1.05 }}
          >
            {heading}
          </h1>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, width: "100%", maxWidth: 520 }}>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Вакс, CANNI, хиймэл хумс, сормуус хайх..."
            className="soft-input"
            style={{ flex: "1 1 200px" }}
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Эрэмбэлэх"
            className="soft-input"
            style={{ width: "auto", minWidth: 165 }}
          >
            <option value="newest">Шинэ нь эхэндээ</option>
            <option value="bestseller">Хамгийн их зарагдсан</option>
            <option value="price_asc">Үнэ: Бага → Их</option>
            <option value="price_desc">Үнэ: Их → Бага</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        <button
          type="button"
          onClick={() => {
            setGroup("");
            setCatId("");
            setVisibleCount(PAGE_SIZE);
          }}
          className={`filter-pill ${!group && !catId ? "active" : ""}`}
        >
          Бүгд ({catalog.products.length})
        </button>
        {BEAUTY_CATEGORIES.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => {
              setGroup(c.slug);
              setCatId("");
              setVisibleCount(PAGE_SIZE);
            }}
            className={`filter-pill ${group === c.slug ? "active" : ""}`}
          >
            {c.titleMn} ({getGroupCount(c.slug)})
          </button>
        ))}
      </div>

      {/* Secondary Filters: Brands, Sale, In-Stock */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 10,
          marginBottom: 26,
          padding: "12px 16px",
          borderRadius: 16,
          background: "#FFFFFF",
          border: "1px solid var(--pearl)",
        }}
      >
        <select
          value={brandId}
          onChange={(e) => {
            setBrandId(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          aria-label="Брэндээр шүүх"
          className="soft-input"
          style={{ width: "auto", padding: "8px 12px", fontSize: 13 }}
        >
          <option value="">Бүх брэнд ({catalog.brands.length})</option>
          {catalog.brands.map((br) => (
            <option key={br.id} value={String(br.id)}>
              {br.name} ({br.productCount})
            </option>
          ))}
        </select>

        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={saleOnly}
            onChange={(e) => {
              setSaleOnly(e.target.checked);
              setVisibleCount(PAGE_SIZE);
            }}
          />
          Зөвхөн хямдралтай
        </label>

        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              setVisibleCount(PAGE_SIZE);
            }}
          />
          Бэлэн байгаа
        </label>

        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            style={{
              marginLeft: "auto",
              border: "none",
              background: "var(--blush-tint)",
              color: "var(--cherry)",
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            Шүүлтүүр арилгах <X size={13} />
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "64px 20px",
            borderRadius: 24,
            background: "#FFFFFF",
            border: "1px solid var(--pearl)",
          }}
        >
          <p style={{ fontSize: 16, color: "var(--cocoa-soft)", marginBottom: 16 }}>
            Таны хайлтад тохирох бүтээгдэхүүн олдсонгүй.
          </p>
          <button type="button" onClick={clearAll} className="btn btn-primary">
            Бүх бүтээгдэхүүн харах
          </button>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {filtered.slice(0, visibleCount).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div style={{ textAlign: "center", marginTop: 36 }}>
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="btn btn-outline"
              >
                Цааш үзэх ({filtered.length - visibleCount} бүтээгдэхүүн үлдсэн)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
