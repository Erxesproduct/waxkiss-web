"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG, calculateZoneDeliveryFee } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, selectedZoneId, setSelectedZoneId, placeOrder } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState("Сүхбаатар дүүрэг");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [paymentMode, setPaymentMode] = useState<
    "qpay_pending_admin_setup" | "bank_transfer_pending"
  >("qpay_pending_admin_setup");
  const [error, setError] = useState("");

  const activeZone =
    STORE_CONFIG.deliveryZones.find((z) => z.id === selectedZoneId) ||
    STORE_CONFIG.deliveryZones[0];
  const deliveryFee = calculateZoneDeliveryFee(activeZone, subtotal);
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "84px 24px", textAlign: "center" }}>
        <h1 className="font-serif" style={{ fontSize: 36, margin: "0 0 12px" }}>
          Таны сагс хоосон байна
        </h1>
        <Link href="/products" className="btn btn-primary">
          Бүтээгдэхүүн сонгох
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setError("Хүлээн авагчийн нэр болон утасны дугаараа оруулна уу.");
      return;
    }
    if (!activeZone.isPickup && !address.trim()) {
      setError("Хүргэлтийн дэлгэрэнгүй хаягаа оруулна уу.");
      return;
    }

    setError("");
    const order = placeOrder({
      customerName,
      phone,
      email,
      district: activeZone.isPickup ? "Peace Mall 1 давхар, 101 тоот" : district,
      address: activeZone.isPickup ? STORE_CONFIG.officialStore.address : address,
      note,
      deliveryZoneId: activeZone.id,
      paymentMode,
    });
    router.push(`/orders?new=${encodeURIComponent(order.orderNumber)}`);
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 72 }}>
      <Link
        href="/cart"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 13,
          fontWeight: 600,
          color: "var(--cocoa-soft)",
          marginBottom: 18,
        }}
      >
        <ArrowLeft size={14} /> Сагс руу буцах
      </Link>

      <h1 className="font-serif" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: "0 0 24px" }}>
        Захиалга бүртгүүлэх
      </h1>

      <form
        onSubmit={handleSubmit}
        className="split-2"
        style={{ gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 0.85fr)", alignItems: "start" }}
      >
        {/* Left: Form */}
        <div style={{ display: "grid", gap: 22 }}>
          {/* 1. Delivery Zones */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid var(--pearl)",
              borderRadius: 24,
              padding: 24,
              display: "grid",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15 }}>
              <Truck size={18} color="var(--cherry)" /> 1. Хүргэлтийн бүс сонгох
            </div>

            <div style={{ display: "grid", gap: 10 }}>
              {STORE_CONFIG.deliveryZones.map((zone) => {
                const zoneFee = calculateZoneDeliveryFee(zone, subtotal);
                const selected = zone.id === activeZone.id;
                return (
                  <label
                    key={zone.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 12,
                      padding: 14,
                      borderRadius: 16,
                      border: selected
                        ? "1.5px solid var(--cherry)"
                        : "1px solid var(--pearl-strong)",
                      background: selected ? "var(--blush-tint)" : "#FFFFFF",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <input
                        type="radio"
                        name="deliveryZone"
                        checked={selected}
                        onChange={() => setSelectedZoneId(zone.id)}
                        style={{ marginTop: 3 }}
                      />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700 }}>{zone.title}</div>
                        <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)", marginTop: 3, lineHeight: 1.5 }}>
                          {zone.description} · <em>{zone.eta}</em>
                        </div>
                      </div>
                    </div>
                    <strong style={{ fontSize: 14, color: "var(--cherry)", whiteSpace: "nowrap" }}>
                      {zoneFee === 0 ? "Үнэгүй" : formatMnt(zoneFee)}
                    </strong>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 2. Customer Details */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid var(--pearl)",
              borderRadius: 24,
              padding: 24,
              display: "grid",
              gap: 14,
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 15 }}>2. Хүлээн авагчийн мэдээлэл</div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              <div>
                <label htmlFor="ck-name" style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                  Нэр *
                </label>
                <input
                  id="ck-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Жишээ: Анужин"
                  className="soft-input"
                />
              </div>
              <div>
                <label htmlFor="ck-phone" style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                  Утасны дугаар *
                </label>
                <input
                  id="ck-phone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="88001122"
                  className="soft-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ck-email" style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                Имэйл (заавал биш)
              </label>
              <input
                id="ck-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="soft-input"
              />
            </div>

            {!activeZone.isPickup && (
              <>
                <div>
                  <label htmlFor="ck-district" style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                    Дүүрэг / Аймаг
                  </label>
                  <select
                    id="ck-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="soft-input"
                  >
                    <option value="Сүхбаатар дүүрэг">Сүхбаатар дүүрэг</option>
                    <option value="Чингэлтэй дүүрэг">Чингэлтэй дүүрэг</option>
                    <option value="Баянзүрх дүүрэг">Баянзүрх дүүрэг</option>
                    <option value="Хан-Уул дүүрэг">Хан-Уул дүүрэг</option>
                    <option value="Баянгол дүүрэг">Баянгол дүүрэг</option>
                    <option value="Сонгинохайрхан дүүрэг">Сонгинохайрхан дүүрэг</option>
                    <option value="Хөдөө орон нутаг">Хөдөө орон нутаг</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ck-address" style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                    Дэлгэрэнгүй хаяг *
                  </label>
                  <textarea
                    id="ck-address"
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Хороо, байр, орц, давхар, тоот..."
                    className="soft-input"
                  />
                </div>
              </>
            )}

            <div>
              <label htmlFor="ck-note" style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                Нэмэлт тэмдэглэл
              </label>
              <input
                id="ck-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Хүргэлтийн цаг эсвэл нэмэлт хүсэлт..."
                className="soft-input"
              />
            </div>
          </div>

          {/* 3. Payment Method — Honest Status (No Fake QPay Gateway) */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid var(--pearl)",
              borderRadius: 24,
              padding: 24,
              display: "grid",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15 }}>
              <ShieldCheck size={18} color="var(--cherry)" /> 3. Төлбөрийн нөхцөл
            </div>

            <label
              style={{
                display: "flex",
                gap: 10,
                padding: 14,
                borderRadius: 16,
                border:
                  paymentMode === "qpay_pending_admin_setup"
                    ? "1.5px solid var(--cherry)"
                    : "1px solid var(--pearl-strong)",
                background:
                  paymentMode === "qpay_pending_admin_setup" ? "var(--blush-tint)" : "#FFFFFF",
                cursor: "pointer",
              }}
            >
              <input
                type="radio"
                name="paymentMode"
                checked={paymentMode === "qpay_pending_admin_setup"}
                onChange={() => setPaymentMode("qpay_pending_admin_setup")}
                style={{ marginTop: 3 }}
              />
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>QPay нэхэмжлэх (Төлбөр хүлээгдэх төлөв)</div>
                <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)", marginTop: 3, lineHeight: 1.5 }}>
                  Захиалга «Төлбөр хүлээгдэж байна» төлөвт бүртгэгдэнэ. QPay шууд QR холболт erxes
                  3.0 админ тохиргоо хийгдсэний дараа идэвхжинэ.
                </div>
              </div>
            </label>

            <label
              style={{
                display: "flex",
                gap: 10,
                padding: 14,
                borderRadius: 16,
                border:
                  paymentMode === "bank_transfer_pending"
                    ? "1.5px solid var(--cherry)"
                    : "1px solid var(--pearl-strong)",
                background:
                  paymentMode === "bank_transfer_pending" ? "var(--blush-tint)" : "#FFFFFF",
                cursor: "pointer",
              }}
            >
              <input
                type="radio"
                name="paymentMode"
                checked={paymentMode === "bank_transfer_pending"}
                onChange={() => setPaymentMode("bank_transfer_pending")}
                style={{ marginTop: 3 }}
              />
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Дансаар шилжүүлэх (Захиалга бүртгэх)</div>
                <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)", marginTop: 3, lineHeight: 1.5 }}>
                  {STORE_CONFIG.paymentRule}
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div
          style={{
            background: "#FFFFFF",
            border: "1px solid var(--pearl-strong)",
            borderRadius: 24,
            padding: 24,
            boxShadow: "var(--shadow-soft)",
            display: "grid",
            gap: 14,
            position: "sticky",
            top: 96,
          }}
        >
          <h2 className="font-serif" style={{ fontSize: 24, margin: 0 }}>
            Таны захиалга
          </h2>

          <div style={{ display: "grid", gap: 10, maxHeight: 280, overflowY: "auto" }}>
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId || "base"}`}
                style={{ display: "flex", gap: 10, alignItems: "center" }}
              >
                <div
                  style={{
                    position: "relative",
                    width: 48,
                    height: 60,
                    borderRadius: 10,
                    overflow: "hidden",
                    background: "var(--blush-tint)",
                    flexShrink: 0,
                  }}
                >
                  {item.image && (
                    <Image src={item.image} alt={item.name} fill sizes="48px" style={{ objectFit: "cover" }} />
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--cocoa-soft)" }}>
                    {item.quantity} × {formatMnt(item.unitPrice)}
                  </div>
                </div>
                <strong style={{ fontSize: 13 }}>{formatMnt(item.unitPrice * item.quantity)}</strong>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gap: 8, paddingTop: 12, borderTop: "1px solid var(--pearl)", fontSize: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--cocoa-soft)" }}>
              <span>Барааны дүн</span>
              <span>{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--cocoa-soft)" }}>
              <span>Хүргэлт ({activeZone.title})</span>
              <span>{deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 19,
                fontWeight: 700,
                paddingTop: 10,
                borderTop: "1px solid var(--pearl)",
              }}
            >
              <span>Нийт дүн</span>
              <span style={{ color: "var(--cherry)" }}>{formatMnt(total)}</span>
            </div>
          </div>

          {error && (
            <div
              style={{
                padding: 12,
                borderRadius: 12,
                background: "#FDECEF",
                color: "var(--cherry)",
                fontSize: 13,
                display: "flex",
                gap: 8,
                alignItems: "center",
              }}
            >
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: "100%", minHeight: 50 }}>
            <CheckCircle2 size={16} /> Захиалга бүртгэх ({formatMnt(total)})
          </button>

          <div style={{ fontSize: 11.5, color: "var(--cocoa-soft)", lineHeight: 1.55 }}>
            Захиалга бүртгэгдсэний дараа баримтын дугаар гарч ирэх бөгөөд төлбөр баталгаажсанаар
            хүргэлтэд шилжинэ. Лавлах утас: {STORE_CONFIG.officialStore.phone}
          </div>
        </div>
      </form>
    </div>
  );
}
