/**
 * INNOFIESTA 2026 Official Dataset (Master Event Playbook V2)
 * 
 * Host: IUCEE-EWB HITAM Student Chapter
 * Dates: 18–19 December 2026
 * Tagline: "Where Ideas Get Real."
 * Core Policy: 100% Non-elimination across all three flagship tracks — every registered participant/team competes in all rounds.
 */

// -----------------------------------------------------------------------------
// 1. FESTIVAL METADATA & FINANCIAL STRUCTURE
// -----------------------------------------------------------------------------
export const festMeta = {
  title: "INNOFIESTA 2026",
  shortTitle: "Innofiesta '26",
  tagline: "Where Ideas Get Real.",
  subTagline: "HITAM's Flagship Sustainability & Innovation Fest",
  dates: "18–19 December 2026",
  startDate: "2026-12-18T09:00:00+05:30",
  endDate: "2026-12-19T18:30:00+05:30",
  venue: {
    college: "Hyderabad Institute of Technology and Management (HITAM)",
    campus: "Green & Sustainable Campus (India's First LEED/IGBC Gold Certified)",
    location: "Medchal, Hyderabad, Telangana 501401",
    mapLink: "https://maps.google.com/?q=HITAM+Hyderabad",
  },
  organizer: {
    name: "IUCEE-EWB HITAM Student Chapter",
    parentChapterUrl: "https://iucee.hitam.org",
    email: "iucee-ewb@hitam.org",
    contacts: [
      {
        role: "CURRENT PRESIDENT",
        name: "Ameena Begum Mahek",
        phone: "+91 99668 64664",
        tel: "+919966864664",
        linkedin: "https://www.linkedin.com/search/results/all/?keywords=Ameena%20Begum%20Mahek%20HITAM",
      },
      {
        role: "CURRENT VICE-PRESIDENT",
        name: "Kanishka Chitturi",
        phone: "+91 94947 53922",
        tel: "+919494753922",
        linkedin: "https://www.linkedin.com/search/results/all/?keywords=Kanishka%20Chitturi%20HITAM",
      },
      {
        role: "ASSISTANT DEAN IIIC",
        name: "Dr Kasarla Satish Reddy",
        phone: "+91 97009 38400",
        tel: "+919700938400",
        linkedin: null,
      },
      {
        role: "FACULTY MENTOR",
        name: "Santosh Naik",
        phone: "+91 99802 99366",
        tel: "+919980299366",
        linkedin: "https://www.linkedin.com/search/results/all/?keywords=Santosh%20Naik%20HITAM",
      },
    ],
  },
  turnout: {
    external: "100 External Participants",
    internal: "200+ Internal HITAM Participants",
    totalTarget: "300+ Total Innovators",
  },
  registrationFees: [
    { category: "Organizing Committee Members", fee: "₹200", note: "Internal Chapter Rate" },
    { category: "Internal HITAM Participants (Without Lunch)", fee: "₹300", note: "Access to all rounds & kits" },
    { category: "Internal HITAM Participants (With Lunch)", fee: "₹400", note: "Includes organic dining & snacks" },
    { category: "External Participants", fee: "₹800", note: "Includes kits, dining & accommodation confirmation in progress" },
  ],
  prizePool: {
    allocatedBaseCashPool: "Up to ₹60,000",
    posterTargetDisplay: "Up to ₹1,00,000 (1 Lakh)",
  },
  policy: "100% Non-elimination across all three flagship tracks — every registered participant and team competes in all 3 rounds.",
  coreValues: [
    "UN Sustainable Development Goals (SDGs)",
    "Hands-on Engineering & Systems Thinking",
    "Radical Multi-Disciplinary Collaboration",
    "Resilience, Testing, and Safe Failure",
    "Coraline Stop-Motion × Tactile Craft Ethos"
  ],
  stats: {
    tracks: 3,
    expectedParticipants: "300+",
    colleges: "25+",
    awardsCashPool: "Up to ₹1,00,000 (1 Lakh)",
    baseCashPool: "₹60,000 Base",
    roundsPerTrack: 3,
    eliminationRate: "0% (100% Non-Elimination)"
  }
};

