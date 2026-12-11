import type { Metadata } from "next";
import Image from "next/image";
import CaseStudyLayout from "../components/CaseStudyLayout";
import SimulationVideoPlayer from "../components/SimulationVideoPlayer";

export const metadata: Metadata = {
  title:
    "Underground Car Park Fire Simulation Case Study | Smoke Control CFD | BHARAT CFD Solutions",
  description:
    "Explore our Underground Car Park Fire Simulation case study — FDS-based CFD analysis evaluating smoke spread, jet fan performance, visibility during evacuation, and mechanical smoke extraction under a credible car fire scenario.",
  keywords:
    "Underground Car Park Fire Simulation, Car Park Smoke Control, CFD Car Park, FDS Fire Simulation, Jet Fan CFD, Mechanical Smoke Extraction, Car Park Ventilation, Fire Safety Engineering, Performance-Based Fire Design, Smoke Propagation CFD, BHARAT CFD Solutions",
  alternates: {
    canonical: "/underground-carpark-fire-simulation",
  },
  openGraph: {
    type: "article",
    title:
      "Underground Car Park Fire Simulation Case Study | Smoke Control CFD",
    description:
      "FDS-based CFD fire simulation for an underground car park evaluating smoke spread, jet fan effectiveness, visibility contours, and mechanical smoke extraction under a credible fast-growth car fire scenario.",
    url: "/underground-carpark-fire-simulation",
    images: [
      {
        url: "/images/combined_4MW_medium_fire_optimised_1800.png",
        width: 3840,
        height: 2018,
        alt: "Underground car park 4MW fire jet fan velocity CFD simulation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Underground Car Park Fire Simulation CFD Case Study | BHARAT CFD Solutions",
    description:
      "Learn how FDS simulation was used to evaluate smoke spread, jet fan effectiveness, and evacuation visibility in an underground car park fire scenario.",
    images: ["/images/combined_4MW_medium_fire_optimised_1800.png"],
  },
};

export default function UndergroundCarparkCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumbTitle="Underground Car Park Fire Simulation"
      canonicalPath="/underground-carpark-fire-simulation"
      titleMain="Underground Car Park Fire Simulation:"
      titleHighlight="When Seconds Matter, Smoke Control Saves Lives"
      metaPills={[
        "Fire Life Safety",
        "FDS Simulation",
        "Jet Fan Analysis",
        "Performance-Based Design",
      ]}
      projectDetails={[
        { label: "Project Type", value: "Underground Car Park" },
        { label: "Simulation Tool", value: "FDS (Fire Dynamics Simulator)" },
        { label: "Fire Scenario", value: "Fast-growth Car Fire" },
        { label: "Ventilation System", value: "Jet Fans + Mechanical Extract" },
        { label: "Analysis Type", value: "Transient Smoke Spread" },
        { label: "Outputs", value: "Visibility, Smoke & Airflow" },
        { label: "Outcome", value: "Performance-Based Validated" },
      ]}
      servicesUsed={[
        "Fire CFD Simulation (FDS)",
        "Smoke Propagation Analysis",
        "Jet Fan Performance Analysis",
        "Visibility Contour Assessment",
        "Tenability & Evacuation Analysis",
        "Performance-Based Fire Engineering",
      ]}
      ctaTitle="Make Your Car Park Safer"
      ctaDescription="Don't wait for a fire to test your design. We validate smoke ventilation strategies, optimise jet fan layouts, and develop performance-based fire safety solutions for underground car parks."
    >
      <div className="article-section">
        <div className="section-label">The Challenge</div>
        <h2>
          Underground Car Parks — Among the Most Hazardous Fire Environments
        </h2>
        <p>
          Underground car parks are among the most hazardous fire environments
          in modern buildings. With no natural ventilation and limited access
          for firefighting, smoke can accumulate rapidly — creating
          life-threatening conditions within minutes.
        </p>
        <p>
          The close proximity of vehicles increases the likelihood of fire
          spreading from one car to another, further intensifying the risk. In
          such scenarios,{" "}
          <strong>
            uncontrolled smoke — not flames — is the primary threat to occupant
            safety.
          </strong>
        </p>

        <hr className="divider" />

        <div className="section-label">What We Did</div>
        <h2>Simulating a Real Fire Before It Happens</h2>
        <p>
          A detailed fire scenario was developed using{" "}
          <strong>Fire Dynamics Simulator (FDS)</strong> — a globally
          recognised CFD tool for fire and smoke modelling. The simulation was
          configured to reflect realistic underground car park conditions:
        </p>
        <ul className="outcome-list">
          <li>A credible car fire with a fast growth rate was modelled</li>
          <li>Realistic underground conditions were fully simulated</li>
          <li>Jet fans and mechanical smoke extract systems were incorporated</li>
          <li>Transient analysis performed to track smoke spread over time</li>
        </ul>

        <hr className="divider" />

        <div className="section-label">What We Discovered</div>
        <h2>How Smoke Really Behaves in a Car Park</h2>
        <p>
          The FDS simulation revealed critical insights into smoke behaviour
          under a fast-growth car fire scenario:
        </p>
        <ul className="outcome-list">
          <li>
            Smoke spreads rapidly across the ceiling and fills the space within
            minutes
          </li>
          <li>Visibility reduces significantly, impacting evacuation routes</li>
          <li>Heat and toxic gases quickly create untenable conditions</li>
          <li>Without proper ventilation, smoke stagnation becomes critical</li>
        </ul>

        <hr className="divider" />

        <div className="section-label">The Solution in Action</div>
        <h2>Engineered Smoke Control That Works</h2>
        <p>
          With an optimised ventilation design incorporating jet fans and
          mechanical extraction, the simulation demonstrated significant
          improvements in smoke management performance:
        </p>
        <ul className="outcome-list">
          <li>Jet fans effectively direct smoke towards extract points</li>
          <li>Escape paths remain clearer for a longer duration</li>
          <li>Smoke is removed efficiently from the space</li>
          <li>Back-layering and smoke stagnation are minimised</li>
        </ul>

        <hr className="divider" />

        <div className="section-label">The Result</div>
        <h2>From Chaos to Controlled Environment</h2>
        <p>
          The optimised smoke control design delivers measurable improvements in
          life safety performance across the entire car park level:
        </p>
        <ul className="outcome-list">
          <li>Improved life safety for occupants during evacuation</li>
          <li>Enhanced visibility along designated escape routes</li>
          <li>Faster smoke clearance from the occupied space</li>
          <li>Better conditions for firefighting operations</li>
        </ul>

        <hr className="divider" />

        <div className="section-label">Why This Matters</div>
        <h2>Designing for Real Fires, Not Just Code Compliance</h2>
        <p>
          A design that meets code requirements does not always guarantee
          real-world performance. Using CFD-based analysis, we ensure that smoke
          control systems are validated against realistic fire conditions —
          going beyond prescriptive code to deliver true performance-based fire
          safety.
        </p>

        <div className="insight-box">
          <div className="insight-label">Key Insight</div>
          <p>
            This study demonstrates a critical principle in underground car park
            fire safety:
            <br />
            <em>Code compliance alone is not enough.</em>
          </p>
          <p style={{ marginTop: "0.75rem" }}>
            By using FDS-based CFD simulation, risks are identified early in the
            design stage, smoke control systems are optimised for realistic fire
            conditions, and solutions are validated for both safety and
            performance — ensuring the system works when it matters most.
          </p>
        </div>
      </div>

      {/* SINGLE IMAGE CARD */}
      <div className="compare-card carpark-compare-card">
        <div className="compare-card-header">
          <h3>CFD Smoke Simulation Result</h3>
          <span className="compare-badge">
            Underground Car Park Fire Scenario
          </span>
        </div>

        <div className="simulation-image">
          <Image
            src="/images/combined_4MW_medium_fire_optimised_1800.png"
            alt="Underground car park 4MW fire CFD jet fan velocity contour simulation"
            width={3840}
            height={2018}
            sizes="(max-width: 900px) 100vw, 800px"
          />
        </div>

        <div className="compare-info good">
          <h4>Optimised Smoke Control System Performance</h4>
          <p>
            CFD simulation demonstrates the effectiveness of the jet fan
            ventilation system in directing smoke towards extraction points,
            maintaining tenable evacuation conditions and improving visibility
            during a fire event.
          </p>
        </div>

        <div className="compare-divider">
          FDS CFD Simulation Results – Performance-Based Fire Engineering
        </div>
      </div>

      <SimulationVideoPlayer
        headerTitle="Simulation Video — Smoke Spread & Visibility Contours"
        videoSrc="/images/Visility at Human Height.mp4"
        overlayLabel="CAR PARK"
        infoTitle="Underground Car Park — Time-Based Smoke Spread & Visibility Contour Plots"
        tags={[
          "Fire Dynamics Simulator",
          "Smoke Spread",
          "Visibility Contours",
        ]}
      />

      <SimulationVideoPlayer
        headerTitle="Simulation Video — Jet Fan Airflow & Smoke Extraction"
        videoSrc="/images/Smoke.mp4"
        overlayLabel="CAR PARK"
        infoTitle="Underground Car Park — Jet Fan Airflow Patterns & Optimised Smoke Extraction"
        tags={["Fire Dynamics Simulator", "Jet Fan CFD", "Smoke Extraction"]}
      />
    </CaseStudyLayout>
  );
}
