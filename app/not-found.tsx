import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-chrome";
import { SearchButton } from "@/components/site-search";
import { SOLO_PATH } from "@/lib/site";

// Next doesn't preload fonts here, so with the site's "optional" a first visit would keep the fallback
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className={`${inter.variable} ${inter.className} landing min-h-screen overflow-x-clip antialiased`}>
      <SiteNav lost />
      <div className="on-light lost">
        <h1 className="big">This page took a rest day.</h1>
        <p>It moved, or it was never here.</p>
        <div className="lost-ways">
          <Link href="/" className="pill">Go home</Link>
          <SearchButton className="pill pill-dark">Search</SearchButton>
        </div>
        <p className="lost-links">
          <Link href={SOLO_PATH}>For you</Link>
          <Link href="/for-trainers">For trainers</Link>
          <Link href="/support">Support</Link>
        </p>
      </div>
      <SiteFooter />
    </main>
  );
}
