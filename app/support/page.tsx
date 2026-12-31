import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/cards";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with FitLens AI and contact the FitLens AI support team.",
  alternates: { canonical: "/support" },
  openGraph: pageOpenGraph({
    url: "/support",
    title: "Support | FitLens AI",
    description: "Get help with FitLens AI and contact the FitLens AI support team.",
  }),
};

export default function SupportPage() {
  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <PageHeader />
      <div className="on-light read read-first">
        <h1 className="read-title">How can we help?</h1>
        <p className="read-in read-note mt-10 max-w-xl">
          Whether you need help with your account, meal tracking, trainer tools, or privacy, send us a note and
          we&apos;ll get back to you.
        </p>
        <div className="link-rows">
          <a href="mailto:contact@usefitlens.com">
            <b>Email support</b>
            <span>Reach the FitLens AI team directly at contact@usefitlens.com.</span>
          </a>
          <Link href="/privacy-policy">
            <b>Privacy requests</b>
            <span>Learn how we handle your information.</span>
          </Link>
          <Link href="/terms">
            <b>Terms of service</b>
            <span>Review the rules for using FitLens AI.</span>
          </Link>
          <Link href="/delete-account">
            <b>Delete your account</b>
            <span>In the app or by email, and what is removed.</span>
          </Link>
        </div>
        <p className="read-in read-note mt-12 max-w-xl">
          For account deletion, data access, or privacy questions, email{" "}
          <a href="mailto:contact@usefitlens.com">contact@usefitlens.com</a>. Please include the email address
          associated with your FitLens AI account so we can verify your request.
        </p>
      </div>
      <SiteFooter />
    </main>
  );
}
