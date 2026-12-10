"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { getAllProducts } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = getAllProducts().filter((p) => wishlist.includes(p.id));

  if (saved.length === 0) {
    return (
      <div className="container" style={{ padding: "84px 24px", textAlign: "center" }}>
        <Heart size={36} color="var(--cherry)" style={{ margin: "0 auto 12px" }} />
        <h1 className="font-serif" style={{ fontSize: 36, margin: "0 0 12px" }}>
          Хадгалсан бүтээгдэхүүн алга
        </h1>
        <p style={{ color: "var(--cocoa-soft)", marginBottom: 24 }}>
          Таалагдсан гоо сайхны бүтээгдэхүүнээ зүрхэн дээр дарж энд хадгалаарай.
        </p>
        <Link href="/products" className="btn btn-primary">
          Дэлгүүрээ үзэх
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 72 }}>
      <span className="eyebrow">
        <span className="eyebrow-dot" /> SAVED FAVORITES
      </span>
      <h1 className="font-serif" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: "6px 0 26px" }}>
        Хадгалсан бүтээгдэхүүн ({saved.length})
      </h1>
      <div className="product-grid">
        {saved.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
