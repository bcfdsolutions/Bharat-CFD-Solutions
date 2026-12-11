import type { Metadata } from "next";
import CaseStudyLayout from "../components/CaseStudyLayout";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import SimulationVideoPlayer from "../components/SimulationVideoPlayer";

export const metadata: Metadata = {
  title:
    "Warehouse Smoke Ventilation Case Study | Wind-Driven CFD Fire Simulation | BHARAT CFD Solutions",
  description:
    "Explore our Warehouse Smoke Ventilation case study evaluating roof-mounted smoke vent performance under wind-driven conditions using FDS-based CFD simulation. Comparison of base case and wind-driven sensitivity scenarios for performance-based fire safety design.",
  keywords:
    "Warehouse Smoke Ventilation, CFD Fire Simulation, Wind-Driven Smoke Control, Roof Smoke Vents CFD, FDS Warehouse Fire, Smoke Vent Performance, Performance-Based Fire Engineering, Warehouse Fire Safety, CFD Case Study, Fire Dynamics Simulator, BHARAT CFD Solutions",
  alternates: {
    canonical: "/warehouse-smoke-ventilation",
  },
  openGraph: {
    type: "article",
    title:
      "Warehouse Smoke Ventilation Case Study | Wind-Driven CFD Fire Simulation",
    description:
      "FDS-based CFD study evaluating warehouse smoke vent performance under base case and wind-driven conditions, validating the smoke ventilation design against real-world fire scenarios.",
    url: "/warehouse-smoke-ventilation",
    images: [
      {
        url: "/images/Warehouse_1201.png",
        width: 3840,
        height: 2018,
        alt: "Warehouse wind-driven smoke ventilation FDS simulation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Warehouse Smoke Ventilation CFD Case Study | BHARAT CFD Solutions",
    description:
      "Learn how FDS simulation evaluated warehouse smoke vent performance under wind-driven conditions, validating design robustness for real-world fire safety.",
    images: ["/images/Warehouse_1201.png"],
  },
};

export default function WarehouseSmokeVentilationPage() {
  return (
    <CaseStudyLayout
      breadcrumbTitle="Warehouse Smoke Ventilation"
      canonicalPath="/warehouse-smoke-ventilation"
      titleMain="Warehouse Smoke Ventilation:"
      titleHighlight="Performance Under Wind-Driven Conditions"
      metaPills={[
        "Smoke Ventilation",
        "Wind-Driven Analysis",
        "FDS Simulation",
        "Performance-Based Design",
      ]}
      projectDetails={[
        { label: "Project Type", value: "Warehouse Smoke Ventilation" },
        { label: "Simulation Tool", value: "FDS (Fire Dynamics Simulator)" },
        { label: "Facility Type", value: "Large Warehouse" },
        { label: "Vent Type", value: "Roof-Mounted Smoke Vents" },
        { label: "Scenarios", value: "2 (Base Case / Wind-Driven)" },
        { label: "Activation", value: "Automatic on Detection" },
        { label: "Outcome", value: "Performance-Based Validated" },
      ]}
      servicesUsed={[
        "Fire CFD Simulation (FDS)",
        "Smoke Propagation Analysis",
        "Wind-Driven Sensitivity Analysis",
        "Tenability Assessment",
        "Performance-Based Fire Engineering",
        "Safe Egress Evacuation Analysis",
      ]}
      ctaTitle="Validate Your Smoke Ventilation Design"
      ctaDescription="We use advanced FDS simulations to validate smoke vent performance under real-world conditions — including wind-driven worst-case scenarios — for warehouses, factories, and logistics facilities."
    >
      <div className="article-section">
        <div className="section-label">Overview</div>
        <h2>Validating Warehouse Smoke Ventilation Under Real-World Conditions</h2>
        <p>
          A performance-based smoke ventilation strategy was developed for a
          large warehouse facility where roof-mounted smoke vents are
          automatically activated upon fire detection. The study was carried out
          using advanced Computational Fluid Dynamics (CFD) simulations in{" "}
          <strong>Fire Dynamics Simulator (FDS)</strong> to realistically model
          fire and smoke behaviour.
        </p>
        <p>
          Warehouses present a particularly challenging fire scenario due to the
          presence of high fuel loads and the increased potential for rapid fire
          growth and spread. Therefore, it is critical to evaluate smoke control
          systems not only under ideal conditions but also under credible
          worst-case scenarios.
        </p>

        <hr className="divider" />

        <div className="section-label">Base Case Scenario</div>
        <h2>Standard Operating Conditions — No External Airflow</h2>
        <p>
          The base case represents standard operating conditions with no external
          airflow influences. In this scenario, smoke rises due to buoyancy and
          is efficiently extracted through the high-level roof vents.
        </p>
        <p>
          A stable smoke layer is formed above the occupied zone, maintaining
          tenable conditions at lower levels and supporting safe evacuation.
          This confirms the system performs as designed under ideal conditions.
        </p>

        <hr className="divider" />

        <div className="section-label">Sensitivity Scenario</div>
        <h2>Wind-Driven Condition — Worst-Case Analysis</h2>
        <p>
          To assess system robustness, a sensitivity analysis was carried out
          considering{" "}
          <strong>wind-driven inflow through open roller shutters</strong>. This
          represents a credible worst-case scenario commonly encountered in real
          warehouse environments.
        </p>
        <p>
          The incoming air disrupts the natural smoke stratification, leading to
          increased mixing, enhanced fire spread potential, and possible
          downward movement of smoke — all of which increase risk to occupants
          and responding emergency services.
        </p>

        <hr className="divider" />

        <div className="section-label">Key Findings</div>
        <h2>System Performance Validated Against Both Scenarios</h2>
        <p>
          The study demonstrates that while the base case achieves effective
          smoke control with clear stratification, the introduction of wind
          significantly alters smoke behaviour. Despite this disturbance, the
          ventilation system continues to perform within acceptable limits,
          maintaining tenable conditions for a defined duration.
        </p>
        <ul className="outcome-list">
          <li>Base case confirms stable smoke layer above occupied zone</li>
          <li>Wind-driven case shows increased smoke mixing and disruption</li>
          <li>
            Roof-mounted vents maintain acceptable performance in both scenarios
          </li>
          <li>Tenable conditions preserved for the critical evacuation period</li>
        </ul>

        <hr className="divider" />

        <div className="section-label">Why This Matters</div>
        <h2>Beyond Simplified Assumptions</h2>
        <p>
          In real-world warehouse fires, the combination of high fuel loads and
          external airflow can lead to unpredictable and hazardous conditions.
          By incorporating these factors into the simulation, this study goes
          beyond simplified assumptions and validates the smoke ventilation
          design against realistic fire scenarios.
        </p>

        <div className="insight-box">
          <div className="insight-label">Key Insight</div>
          <p>
            This study demonstrates a critical principle in warehouse fire
            safety:
            <br />
            <em>
              Smoke control design must account for real-world operating
              conditions.
            </em>
          </p>
          <p style={{ marginTop: "0.75rem" }}>
            By validating the ventilation system against both the ideal base case
            and the credible wind-driven worst case, this approach provides
            greater confidence in the reliability, safety, and resilience of the
            system — ensuring that it performs effectively when it matters most.
          </p>
        </div>
      </div>

      <BeforeAfterSlider
        headerBadge="Base Case vs Wind-Driven"
        leftPane={{
          imageSrc: "/images/Warehouse_1200.png",
          imageAlt: "Base case scenario",
          badgeText: "Base Case — Stable Stratification",
          badgeVariant: "good",
          infoTitle: "Base Case — Stable Smoke Layer",
          infoDescription:
            "Smoke rises buoyantly and is extracted efficiently through roof vents, maintaining clear zones at lower levels.",
          infoVariant: "good",
        }}
        rightPane={{
          imageSrc: "/images/Warehouse_1201.png",
          imageAlt: "Wind-driven sensitivity scenario",
          imageFilter:
            "sepia(0.5) hue-rotate(-20deg) saturate(1.6) brightness(0.75)",
          badgeText: "Wind-Driven — Sensitivity Case",
          badgeVariant: "bad",
          infoTitle: "Wind-Driven — Disrupted Stratification",
          infoDescription:
            "Wind inflow through roller shutters disrupts stratification, causing increased mixing and downward smoke movement.",
          infoVariant: "bad",
        }}
        footerText="FDS CFD Simulation Results — Performance-Based Fire Engineering"
      />

      <SimulationVideoPlayer
        headerTitle="Simulation Video — Base Case"
        videoSrc="/images/base Warehouse-Base.mp4"
        overlayLabel="WAREHOUSE"
        infoTitle="Warehouse Smoke Ventilation — Base Case: Stable Smoke Stratification (No Wind)"
        tags={["Fire Dynamics Simulator", "Base Case", "Smoke Ventilation"]}
      />

      <SimulationVideoPlayer
        headerTitle="Simulation Video — Wind-Driven Sensitivity Case"
        videoSrc="/images/Warehouse-Sens.mp4"
        overlayLabel="WAREHOUSE"
        infoTitle="Warehouse Smoke Ventilation — Sensitivity Case: Wind-Driven Smoke Disruption (Roller Shutters Open)"
        tags={["Fire Dynamics Simulator", "Wind-Driven", "Sensitivity Analysis"]}
      />
    </CaseStudyLayout>
  );
}
