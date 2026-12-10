"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { STORE_CONFIG } from "@/lib/store-config";

export function NewsletterBox() {
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    try {
      const list = JSON.parse(localStorage.getItem("waxkiss_newsletter_local") || "[]");
      if (!list.includes(email.trim())) {
        list.push(email.trim());
        localStorage.setItem("waxkiss_newsletter_local", JSON.stringify(list));
      }
    } catch {}
    setSaved(true);
    setEmail("");
  };

  return (
    <section className="container" style={{ marginTop: 78 }}>
      <div
        style={{
          borderRadius: 30,
          padding: "clamp(28px, 5vw, 56px)",
          background:
            "radial-gradient(circle at 90% 15%, rgba(245, 185, 159, 0.36), transparent 48%), linear-gradient(135deg, #FCE4EB 0%, #FFF6F0 60%, #FBEAE2 100%)",
          border: "1px solid var(--strawberry)",
          boxShadow: "var(--shadow-gloss)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 28,
          alignItems: "center",
        }}
      >
        <div>
          <span className="eyebrow">
            <Mail size={13} /> WAXKISS BEAUTY CLUB
          </span>
          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(28px, 3.8vw, 44px)",
              lineHeight: 1.06,
              margin: "10px 0 12px",
            }}
          >
            A LITTLE BEAUTY IN YOUR INBOX
          </h2>
          <p style={{ margin: 0, fontSize: 15, color: "var(--cocoa-soft)", lineHeight: 1.65 }}>
            Шинэ бүтээгдэхүүн, онцгой санал, гоо сайхны зөвлөгөөг хамгийн түрүүнд аваарай.
          </p>
        </div>

        <div>
          {saved ? (
            <div
              style={{
                padding: 18,
                borderRadius: 18,
                background: "#FFFFFF",
                border: "1px solid var(--strawberry)",
                display: "grid",
                gap: 8,
                fontSize: 13.5,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--cherry)", fontWeight: 700 }}>
                <CheckCircle2 size={18} /> Таны хүсэлт тэмдэглэгдлээ
              </div>
              <div style={{ color: "var(--cocoa-soft)", lineHeight: 1.55 }}>
                Имэйл мэдэгдлийн автоматжуулалт erxes 3.0 CRM холбогдсоноор идэвхжинэ. Шинэ
                бүтээгдэхүүний мэдээллийг яг одоо албан ёсны Instagram хуудаснаас дагаж аваарай.
              </div>
              <a
                href={STORE_CONFIG.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                style={{ width: "fit-content", minHeight: 38, fontSize: 12 }}
              >
                Instagram дагах <ArrowUpRight size={13} />
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Таны имэйл хаяг..."
                  className="soft-input"
                  style={{ flex: "1 1 210px", borderRadius: 999 }}
                />
                <button type="submit" className="btn btn-primary">
                  Бүртгүүлэх
                </button>
              </div>
              <div style={{ fontSize: 12, color: "var(--cocoa-soft)" }}>
                Шинэ бүтээгдэхүүн, гоо сайхны зөвлөгөө · Албан ёсны Instagram{" "}
                <a
                  href={STORE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "var(--cherry)", fontWeight: 600 }}
                >
                  {STORE_CONFIG.social.instagramHandle}
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
