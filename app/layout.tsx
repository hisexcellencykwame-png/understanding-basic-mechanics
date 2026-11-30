import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Understanding the Fundamentals of Basic Mechanics",
  description:
    "A free learning resource for first-year university engineering students studying Engineering Statics. Build Strong Foundations. Become a Better Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
