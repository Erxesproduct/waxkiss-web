import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { STORE_CONFIG } from "@/lib/store-config";

export function Footer() {
  return (
    <footer className="site-footer">
      {/* Contrasting Editorial Brand Statement Strip */}
      <div
        style={{
          background: "linear-gradient(120deg, #49322F 0%, #5F3B3A 60%, #7B3644 100%)",
          color: "#FFF8F2",
          padding: "46px 0",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: "#F6C9D3",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              WAXKISS MONGOLIA · BEAUTY CONCEPT STORE
            </div>
            <div
              className="font-serif"
              style={{
                fontSize: "clamp(34px, 5vw, 56px)",
                lineHeight: 0.98,
                letterSpacing: "0.04em",
              }}
            >
              WAXKISS
            </div>
            <p
              style={{
                margin: "10px 0 0",
                fontSize: 14.5,
                color: "rgba(255, 248, 242, 0.84)",
                maxWidth: 460,
              }}
            >
              {STORE_CONFIG.taglineMn}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a
              href={STORE_CONFIG.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-soft"
              style={{ minHeight: 42, padding: "0 18px", fontSize: 12 }}
            >
              Instagram <ArrowUpRight size={14} />
            </a>
            <a
              href={STORE_CONFIG.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn btn-soft"
              style={{ minHeight: 42, padding: "0 18px", fontSize: 12 }}
            >
              Facebook <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Structured Manrope Navigation Columns */}
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-col-title">WAXKISS БРЭНД</div>
            <p
              style={{
                margin: "0 0 16px",
                fontSize: 13.5,
                color: "var(--cocoa-soft)",
                lineHeight: 1.7,
                maxWidth: 320,
              }}
            >
              Илүүдэл үсний вакс, вакс багц, хиймэл хумс, гель лак, сормуус &amp; хөмсөг болон
              гоо сайхны салоны мэргэжлийн хэрэглэл материалын албан ёсны дэлгүүр.
            </p>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--cherry)" }}>
              {STORE_CONFIG.taglineEn}
            </div>
          </div>

          <div>
            <div className="footer-col-title">БҮТЭЭГДЭХҮҮН</div>
            <ul className="footer-links">
              <li><Link href="/products?group=wax">Илүүдэл үсний вакс</Link></li>
              <li><Link href="/products?group=wax-kits">Вакс багцууд</Link></li>
              <li><Link href="/products?group=press-on-nails">Хиймэл хумс &amp; UV наалт</Link></li>
              <li><Link href="/products?group=manicure-pedicure">Маникюр &amp; педикюр</Link></li>
              <li><Link href="/products?group=lash-brow">Сормуус &amp; хөмсөг</Link></li>
              <li><Link href="/products?group=makeup">Нүүр будалт</Link></li>
              <li><Link href="/products?sale=1">Хямдралтай бүтээгдэхүүн</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">ҮЙЛЧИЛГЭЭ &amp; ХҮРГЭЛТ</div>
            <ul className="footer-links">
              <li><Link href="/delivery">Хүргэлтийн бүсчлэл (10,000₮–18,000₮)</Link></li>
              <li><Link href="/delivery#payment">Төлбөр ба баталгаажуулалт</Link></li>
              <li><Link href="/about">Бидний тухай</Link></li>
              <li><Link href="/orders">Миний захиалга</Link></li>
              <li><Link href="/wishlist">Хадгалсан бүтээгдэхүүн</Link></li>
              <li><Link href="/cart">Миний сагс</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">ХОЛБОО БАРИХ</div>
            <div style={{ display: "grid", gap: 11, fontSize: 13.5, color: "var(--cocoa-soft)" }}>
              <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
                <MapPin size={16} color="var(--cherry)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{STORE_CONFIG.officialStore.address}</span>
              </div>
              <a
                href={`tel:${STORE_CONFIG.officialStore.phone}`}
                style={{ display: "inline-flex", gap: 9, alignItems: "center", fontWeight: 600, color: "var(--cocoa)" }}
              >
                <Phone size={15} color="var(--cherry)" /> {STORE_CONFIG.officialStore.phone}
              </a>
              <a
                href={`mailto:${STORE_CONFIG.officialStore.email}`}
                style={{ display: "inline-flex", gap: 9, alignItems: "center", wordBreak: "break-all" }}
              >
                <Mail size={15} color="var(--cherry)" /> {STORE_CONFIG.officialStore.email}
              </a>
              <div
                style={{
                  marginTop: 4,
                  padding: "10px 12px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.72)",
                  border: "1px solid var(--pearl)",
                  fontSize: 12,
                  lineHeight: 1.55,
                }}
              >
                {STORE_CONFIG.deliveryTimeframe}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "22px 0 30px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            fontSize: 12.5,
            color: "var(--cocoa-soft)",
          }}
        >
          <div>© {new Date().getFullYear()} WAXKISS Mongolia. Бүх эрх хуулиар хамгаалагдсан.</div>
          <div>Улаанбаатар · Peace Mall 1 давхар, 101 тоот</div>
        </div>
      </div>
    </footer>
  );
}
