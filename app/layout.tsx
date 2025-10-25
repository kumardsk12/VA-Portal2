import "./globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VA Portal — Remote Assistant Jobs & Resources",
  description:
    "Discover curated remote assistant roles, save favourites, and access playbooks built for operators and founders.",
  openGraph: {
    title: "VA Portal — Remote Assistant Jobs & Resources",
    description:
      "Discover curated remote assistant roles, save favourites, and access playbooks built for operators and founders.",
    url: "https://va-job-portal.example",
    siteName: "VA Portal"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-slate-50">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
