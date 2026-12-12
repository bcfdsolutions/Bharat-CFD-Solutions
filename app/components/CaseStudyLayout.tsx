import Link from "next/link";
import type { ReactNode } from "react";
import type { ProjectSpecRow } from "@/types";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BreadcrumbSchema from "./BreadcrumbSchema";

interface CaseStudyLayoutProps {
  breadcrumbTitle: string;
  canonicalPath?: string;
  titleMain: string;
  titleHighlight: string;
  metaPills: string[];
  projectDetails: ProjectSpecRow[];
  servicesUsed: string[];
  ctaTitle: string;
  ctaDescription: string;
  children: ReactNode;
}

export default function CaseStudyLayout({
  breadcrumbTitle,
  canonicalPath,
  titleMain,
  titleHighlight,
  metaPills,
  projectDetails,
  servicesUsed,
  ctaTitle,
  ctaDescription,
  children,
}: CaseStudyLayoutProps) {
  return (
    <>
      {canonicalPath && (
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" },
            { name: breadcrumbTitle, path: canonicalPath },
          ]}
        />
      )}
      <Navbar />
      <div className="case-study-page bcfd-legacy-scope">

      {/* ====== PAGE HERO ====== */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span>
            <Link href="/case-studies">Case Studies</Link>
            <span className="sep">›</span>
            <span>{breadcrumbTitle}</span>
          </div>
          <h1>
            {titleMain}
            <br />
            <span>{titleHighlight}</span>
          </h1>
          <div className="hero-meta">
            {metaPills.map((pill) => (
              <div className="meta-pill" key={pill}>
                <span className="dot" /> {pill}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ====== MAIN BODY ====== */}
      <div className="page-body">
        {/* LEFT ARTICLE */}
        <div>{children}</div>

        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="sidebar-card">
            <div className="sidebar-card-head">
              <div className="icon-sq">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3>Project Details</h3>
            </div>
            <div className="sidebar-card-body">
              {projectDetails.map((spec) => (
                <div className="spec-row" key={spec.label}>
                  <span className="spec-label">{spec.label}</span>
                  <span
                    className={`spec-val${
                      spec.variant === "bad"
                        ? " bad"
                        : spec.variant === "good"
                        ? " good"
                        : ""
                    }`}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-card">
            <div className="sidebar-card-head">
              <div className="icon-sq">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                </svg>
              </div>
              <h3>Services Used</h3>
            </div>
            <div className="sidebar-card-body">
              <div className="service-list">
                {servicesUsed.map((service) => (
                  <div className="service-item" key={service}>
                    <span className="svc-dot" />
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cta-card">
            <h3>{ctaTitle}</h3>
            <p>{ctaDescription}</p>
            <Link className="cta-btn" href="/contact">
              Request a Consultation
            </Link>
            <div className="cta-note">📞 +91 9122540666</div>
          </div>
        </div>
      </div>

      <Footer />
      </div>
    </>
  );
}