// -----------------------------------------------------------------------------
// 2. FLAGSHIP TRACK 1: ROLEX - Roll. Learn. Explore. (Formerly Innovation Monopoly)
// -----------------------------------------------------------------------------
export const rolexData = {
  id: "rolex",
  legacyId: "innoquest",
  name: "Rolex",
  fullName: "ROLEX - Roll. Learn. Explore.",
  formerName: "Innovation Monopoly",
  tagline: "Draft. Spin. Pitch.",
  category: "Strategy & Rapid Ideation",
  theme: "UN SDGs, Real-World Stakeholders & Wheel of Chaos",
  badge: "AB Ground 6m×6m Canvas",
  venue: "AB Ground (6m x 6m Floor Canvas)",
  color: "#FFFFFF",
  accentColor: "#D4FF00",
  format: "Draft → Sprint → Pitch (Innovation)",
  overview:
    "Rolex (formerly Innovation Monopoly) is a high-energy innovation sprint held at AB Ground, played on a 6m x 6m floor canvas with a central spinning Wheel of Chaos. Teams of 3 to 4 participants navigate a life-sized floor canvas, draft an assigned UN Sustainable Development Goal (SDG) and stakeholder profile, re-engineer their architecture across two live spins of the Wheel of Chaos, and showcase their solution through a live commercial skit and direct jury Q&A.",
  objectives: [
    "Research a real community problem and verify it with a real-world case study before designing.",
    "Understand a stakeholder's pain point and translate it into a technical solution concept.",
    "Re-engineer a solution when constraints arrive one after another — and survive both together.",
    "Collaborate through quick resource trades (90-second Bazaar speed trades) and defend decisions before mentors and a jury.",
    "Pitch a product persuasively and concisely in a live 60–90 second commercial.",
    "Connect engineering solutions to UN Sustainable Development Goals and real community impact."
  ],
  teamFormat: {
    teamSize: "Teams of 3–4 (Max 4)",
    policy: "100% Non-Elimination. All teams compete across Round 1, Round 2, and Round 3.",
    scoringNote: "Evaluation is strictly driven by stakeholder problem depth, compounding constraint adaptation, live skit creativity, and technical architecture defense."
  },
  rounds: [
    {
      roundNumber: 1,
      name: "Stakeholder Draft & Research Blueprint",
      timing: "Day 1 Morning (11:15 AM – 1:00 PM)",
      duration: "105 mins",
      points: 20,
      description:
        "Draft: Team leaders step onto the 6m x 6m floor grid and roll jumbo foam dice to land on 1 of 10 UN SDG Problem Statement squares. Stakeholder assignment: Game Masters assign a specific Stakeholder Card detailing a real-world scenario (Stakeholder A or B). Team deliverable: Teams return to their table to research and complete Section 1 of their Project Passport (Problem Pitch / Existing Project Blueprint) — defining core stakeholder pain points, technical solution concept, and verified real-world case study / data proof.",
      deliverable: "Project Passport Section 1 (Pain Points, Concept, Verified Case Proof)",
      rubric: [
        "Stakeholder Pain Point Depth & Needs Assessment (10 Pts)",
        "Empirical Evidence & Real-World Case Validation (10 Pts)"
      ]
    },
    {
      roundNumber: 2,
      name: "Dual-Constraint Chaos Sprint",
      timing: "Day 1 Afternoon (2:00 PM – 4:00 PM — 1 constraint per hour)",
      duration: "120 mins",
      points: 40,
      description:
        "Hour 1 (Spin #1): Leaders spin the physical Wheel of Chaos to receive Constraint #1. Teams re-engineer their architecture with mentors. Hour 2 (Spin #2): Leaders spin a second time to receive Constraint #2. Teams must adapt their system to survive BOTH constraints simultaneously while engaging in 90-second Bazaar speed trades and mentor defense checks.",
      deliverable: "Dual-Constraint Architecture Pivot + 90-Sec Bazaar Trades",
      rubric: [
        "Constraint #1 Adaptation Logic (20 Pts): Architecture pivot feasibility (10) & Bottleneck mitigation (10)",
        "Constraint #2 Compounding Adaptation (20 Pts): Dual-constraint integration resilience (20)"
      ]
    },
    {
      roundNumber: 3,
      name: "Live Advertisement & Jury Showcase",
      timing: "Day 2 Morning (9:00 AM – 12:30 PM)",
      duration: "210 mins",
      points: 40,
      description:
        "Part 1 — Live commercial / skit (60–90 sec): Teams act out a creative product ad demonstrating their stakeholder's problem and how their product solves it despite both Wheel of Chaos constraints. Part 2 — Direct jury Q&A (4.5 min): Judges evaluate the physical Project Passport, verified case study proof, and technical architecture defense.",
      deliverable: "60–90s Live Ad Commercial / Skit + 4.5m Direct Jury Q&A",
      rubric: [
        "Live Commercial / Ad Skit Creativity & Impact (20 Pts): Narrative clarity & entertainment (10) + Value proposition communication (10)",
        "Direct Jury Q&A, Technical Architecture & Passport Defense (20 Pts): Passport completeness & depth (10) + Technical defense under jury cross-examination (10)"
      ]
    }
  ],
  sdgProblemStatements: [
    {
      id: "sdg-2",
      sdgNumber: 2,
      sdgName: "Zero Hunger",
      title: "Smart Agriculture & Post-Harvest Transit",
      stakeholderA: {
        role: "Dryland Farmer",
        name: "Ramesh",
        scenario: "Cotton farmer in Telangana facing crop failure from unpredictable rainfall, ground-water depletion, and inaccessible soil testing labs."
      },
      stakeholderB: {
        role: "Perishable Produce Vendor",
        name: "Sita",
        scenario: "Micro-vendor losing up to 30% of harvested vegetables to heat rot during a bumpy 40 km un-refrigerated market transit."
      }
    },
    {
      id: "sdg-3",
      sdgNumber: 3,
      sdgName: "Good Health & Well-being",
      title: "Rural Healthcare & Cold-Chain Diagnostics",
      stakeholderA: {
        role: "ASHA Health Worker",
        name: "Anitha",
        scenario: "Covers 5 remote villages on foot where vaccines and biological reagents spoil during daily 6-hour rural health center power outages."
      },
      stakeholderB: {
        role: "Elderly Rural Patient",
        name: "Subbarao",
        scenario: "Chronic diabetic paying half his monthly income for private transport just to get blood glucose and vital signs checked at a district hospital."
      }
    },
    {
      id: "sdg-4",
      sdgNumber: 4,
      sdgName: "Quality Education",
      title: "Digital Divide & Tactile STEM Learning",
      stakeholderA: {
        role: "Government School Headmaster",
        name: "Headmaster Suresh",
        scenario: "Manages 120 rural students with a classroom of donated desktop PCs sitting idle due to un-powered computer labs and zero offline materials."
      },
      stakeholderB: {
        role: "Visually Impaired Student",
        name: "Kavya",
        scenario: "A 7th-grade student unable to perform practical STEM experiments or read science diagrams without expensive proprietary braille hardware."
      }
    },
    {
      id: "sdg-6",
      sdgNumber: 6,
      sdgName: "Clean Water & Sanitation",
      title: "Community Water Testing & Sanitation Loops",
      stakeholderA: {
        role: "Village Panchayat Leader",
        name: "Laxmi",
        scenario: "Struggling with fluorosis, arsenic, and biological contamination across 8 public borewells taking 3 weeks for municipal lab test results."
      },
      stakeholderB: {
        role: "School Sanitation Supervisor",
        name: "Rajesh",
        scenario: "Managing school restrooms that become unusable within hours of water tank depletion due to leaking valves and zero telemetry."
      }
    },
    {
      id: "sdg-7",
      sdgNumber: 7,
      sdgName: "Affordable & Clean Energy",
      title: "Off-Grid Power & Micro-Generation",
      stakeholderA: {
        role: "Night Street Food Vendor",
        name: "Prakash",
        scenario: "Spends 40% of his evening operating profits on petrol for a noisy, toxic portable generator just to light his food cart."
      },
      stakeholderB: {
        role: "Weaving Household Artisan",
        name: "Meena",
        scenario: "Loses over half her evening handloom weaving output due to persistent village load-shedding and dim kerosene lamps."
      }
    },
    {
      id: "sdg-8",
      sdgNumber: 8,
      sdgName: "Decent Work & Economic Growth",
      title: "Occupational Safety & Micro-Workshops",
      stakeholderA: {
        role: "Textile Workshop Worker",
        name: "Kavitha",
        scenario: "Suffers chronic respiratory illness from airborne cotton fibers in a low-ventilation manufacturing shed with zero air filtration."
      },
      stakeholderB: {
        role: "Outdoor Construction Laborer",
        name: "Ravi",
        scenario: "Works manual 10-hour shifts during 43°C summer heatwaves with no real-time physiological heatstroke or hydration monitoring."
      }
    },
    {
      id: "sdg-9",
      sdgNumber: 9,
      sdgName: "Industry, Innovation & Infrastructure",
      title: "Rural Supply Chains & Equipment Protection",
      stakeholderA: {
        role: "Dairy Farmer Collective",
        name: "Venkat",
        scenario: "Loses 20% of morning milk volume due to curdling during transit to regional processing hubs over unpaved roads."
      },
      stakeholderB: {
        role: "Micro-Workshop Technician",
        name: "Imran",
        scenario: "Suffers frequent multi-day equipment downtime when grid voltage spikes burn out single-phase motor windings."
      }
    },
    {
      id: "sdg-12",
      sdgNumber: 12,
      sdgName: "Responsible Consumption & Production",
      title: "Decentralized Waste & E-Waste Sorting",
      stakeholderA: {
        role: "Municipal Sanitation Supervisor",
        name: "Ravi",
        scenario: "Manages unsegregated mixed wet/dry waste causing frequent landfill spontaneous combustion fires and toxic smoke."
      },
      stakeholderB: {
        role: "Informal E-Waste Recycler",
        name: "Anand",
        scenario: "Manually extracts discarded circuit boards and lithium batteries with acid baths and zero protective, low-cost separation tools."
      }
    },
    {
      id: "sdg-13",
      sdgNumber: 13,
      sdgName: "Climate Action",
      title: "Disaster Early-Warning & Extreme Weather",
      stakeholderA: {
        role: "Coastal Artisan Fisherman",
        name: "Narayana",
        scenario: "Ventures out into coastal waters in small wooden craft with zero cyclone alert communication when cellular networks drop out."
      },
      stakeholderB: {
        role: "Urban Basin Flood Resident",
        name: "Sarita",
        scenario: "Lives in a low-lying urban catchment basin where municipal flash-flood apps fail to alert residents before storm drains overflow."
      }
    },
    {
      id: "sdg-15",
      sdgNumber: 15,
      sdgName: "Life on Land",
      title: "Forest Boundary Protection & Human-Wildlife Conflict",
      stakeholderA: {
        role: "Forest Perimeter Guard",
        name: "Guard Rajesh",
        scenario: "Patrols peripheral reserve boundaries on foot where illegal timber logging and tree felling occur without acoustic alert telemetry."
      },
      stakeholderB: {
        role: "Fringe-Forest Farmer",
        name: "Balram",
        scenario: "Suffers complete seasonal crop destruction from nocturnal wild elephant raids when expensive solar-powered boundary fences fail."
      }
    }
  ],
  wheelOfChaosConstraints: [
    {
      number: 1,
      title: "100% Offline / Zero-Cloud Architecture",
      desc: "System logic, database queries, and inference must run 100% locally on-device without external APIs or cloud calls."
    },
    {
      number: 2,
      title: "Zero-Latency / Real-Time Processing (<50ms)",
      desc: "The software must process inputs and render outputs under 50ms without lagging or crashing under heavy data loads."
    },
    {
      number: 3,
      title: "Ultra-Low Memory / Low-Compute Footprint (<512MB RAM)",
      desc: "The solution must run on extreme low-spec hardware (<512MB RAM, minimal CPU utilization) without high-end cloud instances."
    },
    {
      number: 4,
      title: "Non-Literate / Iconic & Voice UI",
      desc: "The user interface must contain zero written text—completely navigable through audio prompts, icons, and visual cues."
    },
    {
      number: 5,
      title: "Privacy-First / Zero PII Storage",
      desc: "Software cannot persist any Personally Identifiable Information (PII)—all user data must be transient, anonymized, or encrypted end-to-end."
    },
    {
      number: 6,
      title: "API Disruption / Third-Party Outage",
      desc: "The primary external API, SDK, or framework fails—the system must automatically trigger a graceful fallback or mock logic."
    },
    {
      number: 7,
      title: "Low-Bandwidth / Edge-Network Optimization (2G/EDGE)",
      desc: "System must function seamlessly over high-latency, packet-loss-heavy 2G/EDGE networks (data packets compressed under 5KB)."
    },
    {
      number: 8,
      title: "Open-Source / Zero-License Dependency",
      desc: "Solution cannot rely on paid proprietary APIs or software—all dependencies must be 100% open-source or self-hosted."
    },
    {
      number: 9,
      title: "Universal Accessibility (Screen Reader & High-Contrast)",
      desc: "UI must comply with strict accessibility standards (100% screen-reader compatible, high-contrast, keyboard-only navigation)."
    },
    {
      number: 10,
      title: "Fault-Tolerant Data Input (Corrupted Payload Recovery)",
      desc: "System receives malformed or missing data payloads—software must validate, sanitize, and recover without crashing or throwing unhandled exceptions."
    }
  ],
  judgingRubric: [
    {
      phase: "Round 1: Stakeholder Draft & Research (20 Pts)",
      criterion: "Stakeholder Pain Point Depth & Needs Assessment",
      points: 10,
      description: "Thoroughness of problem formulation, empathy with real user constraints, and clear root-cause identification."
    },
    {
      phase: "Round 1: Stakeholder Draft & Research (20 Pts)",
      criterion: "Empirical Evidence & Real-World Case Validation",
      points: 10,
      description: "Documented real-world case studies, empirical data benchmarks, and quantitative proof in Project Passport."
    },
    {
      phase: "Round 2: Dual-Constraint Chaos Sprint (40 Pts)",
      criterion: "Constraint #1 Adaptation Logic",
      points: 20,
      description: "Feasibility of architecture pivot (10 Pts) and mitigation of primary bottleneck (10 Pts)."
    },
    {
      phase: "Round 2: Dual-Constraint Chaos Sprint (40 Pts)",
      criterion: "Constraint #2 Compounding Adaptation",
      points: 20,
      description: "Dual-constraint integration resilience (20 Pts) and resourceful Bazaar speed trade collaboration."
    },
    {
      phase: "Round 3: Final Showcase & Jury Defense (40 Pts)",
      criterion: "Live Commercial / Ad Skit Creativity & Impact",
      points: 20,
      description: "Narrative clarity, entertainment value (10 Pts), and value proposition communication (10 Pts) in 60–90 seconds."
    },
    {
      phase: "Round 3: Final Showcase & Jury Defense (40 Pts)",
      criterion: "Direct Jury Q&A, Technical Architecture & Passport Defense",
      points: 20,
      description: "Passport completeness & depth (10 Pts), and technical defense under jury cross-examination (10 Pts)."
    }
  ],
  awards: [
    "Overall Winner, First and Second Runners-up (Aggregate score across all three rounds)",
    "Best Collaborators (Bazaar Speed Trades)",
    "Best Chaos Wheel Adaptation Award",
    "Most Creative Commercial Skit"
  ],
  // Legacy aliases for backward compatibility
  boardResources: [],
  stages: []
};

