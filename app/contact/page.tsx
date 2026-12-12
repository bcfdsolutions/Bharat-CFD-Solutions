import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import BreadcrumbSchema from "../components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Contact Us | Bharat CFD Solutions — Request CFD Engineering Consultation",
  description:
    "Contact Bharat CFD Solutions in Bengaluru for CFD fire simulation, smoke ventilation, HVAC modelling, and performance-based engineering. Call +91 9122540666.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Bharat CFD Solutions — Request CFD Engineering Consultation",
    description:
      "Speak with our fire engineering and CFD simulation specialists in Bengaluru. Call +91 9122540666 or email info@bharatcfdsolution.com.",
    url: "/contact",
    images: [
      {
        url: "/images/combined_4MW_medium_fire_optimised_1800.png",
        width: 3840,
        height: 2018,
        alt: "Contact Bharat CFD Solutions for CFD simulation services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Bharat CFD Solutions | Request CFD Consultation",
    description:
      "Discuss your fire engineering, smoke control, or HVAC CFD simulation requirements with our team.",
    images: ["/images/combined_4MW_medium_fire_optimised_1800.png"],
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />
      <Navbar />
      <div className="bcfd-legacy-scope">

      {/* HERO */}
      <section
        id="about-page"
        style={{
          background: "linear-gradient(135deg,#0f1923,#162130)",
          padding: "140px 5% 80px",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <div className="hero-bg-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        <div style={{ position: "relative", zIndex: 2, maxWidth: "900px", margin: "auto" }}>
          <h1 className="hero-title">Get in touch</h1>
        </div>
      </section>

      <section id="contact">
        <h2 className="section-title">
          Contact <span>Us</span> <div className="divider" />
        </h2>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item reveal">
              <div className="ci-icon cii-orange">📧</div>
              <div className="ci-text">
                <strong>Email</strong>
                <span>info@bharatcfdsolution.com</span>
              </div>
            </div>
            <div className="contact-item reveal reveal-delay-1">
              <div className="ci-icon cii-blue">📞</div>
              <div className="ci-text">
                <strong>Phone</strong>
                <span>+91 9122540666</span>
              </div>
            </div>
            <div className="contact-item reveal reveal-delay-2">
              <div className="ci-icon cii-green">📍</div>
              <div className="ci-text">
                <strong>Location-1</strong>
                <span>
                  {" "}
                  1701, Plumeria, 3/1, Rt Nagar, Richards Town, Bengaluru,
                  Karnataka 560005
                </span>
              </div>
            </div>
            <br />
          </div>

          <ContactForm />
        </div>
      </section>

      <Footer />
      </div>
    </>
  );
}
