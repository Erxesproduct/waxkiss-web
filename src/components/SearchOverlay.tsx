"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { formatMnt, getAllProducts, getEffectivePricing } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const QUICK_TAGS = ["HARD WAX", "CANNI", "PRESS ON", "UV GEL", "LASH", "HEATER", "SUGAR WAX"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return getAllProducts()
      .filter((p) =>
        `${p.name} ${p.categoryName} ${p.brandName} ${p.description}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [query]);

  if (!searchOpen) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <>
      <div className="overlay-backdrop" onClick={() => setSearchOpen(false)} />
      <div
        role="dialog"
        aria-label="WAXKISS Хайлт"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 95,
          background: "rgba(255, 248, 242, 0.98)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--pearl-strong)",
          boxShadow: "0 20px 54px rgba(73, 50, 47, 0.14)",
          padding: "24px 0 30px",
        }}
      >
        <div className="container" style={{ maxWidth: 860 }}>
          <form
            onSubmit={submit}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "#FFFFFF",
              border: "1.5px solid var(--strawberry)",
              borderRadius: 999,
              padding: "6px 8px 6px 18px",
            }}
          >
            <Search size={18} color="var(--cherry)" />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Вакс, CANNI гель лак, хиймэл хумс, сормуус хайх..."
              style={{
                flex: 1,
                minWidth: 0,
                background: "transparent",
                border: "none",
                fontSize: 15,
                outline: "none",
              }}
            />
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(false)}
              aria-label="Хаах"
            >
              <X size={18} />
            </button>
          </form>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                className="filter-pill"
                style={{ padding: "6px 13px", fontSize: 12 }}
                onClick={() => {
                  setSearchOpen(false);
                  router.push(`/products?q=${encodeURIComponent(tag)}`);
                }}
              >
                {tag}
              </button>
            ))}
          </div>

          {matches.length > 0 && (
            <div style={{ display: "grid", gap: 8, marginTop: 18 }}>
              {matches.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  onClick={() => setSearchOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "8px 12px",
                    borderRadius: 14,
                    background: "#FFFFFF",
                    border: "1px solid var(--pearl)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                    {p.thumbnail && (
                      <Image
                        src={p.thumbnail}
                        alt={p.name}
                        width={44}
                        height={54}
                        style={{
                          width: 44,
                          height: 54,
                          objectFit: "cover",
                          borderRadius: 10,
                          flexShrink: 0,
                        }}
                      />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 13.5,
                          fontWeight: 600,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {p.name}
                      </div>
                      <div style={{ fontSize: 11.5, color: "var(--cocoa-soft)" }}>
                        {p.categoryName}
                      </div>
                    </div>
                  </div>
                  <strong style={{ fontSize: 13.5, color: "var(--cherry)", flexShrink: 0 }}>
                    {formatMnt(getEffectivePricing(p).currentPrice)}
                  </strong>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