// Backwards-compatible aliases for existing components
export const innoQuestData = rolexData;
export const innovationMonopolyData = rolexData;

// -----------------------------------------------------------------------------
// 3. FLAGSHIP TRACK 2: THE FINAL WORD
// -----------------------------------------------------------------------------
export const finalWordData = {
  id: "final-word",
  name: "The Final Word",
  tagline: "Speak. Challenge. Create.",
  category: "Public Speaking, Debate & Improvisation",
  theme: "Persuasion, Critical Reasoning & Crisis Agility",
  badge: "F04 / G04 Solo Arena",
  venue: "F04 / G04",
  color: "#D4FF00",
  accentColor: "#FFFFFF",
  format: "Your Take → The Other Side → The Unwritten",
  overview:
    "A three-round individual communication challenge taking participants through a rising arc of difficulty: prepared elocution, solo defensive debate, and unscripted crisis improvisation. All registered participants compete across all three rounds without elimination.",
  objectives: [
    "Develop structured rhetorical eloquence and compelling evidence-backed storytelling.",
    "Foster critical thinking under high-pressure debate cross-examination.",
    "Master spontaneous narrative creation without prepared digital slides or notes.",
    "Champion ethical communication, active listening, and persuasive leadership."
  ],
  teamFormat: {
    format: "Solo / Individual Entry",
    policy: "100% Non-elimination. All speakers participate in Round 1, Round 2, and Round 3. Cumulative scores determine final podium standings."
  },
  rounds: [
    {
      roundNumber: 1,
      name: "Your Take",
      formatType: "Prepared Elocution / Speech",
      points: 30,
      duration: "4–5 minutes per participant",
      description:
        "A prepared speech delivered on an assigned societal, technological, or ethical topic. No visual slides or PowerPoint allowed. Participants are evaluated on content depth, delivery modulation, and originality of perspective.",
      topics: [
        {
          title: "Technology vs. Human Well-being",
          desc: "Balancing rapid technological progress with job security, mental health, and human connection."
        },
        {
          title: "Climate Action vs. Economic Growth",
          desc: "Should developing nations prioritize immediate economic expansion or global environmental sustainability?"
        },
        {
          title: "The Future of Higher Education",
          desc: "Are traditional university degrees becoming obsolete in the modern skill-first global economy?"
        }
      ],
      rubric: [
        "Content Depth & Logical Structure (10 Pts)",
        "Delivery, Modulation & Articulation (10 Pts)",
        "Originality of Perspective (10 Pts)"
      ]
    },
    {
      roundNumber: 2,
      name: "The Other Side",
      formatType: "Solo Debate & Rebuttal",
      points: 40,
      duration: "5 mins (2m opening + 2m cross-ex + 1m summary)",
      description:
        "Individually assigned FOR or AGAINST a controversial motion 15 minutes prior to slot. Demands rapid synthesis, steel-manning opposing arguments, counter-rebuttal, and defending assertions under sharp jury cross-questioning.",
      motions: [
        {
          title: "Social Media & Public Safety",
          motion: "Digital platforms should be strictly regulated by governments to curb misinformation, even if it limits absolute free speech."
        },
        {
          title: "Universal Basic Income",
          motion: "Providing a guaranteed state income is necessary in an automated world vs. its strain on national economies and work ethic."
        },
        {
          title: "AI in Public Governance",
          motion: "Automated decision-making systems should replace human officials in public resource distribution to eliminate corruption."
        }
      ],
      rubric: [
        "Argument Construction & Evidence (10 Pts)",
        "Rebuttal Sharpness & Logic (10 Pts)",
        "Cross-Examination Handling (10 Pts)",
        "Stage Presence & Composure Under Fire (10 Pts)"
      ]
    },
    {
      roundNumber: 3,
      name: "The Unwritten",
      formatType: "Improvised Crisis Response",
      points: 30,
      duration: "5 mins prep + 5 mins live delivery",
      description:
        "Participants receive a high-stakes emergency scenario. Delivered in any creative format: emergency radio broadcast, narrative monologue, grassroots manifesto, or investigative press pitch. Strictly no PowerPoint, written notes, or internet access.",
      scenarios: [
        {
          title: "Public Infrastructure Emergency",
          role: "City Emergency Operations Lead",
          brief: "A major power grid failure has blacked out public transit and hospitals during extreme weather. Deliver a live broadcast to reassure citizens and deploy recovery measures."
        },
        {
          title: "Data Leak & Privacy Dilemma",
          role: "PR Director of National Healthcare Network",
          brief: "A security breach compromised millions of patient records. Defend your organization live before an aggressive press panel."
        }
      ],
      rubric: [
        "Adaptability & Crisis Strategy (10 Pts)",
        "Presence of Mind & Quick Thinking (10 Pts)",
        "Rhetorical Impact & Persuasiveness (10 Pts)"
      ]
    }
  ],
  sampleDebateMotions: [
    "Digital platforms should be strictly regulated by governments to curb misinformation, even if it limits absolute free speech.",
    "Providing a guaranteed state income is necessary in an automated world vs. its strain on national economies and work ethic.",
    "Automated decision-making systems should replace human officials in public resource distribution to eliminate corruption.",
    "Developing nations should prioritize economic growth before binding environmental commitments."
  ],
  judgingCriteria: {
    round1: [
      "Content Depth & Logical Structure (10 Pts)",
      "Delivery, Modulation & Articulation (10 Pts)",
      "Originality of Perspective (10 Pts)"
    ],
    round2: [
      "Argument Construction & Evidence (10 Pts)",
      "Rebuttal Sharpness & Logic (10 Pts)",
      "Cross-Examination Handling (10 Pts)",
      "Stage Presence & Composure Under Fire (10 Pts)"
    ],
    round3: [
      "Adaptability & Crisis Strategy (10 Pts)",
      "Presence of Mind & Quick Thinking (10 Pts)",
      "Rhetorical Impact & Persuasiveness (10 Pts)"
    ]
  },
  awards: [
    "Best Speaker (Round 1 Elocution)",
    "Best Debater (Round 2 Cross-Exam)",
    "Most Creative Response (Round 3 Crisis Improv)",
    "Overall Champion & Runner-up"
  ]
};

