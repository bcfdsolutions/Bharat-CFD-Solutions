export interface CaseStudyItem {
  id: string;
  number: string;
  category: "Smoke Control" | "Smoke Ventilation" | "Fire Engineering";
  featured?: boolean;
  title: string;
  subtitle: string;
  summary: string;
  href: string;
  archImage: string;
  archAlt: string;
  fdsImage: string;
  fdsAlt: string;
  fdsMetricLabel: string;
  tags: string[];
  specs: {
    tool: string;
    scenario: string;
    standardOrSystem: string;
  };
  relatedBlog: {
    href: string;
    title: string;
    category: string;
  };
}

export const caseStudiesList: CaseStudyItem[] = [
  {
    id: "metro",
    number: "03",
    category: "Fire Engineering",
    featured: true,
    title: "Elevated Metro Station",
    subtitle: "Smoke Management & ASET Assessment Using FDS",
    summary:
      "Metro stations carry high occupant densities and significant train fuel loads. Comparative FDS simulations evaluated 25% versus 50% platform façade opening configurations to protect visibility, tenability and Available Safe Egress Time (ASET).",
    href: "/smoke-management-assessment-elevated-metro-station-fds",
    archImage: "/images/case-metro-station-fds.jpg",
    archAlt:
      "Elevated metro station platform modeled for CFD smoke extraction through louvered facade openings",
    fdsImage: "/images/platform_1204.png",
    fdsAlt:
      "Elevated metro station FDS platform visibility slice contour at 1200 seconds comparing facade openings",
    fdsMetricLabel: "Slice: VIS_C (m) · t = 1200 s",
    tags: ["Fire CFD", "ASET Analysis", "Natural Ventilation"],
    specs: {
      tool: "NIST FDS · Smokeview",
      scenario: "25% vs 50% Façade Opening",
      standardOrSystem: "High Fuel Load Train Fire",
    },
    relatedBlog: {
      href: "/blog/aset-vs-rset-fds-smoke-tenability-analysis-india",
      title: "ASET vs RSET Analysis in FDS for Indian Metros & Atriums",
      category: "ASET & Life Safety",
    },
  },
  {
    id: "atrium",
    number: "01",
    category: "Smoke Control",
    title: "Atrium Smoke Control",
    subtitle: "The Impact of Smoke Barriers Under NFPA 92",
    summary:
      "Modern multi-level atrium spaces introduce complex fire and smoke challenges. Under a credible fast-growth t² fire, comparative FDS runs showed how passive smoke barriers channel smoke upward toward roof extraction.",
    href: "/atrium_case_study",
    archImage: "/images/case-atrium-smoke-control.jpg",
    archAlt:
      "Architectural commercial atrium showing buoyant smoke plume rising toward skylight exhaust vents",
    fdsImage: "/images/sb Atrium_sens_1200.png",
    fdsAlt:
      "Atrium smoke barrier FDS vertical visibility cross-section at 1200 seconds",
    fdsMetricLabel: "Slice: VIS_C (m) · With Barrier",
    tags: ["FDS", "Smoke Control", "NFPA 92"],
    specs: {
      tool: "NIST FDS",
      scenario: "2 Scenarios (With / Without)",
      standardOrSystem: "NFPA 92 · Fast-growth (t²)",
    },
    relatedBlog: {
      href: "/blog/nbc-2016-part-4-cfd-smoke-control-approval-india",
      title: "NBC 2016 Part 4 Smoke Control & CFD Approval Guide",
      category: "NBC 2016 & Fire NOC",
    },
  },
  {
    id: "warehouse",
    number: "02",
    category: "Smoke Ventilation",
    title: "Warehouse Smoke Ventilation",
    subtitle: "Roof Vent Performance Under Wind-Driven Conditions",
    summary:
      "A performance-based smoke ventilation strategy for a large high-bay warehouse where roof-mounted smoke vents activate upon detection—comparing still-air smoke stratification against wind-driven inflow sensitivity.",
    href: "/warehouse-smoke-ventilation",
    archImage: "/images/case-warehouse-smoke-ventilation.jpg",
    archAlt:
      "High-bay industrial warehouse showing roof smoke vent airflow streamlines under exterior wind inflow",
    fdsImage: "/images/Warehouse_1201.png",
    fdsAlt:
      "Warehouse wind-driven smoke ventilation FDS visibility slice across storage racking",
    fdsMetricLabel: "Slice: VIS_C (m) · Wind-Driven",
    tags: ["HVAC", "Ventilation", "Wind Sensitivity"],
    specs: {
      tool: "NIST FDS",
      scenario: "Base Case vs Wind-Driven",
      standardOrSystem: "Roof-Mounted Smoke Vents",
    },
    relatedBlog: {
      href: "/blog/hvac-cfd-simulation-thermal-comfort-cleanroom-data-center-india",
      title: "HVAC CFD Simulation Across India: Comfort, Data Centers & Cleanrooms",
      category: "HVAC & Ventilation",
    },
  },
  {
    id: "carpark",
    number: "04",
    category: "Fire Engineering",
    title: "Underground Car Park",
    subtitle: "Transient Jet-Fan Fire & Smoke Simulation",
    summary:
      "With no natural ventilation and constrained access, basement car parks demand rapid smoke control. Transient FDS modelling evaluated impulse jet-fan throw, visibility contours and mechanical extraction during a credible 4 MW car fire.",
    href: "/underground-carpark-fire-simulation",
    archImage: "/images/case-underground-carpark.jpg",
    archAlt:
      "Underground basement car park with ceiling jet fans channeling smoke velocity streamlines toward extract grilles",
    fdsImage: "/images/combined_4MW_medium_fire_optimised_1800.png",
    fdsAlt:
      "Underground car park 4MW fire FDS velocity slice at 1800 seconds showing jet fan airflow",
    fdsMetricLabel: "Slice: vel (m/s) · t = 1800 s",
    tags: ["Jet Fan CFD", "Evacuation", "4 MW Scenario"],
    specs: {
      tool: "NIST FDS",
      scenario: "Fast-Growth 4 MW Car Fire",
      standardOrSystem: "Jet Fans + Mechanical Extract",
    },
    relatedBlog: {
      href: "/blog/ev-fire-smoke-control-cfd-basement-charging-india",
      title: "EV Fire Smoke Control & Basement Charging CFD Simulation in India",
      category: "EV Fire & Charging Safety",
    },
  },
];

