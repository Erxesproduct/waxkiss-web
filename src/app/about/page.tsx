import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "Бидний тухай | WAXKISS Mongolia",
  description:
    "WAXKISS Mongolia — Peace Mall 1 давхар 101 тоот. Илүүдэл үсний вакс, хиймэл хумс, маникюр, сормуус & хөмсөг, нүүр будалтын гоо сайхны дэлгүүр.",
};

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 76 }}>
      <div
        style={{
          paddingBottom: 22,
          borderBottom: "1px solid var(--pearl-strong)",
          marginBottom: 34,
        }}
      >
        <span className="eyebrow">
          <span className="eyebrow-dot" /> ABOUT WAXKISS
        </span>
        <h1 className="font-serif" style={{ fontSize: "clamp(34px, 4.6vw, 56px)", margin: "8px 0 0" }}>
          Sweet Beauty, Made For You.
        </h1>
      </div>

      <div className="split-2" style={{ marginBottom: 56, gap: 40 }}>
        <div style={{ display: "grid", gap: 18 }}>
          <h2 className="font-serif" style={{ fontSize: "clamp(26px, 3.2vw, 38px)", margin: 0, lineHeight: 1.12 }}>
            Өдөр бүрийн гоо сайхны жижигхэн баяр баясгалан
          </h2>
          <p style={{ margin: 0, fontSize: 15, color: "var(--cocoa-soft)", lineHeight: 1.8 }}>
            {catalog.shop.description}
          </p>

          <div
            style={{
              padding: 22,
              borderRadius: 22,
              background: "#FFFFFF",
              border: "1px solid var(--pearl-strong)",
              display: "grid",
              gap: 10,
              boxShadow: "var(--shadow-soft)",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--cherry)", letterSpacing: "0.14em" }}>
              АЛБАН ЁСНЫ ДЭЛГҮҮРИЙН ХАЯГ
            </div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{STORE_CONFIG.officialStore.name}</div>
            <div style={{ display: "flex", gap: 8, fontSize: 14, color: "var(--cocoa-soft)" }}>
              <MapPin size={16} color="var(--cherry)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{STORE_CONFIG.officialStore.address}</span>
            </div>
            <a
              href={`tel:${STORE_CONFIG.officialStore.phone}`}
              style={{ display: "inline-flex", gap: 8, fontSize: 14, fontWeight: 600 }}
            >
              <Phone size={15} color="var(--cherry)" /> {STORE_CONFIG.officialStore.phone}
            </a>
            <a
              href={`mailto:${STORE_CONFIG.officialStore.email}`}
              style={{ display: "inline-flex", gap: 8, fontSize: 14, color: "var(--cocoa-soft)" }}
            >
              <Mail size={15} color="var(--cherry)" /> {STORE_CONFIG.officialStore.email}
            </a>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/products" className="btn btn-primary">
              Дэлгүүрээ үзэх
            </Link>
            <a
              href={STORE_CONFIG.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Instagram <ArrowUpRight size={14} />
            </a>
            <a
              href={STORE_CONFIG.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Facebook <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            aspectRatio: "4 / 5",
            borderRadius: 28,
            overflow: "hidden",
            border: "1px solid var(--pearl-strong)",
            boxShadow: "var(--shadow-gloss)",
          }}
        >
          <Image
            src="/images/wax-ritual.webp"
            alt="WAXKISS Beauty Concept"
            fill
            sizes="(max-width: 960px) 100vw, 45vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
}