// -----------------------------------------------------------------------------
// 4. FLAGSHIP TRACK 3: SIM-CRASH
// -----------------------------------------------------------------------------
export const simCrashData = {
  id: "simcrash",
  name: "SIM-CRASH",
  tagline: "Design. Simulate. Survive.",
  category: "Interdisciplinary Safety Engineering & Simulation",
  theme: "Mech, EEE, ECE & CSE Hardware/Logic Systems",
  badge: "F09 Engineering Bunker",
  venue: "F09",
  color: "#FFFFFF",
  accentColor: "#D4FF00",
  format: "System Architecture → Hardware/Logic Integration → Live Crash Tests",
  overview:
    "An interdisciplinary safety engineering and simulation competition hosted in F09 for teams of 3 to 4 members. Designed to integrate Mechanical (Mech), Electrical & Electronics (EEE/ECE), and Computer Science (CSE) streams covering physical mechanisms, power/sensor circuits, and control logic.",
  objectives: [
    "Master state-machine architectural design (FSM/HFSM) for mission-critical automation.",
    "Bridge Mechanical linkages (Mech), sensor/power electronics (EEE/ECE), and control algorithms (CSE).",
    "Build fail-safe degradation algorithms that keep humans safe during hardware failure.",
    "Thrive under dynamic, unannounced multi-variable crash testing injected by jury engineers."
  ],
  teamFormat: {
    teamSize: "Teams of 3–4 (Max 4)",
    streams: "Mechanical, EEE, ECE & CSE Streams",
    policy: "100% Non-elimination across all three rounds. All teams present system architecture, logic builds, and face live crash injection."
  },
  rounds: [
    {
      roundNumber: 1,
      name: "System Architecture & Interdisciplinary Design",
      points: 25,
      duration: "Day 1 Morning",
      focus: "Domain Selection, State-Machine Topology & I/O Pin Arrays",
      description:
        "Teams select their mission-critical domain. They comprehensively define state-machine logic diagrams, distributed input sensor arrays, emergency triggers, and output safety actuation maps across Mech, EEE, and CSE boundaries.",
      rubric: [
        "Architectural Clarity & State Completeness (15 Pts)",
        "Interdisciplinary Pin & Sensor Array Mapping (10 Pts)"
      ]
    },
    {
      roundNumber: 2,
      name: "Hardware & Logic Integration Setup",
      points: 25,
      duration: "Day 1 Afternoon",
      focus: "Virtual Microcontroller Code & Responsive Control Loops",
      description:
        "Teams code safety logic on virtual microcontrollers (Wokwi, Tinkercad, Proteus, or Python SimPy). Clean circuit wiring, pin economy, and non-blocking responsive control code mapped to deterministic actuator routines under normal operational loads.",
      rubric: [
        "Clean Circuit Wiring & Pin Economy (10 Pts)",
        "Non-Blocking Responsive Control Code & I/O Loops (15 Pts)"
      ]
    },
    {
      roundNumber: 3,
      name: "Live Stress-Testing & Crash Scenarios",
      points: 50,
      duration: "Day 2 Morning",
      focus: "Judge-Injected Real-Time Disaster Scenarios & Fail-Safe Recovery",
      description:
        "Evaluators inject live, unannounced crash scenarios into running simulations (simultaneous physical hazards, disconnected sensor telemetry, sudden power glitches, erroneous user overrides) to stress test deadlock recovery and fail-safe protocols.",
      rubric: [
        "System Fault Resilience & Anomaly Detection (20 Pts)",
        "Handling Concurrent Sensor Failures (15 Pts)",
        "Fail-Safe & Deadlock Recovery Execution (15 Pts)"
      ]
    }
  ],
  problemStatements: [
    {
      id: "sim-1",
      number: 1,
      title: "Smart Emergency Evacuation System",
      domain: "High-Occupancy Infrastructure & Fire Safety",
      disciplines: "ECE/CSE: Multi-zone Heat/Gas Sensing | Mech: Auto Exit Doors | EEE: Emergency Power",
      context:
        "During multi-floor commercial fires or toxic gas leaks, static exit signs guide evacuees into smoke corridors. Interdisciplinary system coordinates multi-zone optical/gas sensing (ECE/CSE), automated mechanical exit door actuation (Mech), and emergency battery power routing (EEE).",
      sensors: ["Optical Smoke Detectors", "MQ-7 Carbon Monoxide", "Infrared Passenger Counters", "Glass-Break Call Points", "Thermal Matrix Thermometers"],
      actuators: ["Dynamic Green/Red Floor LED Paths", "Automated Fire Damper Relays", "Directional Voice Annunciators", "Fire Door Magnetic Releases"],
      stateMachineStates: ["IDLE_MONITORING", "SMOKE_ALERT", "DYNAMIC_REROUTE", "EVACUATION_LOCKDOWN", "PURGE_AND_RESET"],
      crashChallenges: [
        "Primary escape stairwell blocked by thermal flare-up 30s into evacuation.",
        "Conflicting sensors: smoke clean while temperature exceeds 90°C.",
        "Mains blackout occurs simultaneously with 200 evacuees queuing at door."
      ]
    },
    {
      id: "sim-2",
      number: 2,
      title: "Intelligent Railway Level-Crossing Safety",
      domain: "Transportation & High-Speed Rail Interlocks",
      disciplines: "ECE: Train Proximity IR | Mech: Dual-Servo Barriers | CSE/EEE: Signal Interlock Logic",
      context:
        "Unmanned level crossings risk catastrophic collisions. Integrates train proximity IR sensing at 2 km (ECE), dual-servo barrier gate mechanics (Mech), and automated signal interlock logic (CSE/EEE).",
      sensors: ["Dual Wheel Proximity Sensors", "Crossing Zone LiDAR/Radar", "Pedestrian E-Stop Button", "Boom Position Limit Switches"],
      actuators: ["Stepper Boom Barrier Servos", "Flashing Red Strobe Matrix", "Directional Horns", "Cab Signaling Interlock"],
      stateMachineStates: ["CROSSING_OPEN", "TRAIN_APPROACHING", "BARRIER_DESCENT", "CROSSING_SEALED", "EMERGENCY_HALT", "FAILSAFE_RELEASE"],
      crashChallenges: [
        "Vehicle stalls inside track zone when boom barriers descend to 50%.",
        "Track sensor fails open-circuit with express train 30 seconds away.",
        "Sudden AC grid collapse accompanied by pedestrian forcing gate upward."
      ]
    },
    {
      id: "sim-3",
      number: 3,
      title: "Smart Warehouse AGV Safety System",
      domain: "Human-Robot Co-existence & AGV Logistics",
      disciplines: "ECE: Ultrasonic/LiDAR Sensing | Mech: Emergency Braking | CSE/EEE: Motor Speed Logic",
      context:
        "High-density automated logistics hubs see high-speed AGVs operating alongside human workers. Integrates ultrasonic/LiDAR obstacle sensing (ECE), mechanical emergency braking & arrest linkages (Mech), and motor speed control logic (CSE/EEE).",
      sensors: ["Worker UWB Lanyard Transponders", "AGV 360-degree LiDAR", "Rack Piezoresistive Strain Gauges", "Blind-Corner Trackers"],
      actuators: ["Regenerative Brake Solenoid", "Acoustic Chimes with Voice Prompts", "Laser Dynamic Safety Floor Perimeter", "Pallet Shelf Catch Latches"],
      stateMachineStates: ["HIGH_EFFICIENCY_RUN", "CAUTION_SPEED_REDUCTION", "JUNCTION_ARBITRATION", "EMERGENCY_STOP_BRAKE", "STRUCTURAL_INTERLOCK"],
      crashChallenges: [
        "Worker drops UWB lanyard; LiDAR blinded by specular reflection.",
        "Two high-speed AGVs approach blind 4-way crossing with radio channels congested.",
        "Forklift clips shelf support causing rapid tilt while AGV travels underneath."
      ]
    },
    {
      id: "sim-4",
      number: 4,
      title: "Public Transport Door Safety Controller",
      domain: "Metro Transit & Urban Mobility Systems",
      disciplines: "Mech: Anti-Pinch Linkages | EEE: Current-Overload | CSE: Door Reversal Loops",
      context:
        "Metro passenger crushes occur when clothing or limbs get caught. Integrates anti-pinch mechanical linkages (Mech), current-overload sensing (EEE), and door reversal loop logic (CSE).",
      sensors: ["Infrared Multi-Beam Curtains", "Door Motor Current Feedback", "Axle Tachometer Speed Transducers", "Mechanical Egress Pulls"],
      actuators: ["Pneumatic Bi-Parting Door Drives", "Audible Chime Annunciators", "Train Traction Power Interlock", "Cabin Diagnostic Matrix"],
      stateMachineStates: ["DOORS_LOCKED_TRACTION_PERMITTED", "STATIONARY_ALIGNMENT", "DOORS_OPENING", "DWELL_PASSENGERS", "DOORS_CLOSING", "ANTI_PINCH_RETRY", "EMERGENCY_ISOLATION"],
      crashChallenges: [
        "Thin backpack strap trapped in seal: optical beams pass, but motor torque spikes 12%.",
        "Driver initiates train acceleration command while one intermediate door reports indeterminate latch.",
        "Passenger activates emergency pull lever while train travels inside tunnel at 70 km/h."
      ]
    },
    {
      id: "sim-5",
      number: 5,
      title: "Intelligent Cold-Storage Protection System",
      domain: "Pharma Cryo-Logistics & Perishable Cold Chains",
      disciplines: "Mech: Thermal Dynamics | EEE: Compressor Power Switching | CSE: Hysteresis Logging",
      context:
        "Critical vaccines spoil if cooling loops glitch or thermal excursions occur. Integrates thermal dynamics monitoring (Mech), compressor power switching (EEE), and hysteresis logging logic (CSE).",
      sensors: ["PT100 RTD Temperature Probes", "Capacitive Relative Humidity", "Refrigerant High/Low Pressure", "Diesel Generator Fuel/Crank", "Vault Door Reed Switches"],
      actuators: ["Dual Lead-Lag Compressors", "Defrost Heaters & Fans", "Automated Transfer Switch (ATS)", "GSM SMS Dialer", "Motorized Air-Curtain Baffles"],
      stateMachineStates: ["OPTIMAL_EQUILIBRIUM", "CYCLE_DEFROST", "THERMAL_WARNING", "COMPRESSOR_FAILOVER", "AUX_GENSET_TAKEOVER", "TOTAL_LOCKDOWN"],
      crashChallenges: [
        "Primary compressor seized while secondary backup compressor experiences high pressure alarm.",
        "Cold room door left open by loader for >8 minutes during 42°C heatwave.",
        "AC power cut occurs and backup generator fails to crank on attempt 1."
      ]
    },
    {
      id: "sim-6",
      number: 6,
      title: "Smart Waste-Segregation Station",
      domain: "Autonomous Municipal Processing & Clean Cities",
      disciplines: "Mech: Diverter Servo Gating | ECE: Inductive/Optical Sensors | CSE: Sorting Algorithms",
      context:
        "Recycling collection stations suffer hydraulic jams and fires when lithium batteries or aerosols are fed in. Integrates high-speed diverter servo gating (Mech), inductive/optical material sensing (ECE), and sorting algorithms (CSE).",
      sensors: ["Inductive Metal Array", "Capacitive Moisture Sensor", "Edge Vision Camera", "Ultrasonic Compartment Levels", "Hydraulic Light Barrier"],
      actuators: ["Pneumatic Diverter Flaps", "Hydraulic Compaction Motor", "Electromagnetic Lockout", "Hopper Vibration De-clogger", "LoRa Telemetry"],
      stateMachineStates: ["IDLE_WAITING", "ITEM_INFERENCE", "CHUTE_ROUTING", "CAPACITY_ASSESSMENT", "COMPACTION_CYCLE", "HAZARD_EJECTION", "BIN_FULL"],
      crashChallenges: [
        "Combustible lithium battery tossed into chute triggering sudden thermal & inductive spike.",
        "Worker attempts to clear jammed cardboard while safety light barrier flickers.",
        "Wet compartment reaches 100% capacity while diverter flap jams at 45 degrees."
      ]
    },
    {
      id: "sim-7",
      number: 7,
      title: "Hospital Patient Safety & Motion Controller",
      domain: "Clinical Healthcare & Intensive Care Safety",
      disciplines: "Mech: Bed Movement Constraints | ECE: Vital Boundary Telemetry | CSE: Alarm Escalation",
      context:
        "Alarm fatigue causes fatal delays when false sensor alerts mask physiological cardiac arrests. Integrates mechanical bed movement constraints (Mech), vital sign boundary telemetry (ECE), and tiered alarm escalation matrix (CSE).",
      sensors: ["Continuous SpO2 Plethysmograph", "3-Lead Diagnostic ECG", "End-Tidal CO2 Transducer", "NIBP Blood Pressure Cuff", "Piezoelectric Bed Mat"],
      actuators: ["Tiered Multitone Alert Sounder", "Nurse Station Dashboard Sync", "Smart Infusion Pump Throttle", "Room Zonal Strobe"],
      stateMachineStates: ["BASELINE_STABLE", "ARTIFACT_FILTERING", "HEMODYNAMIC_ADVISORY", "CODE_BLUE_ARREST", "LEAD_DISCONNECT_FAULT"],
      crashChallenges: [
        "Pulse oximeter cable disconnects: system must distinguish between artifact vs true flatline.",
        "Patient experiences sudden arrhythmia while automated drug pump is mid-infusion.",
        "Hospital network switches crash: system must guarantee local audio-visual alert continuity."
      ]
    },
    {
      id: "sim-8",
      number: 8,
      title: "Industrial Machine Protection System",
      domain: "High-Speed Manufacturing & Mechatronic Safety",
      disciplines: "Mech: Vibration Analysis | EEE: High-Voltage Trip Relays | CSE: Fault-Code Logic",
      context:
        "High-torque industrial CNC mills destroy workpieces and maim operators if bearing failure or perimeter breaches occur. Integrates mechanical vibration analysis (Mech), high-voltage trip relays (EEE), and automated fault-code logic (CSE).",
      sensors: ["Tri-Axial Vibration Accelerometers", "Spindle Bearing Thermocouples", "Perimeter Laser Safety Scanner", "Category-4 E-Stop Buttons", "Hydraulic Clamp Pressure"],
      actuators: ["Regenerative Spindle Brake", "Hydraulic Fluid Bleed Valve", "Main Contactor Shunt Trip", "Pneumatic Tool Retract Cylinder", "Tri-Color Status Tower Beacon"],
      stateMachineStates: ["DE-ENERGIZED_SAFE", "PERIMETER_ARMED", "HIGH_RPM_ENGAGED", "BEARING_WARNING", "CONTROLLED_DECELERATION", "CAT4_ESTOP_TRIPPED"],
      crashChallenges: [
        "Technician reaches into machine envelope while spindle spins at 15,000 RPM.",
        "Hydraulic pressure to workpiece clamp suddenly drops 60% during heavy milling pass.",
        "Primary spindle brake controller fails open-circuit when hardware E-Stop is triggered."
      ]
    }
  ],
  awards: [
    "Overall Winner, First and Second Runners-up (Aggregate score across all three rounds)",
    "Best System Architecture (Round 1)",
    "Best Simulation Build (Round 2)",
    "Most Resilient System (Round 3 Crash Tests)"
  ]
};

