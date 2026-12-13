import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "First Packaging | Industrial Packaging Solutions",
  description: "First Packaging provides flexible packaging solutions for businesses across different industries.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
