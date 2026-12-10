"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { WAX_SUBFILTERS } from "@/lib/catalog";
import type { Product, WaxSubtype } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function WaxWorldSection({ waxProducts }: { waxProducts: Product[] }) {
  const [sub, setSub] = useState<WaxSubtype | "all">("all");

  const visibleProducts = useMemo(() => {
    const filtered =
      sub === "all"
        ? waxProducts
        : waxProducts.filter((p) => p.waxSubtype === sub);
    const list = filtered.length > 0 ? filtered : waxProducts;
    return list.slice(0, 4);
  }, [sub, waxProducts]);

  return (
    <section
      id="wax-world"
      style={{
        marginTop: 76,
        padding: "70px 0",
        background:
          "linear-gradient(180deg, #FDEEF2 0%, #FFF5EF 55%, #FFF8F2 100%)",
        borderTop: "1px solid var(--pearl)",
        borderBottom: "1px solid var(--pearl)",
      }}
    >
      <div className="container">
        <div className="studio-split" style={{ marginBottom: 30 }}>
          {/* Editorial Wax Ritual Poster */}
          <div
            style={{
              position: "relative",
              borderRadius: 28,
              overflow: "hidden",
              minHeight: 390,
              border: "1px solid var(--pearl-strong)",
              boxShadow: "var(--shadow-gloss)",
            }}
          >
            <Image
              src="/images/wax-ritual.webp"
              alt="WAXKISS Wax Ritual"
              fill
              sizes="(max-width: 960px) 100vw, 42vw"
              style={{ objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(73,50,47,0.06) 35%, rgba(73,50,47,0.78) 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 24,
                right: 24,
                bottom: 24,
                color: "#FFF8F2",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "#F6C9D3",
                  textTransform: "uppercase",
                }}
              >
                SIGNATURE WAX WORLD · {waxProducts.length} БҮТЭЭГДЭХҮҮН
              </span>
              <h2
                className="font-serif"
                style={{
                  fontSize: "clamp(28px, 3.4vw, 42px)",
                  lineHeight: 1.05,
                  margin: "8px 0 10px",
                }}
              >
                YOUR SMOOTHEST BEAUTY RITUAL
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: 14, opacity: 0.92, lineHeight: 1.6 }}>
                Вакс арчилгаанд хэрэгтэй бүх зүйл нэг дор.
              </p>
              <Link href="/products?group=wax" className="btn btn-soft" style={{ minHeight: 42 }}>
                Бүх вакс үзэх <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right: Interactive Subtype Filter + Curated Highlight Grid */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> WAX WORLD · ВАКСНЫ ЕРТӨНЦ
              </span>
              <h3
                className="font-serif"
                style={{
                  fontSize: "clamp(26px, 3vw, 38px)",
                  margin: "8px 0 10px",
                  lineHeight: 1.1,
                }}
              >
                Гэртээ ч, салонд ч төгс гөлгөр мэдрэмж
              </h3>
              <p style={{ margin: "0 0 18px", fontSize: 14.5, color: "var(--cocoa-soft)", lineHeight: 1.65 }}>
                Хатуу вакс, өнхрүүш вакс, натурал сахар, иж бүрэн вакс багц, халаагч аппарат болон
                ваксны өмнөх ба дараах арчилгааны бүх хэрэглэл.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {WAX_SUBFILTERS.map((f) => (
                  <button
                    key={f.slug}
                    type="button"
                    onClick={() => setSub(f.slug)}
                    className={`filter-pill ${sub === f.slug ? "active" : ""}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 14,
              }}
            >
              <Link
                href="/products?group=wax-kits"
                style={{
                  padding: 18,
                  borderRadius: 20,
                  background: "#FFFFFF",
                  border: "1px solid var(--pearl)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--cherry)", letterSpacing: "0.12em" }}>
                  COMPLETE SET
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, margin: "4px 0" }}>Вакс багцууд</div>
                <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)" }}>
                  Анхлан хэрэглэгчдэд бэлэн иж бүрэн ком →
                </div>
              </Link>
              <Link
                href="/products?cat=151594"
                style={{
                  padding: 18,
                  borderRadius: 20,
                  background: "#FFFFFF",
                  border: "1px solid var(--pearl)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--cherry)", letterSpacing: "0.12em" }}>
                  WAX HEATERS
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, margin: "4px 0" }}>Халаагч аппарат</div>
                <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)" }}>
                  Температур тохируулагчтай салоны аппаратууд →
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="product-grid">
          {visibleProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
