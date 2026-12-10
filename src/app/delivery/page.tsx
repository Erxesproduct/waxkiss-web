import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, ShieldCheck, Truck } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "Хүргэлт ба бүсчлэл | WAXKISS Mongolia",
  description:
    "WAXKISS Mongolia бүсчлэлтэй хүргэлтийн үнэ (10,000₮–18,000₮), 24–72 цагийн хүргэлтийн нөхцөл ба Peace Mall 1F дэлгүүрээс авах мэдээлэл.",
};

export default function DeliveryPage() {
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 76, maxWidth: 980 }}>
      <span className="eyebrow">
        <Truck size={13} /> DELIVERY &amp; ZONES
      </span>
      <h1 className="font-serif" style={{ fontSize: "clamp(32px, 4.4vw, 50px)", margin: "8px 0 12px" }}>
        Хүргэлтийн бүсчлэл ба журам
      </h1>
      <p style={{ fontSize: 15.5, color: "var(--cocoa-soft)", lineHeight: 1.7, marginBottom: 32 }}>
        {STORE_CONFIG.deliveryTimeframe} Хот доторх <strong>250,000₮</strong>-с дээш захиалгад
        хүргэлт үнэгүй.
      </p>

      <div style={{ display: "grid", gap: 14, marginBottom: 38 }}>
        {STORE_CONFIG.deliveryZones.map((zone) => (
          <div
            key={zone.id}
            style={{
              background: "#FFFFFF",
              border: "1px solid var(--pearl-strong)",
              borderRadius: 22,
              padding: 22,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 14,
              boxShadow: "var(--shadow-soft)",
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <h2 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 700 }}>{zone.title}</h2>
              <p style={{ margin: "0 0 6px", fontSize: 14, color: "var(--cocoa-soft)", lineHeight: 1.6 }}>
                {zone.description}
              </p>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "var(--cherry)", fontWeight: 600 }}>
                <Clock size={13} /> {zone.eta}
                {zone.freeThreshold && zone.freeThreshold > 0
                  ? ` · ${formatMnt(zone.freeThreshold)}+ үнэгүй`
                  : ""}
              </div>
            </div>
            <strong style={{ fontSize: 22, color: "var(--cherry)" }}>
              {zone.fee === 0 ? "Үнэгүй" : formatMnt(zone.fee)}
            </strong>
          </div>
        ))}
      </div>

      {/* Payment & Confirmation Rules */}
      <section
        id="payment"
        style={{
          background: "var(--blush-tint)",
          border: "1px solid var(--strawberry)",
          borderRadius: 24,
          padding: 26,
          marginBottom: 28,
          display: "grid",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 700 }}>
          <ShieldCheck size={18} color="var(--cherry)" /> Төлбөр ба захиалга баталгаажуулалт
        </div>
        <p style={{ margin: 0, fontSize: 14.5, color: "var(--cocoa-soft)", lineHeight: 1.7 }}>
          {STORE_CONFIG.paymentRule}
        </p>
      </section>

      {/* Pickup Store */}
      <section
        style={{
          background: "#FFFFFF",
          border: "1px solid var(--pearl)",
          borderRadius: 24,
          padding: 26,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div style={{ display: "grid", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 16 }}>
            <MapPin size={18} color="var(--cherry)" /> {STORE_CONFIG.officialStore.name}
          </div>
          <div style={{ fontSize: 14, color: "var(--cocoa-soft)" }}>
            {STORE_CONFIG.officialStore.address} · Утас: {STORE_CONFIG.officialStore.phone}
          </div>
        </div>
        <Link href="/products" className="btn btn-primary">
          Дэлгүүрээ үзэх
        </Link>
      </section>
    </div>
  );
}
