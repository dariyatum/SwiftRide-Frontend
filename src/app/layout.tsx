import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import AuthButtons, { GuestButtons } from "@/components/AuthButtons";

<Header
  auth={
    <Suspense fallback={<GuestButtons />}>
      <AuthButtons />
    </Suspense>
  }
/>;
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SwiftRide",
  description: "Book your next shuttle ride online",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header
          auth={
            <Suspense fallback={<GuestButtons />}>
              <AuthButtons />
            </Suspense>
          }
        />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}