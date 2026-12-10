import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { catalog, getProductById, getRelatedProducts } from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  const topIds = new Set<number>([
    ...catalog.bestsellerIds,
    ...catalog.products.slice(0, 60).map((p) => p.id),
  ]);
  return [...topIds].map((id) => ({ id: String(id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) return { title: "Бүтээгдэхүүн олдсонгүй | WAXKISS" };
  return {
    title: `${product.name} | WAXKISS Mongolia`,
    description: product.description || `${product.name} — WAXKISS Mongolia гоо сайхны дэлгүүр.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  return <ProductDetailClient product={product} related={related} />;
}
