import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Бүх бүтээгдэхүүн | WAXKISS Mongolia",
  description:
    "WAXKISS Mongolia — 404 гоо сайхны бүтээгдэхүүн: вакс, вакс багц, хиймэл хумс, маникюр, сормуус & хөмсөг, нүүр будалт.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ padding: "72px 24px", textAlign: "center" }}>
          Бүтээгдэхүүнүүдийг ачаалж байна...
        </div>
      }
    >
      <CatalogBrowser />
    </Suspense>
  );
}