// -----------------------------------------------------------------------------
// 5. MASTER TWO-DAY FESTIVAL SCHEDULE (OFFICIAL PLAYBOOK V2)
// -----------------------------------------------------------------------------
export const masterSchedule = {
  day1: {
    date: "18 December 2026",
    dayLabel: "Day 1",
    theme: "Foundation, Architecture & Collaborative Sprint",
    events: [
      {
        time: "09:00 AM – 09:30 AM",
        duration: "30 mins",
        title: "Reporting & Registration",
        venue: "Common Check-in Desk (All 3 Tracks)",
        category: "General",
        description:
          "Common check-in desk for all three tracks — The Final Word, Rolex and SIM-CRASH. Verification of credentials, distribution of Project Passports, soundstage badges, and team materials."
      },
      {
        time: "09:30 AM – 10:30 AM",
        duration: "60 mins",
        title: "Welcome & Official Inauguration",
        venue: "Main Auditorium",
        category: "General",
        description:
          "Opening ceremony with all InnoFiesta participants — welcome address, guest keynotes from IUCEE-EWB leaders, ceremonial lighting of the Overhead Lamp, and short opening student cultural performances."
      },
      {
        time: "10:30 AM – 11:15 AM",
        duration: "45 mins",
        title: "Track Briefings & Venue Orientation",
        venue: "Venue-Specific (F04/G04, AB Ground, F09)",
        category: "Briefing",
        description:
          "Venue-specific track orientations: The Final Word at F04/G04, Rolex at AB Ground, and SIM-CRASH at F09. Walkthrough of non-elimination rules and rubrics."
      },
      {
        time: "11:15 AM – 01:00 PM",
        duration: "105 mins",
        title: "Round 1 — Parallel Flagship Commencements",
        venue: "Parallel Arenas (F04/G04, AB Ground, F09)",
        category: "Competition",
        parallelTracks: {
          rolex: "Rolex (AB Ground) — Stakeholder Draft & Research Blueprint (Problem Pitch / Existing Project Blueprint). Jumbo foam dice roll for 10 UN SDG squares & Stakeholder assignment.",
          innoQuest: "Rolex (AB Ground) — Stakeholder Draft & Research Blueprint (Problem Pitch / Existing Project Blueprint). Jumbo foam dice roll for 10 UN SDG squares & Stakeholder assignment.",
          innovationMonopoly: "Rolex (AB Ground) — Stakeholder Draft & Research Blueprint (Problem Pitch / Existing Project Blueprint). Jumbo foam dice roll for 10 UN SDG squares & Stakeholder assignment.",
          finalWord: "The Final Word (F04 / G04) — Your Take (prepared speeches, 4–5 min each; judges score live).",
          simCrash: "SIM-CRASH (F09) — System Architecture & State-Machine Design across Mech, EEE, ECE, and CSE streams."
        },
        description:
          "Opening rounds executed simultaneously across all 3 venues. Non-elimination ensures every team participates fully."
      },
      {
        time: "01:00 PM – 02:00 PM",
        duration: "60 mins",
        title: "Lunch Break & Score Compilation",
        venue: "HITAM Organic Dining Greens",
        category: "Break",
        description:
          "Common lunch break for all participants. Zero eliminations — Round 1 scores compiled into running tallies."
      },
      {
        time: "02:00 PM – 04:00 PM",
        duration: "120 mins",
        title: "Round 2 — Connect, Debate & Build",
        venue: "Parallel Arenas (F04/G04, AB Ground, F09)",
        category: "Competition",
        parallelTracks: {
          rolex: "Rolex (AB Ground) — Dual-Constraint Chaos Sprint: Wheel of Chaos spin #1 in Hour 1, spin #2 in Hour 2, resource match & 90-second Bazaar speed trades.",
          innoQuest: "Rolex (AB Ground) — Dual-Constraint Chaos Sprint: Wheel of Chaos spin #1 in Hour 1, spin #2 in Hour 2, resource match & 90-second Bazaar speed trades.",
          innovationMonopoly: "Rolex (AB Ground) — Dual-Constraint Chaos Sprint: Wheel of Chaos spin #1 in Hour 1, spin #2 in Hour 2, resource match & 90-second Bazaar speed trades.",
          finalWord: "The Final Word (F04 / G04) — The Other Side: Individual debate slots (5 min) — opening statement → judges' cross-examination → summary.",
          simCrash: "SIM-CRASH (F09) — Hardware & Logic Integration Setup: Virtual microcontroller coding, pin routing & responsive control loops in simulator."
        },
        description:
          "Intensive afternoon session featuring surprise constraints, solo rebuttals, and virtual circuit simulation."
      },
      {
        time: "04:00 PM – 04:30 PM",
        duration: "30 mins",
        title: "Evening Refreshments & Day 1 Wrap",
        venue: "Central Courtyard",
        category: "Break",
        description:
          "Evening snack break. Overnight prototype storage unlocked and Day 1 checkpoint debrief."
      }
    ]
  },
  day2: {
    date: "19 December 2026",
    dayLabel: "Day 2",
    theme: "Stress-Testing, Synthesis & Flagship Culturals",
    events: [
      {
        time: "09:00 AM – 12:30 PM",
        duration: "210 mins",
        title: "Round 3 — The Final Arc (Parallel Spotlight)",
        venue: "Parallel Arenas (F04/G04, AB Ground, F09)",
        category: "Competition",
        parallelTracks: {
          rolex: "Rolex (AB Ground) — Live Advertisement, Final Refinement & Jury Showcase: 60–90 sec live commercial / skit followed by 4.5 min direct jury Q&A.",
          innoQuest: "Rolex (AB Ground) — Live Advertisement, Final Refinement & Jury Showcase: 60–90 sec live commercial / skit followed by 4.5 min direct jury Q&A.",
          innovationMonopoly: "Rolex (AB Ground) — Live Advertisement, Final Refinement & Jury Showcase: 60–90 sec live commercial / skit followed by 4.5 min direct jury Q&A.",
          finalWord: "The Final Word (F04 / G04) — The Unwritten: 5 min prep + 5 min improvised crisis delivery per participant.",
          simCrash: "SIM-CRASH (F09) — Live Stress-Testing & Crash Scenarios: Evaluators inject live crash scenarios; deadlock recovery proof. Goodies distribution."
        },
        description:
          "The crowning challenge of INNOFIESTA 2026. Teams prove their resilience, eloquence, and systems engineering under rigorous jury scrutiny."
      },
      {
        time: "12:30 PM – 01:30 PM",
        duration: "60 mins",
        title: "Common Lunch Break",
        venue: "HITAM Organic Dining Greens",
        category: "Break",
        description:
          "Common lunch break for all participants while final scores are compiled across the 100-point rubrics."
      },
      {
        time: "01:30 PM – 03:00 PM",
        duration: "90 mins",
        title: "Top Team Activity & EWB Showcase",
        venue: "Innovation Amphitheater",
        category: "Showcase",
        description:
          "Top team showcases and interactive audience sessions; cross-track community networking."
      },
      {
        time: "03:00 PM – 04:30 PM",
        duration: "90 mins",
        title: "Grand Award Ceremony & Valedictory",
        venue: "Main Auditorium",
        category: "Ceremony",
        description:
          "Winners announced across all three flagship events; prize distribution, trophies, certificates, and valedictory address celebrating the zero-elimination journey."
      },
      {
        time: "04:30 PM – 06:30 PM",
        duration: "120 mins",
        title: "Flagship Culturals (Day 2 Finale)",
        venue: "HITAM Open Air Theatre",
        category: "Celebration",
        description:
          "Held exclusively at the end of Day 2 following the award ceremony. Flagship Cultural Festival & Student Showcase for all participants and guests."
      }
    ]
  }
};

