import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BreadcrumbSchema from "../components/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "CFD Simulation & Fire Engineering Services | Bharat CFD Solutions",
  description:
    "CFD services: HVAC ventilation analysis, fire CFD simulation, smoke propagation, safe egress assessment, radiant heat analysis, and performance-based design.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "CFD Simulation & Fire Engineering Services | Bharat CFD Solutions",
    description:
      "Comprehensive CFD services including HVAC ventilation modelling, FDS fire analysis, smoke propagation, egress assessment, and performance-based fire engineering.",
    url: "/services",
    images: [
      {
        url: "/images/sb Atrium_sens_1200.png",
        width: 3840,
        height: 2018,
        alt: "CFD smoke propagation and fire engineering simulation services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CFD Simulation & Fire Engineering Services | Bharat CFD Solutions",
    description:
      "Ventilation analysis, fire simulation, smoke propagation, safe egress, radiation heat analysis, and performance-based design in India.",
    images: ["/images/sb Atrium_sens_1200.png"],
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <Navbar />
      <div className="bcfd-legacy-scope">

      {/* SERVICES HERO */}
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
          <div className="hero-badge">
            <div className="dot" />
            <span>CFD &amp; Fire Engineering Services</span>
          </div>

          <h1 className="hero-title">
            Specialized CFD Simulation &amp;{" "}
            <span className="accent">Engineering Services</span>
          </h1>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <h2 className="section-title">
          CFD Services by <span>Bharat</span>
        </h2>

        <div className="services-grid">
          <div className="service-card reveal">
            <div className="service-num">01</div>
            <span className="service-icon">🌬️</span>
            <h3>Ventilation Analysis</h3>
            <p>
              Ensure your designed HVAC system operates effectively, maintaining
              the environment within safe limits for occupants and equipment.
            </p>
            <span className="service-tag st-blue">HVAC</span>
          </div>
          <div className="service-card reveal reveal-delay-1">
            <div className="service-num">02</div>
            <span className="service-icon">🔥</span>
            <h3>Fire Analysis</h3>
            <p>
              Identify fire risks and model outcomes to enable performance-based
              design, creating a safer, tenable environment that meets fire
              codes.
            </p>
            <span className="service-tag st-red">Fire Engineering</span>
          </div>
          <div className="service-card reveal reveal-delay-2">
            <div className="service-num">03</div>
            <span className="service-icon">🌫️</span>
            <h3>Smoke Propagation</h3>
            <p>
              Model smoke spread in detail — smoke has proven more fatal than
              fire itself. Understand and control its behavior in emergency
              scenarios.
            </p>
            <span className="service-tag st-orange">Smoke Control</span>
          </div>
          <div className="service-card reveal reveal-delay-3">
            <div className="service-num">04</div>
            <span className="service-icon">🚶</span>
            <h3>Safe Egress Evacuation</h3>
            <p>
              Analyze detection time, pre-travel time, and travel time to ensure
              safe evacuation during emergency conditions for all occupants.
            </p>
            <span className="service-tag st-green">Egress</span>
          </div>
          <div className="service-card reveal reveal-delay-4">
            <div className="service-num">05</div>
            <span className="service-icon">☀️</span>
            <h3>Radiation Heat Analysis</h3>
            <p>
              Study radiant heat flux effects on both occupants and structures.
              Ensure exposure remains below the 2.5 KW/m² safety threshold.
            </p>
            <span className="service-tag st-pink">Heat Analysis</span>
          </div>
          <div className="service-card reveal reveal-delay-5">
            <div className="service-num">06</div>
            <span className="service-icon">🏗️</span>
            <h3>Performance-Based Design</h3>
            <p>
              Full performance-based fire engineering consultancy, integrating
              all CFD services into a holistic, code-compliant safety strategy.
            </p>
            <span className="service-tag st-orange">Consultancy</span>
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </>
  );
}
