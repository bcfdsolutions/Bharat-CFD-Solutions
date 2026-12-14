import type { BlogFaqItem } from "@/app/blog/blogData";

export interface RegionalMarketSpec {
  slug: string;
  regionLabel: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  heroEyebrow: string;
  h1Main: string;
  h1Highlight: string;
  heroSummary: string;
  heroImage: string;
  heroAlt: string;
  areaServedSchema: string[];
  standards: string[];
  metricsStrip: {
    label: string;
    value: string;
  }[];
  introHeading: string;
  introParagraphs: string[];
  deliverables: {
    title: string;
    detail: string;
  }[];
  sectors: string[];
  relatedGuides: {
    title: string;
    href: string;
    tag: string;
  }[];
  faqs: BlogFaqItem[];
}

export const regionalMarkets: RegionalMarketSpec[] = [
  {
    slug: "cfd-consultancy-india",
    regionLabel: "India",
    shortTitle: "India (NBC 2016)",
    seoTitle: "CFD Fire & HVAC Engineering Consultancy India | Bharat CFD",
    metaDescription:
      "Bengaluru-headquartered CFD fire & HVAC consultancy serving Mumbai, Delhi NCR, Hyderabad & Chennai under NBC 2016 Part 4, NFPA & Indian Fire NOC support.",
    keywords: [
      "CFD fire companies in India",
      "CFD consultancy India",
      "NBC 2016 Part 4 CFD smoke control",
      "Indian Fire NOC CFD report",
      "HVAC CFD analysis Bengaluru Mumbai Delhi NCR",
    ],
    heroEyebrow: "Regional Engineering Practice · India",
    h1Main: "CFD Fire & HVAC Consultancy Across",
    h1Highlight: "India.",
    heroSummary:
      "Headquartered in Bengaluru, Bharat CFD Solutions delivers Fire Dynamics Simulator (FDS) smoke management, basement jet fan CO/fire modelling, and HVAC CFD across Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Ahmedabad, and Kolkata.",
    heroImage: "/images/about-concourse-airflow.jpg",
    heroAlt:
      "Multi-level concourse architectural CFD ventilation and smoke extraction simulation for Indian commercial infrastructure",
    areaServedSchema: [
      "India",
      "Bengaluru",
      "Mumbai",
      "New Delhi",
      "Hyderabad",
      "Chennai",
      "Pune",
      "Ahmedabad",
      "Kolkata",
    ],
    standards: [
      "NBC 2016 Part 4",
      "NFPA 92",
      "NFPA 130",
      "ASHRAE 62.1 / 55",
      "IS Codes",
    ],
    metricsStrip: [
      { label: "Primary Code", value: "NBC 2016 Part 4" },
      { label: "Statutory Support", value: "CFO & Fire NOC Ready" },
      { label: "Units", value: "SI & Imperial Metrics" },
      { label: "Office Hub", value: "Bengaluru, India" },
    ],
    introHeading: "NBC 2016 Part 4 & Performance-Based Fire NOC Readiness",
    introParagraphs: [
      "Modern high-rise towers, shopping mall atriums, IT campuses, metro stations, and multi-level podium and underground car parks across India frequently outgrow prescriptive code sizing. When Chief Fire Officers (CFOs) or peer reviewers request quantitative proof of life safety, FDS simulation bridges architectural intent and statutory approval.",
      "Our Bengaluru engineering desk collaborates directly with Indian architects, MEP consultants, and developers from schematic design through submission—delivering traceable boundary conditions, Smokeview visibility slices, and actionable optimization strategies.",
    ],
    deliverables: [
      {
        title: "Atrium & Mall Smoke Extraction (NBC / NFPA 92)",
        detail:
          "3D transient FDS modelling to size smoke exhaust rates, passive smoke barriers, and gentle make-up air inlets for multi-level commercial developments.",
      },
      {
        title: "Podium & Underground Car Parking CFD",
        detail:
          "Dual-mode ASHRAE 62.1 CO dilution (< 25 ppm) and 4 MW–7+ MW EV/ICE emergency smoke extraction verification around concrete drop beams.",
      },
      {
        title: "Metro Transit & ASET/RSET Studies",
        detail:
          "Façade free-area optimization and platform visibility assessment aligned with NFPA 130 evacuation benchmarks and NBC Part 4.",
      },
      {
        title: "HVAC Thermal Comfort, Data Centers & Cleanrooms",
        detail:
          "Indian summer climatic load airflow distribution, ASHRAE TC 9.9 server cooling checks, and ISO 14644 pharmaceutical suite sweeping.",
      },
    ],
    sectors: [
      "IT Parks & Commercial High-Rises",
      "Underground & Elevated Metro Stations",
      "Podium & Multi-Level Basement Parking",
      "Industrial Logistics Warehouses",
      "Hyperscale Data Centers & Cleanrooms",
    ],
    relatedGuides: [
      {
        title: "NBC 2016 Part 4 Smoke Control & CFD Approval Guide",
        href: "/blog/nbc-2016-part-4-cfd-smoke-control-approval-india",
        tag: "Guide 01",
      },
      {
        title: "Basement Car Park Jet Fan CFD: CO & Fire Mode",
        href: "/blog/basement-car-park-jet-fan-cfd-ventilation-india",
        tag: "Guide 03",
      },
    ],
    faqs: [
      {
        question:
          "Do Bharat CFD Solutions reports support Indian Fire NOC and CFO reviews?",
        answer:
          "Yes. Our FDS and CFD technical reports document design fire HRR curves, grid sensitivity, fan schedules, and time-history visibility, temperature, and CO slices structured cleanly for Fire NOC and third-party peer review across Indian states.",
      },
      {
        question:
          "Which cities in India do you support from your Bengaluru headquarters?",
        answer:
          "We work digitally with architectural, MEP, and developer teams nationwide across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Pune, Ahmedabad, Kolkata, and emerging smart-city and transit corridors.",
      },
    ],
  },
  {
    slug: "cfd-fire-engineering-middle-east",
    regionLabel: "Middle East",
    shortTitle: "Middle East (UAE & KSA)",
    seoTitle: "CFD Smoke Simulation Middle East | UAE Fire Code & SBC 801",
    metaDescription:
      "CFD smoke control, EV parking, atrium FDS and HVAC simulation for Dubai, Abu Dhabi and Riyadh under UAE Fire Code, SBC 801 and Civil Defense norms.",
    keywords: [
      "CFD smoke simulation Dubai",
      "CFD fire engineering Middle East",
      "UAE Fire and Life Safety Code CFD",
      "Saudi Building Code SBC 801 CFD",
      "Civil Defense CFD approval reports Riyadh UAE",
    ],
    heroEyebrow: "Regional Engineering Practice · Middle East (UAE / KSA)",
    h1Main: "CFD Fire & Smoke Simulation for",
    h1Highlight: "UAE & Saudi Arabia.",
    heroSummary:
      "Delivering Civil Defense-aligned FDS smoke management, podium and underground car park jet fan CFD, EV charging fire risk analysis, and high-ambient HVAC airflow modelling across Dubai, Abu Dhabi, Riyadh, Jeddah, and GCC developments.",
    heroImage: "/images/services-hero-concourse.jpg",
    heroAlt:
      "Architectural concourse CFD ventilation and smoke plume streamlines for Middle East commercial towers and transit hubs",
    areaServedSchema: [
      "United Arab Emirates",
      "Saudi Arabia",
      "Dubai",
      "Abu Dhabi",
      "Riyadh",
      "Jeddah",
    ],
    standards: [
      "UAE Fire & Life Safety Code of Practice",
      "Saudi Building Code (SBC 801)",
      "NFPA 92 / 130 / 88A",
      "ASHRAE 62.1 / TC 9.9",
    ],
    metricsStrip: [
      { label: "UAE Code", value: "UAE Fire & Life Safety" },
      { label: "KSA Code", value: "SBC 801 (Civil Defense)" },
      { label: "Climate Calibration", value: "High-Ambient GCC Loads" },
      { label: "Coordination", value: "GST / AST Time-Zone Sync" },
    ],
    introHeading:
      "Civil Defense Submission Readiness Under UAE Fire Code & SBC 801",
    introParagraphs: [
      "Iconic mixed-use towers, mega-malls, podium parking structures, logistics parks, and subterranean transit hubs across the UAE and Kingdom of Saudi Arabia demand rigorous performance-based smoke control verification. Civil Defense authorities enforce strict tenability criteria under the UAE Fire and Life Safety Code of Practice and the Saudi Building Code (SBC 801).",
      "Bharat CFD Solutions supports Middle East fire engineering consultancies, MEP contractors, and master developers with fast, traceable NIST FDS and 3D HVAC CFD packages calibrated for extreme GCC ambient temperatures, wind exposure, and EV parking hazards.",
    ],
    deliverables: [
      {
        title: "Atrium, Mall & Hospitality Smoke Management",
        detail:
          "Transient FDS smoke spill, barrier drop depth, and mechanical extract capacity verification compliant with UAE Fire Code and NFPA 92.",
      },
      {
        title: "Basement, Podium & EV Charging Car Park CFD (SBC 801)",
        detail:
          "Impulse jet fan CO purging, 4 MW ICE vs. > 7 MW EV battery thermal runaway sensitivity runs, and 250–300 °C exhaust validation.",
      },
      {
        title: "District & High-Ambient HVAC Thermal Comfort CFD",
        detail:
          "Solar heat gain, glazed lobby stratification, district cooling diffuser balance, and ASHRAE TC 9.9 data center aisle containment modelling.",
      },
      {
        title: "Radiation Heat Flux & Facade Separation Analysis",
        detail:
          "Quantitative incident thermal flux verification (≤ 2.5 kW/m² / boundary separation) protecting adjacent buildings and external escape paths.",
      },
    ],
    sectors: [
      "Dubai & Abu Dhabi Mixed-Use Towers",
      "Riyadh & KSA Mega-Developments",
      "Podium & Basement EV Car Parks",
      "Underground & Elevated Metro Stations",
      "GCC Data Centers & Logistics Hubs",
    ],
    relatedGuides: [
      {
        title: "EV Fire Smoke Control CFD: UAE Code, SBC 801 & NBC",
        href: "/blog/ev-fire-smoke-control-cfd-basement-charging-india",
        tag: "Guide 05",
      },
      {
        title: "Basement Car Park Jet Fan CFD: SBC 801, UAE & NBC",
        href: "/blog/basement-car-park-jet-fan-cfd-ventilation-india",
        tag: "Guide 03",
      },
    ],
    faqs: [
      {
        question:
          "Do your CFD reports address UAE Fire & Life Safety Code and SBC 801 criteria?",
        answer:
          "Yes. Our engineering documentation maps FDS visibility, gas temperature, velocity, radiant heat flux, and CO/FED results directly against UAE Civil Defense, Saudi Building Code (SBC 801), and referenced NFPA 92/130/88A benchmarks.",
      },
      {
        question:
          "How do you coordinate with project teams in Dubai, Abu Dhabi, and Riyadh?",
        answer:
          "From Bengaluru (IST, just 1.5–2.5 hours ahead of UAE and KSA), our engineers provide overlapping same-day technical coordination via email, video calls, and structured CAD/BIM reviews.",
      },
    ],
  },
  {
    slug: "fire-smoke-cfd-uk-europe",
    regionLabel: "UK & Europe",
    shortTitle: "UK & Europe (BS 7974)",
    seoTitle: "Performance-Based Fire CFD UK & Europe | BS 7974 & BS 9999",
    metaDescription:
      "CFD fire and smoke engineering for UK & European projects under BS 7974, BS 9999, Approved Document B and BS 7346-7. ASET, atriums and car parks.",
    keywords: [
      "Performance-based fire engineering UK",
      "BS 7974 CFD simulation",
      "BS 9999 smoke control CFD",
      "Approved Document B CFD analysis",
      "BS 7346-7 car park CFD Europe",
    ],
    heroEyebrow: "Regional Engineering Practice · UK & Europe",
    h1Main: "Performance-Based Fire CFD for",
    h1Highlight: "UK & Europe.",
    heroSummary:
      "Supporting UK and European fire safety engineers, building control reviewers, and MEP design practices with NIST FDS smoke spread, BS 7974 ASET tenability modelling, BS 7346-7 basement jet fan verification, and Eurocode-aligned thermal flux studies.",
    heroImage: "/images/case-warehouse-smoke-ventilation.jpg",
    heroAlt:
      "High-bay warehouse smoke ventilation CFD streamlines verified under UK and European wind-sensitivity criteria",
    areaServedSchema: ["United Kingdom", "London", "Europe", "European Union"],
    standards: [
      "BS 7974",
      "BS 9999",
      "Approved Document B",
      "BS 7346-7",
      "ISO 13571",
    ],
    metricsStrip: [
      { label: "Core UK Framework", value: "BS 7974 & BS 9999" },
      { label: "Car Park Standard", value: "BS 7346-7 / Impulse" },
      { label: "Statutory Context", value: "Approved Document B" },
      { label: "Delivery Sync", value: "London & EU Overlap" },
    ],
    introHeading: "Qualitative Design Review Support Backed by Deterministic FDS",
    introParagraphs: [
      "Under UK BS 7974 and Approved Document B fire engineering workflows—as well as European performance-based fire codes—extended travel distances, open residential/commercial atriums, deep car parks, and automated high-bay warehouses rely on transparent Quantitative Fire Engineering Analyses.",
      "Bharat CFD Solutions partners seamlessly with UK and EU fire consultancies as a dedicated computational modelling wing, executing fine-mesh FDS sensitivity studies, FED tenability tracking, and clear Smokeview slice documentation tailored to Qualitative Design Review (QDR) agreements.",
    ],
    deliverables: [
      {
        title: "BS 7974 ASET & FED Tenability Assessment",
        detail:
          "Time-resolved FDS visibility (≥ 10 m / 5 m), gas temperature (≤ 60 °C), and Fractional Effective Dose mapping along extended escape corridors.",
      },
      {
        title: "BS 7346-7 Basement Car Park & EV Smoke Clearance",
        detail:
          "Impulse jet-fan aerodynamic clearance and 4 MW / > 7 MW vehicle fire visibility checks supporting mechanical smoke extract strategies.",
      },
      {
        title: "External Fire Spread & Thermal Radiation (≤ 12.6 / 2.5 kW/m²)",
        detail:
          "Boundary radiant heat flux assessment across glazed elevations and neighbouring site perimeters.",
      },
      {
        title: "High-Bay Warehouse Wind & Natural Vent Sensitivity",
        detail:
          "Comparative still-air vs. wind-driven inflow testing of automatic opening roof vents and smoke reservoirs.",
      },
    ],
    sectors: [
      "Residential & Commercial High-Rises",
      "London & EU Mixed-Use Atriums",
      "Enclosed Multi-Storey Car Parks",
      "Automated Logistics Warehouses",
      "Cleanrooms & Technical Facilities",
    ],
    relatedGuides: [
      {
        title: "ASET vs RSET Analysis in FDS for Metro Stations & Atriums",
        href: "/blog/aset-vs-rset-fds-smoke-tenability-analysis-india",
        tag: "Guide 02",
      },
      {
        title: "HVAC CFD Simulation: Comfort, Data Centers & Cleanrooms",
        href: "/blog/hvac-cfd-simulation-thermal-comfort-cleanroom-data-center-india",
        tag: "Guide 04",
      },
    ],
    faqs: [
      {
        question:
          "Can Bharat CFD Solutions work directly from a UK or European fire engineer's QDR brief?",
        answer:
          "Yes. We configure 3D FDS meshes, design fires (t-squared growth curves, soot yields), activation delays, and slice output planes strictly per your team's Qualitative Design Review (QDR) parameters.",
      },
      {
        question:
          "Are deliverables provided in editable documentation formats for London/EU teams?",
        answer:
          "Yes. Alongside comprehensive technical reports, we supply high-resolution Smokeview contours, time-history CSV data, and animation clips ready for integration into Building Control submissions.",
      },
    ],
  },
  {
    slug: "nfpa-cfd-modeling-services",
    regionLabel: "USA & North America",
    shortTitle: "USA & North America (NFPA)",
    seoTitle: "NFPA 92 CFD Modeling Services USA & North America | Bharat CFD",
    metaDescription:
      "NFPA 92 atrium smoke modeling, NFPA 130 transit ASET & ASHRAE HVAC CFD consulting for USA & North America with IP/SI units and PE-ready documentation.",
    keywords: [
      "NFPA 92 atrium smoke modeling",
      "NFPA 130 CFD transit engineering",
      "IBC performance based fire CFD USA",
      "ASHRAE HVAC CFD modeling services",
      "FDS modeling consultancy North America",
    ],
    heroEyebrow: "Regional Engineering Practice · USA & North America",
    h1Main: "NFPA 92 & ASHRAE CFD Modeling for",
    h1Highlight: "North America.",
    heroSummary:
      "Supporting US and Canadian engineering firms, fire protection consultants, and MEP teams with NFPA 92 atrium smoke control simulations, NFPA 130 station egress analyses, and ASHRAE airflow studies—delivered in Imperial (IP) and SI units with PE-reviewable clarity.",
    heroImage: "/images/atrium-airflow-cfd-expertise.jpg",
    heroAlt:
      "Modern glazed atrium space overlaid with CFD smoke control and thermal airflow streamlines compliant with NFPA 92",
    areaServedSchema: ["United States", "Canada", "North America"],
    standards: [
      "NFPA 92",
      "NFPA 130 / 502",
      "IBC (International Building Code)",
      "ASHRAE 62.1 / 55 / TC 9.9",
    ],
    metricsStrip: [
      { label: "Primary Smoke Standard", value: "NFPA 92 & IBC Section 909" },
      { label: "Unit System", value: "Imperial (IP) & SI Units" },
      { label: "Documentation", value: "PE-Reviewable Technical Brief" },
      { label: "Transit Benchmark", value: "NFPA 130 (4 / 6 Min ASET)" },
    ],
    introHeading:
      "PE-Ready Technical Documentation With Full Imperial (IP) & SI Support",
    introParagraphs: [
      "Under the International Building Code (IBC Section 909) and NFPA 92, large multi-storey atriums, convention centers, airports, and transit concourses across North America rely on rational engineering analyses and CFD modeling to verify smoke layer height, make-up air velocity (< 200 fpm / 1.0 m/s), and tenability over the required egress period.",
      "Bharat CFD Solutions provides dedicated NIST FDS and 3D HVAC CFD execution tailored for US and Canadian engineering workflows—reporting seamlessly in CFM, BTU/s, ft, °F, and inches of visibility alongside SI equivalents for peer review and Authority Having Jurisdiction (AHJ) submissions.",
    ],
    deliverables: [
      {
        title: "NFPA 92 Atrium Smoke Layer & Make-Up Air CFD",
        detail:
          "Validating mechanical exhaust CFM, passive draft curtains, and make-up air speeds (< 200 fpm near plume) to hold smoke safely above upper walking tiers.",
      },
      {
        title: "NFPA 130 & NFPA 502 Transit Smoke & ASET Analysis",
        detail:
          "Underground and elevated rail station fire simulations checking platform clearance tenability, emergency fan staging, and visibility contours.",
      },
      {
        title: "ASHRAE TC 9.9 Data Center & Laboratory Airflow CFD",
        detail:
          "Hot/cold aisle containment, perforated tile CFM distribution, N+1 CRAC outage simulations, and ASHRAE 55 PMV/PPD indoor thermal comfort.",
      },
      {
        title: "Enclosed Parking Garage Jet Fan & CO CFD",
        detail:
          "Evaluating impulse ventilation momentum, ASHRAE 62.1 exhaust dilution, and emergency vehicle fire smoke paths.",
      },
    ],
    sectors: [
      "Commercial Atriums & Convention Centers",
      "Fixed Guideway Transit & Rail Stations",
      "Hyperscale Data Centers & Cleanrooms",
      "Enclosed Multi-Level Parking Garages",
      "High-Bay Distribution Facilities",
    ],
    relatedGuides: [
      {
        title: "ASET vs RSET Analysis in FDS for Metro Stations & Atriums",
        href: "/blog/aset-vs-rset-fds-smoke-tenability-analysis-india",
        tag: "Guide 02",
      },
      {
        title: "HVAC CFD: Comfort, Data Centers & Cleanrooms",
        href: "/blog/hvac-cfd-simulation-thermal-comfort-cleanroom-data-center-india",
        tag: "Guide 04",
      },
    ],
    faqs: [
      {
        question:
          "Can Bharat CFD Solutions prepare FDS reports using US Imperial (IP) units?",
        answer:
          "Yes. All heat release rates (BTU/s / MW), airflow capacities (CFM), make-up air limits (fpm), dimensions (ft), and temperatures (°F / °C) can be presented in IP units or dual IP/SI formatting for PE and AHJ review.",
      },
      {
        question:
          "How do you support licensed US Professional Engineers (PEs) and fire consultants?",
        answer:
          "We operate transparently as an engineering simulation partner—documenting FDS input decks, mesh resolution (D*/dx), boundary schedules, and sensitivity cases so your signing PE can inspect every assumption.",
      },
    ],
  },
];
