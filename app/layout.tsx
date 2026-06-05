import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IM2A Math Test",
  description:
    "A practice test covering California Integrated Math 2, Semester A (IM2A).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
