import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bosu Babu Bade – Frontend Engineer",
  description: "Portfolio – Next.js, React, TypeScript, Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
