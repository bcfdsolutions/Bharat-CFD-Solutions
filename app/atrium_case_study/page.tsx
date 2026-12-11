import type { Metadata } from "next";
import CaseStudyLayout from "../components/CaseStudyLayout";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import SimulationVideoPlayer from "../components/SimulationVideoPlayer";

export const metadata: Metadata = {
  title:
    "Atrium CFD Analysis Case Study | Smoke Ventilation & Airflow Simulation | BHARAT CFD Solutions",
  description:
    "Explore our Atrium CFD Analysis case study showcasing smoke ventilation, airflow distribution, thermal behavior, fire safety assessment, and HVAC performance simulation using advanced Computational Fluid Dynamics (CFD) techniques.",
  keywords:
    "Atrium CFD Analysis, Atrium Smoke Ventilation, CFD Case Study, Fire and Smoke Simulation, Atrium Airflow Analysis, Smoke Control System Design, HVAC CFD Analysis, Building Ventilation Simulation, Thermal Analysis, Fire Safety Engineering, CFD Services India, BHARAT CFD Solutions",
  alternates: {
    canonical: "/atrium_case_study",
  },
  openGraph: {
    type: "article",
    title:
      "Atrium CFD Analysis Case Study | Smoke Ventilation & Airflow Simulation",
    description:
      "Detailed CFD study of atrium smoke movement, ventilation effectiveness, thermal behavior, and fire safety performance for modern commercial buildings.",
    url: "/atrium_case_study",
    images: [
      {
        url: "/images/Atrium_sens_1200.png",
        width: 3840,
        height: 2018,
        alt: "Atrium smoke barrier FDS CFD simulation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atrium CFD Analysis Case Study | BHARAT CFD Solutions",
    description:
      "Learn how CFD simulation was used to evaluate smoke extraction, airflow patterns, thermal comfort, and fire safety in a large atrium environment.",
    images: ["/images/Atrium_sens_1200.png"],
  },
};

export default function AtriumCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumbTitle="Atrium Smoke Control"
      canonicalPath="/atrium_case_study"
      titleMain="Atrium Smoke Control:"
      titleHighlight="The Impact of Smoke Barriers"
      metaPills={[
        "Smoke Control",
        "NFPA 92 Compliant",
        "CFD Simulation",
        "Performance-Based Design",
      ]}
      projectDetails={[
        { label: "Project Type", value: "Atrium Smoke Control" },
        { label: "Simulation Tool", value: "FDS" },
        { label: "Standard Applied", value: "NFPA 92" },
        { label: "Fire Growth", value: "Fast-growth (t²)" },
        { label: "Scenarios", value: "2 (With / Without)" },
        { label: "Outcome", value: "Performance-based" },
      ]}
      servicesUsed={[
        "Smoke Propagation Analysis",
        "Fire CFD Simulation",
        "Tenability Assessment",
        "Performance-Based Design",
        "Safe Egress Evacuation",
      ]}
      ctaTitle="Optimise Your Atrium Design"
      ctaDescription="We use advanced CFD simulations to test real-world fire scenarios and develop performance-based smoke control strategies tailored to your project."
    >
      <div className="article-section">
        <div className="section-label">Overview</div>
        <h2>Engineering Safer Atrium Spaces</h2>
        <p>
          Modern atrium spaces create stunning architectural features — but they
          also introduce complex fire and smoke challenges. In this study, we
          explored how smoke behaves in an atrium under a credible fast-growing
          fire and how simple design interventions can dramatically improve
          safety.
        </p>

        <hr className="divider" />

        <div className="section-label">The Challenge</div>
        <h2>Initial Design — No Smoke Barriers</h2>
        <p>
          A fast-growth fire scenario was simulated at the base of the atrium.
          In the initial design, no smoke barriers were provided. The results
          were concerning.
        </p>
        <p>
          Smoke rapidly spread across the atrium and began accumulating on the
          first and second floors. Instead of rising cleanly towards the extract
          system, the smoke dispersed laterally — creating significant smoke
          logging at intermediate levels. This led to reduced visibility and
          compromised tenability conditions for occupants.
        </p>

        <hr className="divider" />

        <div className="section-label">The Solution</div>
        <h2>Introducing Smoke Barriers</h2>
        <p>
          A second scenario introduced strategically placed smoke barriers
          within the atrium. The difference was immediate and significant.
        </p>
        <p>
          The barriers helped contain and guide the smoke, preventing it from
          spreading across upper floors. Instead, the smoke was channelised
          upwards toward the roof level where the extraction system is located.
        </p>

        <hr className="divider" />

        <div className="section-label">The Outcome</div>
        <h2>Measurable Safety Improvements</h2>
        <p>
          With the addition of smoke barriers, the following improvements were
          recorded:
        </p>
        <ul className="outcome-list">
          <li>Smoke spread across upper floors was significantly reduced</li>
          <li>Clear layer heights improved across all occupied levels</li>
          <li>Smoke movement became more controlled and predictable</li>
          <li>The extract system performed far more efficiently</li>
        </ul>
        <p style={{ marginTop: "1rem" }}>
          The smoke extraction system, designed in line with{" "}
          <strong>NFPA 92</strong>, was able to operate as intended — removing
          smoke effectively due to improved flow direction.
        </p>

        <div className="insight-box">
          <div className="insight-label">Key Insight</div>
          <p>
            This study highlights a critical principle in smoke management:
            <br />
            <em>Active systems alone are not enough.</em>
          </p>
          <p style={{ marginTop: "0.75rem" }}>
            By combining mechanical extraction with passive features like smoke
            barriers, the overall system becomes far more effective — providing
            safer evacuation conditions and better control during a fire event.
          </p>
        </div>
      </div>

      <BeforeAfterSlider
        headerBadge="Before vs After"
        leftPane={{
          imageSrc: "/images/Atrium_sens_1201.png",
          imageAlt: "Without smoke barriers",
          imageFilter:
            "sepia(0.7) hue-rotate(-20deg) saturate(1.5) brightness(0.8)",
          badgeText: "Before — No Barriers",
          badgeVariant: "bad",
          infoTitle: "Without Smoke Barriers",
          infoDescription:
            "Smoke disperses laterally across all floor levels, compromising visibility and tenability.",
          infoVariant: "bad",
        }}
        rightPane={{
          imageSrc: "/images/sb Atrium_sens_1200.png",
          imageAlt: "With smoke barriers",
          badgeText: "After — With Barriers",
          badgeVariant: "good",
          infoTitle: "With Smoke Barriers",
          infoDescription:
            "Smoke is channelled upward to the extract system, maintaining clear lower floors.",
          infoVariant: "good",
        }}
        footerText="CFD Simulation Results — NFPA 92"
      />

      <SimulationVideoPlayer
        headerTitle="Simulation for without SB Video"
        videoSrc="/images/Smoke-Section-non-sb.mp4"
        overlayLabel="ATRIUM"
        infoTitle="Atrium Smoke Barrier CFD Simulation — without SB "
        tags={["Fire Dynamics Simulator", "NFPA 92", "Smoke Control"]}
      />

      <SimulationVideoPlayer
        headerTitle="Simulation with Smoke Barrier Video"
        videoSrc="/images/WhatsApp Video 2026-06-15 at 18.58.12.mp4"
        overlayLabel="ATRIUM"
        infoTitle="Atrium Smoke Barrier CFD Simulation — with SB"
        tags={["Fire Dynamics Simulator", "NFPA 92", "Smoke Barrier"]}
      />
    </CaseStudyLayout>
  );
}
