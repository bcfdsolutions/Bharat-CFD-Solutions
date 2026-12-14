import type { Metadata } from "next";
import CaseStudyLayout from "../components/CaseStudyLayout";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import SimulationVideoPlayer from "../components/SimulationVideoPlayer";

export const metadata: Metadata = {
  title: "Elevated Metro Station FDS Smoke Study | Bharat CFD Solutions",
  description:
    "FDS smoke management and ASET analysis for an elevated metro station platform comparing 25% vs 50% facade openings for safe evacuation.",
  keywords:
    "Metro Station Smoke Management, FDS Simulation, Fire CFD Case Study, Elevated Metro Station Fire Safety, ASET Analysis, Facade Opening Smoke Control, Fire Dynamics Simulator, Smoke Propagation Metro, CFD Fire Life Safety, Natural Ventilation Fire, BHARAT CFD Solutions",
  alternates: {
    canonical: "/smoke-management-assessment-elevated-metro-station-fds",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    siteName: "BHARAT CFD Solutions",
    title: "Elevated Metro Station FDS Smoke Study | Bharat CFD Solutions",
    description:
      "FDS CFD study evaluating smoke clearance, tenability, and ASET across 25% vs 50% facade opening configurations on a metro platform.",
    url: "/smoke-management-assessment-elevated-metro-station-fds",
    images: [
      {
        url: "/images/platform_1204.png",
        width: 3840,
        height: 2018,
        alt: "Elevated metro station FDS smoke management and ASET visibility simulation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Metro Station Smoke Management FDS Case Study | BHARAT CFD Solutions",
    description:
      "Learn how FDS simulation was used to evaluate smoke clearance, facade opening configurations, and evacuation safety in an elevated metro station platform.",
    images: ["/images/platform_1204.png"],
  },
};

export default function MetroStationCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumbTitle="Metro Station Smoke Management"
      canonicalPath="/smoke-management-assessment-elevated-metro-station-fds"
      titleMain="Metro Station Smoke Management:"
      titleHighlight="FDS CFD Fire Life Safety Assessment"
      metaPills={[
        "Fire Life Safety",
        "FDS Simulation",
        "ASET Analysis",
        "Performance-Based Design",
        "Natural Ventilation",
      ]}
      projectDetails={[
        { label: "Project Type", value: "Elevated Metro Station" },
        { label: "Simulation Tool", value: "FDS (Fire Dynamics Simulator)" },
        { label: "Fire Scenario", value: "High Fuel Load Train Fire" },
        { label: "Ventilation", value: "Natural — Façade Openings" },
        { label: "Case 1 Opening", value: "25% (Initial)", variant: "bad" },
        { label: "Case 2 Opening", value: "50% (Optimised)", variant: "good" },
        { label: "Scenarios Run", value: "2 (Comparative)" },
        { label: "Key Metric", value: "ASET" },
        { label: "Outcome", value: "Performance-based validated" },
      ]}
      servicesUsed={[
        "Fire CFD Simulation (FDS)",
        "Smoke Propagation Analysis",
        "Tenability Assessment",
        "ASET Determination",
        "Performance-Based Fire Engineering",
        "Safe Egress Evacuation Analysis",
      ]}
      ctaTitle="Need a Fire Life Safety CFD Study?"
      ctaDescription="We use advanced FDS simulations to evaluate real-world fire and smoke scenarios, optimize façade and ventilation design, and deliver performance-based fire safety assessments for your project."
    >
      <div className="article-section">
        {/* OVERVIEW */}
        <div className="section-label">Overview</div>
        <h2>Smoke Management for an Elevated Metro Station</h2>
        <p>
          Metro stations present a unique fire safety challenge due to high
          occupant density, enclosed platform areas, and the presence of trains
          carrying significant combustible materials. In the event of a fire,
          rapid smoke accumulation can severely impact visibility, tenability,
          and evacuation safety.
        </p>
        <p>
          This case study evaluates smoke movement and tenability conditions
          within an <strong>elevated metro station platform</strong> using{" "}
          <strong>Fire Dynamics Simulator (FDS)</strong>, with a focus on the
          effectiveness of natural ventilation through façade openings.
        </p>

        <hr className="divider" />

        {/* OBJECTIVE */}
        <div className="section-label">Objective</div>
        <h2>Assessing Available Safe Egress Time (ASET)</h2>
        <p>
          The primary objective of this study was to assess and optimize the{" "}
          <strong>Available Safe Egress Time (ASET)</strong> by evaluating
          different façade opening configurations and their impact on smoke
          clearance during a credible fire scenario.
        </p>

        <hr className="divider" />

        {/* DESIGN SCENARIO */}
        <div className="section-label">Design Scenario</div>
        <h2>Project Parameters &amp; Simulation Setup</h2>

        <table className="param-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Station Type</td>
              <td>Elevated metro station</td>
            </tr>
            <tr>
              <td>Fire Scenario</td>
              <td>High fuel load fire — representing a credible train fire</td>
            </tr>
            <tr>
              <td>Occupancy Condition</td>
              <td>
                Fully occupied platform, passengers unaware of fire initiation
              </td>
            </tr>
            <tr>
              <td>Ventilation Strategy</td>
              <td>
                Natural ventilation via façade openings at both ends of station
              </td>
            </tr>
            <tr>
              <td>Simulation Tool</td>
              <td>Fire Dynamics Simulator (FDS)</td>
            </tr>
            <tr>
              <td>Approach</td>
              <td>Performance-Based Fire Engineering (PBFE)</td>
            </tr>
          </tbody>
        </table>

        <p>The façade openings serve a dual purpose:</p>
        <ul className="bullet-list">
          <li>Prevent rain ingress under normal operating conditions</li>
          <li>Act as smoke exhaust openings during fire events</li>
        </ul>

        <hr className="divider" />

        {/* SIMULATION APPROACH */}
        <div className="section-label">Simulation Approach</div>
        <h2>Key Tenability Parameters Evaluated</h2>
        <p>
          A series of CFD simulations were conducted using FDS to model smoke
          propagation, temperature distribution, and visibility conditions
          across the platform level. The following tenability parameters were
          evaluated and compared across both design cases:
        </p>
        <ul className="outcome-list">
          <li>Smoke layer height and descent rate</li>
          <li>Visibility levels along evacuation routes</li>
          <li>Temperature distribution and thresholds</li>
          <li>Available Safe Egress Time (ASET)</li>
        </ul>

        <hr className="divider" />

        {/* CASE 1 */}
        <div className="section-label">Case 1 — Initial Design</div>
        <h2>25% Façade Opening Area</h2>
        <p>
          In the initial design configuration, façade openings were limited to
          approximately <strong>25% of the available area</strong>. The FDS
          simulation revealed the following observations:
        </p>
        <ul className="bullet-list">
          <li>Rapid accumulation of smoke within the platform area</li>
          <li>Reduced smoke buoyancy effectiveness due to limited vent area</li>
          <li>Early descent of smoke layer impacting visibility</li>
          <li>
            <strong>Lower ASET</strong> — reduced evacuation time available for
            platform occupants
          </li>
        </ul>

        <hr className="divider" />

        {/* CASE 2 */}
        <div className="section-label">Case 2 — Optimised Design</div>
        <h2>50% Façade Opening Area</h2>
        <p>
          The design was modified to increase the façade opening area to
          approximately <strong>50%</strong>, improving the effective smoke
          exhaust capability. The FDS simulation results showed significant
          improvements:
        </p>
        <ul className="bullet-list">
          <li>Enhanced smoke stratification and upward movement</li>
          <li>
            Improved natural smoke ventilation through the larger openings
          </li>
          <li>Significant delay in smoke layer descent</li>
          <li>Improved visibility conditions across all evacuation routes</li>
          <li>
            <strong>Substantial increase in ASET</strong> — providing safer
            evacuation time for all platform occupants
          </li>
        </ul>

        <hr className="divider" />

        {/* CASE COMPARISON CARDS */}
        <div className="section-label">Side-by-Side Comparison</div>
        <h2>Case 1 vs Case 2 — Façade Opening Performance</h2>
        <div className="case-grid">
          <div className="case-card">
            <div className="case-card-head bad">
              <h3>Case 1 — Initial Design</h3>
              <span className="case-pct bad">25%</span>
            </div>
            <div className="case-card-body">
              <ul className="case-obs">
                <li>
                  <span className="ci h-2.5 w-2.5 bg-rose-700" aria-hidden="true" />
                  <span>Rapid smoke accumulation on platform</span>
                </li>
                <li>
                  <span className="ci h-2.5 w-2.5 bg-rose-700" aria-hidden="true" />
                  <span>Reduced buoyancy — limited vent area</span>
                </li>
                <li>
                  <span className="ci h-2.5 w-2.5 bg-rose-700" aria-hidden="true" />
                  <span>Early smoke layer descent</span>
                </li>
                <li>
                  <span className="ci h-2.5 w-2.5 bg-rose-700" aria-hidden="true" />
                  <span>Impaired visibility on evacuation routes</span>
                </li>
                <li>
                  <span className="ci h-2.5 w-2.5 bg-rose-700" aria-hidden="true" />
                  <span>Lower ASET — higher life safety risk</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="case-card">
            <div className="case-card-head good">
              <h3>Case 2 — Optimised Design</h3>
              <span className="case-pct good">50%</span>
            </div>
            <div className="case-card-body">
              <ul className="case-obs">
                <li>
                  <span className="ci h-2.5 w-2.5 bg-emerald-700" aria-hidden="true" />
                  <span>Enhanced smoke stratification</span>
                </li>
                <li>
                  <span className="ci h-2.5 w-2.5 bg-emerald-700" aria-hidden="true" />
                  <span>Effective natural smoke ventilation</span>
                </li>
                <li>
                  <span className="ci h-2.5 w-2.5 bg-emerald-700" aria-hidden="true" />
                  <span>Significant delay in layer descent</span>
                </li>
                <li>
                  <span className="ci h-2.5 w-2.5 bg-emerald-700" aria-hidden="true" />
                  <span>Improved visibility — clear egress routes</span>
                </li>
                <li>
                  <span className="ci h-2.5 w-2.5 bg-emerald-700" aria-hidden="true" />
                  <span>Substantial ASET increase — safer evacuation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="divider" />

        {/* KEY FINDINGS */}
        <div className="section-label">Key Findings</div>
        <h2>What the FDS Simulation Revealed</h2>
        <div className="findings-grid">
          <div className="finding-card">
            <h3>Direct Impact on Smoke Clearance</h3>
            <p>
              Increasing façade opening area had a{" "}
              <strong>direct and significant impact</strong> on smoke clearance
              efficiency — doubling the opening from 25% to 50% produced
              substantially improved outcomes.
            </p>
          </div>
          <div className="finding-card">
            <h3>Natural Ventilation Effectiveness</h3>
            <p>
              Natural ventilation can be <strong>highly effective</strong> in
              elevated metro stations when adequate opening sizes are provided
              and correctly positioned at both platform ends.
            </p>
          </div>
          <div className="finding-card">
            <h3>Initial Design — Life Safety Risk</h3>
            <p>
              The 25% opening design posed a{" "}
              <strong>higher life safety risk</strong> due to insufficient smoke
              exhaust capability, with untenable conditions reached prematurely.
            </p>
          </div>
          <div className="finding-card">
            <h3>Optimised Design — Improved Safety</h3>
            <p>
              The 50% configuration demonstrated{" "}
              <strong>improved tenability conditions</strong> and increased
              ASET, providing sufficient time for safe platform evacuation.
            </p>
          </div>
        </div>

        <hr className="divider" />

        {/* CONCLUSION */}
        <div className="section-label">Conclusion</div>
        <h2>Performance-Based Design Validated by FDS</h2>
        <p>
          This study highlights the critical role of façade design in smoke
          management for metro stations. Through CFD-based FDS analysis, it was
          demonstrated that increasing the opening area from 25% to 50%
          significantly enhances smoke removal and improves evacuation safety.
        </p>
        <p>
          The results emphasize the importance of{" "}
          <strong>performance-based fire engineering approaches</strong> in
          validating and optimizing architectural design decisions for life
          safety — providing quantitative evidence beyond prescriptive code
          requirements.
        </p>

        <div className="insight-box">
          <div className="insight-label">Key Insight</div>
          <p>
            This study demonstrates a critical principle in smoke management for
            transit infrastructure:
            <br />
            <em>Façade geometry is a fire safety design decision.</em>
          </p>
          <p>
            By sizing façade openings correctly — validated through FDS
            simulation — natural ventilation becomes an effective and reliable
            smoke management strategy, significantly increasing Available Safe
            Egress Time and improving life safety outcomes for platform
            occupants.
          </p>
        </div>
      </div>

      <BeforeAfterSlider
        headerBadge="25% vs 50% Façade"
        leftPane={{
          imageSrc: "/images/platform_1204.png",
          imageAlt:
            "Elevated metro station platform FDS visibility contour with 25% facade opening",
          badgeText: "Case 1 — 25% Opening",
          badgeVariant: "bad",
          infoTitle: "25% Façade Opening (Initial)",
          infoDescription:
            "Limited ventilation area slows smoke extraction, leading to dense platform smoke logging and lower ASET.",
          infoVariant: "bad",
        }}
        rightPane={{
          imageSrc: "/images/platform_1200.png",
          imageAlt:
            "Elevated metro station platform FDS visibility contour with 50% facade opening",
          badgeText: "Case 2 — 50% Optimised",
          badgeVariant: "good",
          infoTitle: "50% Façade Opening (Optimised)",
          infoDescription:
            "Doubled free opening strengthens natural buoyancy exhaust, preserving clearer platform visibility and safer egress.",
          infoVariant: "good",
        }}
        footerText="Interactive Smokeview Visibility Comparison · Drag slider left or right to compare 25% vs 50% façade opening performance"
      />

      <SimulationVideoPlayer
        headerTitle="Simulation Video — Case 1 (25% Opening)"
        videoSrc="/images/25 percent opening.mp4"
        overlayLabel="METRO PLATFORM"
        overlayGradient="linear-gradient(135deg,#3a1a0a 0%,#0d1b2a 100%)"
        svgVariant="metro"
        strokeColor="#e8670a"
        infoTitle="Metro Station FDS Simulation — Case 1: 25% Façade Opening (Rapid Smoke Filling)"
        tags={[
          "Fire Dynamics Simulator",
          "FDS/Smokeview",
          "25% Opening",
          "ASET Analysis",
        ]}
      />

      <SimulationVideoPlayer
        headerTitle="Simulation Video — Case 2 (50% Opening)"
        videoSrc="/images/50 percent opening.mp4"
        overlayLabel="METRO PLATFORM"
        overlayGradient="linear-gradient(135deg,#0a2a1a 0%,#0d1b2a 100%)"
        svgVariant="metro"
        strokeColor="#22cc77"
        infoTitle="Metro Station FDS Simulation — Case 2: 50% Façade Opening (Controlled Smoke Clearance)"
        tags={[
          "Fire Dynamics Simulator",
          "FDS/Smokeview",
          "50% Opening",
          "Optimised ASET",
        ]}
      />
    </CaseStudyLayout>
  );
}
