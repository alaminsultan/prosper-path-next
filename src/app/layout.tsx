import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prosper Path | Real Estate Investing Advisors",
  description:
    "Get expert guidance in real estate investing without any of your own upfront cash. Book your free strategy call today!",
  openGraph: {
    title: "Prosper Path | Real Estate Investing Advisors",
    description:
      "Get expert guidance in real estate investing without any of your own upfront cash. Book your free strategy call today!",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prosper Path | Real Estate Investing Advisors",
    description:
      "Get expert guidance in real estate investing without any of your own upfront cash. Book your free strategy call today!",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-gray-900`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
