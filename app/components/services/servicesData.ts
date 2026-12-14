export interface ServiceSpec {
  id: string;
  code: string;
  tag: string;
  title: string;
  shortTitle: string;
  summary: string;
  problemSolved: string;
  benefit: string;
  technicalScope: string[];
  applications: string[];
  solverLabel: string;
  keyCriterion: string;
  image: string;
  alt: string;
}

export const engineeringServices: ServiceSpec[] = [
  {
    id: "ventilation",
    code: "01",
    tag: "HVAC CFD",
    title: "Ventilation Analysis",
    shortTitle: "Ventilation",
    summary:
      "Ensure your designed HVAC system operates effectively, maintaining thermal comfort, air velocity balance and contaminant dilution within safe limits for occupants and equipment.",
    problemSolved:
      "Prevents stagnant airflow zones, high thermal stratification, CO buildup and hot-air recirculation before ductwork or diffusers are installed.",
    benefit:
      "Verifies diffuser throws, optimizes mechanical energy consumption and validates ASHRAE comfort or contaminant dilution targets.",
    technicalScope: [
      "3D indoor airflow distribution, supply diffuser throw & return balance",
      "Thermal stratification & dead-zone elimination across high-volume halls",
      "Contaminant, CO and exhaust dilution efficiency in enclosed spaces",
    ],
    applications: [
      "Auditoria & Civic Halls",
      "Commercial Atriums",
      "Underground Car Parks",
      "Industrial Facilities",
    ],
    solverLabel: "Steady / Transient 3D CFD",
    keyCriterion: "Velocity · Temperature · Air Age",
    image: "/images/services-detail-ventilation.jpg",
    alt: "HVAC CFD ventilation streamlines showing supply diffuser airflow distribution across a modern timber-baffle auditorium atrium",
  },
  {
    id: "fire-analysis",
    code: "02",
    tag: "Fire Engineering",
    title: "Fire Analysis",
    shortTitle: "Fire Analysis",
    summary:
      "Identify fire risks and model credible design fire scenarios in Fire Dynamics Simulator (FDS) to enable performance-based design, creating safer, tenable building environments that meet fire codes.",
    problemSolved:
      "Replaces static rule-of-thumb assumptions in oversized or open volumes with time-resolved fire plume and ceiling temperature physics.",
    benefit:
      "Demonstrates quantitative fire code equivalence under NBC, NFPA 92 and NFPA 130 for complex building geometries.",
    technicalScope: [
      "Credible heat release rate (HRR) & t² design fire growth modelling",
      "Plume temperature slices, gas velocity & ceiling impingement analysis",
      "Comparative structural and mechanical suppression boundary scenarios",
    ],
    applications: [
      "Metro & Transit Stations",
      "Logistics Warehouses",
      "Podium & Underground Car Parking",
      "Mixed-Use Developments",
    ],
    solverLabel: "NIST FDS · Smokeview",
    keyCriterion: "HRR · Plume Temperature · Gas Velocity",
    image: "/images/services-detail-fire.jpg",
    alt: "Architectural CFD fire analysis cutaway showing a calibrated design fire thermal plume slice rising cleanly inside a high-bay building",
  },
  {
    id: "smoke-propagation",
    code: "03",
    tag: "Smoke Control",
    title: "Smoke Propagation",
    shortTitle: "Smoke Control",
    summary:
      "Model smoke spread, buoyancy and containment boundaries in detail—smoke has proven more fatal than fire itself—so mechanical extraction and passive barriers control emergency behavior.",
    problemSolved:
      "Eliminates blind spots around plugholing, wind-driven smoke backflow and upper-gallery smoke spill in tall or interconnected spaces.",
    benefit:
      "Right-sizes smoke exhaust fan capacities, make-up air velocities and smoke curtain drop heights prior to construction.",
    technicalScope: [
      "Transient optical density & visibility mapping along concourses & galleries",
      "Passive smoke barrier depth optimization & reservoir containment studies",
      "Wind-driven inflow sensitivity testing for roof vents & open facades",
    ],
    applications: [
      "Multi-Level Atriums",
      "High-Bay Warehouses",
      "Underground Metro Stations",
      "Shopping Malls",
    ],
    solverLabel: "NIST FDS · NFPA 92",
    keyCriterion: "Smoke Layer Height · VIS_C (m)",
    image: "/images/services-detail-smoke.jpg",
    alt: "Atrium smoke propagation study showing hanging glass draft curtains channeling buoyant smoke streamlines cleanly into roof exhaust louvers",
  },
  {
    id: "safe-egress",
    code: "04",
    tag: "Egress & ASET",
    title: "Safe Egress Evacuation",
    shortTitle: "Safe Egress",
    summary:
      "Evaluate detection time, pre-travel time and occupant travel time alongside tenability thresholds to verify safe emergency evacuation and pressurization protection across egress paths.",
    problemSolved:
      "Quantifies whether smoke layer descent, CO toxicity or excessive temperature reaches escape corridors before occupants exit safely.",
    benefit:
      "Establishes defensible Available Safe Egress Time (ASET) margins and verifies pressurized stairwell performance during door openings.",
    technicalScope: [
      "Available Safe Egress Time (ASET) vs Required Safe Egress Time (RSET)",
      "Human-height visibility (≥ 10 m), CO toxicity and temperature tenability checks",
      "Pressurized stairwell threshold velocity & lobby smoke clearance verification",
    ],
    applications: [
      "Elevated Metro Platforms",
      "High-Rise Stairwells",
      "Assembly Concourses",
      "Basement Exit Corridors",
    ],
    solverLabel: "FDS Tenability · ASET/RSET",
    keyCriterion: "Visibility · CO ppm · Tenability Margin",
    image: "/images/services-detail-egress.jpg",
    alt: "Pressurized egress stairwell CFD visualization showing supply air curtain protecting the open vestibule threshold from adjacent corridor smoke",
  },
  {
    id: "radiation-heat",
    code: "05",
    tag: "Thermal Flux",
    title: "Radiation Heat Analysis",
    shortTitle: "Heat Flux",
    summary:
      "Analyze radiant heat flux impact on occupants, glazed facades and adjacent building envelopes—verifying boundary separation so exposure remains below the 2.5 kW/m² safety threshold.",
    problemSolved:
      "Identifies fire-spread exposure across adjacent building lots, atrium glazing and external escape walkways early in design.",
    benefit:
      "Provides defensible thermal flux contours (< 2.5 kW/m²) to validate building separation and façade fire-rating strategies.",
    technicalScope: [
      "Boundary incident radiant heat flux contours across glazing & cladding",
      "Adjacent building separation distance & lot-line thermal safety studies",
      "External escape walkway thermal exposure assessment (≤ 2.5 kW/m² limit)",
    ],
    applications: [
      "Adjacent Building Facades",
      "Glazed Atriums",
      "External Egress Walkways",
      "Industrial Yards",
    ],
    solverLabel: "FDS Boundary Radiative Flux",
    keyCriterion: "Incident Flux ≤ 2.5 kW/m²",
    image: "/images/services-detail-radiation.jpg",
    alt: "Architectural CFD thermal radiation isoline map illustrating controlled heat flux contours across an exterior glazed office facade",
  },
  {
    id: "performance-design",
    code: "06",
    tag: "Consultancy",
    title: "Performance-Based Design",
    shortTitle: "PBD Design",
    summary:
      "End-to-end performance-based fire and smoke engineering consultancy integrating all CFD modeling disciplines into a holistic, code-compliant and authority-ready safety strategy.",
    problemSolved:
      "Bridges the gap when architectural innovation—such as tall atriums or mega-warehouses—departs from prescriptive fire and ventilation limits.",
    benefit:
      "Delivers transparent, submission-ready engineering reports backed by deterministic FDS and CFD sensitivity comparisons.",
    technicalScope: [
      "Fire engineering brief (FEB) formulation with deterministic design scenarios",
      "Fan capacity, make-up air, damper & smoke curtain sizing optimization",
      "Peer-reviewable quantitative engineering reports aligned with statutory codes",
    ],
    applications: [
      "NBC / NFPA / UAE / SBC Deviations",
      "Complex Transit Hubs",
      "Mega Warehouses",
      "Supertall & Commercial Towers",
    ],
    solverLabel: "NFPA · ASHRAE · UAE · SBC 801 · NBC",
    keyCriterion: "Authority-Ready Quantitative Evidence",
    image: "/images/services-detail-pbd-studio.jpg",
    alt: "Engineering consultancy studio workstation showing 3D CFD thermal velocity contours alongside architectural CAD floorplans",
  },
];
