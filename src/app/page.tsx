import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play, Sparkles } from "lucide-react";
import {
  BEAUTY_CATEGORIES,
  catalog,
  getBestSellers,
  getGroupCount,
  getGroupSampleImage,
  getNewArrivals,
  getProductsByGroup,
  getSaleProducts,
} from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { ProductCard } from "@/components/ProductCard";
import { WaxWorldSection } from "@/components/WaxWorldSection";
import { NewsletterBox } from "@/components/NewsletterBox";

const BENTO_SPANS = [
  "bento-span-5",
  "bento-span-4",
  "bento-span-3",
  "bento-span-4",
  "bento-span-4",
  "bento-span-4",
];

export default function HomePage() {
  const bestSellers = getBestSellers(8);
  const waxProducts = [
    ...getProductsByGroup("wax"),
    ...getProductsByGroup("wax-kits"),
  ]
    .filter((p) => Boolean(p.thumbnail))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock));

  const nailProducts = [
    ...getProductsByGroup("press-on-nails"),
    ...getProductsByGroup("manicure-pedicure"),
  ]
    .filter((p) => Boolean(p.thumbnail))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, 4);

  const lashProducts = getProductsByGroup("lash-brow")
    .filter((p) => Boolean(p.thumbnail))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, 4);

  const saleProducts = getSaleProducts(8);
  const newArrivals = getNewArrivals(
    8,
    bestSellers.map((p) => p.id)
  );

  // Curated social gallery using verified WAXKISS product photography & official banner
  const socialGalleryItems = [
    ...catalog.banners.slice(0, 1).map((b) => ({
      image: b.image,
      caption: "WAXKISS Mongolia · Албан ёсны кампанит зураг",
      href: STORE_CONFIG.social.instagram,
      platform: "Instagram",
    })),
    ...bestSellers.slice(0, 5).map((p, i) => ({
      image: p.thumbnail,
      caption: p.name,
      href: i % 2 === 0 ? STORE_CONFIG.social.instagram : STORE_CONFIG.social.facebook,
      platform: i % 2 === 0 ? "Instagram" : "Facebook",
    })),
  ].slice(0, 6);

  return (
    <div>
      {/* 04. HERO SECTION — STRAWBERRY MILK × GLOSSY BEAUTY CAMPAIGN */}
      <section className="waxkiss-hero">
        <Image
          src="/images/hero-campaign.webp"
          alt="WAXKISS Sweet Beauty Campaign"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="waxkiss-hero-img"
        />
        <div className="waxkiss-hero-overlay" />

        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 2,
            paddingTop: 56,
            paddingBottom: 56,
          }}
        >
          <div style={{ maxWidth: 590 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 14px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.85)",
                border: "1px solid var(--strawberry)",
                marginBottom: 20,
                boxShadow: "0 6px 18px rgba(200, 61, 80, 0.08)",
              }}
            >
              <Sparkles size={13} color="var(--cherry)" />
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "var(--cherry)",
                  textTransform: "uppercase",
                }}
              >
                WAXKISS MONGOLIA · {catalog.products.length} BEAUTY ESSENTIALS
              </span>
            </div>

            <h1
              className="font-serif"
              style={{
                fontSize: "clamp(40px, 5.6vw, 72px)",
                lineHeight: 1.02,
                margin: 0,
                color: "var(--cocoa)",
              }}
            >
              A LITTLE MORE BEAUTY,
              <br />
              A LITTLE MORE YOU.
            </h1>

            <p
              style={{
                margin: "18px 0 28px",
                fontSize: "clamp(15.5px, 1.4vw, 18.5px)",
                color: "var(--cocoa-soft)",
                lineHeight: 1.65,
                maxWidth: 460,
                fontWeight: 500,
              }}
            >
              Өдөр бүрийн гоо сайхны жижигхэн баяр баясгалан.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/products" className="btn btn-primary" style={{ minHeight: 50 }}>
                ДЭЛГҮҮРЭЭ ҮЗЭХ <ArrowRight size={15} />
              </Link>
              <Link href="#wax-world" className="btn btn-soft" style={{ minHeight: 50 }}>
                ВАКСНЫ ЕРТӨНЦ
              </Link>
            </div>

            <div
              style={{
                marginTop: 30,
                display: "flex",
                flexWrap: "wrap",
                gap: "8px 22px",
                fontSize: 12.5,
                fontWeight: 600,
                color: "var(--cocoa-soft)",
              }}
            >
              <span>• Peace Mall 1 давхар, 101 тоот</span>
              <span>• 24–72 цагийн хүргэлт</span>
              <span>• 250,000₮+ үнэгүй хүргэлт</span>
            </div>
          </div>
        </div>
      </section>

      {/* A. CATEGORY DISCOVERY — Asymmetric Rounded Editorial Bento */}
      <section className="container" style={{ paddingTop: 68 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 26,
          }}
        >
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" /> SHOP BY CATEGORY
            </span>
            <h2
              className="font-serif"
              style={{ fontSize: "clamp(28px, 3.6vw, 44px)", margin: "6px 0 0", lineHeight: 1.08 }}
            >
              Гоо сайхны ангиллууд
            </h2>
          </div>
          <Link
            href="/products"
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "var(--cherry)",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            Бүх бүтээгдэхүүн ({catalog.products.length}) <ArrowRight size={14} />
          </Link>
        </div>

        <div className="bento-categories">
          {BEAUTY_CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.slug}
              href={`/products?group=${cat.slug}`}
              className={`bento-card ${BENTO_SPANS[idx] || "bento-span-4"}`}
              style={{ background: cat.accentTint }}
            >
              <Image
                src={getGroupSampleImage(cat.slug)}
                alt={cat.titleMn}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(73,50,47,0.03) 34%, rgba(73,50,47,0.78) 100%)",
                }}
              />
              <div style={{ position: "relative", zIndex: 1, color: "#FFF8F2" }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: "#F6C9D3" }}>
                  {cat.titleEn} · {getGroupCount(cat.slug)}
                </div>
                <h3
                  className="font-serif"
                  style={{ fontSize: "clamp(21px, 2.2vw, 28px)", margin: "4px 0 6px", lineHeight: 1.12 }}
                >
                  {cat.titleMn}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 12.5,
                    color: "rgba(255,248,242,0.86)",
                    lineHeight: 1.45,
                    maxWidth: 320,
                  }}
                >
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* B. BEST SELLERS — "ХАМГИЙН ИХ ХАЙРЛАГДСАН" */}
      <section className="container" style={{ paddingTop: 76 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" /> BEST SELLERS
            </span>
            <h2
              className="font-serif"
              style={{ fontSize: "clamp(28px, 3.6vw, 44px)", margin: "6px 0 0", lineHeight: 1.08 }}
            >
              ХАМГИЙН ИХ ХАЙРЛАГДСАН
            </h2>
          </div>
          <Link
            href="/products?sort=bestseller"
            className="btn btn-outline"
            style={{ minHeight: 40, padding: "0 18px", fontSize: 12 }}
          >
            Бүгдийг үзэх <ArrowRight size={13} />
          </Link>
        </div>

        <div className="product-grid">
          {bestSellers.map((p, idx) => (
            <ProductCard key={p.id} product={p} priority={idx < 4} />
          ))}
        </div>
      </section>

      {/* C. WAX WORLD — Interactive Signature Section */}
      <WaxWorldSection waxProducts={waxProducts} />

      {/* D. SWEET NAIL STUDIO */}
      <section className="container" style={{ paddingTop: 76 }}>
        <div className="studio-split" style={{ marginBottom: 26 }}>
          <div
            style={{
              borderRadius: 28,
              padding: "clamp(24px, 3.5vw, 38px)",
              background:
                "linear-gradient(145deg, #FCE7EE 0%, #FFF7F2 60%, #FBEAE2 100%)",
              border: "1px solid var(--strawberry)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> SWEET NAIL STUDIO
              </span>
              <h2
                className="font-serif"
                style={{ fontSize: "clamp(28px, 3.4vw, 42px)", margin: "10px 0 12px", lineHeight: 1.08 }}
              >
                Гялалзсан, цэвэрхэн маникюрын ертөнц
              </h2>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--cocoa-soft)", lineHeight: 1.65 }}>
                Хиймэл хумс (Almond, Coffin, Ballerina, Oval), гэрэлд хатдаг UV гель наалт, CANNI
                гель лак болон маникюр, педикюрийн мэргэжлийн бүх хэрэглэл.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <Link href="/products?group=press-on-nails" className="btn btn-primary" style={{ minHeight: 42, fontSize: 12 }}>
                Хиймэл хумс ({getGroupCount("press-on-nails")})
              </Link>
              <Link href="/products?group=manicure-pedicure" className="btn btn-soft" style={{ minHeight: 42, fontSize: 12 }}>
                Гель лак &amp; маникюр ({getGroupCount("manicure-pedicure")})
              </Link>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              borderRadius: 28,
              overflow: "hidden",
              minHeight: 320,
              border: "1px solid var(--pearl-strong)",
              boxShadow: "var(--shadow-soft)",
            }}
          >
            <Image
              src="/images/nail-lash.webp"
              alt="WAXKISS Sweet Nail Studio"
              fill
              sizes="(max-width: 960px) 100vw, 55vw"
              style={{ objectFit: "cover", objectPosition: "center 45%" }}
            />
          </div>
        </div>

        <div className="product-grid">
          {nailProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* E. LASH & BROW STUDIO */}
      <section className="container" style={{ paddingTop: 76 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" /> LASH &amp; BROW STUDIO
            </span>
            <h2
              className="font-serif"
              style={{ fontSize: "clamp(28px, 3.6vw, 44px)", margin: "6px 0 0", lineHeight: 1.08 }}
            >
              Сормуус &amp; хөмсөгний студи
            </h2>
          </div>
          <Link
            href="/products?group=lash-brow"
            className="btn btn-outline"
            style={{ minHeight: 40, padding: "0 18px", fontSize: 12 }}
          >
            Бүх сормуус &amp; хөмсөг ({getGroupCount("lash-brow")}) <ArrowRight size={13} />
          </Link>
        </div>

        <div className="product-grid">
          {lashProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* F. SPECIAL OFFERS — "A LITTLE TREAT FOR YOU" (Real Active Discounts ONLY) */}
      {saleProducts.length > 0 && (
        <section
          style={{
            marginTop: 76,
            padding: "66px 0",
            background: "linear-gradient(180deg, #FBF0F3 0%, #FFF8F2 100%)",
            borderTop: "1px solid var(--pearl)",
            borderBottom: "1px solid var(--pearl)",
          }}
        >
          <div className="container">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 14,
                marginBottom: 24,
              }}
            >
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" /> SPECIAL OFFERS · {saleProducts.length} ОНЦГОЙ ҮНЭ
                </span>
                <h2
                  className="font-serif"
                  style={{ fontSize: "clamp(28px, 3.8vw, 46px)", margin: "6px 0 0", lineHeight: 1.06 }}
                >
                  A LITTLE TREAT FOR YOU
                </h2>
              </div>
              <Link
                href="/products?sale=1"
                className="btn btn-primary"
                style={{ minHeight: 40, padding: "0 18px", fontSize: 12 }}
              >
                Бүх хямдрал үзэх <ArrowRight size={13} />
              </Link>
            </div>

            <div className="product-grid">
              {saleProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* G. NEW ARRIVALS — Genuinely Recently Added Products (Distinct from Best Sellers) */}
      <section className="container" style={{ paddingTop: 76 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" /> JUST LANDED
            </span>
            <h2
              className="font-serif"
              style={{ fontSize: "clamp(28px, 3.6vw, 44px)", margin: "6px 0 0", lineHeight: 1.08 }}
            >
              Шинээр ирсэн бүтээгдэхүүнүүд
            </h2>
          </div>
          <Link
            href="/products?sort=newest"
            className="btn btn-outline"
            style={{ minHeight: 40, padding: "0 18px", fontSize: 12 }}
          >
            Шинэ бүгд <ArrowRight size={13} />
          </Link>
        </div>

        <div className="product-grid">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* H. VIDEO & TUTORIALS — Verified Website Video Content + Official Reels */}
      <section className="container" style={{ paddingTop: 76 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" /> VIDEO &amp; TUTORIALS
            </span>
            <h2
              className="font-serif"
              style={{ fontSize: "clamp(28px, 3.6vw, 44px)", margin: "6px 0 0", lineHeight: 1.08 }}
            >
              Бичлэг ба хэрэглэх заавар
            </h2>
          </div>
          <a
            href={STORE_CONFIG.social.instagram}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 13, fontWeight: 700, color: "var(--cherry)", display: "inline-flex", alignItems: "center", gap: 5 }}
          >
            Instagram Reels үзэх <ArrowUpRight size={14} />
          </a>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {catalog.videos.map((vid) => (
            <div
              key={vid.productId}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                background: "#FFFFFF",
                border: "1px solid var(--pearl)",
                boxShadow: "var(--shadow-soft)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <a
                href={vid.videoUrl}
                target="_blank"
                rel="noreferrer"
                style={{ position: "relative", aspectRatio: "16 / 10", display: "block", overflow: "hidden" }}
              >
                {vid.thumbnail && (
                  <Image
                    src={vid.thumbnail}
                    alt={vid.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    style={{ objectFit: "cover" }}
                  />
                )}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(73, 50, 47, 0.28)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <span
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      background: "rgba(255, 248, 242, 0.94)",
                      color: "var(--cherry)",
                      display: "grid",
                      placeItems: "center",
                      boxShadow: "0 10px 26px rgba(73, 50, 47, 0.25)",
                    }}
                  >
                    <Play size={24} fill="currentColor" />
                  </span>
                </div>
              </a>
              <div style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--cherry)", letterSpacing: "0.12em" }}>
                    OFFICIAL PRODUCT VIDEO
                  </div>
                  <h3 style={{ margin: "4px 0 0", fontSize: 16, fontWeight: 700 }}>{vid.title}</h3>
                </div>
                <Link href={`/products/${vid.productId}`} className="btn btn-outline" style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}>
                  Бараа үзэх
                </Link>
              </div>
            </div>
          ))}

          {/* Official Instagram Video Channel Card */}
          <a
            href={STORE_CONFIG.social.instagram}
            target="_blank"
            rel="noreferrer"
            style={{
              borderRadius: 24,
              overflow: "hidden",
              background: "linear-gradient(135deg, #FCE4EB 0%, #F9EFE7 100%)",
              border: "1px solid var(--strawberry)",
              padding: 26,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 16,
              boxShadow: "var(--shadow-soft)",
            }}
          >
            <div>
              <span className="eyebrow">
                <Play size={13} /> INSTAGRAM REELS
              </span>
              <h3 className="font-serif" style={{ fontSize: 28, margin: "10px 0 8px", lineHeight: 1.12 }}>
                Вакс болон хумс арчилгааны богино бичлэгүүд
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: "var(--cocoa-soft)", lineHeight: 1.6 }}>
                Албан ёсны {STORE_CONFIG.social.instagramHandle} хуудсаар бодит хэрэглээний заавар,
                шинэ өнгөний свотч болон видео зөвлөгөөнүүдийг үзээрэй.
              </p>
            </div>
            <span className="btn btn-primary" style={{ width: "fit-content", minHeight: 42, fontSize: 12 }}>
              Instagram руу орох <ArrowUpRight size={14} />
            </span>
          </a>
        </div>
      </section>

      {/* I. SOCIAL MEDIA GALLERY — "LOVE IT. SHARE IT. WAXKISS IT." */}
      <section className="container" style={{ paddingTop: 76 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" /> SOCIAL GALLERY · {STORE_CONFIG.social.instagramHandle}
            </span>
            <h2
              className="font-serif"
              style={{ fontSize: "clamp(28px, 3.8vw, 46px)", margin: "6px 0 0", lineHeight: 1.06 }}
            >
              LOVE IT. SHARE IT. WAXKISS IT.
            </h2>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <a
              href={STORE_CONFIG.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ minHeight: 40, padding: "0 16px", fontSize: 12 }}
            >
              Instagram <ArrowUpRight size={13} />
            </a>
            <a
              href={STORE_CONFIG.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ minHeight: 40, padding: "0 16px", fontSize: 12 }}
            >
              Facebook <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))",
            gap: 14,
          }}
        >
          {socialGalleryItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              style={{
                position: "relative",
                aspectRatio: "1 / 1",
                borderRadius: 20,
                overflow: "hidden",
                border: "1px solid var(--pearl)",
                background: "var(--blush-tint)",
                display: "block",
              }}
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 18vw"
                  style={{ objectFit: "cover" }}
                />
              )}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 58%, rgba(73,50,47,0.72) 100%)",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  padding: 12,
                  color: "#FFF8F2",
                  fontSize: 11.5,
                  fontWeight: 600,
                }}
              >
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.platform}
                </span>
                <ArrowUpRight size={14} style={{ flexShrink: 0 }} />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* J. NEWSLETTER / COMMUNITY */}
      <NewsletterBox />
    </div>
  );
}