export interface ComparisonStudySlide {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  href: string;
  beforeLabel: string;
  beforeTag: string;
  beforeImage: string;
  beforeAlt: string;
  afterLabel: string;
  afterTag: string;
  afterImage: string;
  afterAlt: string;
}

export const sensitivityComparisons: ComparisonStudySlide[] = [
  {
    id: "compare-atrium",
    code: "01",
    title: "Atrium Smoke Control — Passive Smoke Barriers",
    subtitle: "NFPA 92 · Fast-Growth t² Design Fire · t = 1200 s",
    summary:
      "Side-by-side Smokeview visibility (VIS_C) contours illustrate how adding vertical smoke barriers stops lateral smoke spill into adjacent occupied corridors while channeling plumes upward.",
    href: "/atrium_case_study",
    beforeLabel: "Initial Design (No Smoke Barrier)",
    beforeTag: "Lateral Spill",
    beforeImage: "/images/Atrium_sens_1200.png",
    beforeAlt:
      "Atrium FDS visibility simulation without smoke barriers showing lateral smoke migration",
    afterLabel: "Optimised (With Smoke Barriers)",
    afterTag: "Channeled Exhaust",
    afterImage: "/images/sb Atrium_sens_1200.png",
    afterAlt:
      "Atrium FDS visibility simulation with passive smoke barriers channeling smoke upward",
  },
  {
    id: "compare-metro",
    code: "02",
    title: "Elevated Metro Station — Façade Opening Ratio",
    subtitle: "Natural Smoke Extraction · Platform Visibility · t = 1200 s",
    summary:
      "Evaluating 25% against 50% open platform façade configurations demonstrates measurable smoke accumulation reduction along occupant concourse and egress zones.",
    href: "/smoke-management-assessment-elevated-metro-station-fds",
    beforeLabel: "Case 1 — 25% Façade Opening",
    beforeTag: "Rapid Accumulation",
    beforeImage: "/images/platform_1204.png",
    beforeAlt:
      "Metro platform FDS visibility plot with 25 percent facade opening showing widespread platform smoke accumulation",
    afterLabel: "Case 2 — 50% Optimised Opening",
    afterTag: "Controlled Clearance",
    afterImage: "/images/platform_1200.png",
    afterAlt:
      "Metro platform FDS visibility plot with 50 percent optimized facade opening maintaining platform visibility",
  },
  {
    id: "compare-warehouse",
    code: "03",
    title: "Warehouse Smoke Ventilation — Wind Sensitivity",
    subtitle: "Roof Smoke Vents · High-Bay Racking · t = 1200 s",
    summary:
      "Testing baseline still-air stratification alongside wind-driven external inflow verifies whether roof smoke vents maintain tenable lower racking aisles under real weather variability.",
    href: "/warehouse-smoke-ventilation",
    beforeLabel: "Base Case — Still-Air Condition",
    beforeTag: "Uniform Layer",
    beforeImage: "/images/Warehouse_1200.png",
    beforeAlt:
      "Warehouse FDS visibility contour under still-air base conditions",
    afterLabel: "Sensitivity — Wind-Driven Inflow",
    afterTag: "Cross-Flow Test",
    afterImage: "/images/Warehouse_1201.png",
    afterAlt:
      "Warehouse FDS visibility contour under wind-driven airflow conditions",
  },
];
