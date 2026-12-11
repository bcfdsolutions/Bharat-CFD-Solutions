import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BreadcrumbSchema from "../components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "About Us | Bharat CFD Solutions — Fire & HVAC CFD Consultancy India",
  description:
    "About Bharat CFD Solutions: Bengaluru engineering consultancy specializing in CFD simulation, fire engineering, smoke propagation, and HVAC studies.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Bharat CFD Solutions — Fire & HVAC CFD Consultancy India",
    description:
      "Specialized Computational Fluid Dynamics (CFD) consultancy for fire safety engineering, smoke control, ventilation analysis, and performance-based design.",
    url: "/about",
    images: [
      {
        url: "/images/cfd.jpeg",
        width: 1600,
        height: 881,
        alt: "Bharat CFD Solutions radiant heat flux CFD analysis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Bharat CFD Solutions | Fire & HVAC CFD Consultancy",
    description:
      "Delivering validated CFD simulations for fire engineering, HVAC airflow, and performance-based building safety across India.",
    images: ["/images/cfd.jpeg"],
  },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      <Navbar />

      {/* ABOUT HERO */}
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
            <span>About Bharat CFD Solutions</span>
          </div>

          <h1 className="hero-title">
            Engineering Safer Spaces Through{" "}
            <span className="accent">CFD Innovation</span>
          </h1>

          <p className="hero-desc" style={{ margin: "auto" }}>
            Bharat CFD Solutions provides advanced Computational Fluid Dynamics
            (CFD) engineering services focused on Fire Engineering, HVAC
            Analysis, Smoke Propagation, Ventilation Studies and
            Performance-Based Design.
          </p>
        </div>
      </section>

      {/* COMPANY STORY */}
      <section id="company-story">
        <h2 className="section-title">
          Engineering Excellence Through <span>Innovation</span>
          <div className="divider" />
        </h2>

        <div className="about-grid">
          <div>
            <p className="section-sub">
              Bharat CFD Solutions was established with a mission to deliver
              world-class CFD consulting services for modern infrastructure and
              fire engineering projects.
            </p>

            <br />
            <br />

            <p className="section-sub">
              We help engineers, architects, developers and consultants predict
              fire movement, smoke propagation, ventilation performance and
              thermal behavior before implementation.
            </p>

            <br />
            <br />

            <p className="section-sub">
              Using advanced computational tools and numerical simulation
              methods, we create safer, smarter and more code-compliant
              building environments.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card c-orange">
              <div className="icon">🎯</div>
              <h3>Mission</h3>

              <p>
                Deliver reliable CFD solutions that improve building safety,
                sustainability and performance.
              </p>
            </div>

            <div className="about-card c-blue">
              <div className="icon">👁️</div>

              <h3>Vision</h3>

              <p>
                Become a trusted engineering partner known for CFD excellence
                and innovation.
              </p>
            </div>

            <div className="about-card c-red">
              <div className="icon">🔥</div>

              <h3>Fire Engineering</h3>

              <p>
                Performance-based fire design, smoke analysis and safety
                engineering.
              </p>
            </div>

            <div className="about-card c-green">
              <div className="icon">🌬️</div>

              <h3>HVAC CFD</h3>

              <p>
                Advanced airflow simulation and ventilation optimization
                services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section id="values" style={{ background: "#17202a" }}>
        <h2 className="section-title">
          What Drives <span>Us</span>
        </h2>

        <div className="services-grid">
          <div className="service-card">
            <span className="service-icon">🔬</span>

            <h3>Technical Accuracy</h3>

            <p>
              Engineering solutions built on validated numerical methods and
              simulation expertise.
            </p>
          </div>

          <div className="service-card">
            <span className="service-icon">🛡️</span>

            <h3>Safety First</h3>

            <p>
              Every analysis is focused on protecting occupants, structures and
              operations.
            </p>
          </div>

          <div className="service-card">
            <span className="service-icon">🤝</span>

            <h3>Client Partnership</h3>

            <p>
              Working closely with clients to deliver practical engineering
              outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <div className="why-points">
        <div className="why-point">
          <div className="wp-icon wpi-1">📈</div>
          <h3>Simulation Driven Decisions</h3>
          <p>
            Make informed engineering decisions using validated CFD simulations
            and data-driven analysis.
          </p>
        </div>

        <div className="why-point">
          <div className="wp-icon wpi-2">⚡</div>
          <h3>Efficient Project Delivery</h3>
          <p>
            Fast turnaround times through optimized workflows and experienced
            engineering teams.
          </p>
        </div>

        <div className="why-point">
          <div className="wp-icon wpi-3">✅</div>
          <h3>Code Compliance</h3>
          <p>
            Solutions aligned with NBC, NFPA, ASHRAE, IS Codes, and
            international standards.
          </p>
        </div>

        <div className="why-point">
          <div className="wp-icon wpi-4">👨‍💼</div>
          <h3>Expert Engineering Team</h3>
          <p>
            Experienced CFD specialists, fire engineers and HVAC professionals.
          </p>
        </div>

        <div className="why-point">
          <div className="wp-icon wpi-5">🔬</div>
          <h3>Advanced Simulation Tools</h3>
          <p>
            Industry-leading software for CFD, thermal analysis and smoke
            modeling.
          </p>
        </div>

        <div className="why-point">
          <div className="wp-icon wpi-6">💰</div>
          <h3>Cost Effective Solutions</h3>
          <p>
            Reduce design risks and optimize performance before construction.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
