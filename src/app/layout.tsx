import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WAXKISS — Sweet Beauty Mongolia",
  description: "WAXKISS Mongolia beauty e-commerce storefront.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
