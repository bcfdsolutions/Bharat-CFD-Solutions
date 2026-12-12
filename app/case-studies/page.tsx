import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BreadcrumbSchema from "../components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "CFD Fire & Smoke Simulation Case Studies | Bharat CFD Solutions",
  description:
    "FDS and CFD case studies: atrium smoke barriers, warehouse wind-driven ventilation, elevated metro station ASET assessment, and underground car park fire.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "CFD Fire & Smoke Simulation Case Studies | Bharat CFD Solutions",
    description:
      "Technical CFD and FDS case studies covering atrium smoke control, warehouse ventilation, metro station life safety, and underground car park jet fan systems.",
    url: "/case-studies",
    images: [
      {
        url: "/images/platform_1204.png",
        width: 3840,
        height: 2018,
        alt: "Elevated metro station FDS smoke management CFD case study",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CFD Fire & Smoke Simulation Case Studies | Bharat CFD Solutions",
    description:
      "Real-world fire engineering, smoke management, and HVAC CFD case studies across commercial, industrial, and transit infrastructure.",
    images: ["/images/platform_1204.png"],
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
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
          <h1 className="hero-title">
            Case <span className="accent">Studies</span>
          </h1>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="case-studies">
        <h2 className="section-title">
          CFD Case <span>Studies</span>
        </h2>

        <div className="case-study-grid">
          {/* CASE 1 */}
          <div className="case-card reveal">
            <div className="case-image">
              <Image
                src="/images/Atrium_sens_1200.png"
                alt="Atrium smoke barrier FDS visibility simulation"
                width={3840}
                height={2018}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="case-content">
              <div className="case-category">Smoke Analysis</div>

              <h3>
                Atrium Smoke Control Case Study: The Impact of Smoke Barriers
              </h3>

              <p>
                Modern atrium spaces create stunning architectural features—but
                they also introduce complex fire and smoke challenges. In this
                study, we explored how smoke behaves in an atrium under a
                credible fast-growing fire and how simple design interventions
                can dramatically improve safety.
              </p>

              <div className="case-tags">
                <span>FDS</span>
                <span>Smoke Control</span>
                <span>Fire Safety</span>
              </div>

              <Link href="/atrium_case_study" className="case-btn">
                Explore More <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>

          {/* CASE 2 */}
          <div className="case-card reveal reveal-delay-1">
            <div className="case-image">
              <Image
                src="/images/Warehouse_1201.png"
                alt="Warehouse wind-driven smoke ventilation CFD simulation"
                width={3840}
                height={2018}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="case-content">
              <div className="case-category">Smoke Ventilation</div>

              <h3>
                Warehouse Smoke Ventilation – Performance Under Wind-Driven
                Conditions
              </h3>

              <p>
                A performance-based smoke ventilation strategy was developed for
                a large warehouse facility where roof-mounted smoke vents are
                automatically activated upon fire detection. The study was carried
                out using advanced Computational Fluid Dynamics (CFD) simulations
                in Fire Dynamics Simulator (FDS) to realistically model fire and
                smoke behaviour.
              </p>

              <div className="case-tags">
                <span>HVAC</span>
                <span>Ventilation</span>
                <span>Thermal Study</span>
              </div>

              <Link href="/warehouse-smoke-ventilation" className="case-btn">
                Explore More <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>

          {/* CASE 3 */}
          <div className="case-card reveal reveal-delay-2">
            <div className="case-image">
              <Image
                src="/images/platform_1204.png"
                alt="Elevated metro station FDS smoke management and ASET visibility contour"
                width={3840}
                height={2018}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="case-content">
              <div className="case-category">Fire Engineering</div>

              <h3>
                Smoke Management Assessment for an Elevated Metro Station Using
                FDS
              </h3>

              <p>
                Metro stations present a unique fire safety challenge due to
                high occupant density, enclosed platform areas, and the presence
                of trains carrying significant combustible materials. In the
                event of a fire rapid smoke accumulation can severely impact
                visibility, tenability and evacuation safety.
              </p>

              <div className="case-tags">
                <span>Fire CFD</span>
                <span>Evacuation</span>
                <span>PBD</span>
              </div>

              <Link
                href="/smoke-management-assessment-elevated-metro-station-fds"
                className="case-btn"
              >
                Explore More <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>

          {/* CASE 4 */}
          <div className="case-card reveal reveal-delay-2">
            <div className="case-image">
              <Image
                src="/images/combined_4MW_medium_fire_optimised_1800.png"
                alt="Underground car park 4MW fire jet fan velocity CFD simulation"
                width={3840}
                height={2018}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="case-content">
              <div className="case-category">Fire Engineering</div>

              <h3>Underground Car Park Fire Simulation</h3>

              <p>
                With no natural ventilation and limited access for firefighting,
                smoke can accumulate rapidly creating life-threatening
                conditions within minutes. Additionally, the close proximity of
                vehicles increases the likelihood of fire spreading from one car
                to another further intensifying the risk.
              </p>

              <div className="case-tags">
                <span>Fire CFD</span>
                <span>Evacuation</span>
                <span>PBD</span>
              </div>

              <Link href="/underground-carpark-fire-simulation" className="case-btn">
                Explore More <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </>
  );
}
