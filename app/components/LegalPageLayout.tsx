import Link from "next/link";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BreadcrumbSchema from "./BreadcrumbSchema";

interface LegalPageLayoutProps {
  titleMain: string;
  titleHighlight: string;
  subtitle: string;
  breadcrumbCurrent: string;
  canonicalPath?: string;
  lastUpdated: string;
  contactBoxTitle: string;
  children: ReactNode;
}

export default function LegalPageLayout({
  titleMain,
  titleHighlight,
  subtitle,
  breadcrumbCurrent,
  canonicalPath,
  lastUpdated,
  contactBoxTitle,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      {canonicalPath && (
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: breadcrumbCurrent, path: canonicalPath },
          ]}
        />
      )}
      <Navbar />
      <div className="legal-page bcfd-legacy-scope">

      {/* PAGE HERO */}
      <section id="page-hero">
        <div className="hero-bg-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>
        <div className="hero-inner">
          <div className="page-badge">
            <span>Legal</span>
          </div>
          <h1 className="page-hero-title">
            {titleMain} <span>{titleHighlight}</span>
          </h1>
          <p className="page-hero-sub">{subtitle}</p>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="breadcrumb-bar">
        <div className="breadcrumb-inner">
          <Link href="/">Home</Link>
          <span className="sep">›</span>
          <span className="current">{breadcrumbCurrent}</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="policy-wrap">
        <div className="policy-card">
          <div className="last-updated">📅 Last Updated: {lastUpdated}</div>

          {children}

          <div className="contact-box">
            <div>
              <h4>{contactBoxTitle}</h4>
              <p>
                Contact our team at info@bharatcfdsolution.com or call +91
                9122540666
              </p>
            </div>
            <Link href="/contact" className="cb-btn">
              Contact Us →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
      </div>
    </>
  );
}
