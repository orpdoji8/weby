import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Weby Storefront",
  description: "A branded storefront connected to eBay listings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <Header />
        <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}