// -----------------------------------------------------------------------------
// 6. CONSOLIDATED TRACK SUMMARIES
// -----------------------------------------------------------------------------
export const allFlagshipTracks = [
  {
    id: rolexData.id,
    title: rolexData.name,
    tagline: rolexData.tagline,
    shortDesc:
      "A high-energy sprint on a 6m x 6m floor canvas at AB Ground. Roll jumbo dice for UN SDGs, adapt to the spinning Wheel of Chaos, and pitch a live commercial ad.",
    category: "Strategy & Rapid Ideation",
    isFlagship: true,
    badge: rolexData.badge,
    venue: rolexData.venue,
    color: rolexData.color,
    colSpan: "md:col-span-2 md:row-span-2",
    roundsCount: 3,
    teamSize: rolexData.teamFormat.teamSize,
    awardsPool: "Up to ₹1,00,000 Total Prize Pool",
    formatSummary: rolexData.format,
    policy: "100% Non-Elimination",
    details: rolexData
  },
  {
    id: finalWordData.id,
    title: finalWordData.name,
    tagline: finalWordData.tagline,
    shortDesc:
      "A three-round solo communication journey in F04/G04 advancing from prepared speeches, to solo debate cross-examinations, to improvised crisis narratives.",
    category: "Public Speaking & Debate",
    isFlagship: false,
    badge: finalWordData.badge,
    venue: finalWordData.venue,
    color: finalWordData.color,
    colSpan: "md:col-span-1 md:row-span-2",
    roundsCount: 3,
    teamSize: "Solo / Individual",
    awardsPool: "Best Speaker, Best Debater, Most Creative & Overall",
    formatSummary: finalWordData.format,
    policy: "100% Non-Elimination",
    details: finalWordData
  },
  {
    id: simCrashData.id,
    title: simCrashData.name,
    tagline: simCrashData.tagline,
    shortDesc:
      "Interdisciplinary safety hackathon in F09 across Mech, EEE, ECE & CSE streams. Construct state machines and survive real-time judge-injected disaster crashes.",
    category: "Safety Engineering & Simulation",
    isFlagship: false,
    badge: simCrashData.badge,
    venue: simCrashData.venue,
    color: simCrashData.color,
    colSpan: "md:col-span-3 md:row-span-1",
    roundsCount: 3,
    teamSize: simCrashData.teamFormat.teamSize,
    awardsPool: "Architecture, Simulation Build, Most Resilient & Overall",
    formatSummary: simCrashData.format,
    policy: "100% Non-Elimination",
    details: simCrashData
  }
];

export default {
  festMeta,
  rolexData,
  innoQuestData,
  innovationMonopolyData,
  finalWordData,
  simCrashData,
  masterSchedule,
  allFlagshipTracks
};
