"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  BEAUTY_CATEGORIES,
  catalog,
  getGroupCount,
  getGroupSampleImage,
} from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";
import type { BeautyGroup } from "@/lib/types";

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, orders, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<BeautyGroup>("wax");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activeMeta =
    BEAUTY_CATEGORIES.find((c) => c.slug === activeGroup) || BEAUTY_CATEGORIES[0];
  const activeZochilCat = catalog.categories.find(
    (c) => c.id === activeMeta.zochilCategoryId
  );

  const toggleMegaFor = (group: BeautyGroup) => {
    if (megaOpen && activeGroup === group) {
      setMegaOpen(false);
    } else {
      setActiveGroup(group);
      setMegaOpen(true);
    }
  };

  return (
    <>
      {/* TOP SLIM ANNOUNCEMENT STRIP — Genuine Delivery Info Only */}
      <div className="announcement-strip">
        Хот дотор 24–72 цагийн бүсчлэлтэй хүргэлт · 250,000₮-с дээш хүргэлт үнэгүй · Peace Mall 1 давхар, 101 тоот
      </div>

      {/* SIGNATURE GLOSSY MILKY-CREAM HEADER */}
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          {/* LEFT: Mobile Trigger + WAXKISS Wordmark */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Цэс нээх"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={19} />
            </button>

            <Link
              href="/"
              className="brand-wrap"
              onClick={() => setMegaOpen(false)}
            >
              {catalog.shop.logo && (
                <span className="brand-logo-pill" style={{ padding: 2 }}>
                  <Image
                    src={catalog.shop.logo}
                    alt="WAXKISS"
                    width={38}
                    height={38}
                    priority
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </span>
              )}
              <span className="brand-wordmark">WAXKISS</span>
            </Link>
          </div>

          {/* CENTER: Manrope Medium/SemiBold Signature Navigation */}
          <nav className="desktop-nav" aria-label="Үндсэн цэс">
            <Link
              href="/"
              onClick={() => setMegaOpen(false)}
              className={`nav-link ${pathname === "/" ? "active" : ""}`}
            >
              НҮҮР
            </Link>
            <button
              type="button"
              className={`nav-link ${megaOpen && activeGroup === "wax" ? "active" : ""}`}
              aria-expanded={megaOpen && activeGroup === "wax"}
              onClick={() => toggleMegaFor("wax")}
            >
              ВАКС <ChevronDown size={13} />
            </button>
            <Link
              href="/products?group=wax-kits"
              onClick={() => setMegaOpen(false)}
              className="nav-link"
            >
              ВАКС БАГЦ
            </Link>
            <button
              type="button"
              className={`nav-link ${
                megaOpen &&
                (activeGroup === "press-on-nails" || activeGroup === "manicure-pedicure")
                  ? "active"
                  : ""
              }`}
              aria-expanded={megaOpen && activeGroup === "press-on-nails"}
              onClick={() => toggleMegaFor("press-on-nails")}
            >
              ХУМС <ChevronDown size={13} />
            </button>
            <Link
              href="/products?group=lash-brow"
              onClick={() => setMegaOpen(false)}
              className="nav-link"
            >
              СОРМУУС &amp; ХӨМСӨГ
            </Link>
            <Link
              href="/products?group=makeup"
              onClick={() => setMegaOpen(false)}
              className="nav-link"
            >
              BEAUTY
            </Link>
            <Link
              href="/products?sale=1"
              onClick={() => setMegaOpen(false)}
              className="nav-link nav-link-sale"
            >
              ХЯМДРАЛ
            </Link>
            <Link
              href="/about"
              onClick={() => setMegaOpen(false)}
              className={`nav-link ${pathname === "/about" ? "active" : ""}`}
            >
              БИДНИЙ ТУХАЙ
            </Link>
          </nav>

          {/* RIGHT: Search, Orders, Wishlist, Shopping Bag */}
          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Хайлт"
              onClick={() => {
                setMegaOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search size={17} />
            </button>
            <Link
              href="/orders"
              className="icon-btn mobile-hide-action"
              aria-label="Миний захиалга"
              onClick={() => setMegaOpen(false)}
            >
              <ClipboardList size={17} />
              {orders.length > 0 && <span className="badge-count">{orders.length}</span>}
            </Link>
            <Link
              href="/wishlist"
              className="icon-btn"
              aria-label="Хадгалсан"
              onClick={() => setMegaOpen(false)}
            >
              <Heart size={17} />
              {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label="Сагс"
              onClick={() => {
                setMegaOpen(false);
                setCartOpen(true);
              }}
            >
              <ShoppingBag size={17} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* REFINED SWEET BEAUTY MEGA MENU */}
      {megaOpen && (
        <>
          <div
            onClick={() => setMegaOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 57,
              background: "rgba(73, 50, 47, 0.18)",
            }}
          />
          <div className="mega-panel" role="dialog" aria-label="WAXKISS Ангилал">
            <div className="container">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 18,
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--pearl)",
                }}
              >
                <span className="eyebrow">
                  <Sparkles size={13} /> WAXKISS BEAUTY CATEGORIES · {catalog.products.length} БҮТЭЭГДЭХҮҮН
                </span>
                <button
                  type="button"
                  onClick={() => setMegaOpen(false)}
                  style={{
                    border: "1px solid var(--pearl-strong)",
                    background: "#FFFFFF",
                    borderRadius: 999,
                    padding: "6px 14px",
                    fontSize: 12,
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "var(--cocoa)",
                  }}
                >
                  Хаах <X size={13} />
                </button>
              </div>

              <div className="mega-grid">
                {/* Left Column: 6 Core Categories */}
                <div style={{ display: "grid", gap: 4 }}>
                  {BEAUTY_CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onMouseEnter={() => setActiveGroup(cat.slug)}
                      onClick={() => setActiveGroup(cat.slug)}
                      className={`mega-cat-item ${activeGroup === cat.slug ? "active" : ""}`}
                    >
                      <span>{cat.titleMn}</span>
                      <span style={{ fontSize: 12, color: "var(--cocoa-soft)", fontWeight: 500 }}>
                        {getGroupCount(cat.slug)}
                      </span>
                    </button>
                  ))}
                  <Link
                    href="/products"
                    onClick={() => setMegaOpen(false)}
                    className="mega-cat-item"
                    style={{ color: "var(--cherry)", marginTop: 4 }}
                  >
                    <span>Бүх бүтээгдэхүүн</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Center Column: Subcategories & Brands */}
                <div style={{ display: "grid", gap: 22 }}>
                  <div>
                    <div
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: "var(--cherry)",
                        textTransform: "uppercase",
                        marginBottom: 12,
                      }}
                    >
                      {activeMeta.titleEn} · {activeMeta.titleMn}
                    </div>
                    <p
                      style={{
                        margin: "0 0 14px",
                        fontSize: 13.5,
                        color: "var(--cocoa-soft)",
                        lineHeight: 1.6,
                      }}
                    >
                      {activeMeta.description}
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: 8,
                      }}
                    >
                      <Link
                        href={`/products?group=${activeMeta.slug}`}
                        onClick={() => setMegaOpen(false)}
                        style={{
                          padding: "9px 12px",
                          borderRadius: 12,
                          background: "#FFFFFF",
                          border: "1px solid var(--strawberry)",
                          fontSize: 13,
                          fontWeight: 600,
                          color: "var(--cherry)",
                        }}
                      >
                        Бүх {activeMeta.titleMn.toLowerCase()} ({getGroupCount(activeMeta.slug)})
                      </Link>
                      {(activeZochilCat?.children || [])
                        .filter((ch) => ch.productCount > 0 || ch.id === 177682)
                        .slice(0, 7)
                        .map((ch) => (
                          <Link
                            key={ch.id}
                            href={`/products?cat=${ch.id}`}
                            onClick={() => setMegaOpen(false)}
                            style={{
                              padding: "9px 12px",
                              borderRadius: 12,
                              background: "#FFFFFF",
                              border: "1px solid var(--pearl)",
                              fontSize: 12.5,
                              fontWeight: 500,
                              color: "var(--cocoa)",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {ch.name}
                          </Link>
                        ))}
                    </div>
                  </div>

                  <div style={{ paddingTop: 14, borderTop: "1px solid var(--pearl)" }}>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: "var(--cocoa-soft)",
                        textTransform: "uppercase",
                        marginBottom: 10,
                      }}
                    >
                      АЛБАН ЁСНЫ БРЭНДҮҮД
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {catalog.brands.map((br) => (
                        <Link
                          key={br.id}
                          href={`/products?brand=${br.id}`}
                          onClick={() => setMegaOpen(false)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: 999,
                            background: "#FFFFFF",
                            border: "1px solid var(--pearl)",
                            fontSize: 12,
                            fontWeight: 600,
                          }}
                        >
                          {br.name} ({br.productCount})
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Genuine Category Visual Card */}
                <Link
                  href={`/products?group=${activeMeta.slug}`}
                  onClick={() => setMegaOpen(false)}
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 5",
                    borderRadius: 22,
                    overflow: "hidden",
                    border: "1px solid var(--pearl-strong)",
                    background: activeMeta.accentTint,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: 20,
                  }}
                >
                  <Image
                    src={getGroupSampleImage(activeMeta.slug)}
                    alt={activeMeta.titleMn}
                    fill
                    sizes="310px"
                    style={{ objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(73,50,47,0.02) 38%, rgba(73,50,47,0.78) 100%)",
                    }}
                  />
                  <div style={{ position: "relative", zIndex: 1, color: "#FFF8F2" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", opacity: 0.9 }}>
                      {activeMeta.eyebrow}
                    </div>
                    <div className="font-serif" style={{ fontSize: 24, margin: "4px 0 8px" }}>
                      {activeMeta.titleMn}
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 12,
                        fontWeight: 600,
                        background: "rgba(255,248,242,0.92)",
                        color: "var(--cocoa)",
                        padding: "7px 14px",
                        borderRadius: 999,
                      }}
                    >
                      Үзэх <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}

      {/* DEDICATED MOBILE NAVIGATION DRAWER — Large Touch Targets */}
      {mobileOpen && (
        <>
          <div className="overlay-backdrop" onClick={() => setMobileOpen(false)} />
          <aside className="drawer-panel drawer-panel-left" aria-label="Гар утасны цэс">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                borderBottom: "1px solid var(--pearl)",
                background: "#FFFFFF",
              }}
            >
              <span className="brand-wordmark" style={{ fontSize: 22 }}>
                WAXKISS
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Хаах"
              >
                <X size={19} />
              </button>
            </div>

            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "14px 20px 28px",
                display: "grid",
                gap: 6,
                alignContent: "start",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  minHeight: 46,
                  padding: "0 14px",
                  borderRadius: 14,
                  border: "1px solid var(--pearl-strong)",
                  background: "#FFFFFF",
                  color: "var(--cocoa-soft)",
                  fontSize: 14,
                  marginBottom: 8,
                }}
              >
                <Search size={16} color="var(--cherry)" /> Бүтээгдэхүүн хайх...
              </button>

              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                style={{
                  minHeight: 46,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 12px",
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                Нүүр
              </Link>

              <Link
                href="/products?sale=1"
                onClick={() => setMobileOpen(false)}
                style={{
                  minHeight: 46,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 12px",
                  borderRadius: 12,
                  background: "var(--blush-tint)",
                  color: "var(--cherry)",
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                <span>Хямдралтай бүтээгдэхүүн</span>
                <ArrowRight size={15} />
              </Link>

              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "var(--cocoa-soft)",
                  padding: "12px 12px 4px",
                  textTransform: "uppercase",
                }}
              >
                Ангилалууд
              </div>

              {BEAUTY_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products?group=${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    minHeight: 48,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 12px",
                    borderRadius: 12,
                    borderBottom: "1px solid var(--pearl)",
                    fontSize: 15,
                    fontWeight: 600,
                  }}
                >
                  <span>{cat.titleMn}</span>
                  <span style={{ fontSize: 12.5, color: "var(--cocoa-soft)" }}>
                    {getGroupCount(cat.slug)}
                  </span>
                </Link>
              ))}

              <div style={{ display: "grid", gap: 4, marginTop: 10 }}>
                <Link
                  href="/delivery"
                  onClick={() => setMobileOpen(false)}
                  style={{ minHeight: 44, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 14, fontWeight: 500, color: "var(--cocoa-soft)" }}
                >
                  Хүргэлт ба бүсчлэл
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  style={{ minHeight: 44, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 14, fontWeight: 500, color: "var(--cocoa-soft)" }}
                >
                  Бидний тухай · Peace Mall 1F
                </Link>
                <Link
                  href="/orders"
                  onClick={() => setMobileOpen(false)}
                  style={{ minHeight: 44, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 14, fontWeight: 500, color: "var(--cocoa-soft)" }}
                >
                  Миний захиалга ({orders.length})
                </Link>
              </div>

              <div
                style={{
                  marginTop: 14,
                  padding: 14,
                  borderRadius: 16,
                  background: "#FFFFFF",
                  border: "1px solid var(--pearl)",
                  fontSize: 12.5,
                  color: "var(--cocoa-soft)",
                  lineHeight: 1.6,
                }}
              >
                <strong style={{ color: "var(--cocoa)", display: "block", marginBottom: 4 }}>
                  {STORE_CONFIG.officialStore.name}
                </strong>
                {STORE_CONFIG.officialStore.address}
                <br />
                Утас: <a href={`tel:${STORE_CONFIG.officialStore.phone}`}>{STORE_CONFIG.officialStore.phone}</a>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
