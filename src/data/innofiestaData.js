/**
 * INNOFIESTA 2026 Official Dataset
 * 
 * Host: IUCEE-EWB HITAM Student Chapter
 * Dates: 18–19 December 2026
 * Tagline: "Where Ideas Get Real."
 * Core Policy: Non-elimination across all three flagship tracks — every registered participant/team competes in all rounds.
 */

// -----------------------------------------------------------------------------
// 1. FESTIVAL METADATA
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
    campus: "Green & Sustainable Campus",
    location: "Medchal, Hyderabad, Telangana 501401",
    mapLink: "https://maps.google.com/?q=HITAM+Hyderabad",
  },
  organizer: {
    name: "IUCEE-EWB HITAM Student Chapter",
    parentChapterUrl: "https://iucee.hitam.org",
    email: "iucee-ewb@hitam.org",
    studentLeads: [
      { name: "Student Chapter Lead", role: "Convenor", contact: "+91 98765 43210" },
      { name: "Technical & Hackathon Lead", role: "Track Coordinator", contact: "+91 98765 43211" }
    ],
  },
  policy: "Non-elimination across all three flagship tracks — every registered participant/team competes in all rounds.",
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
    awardsCashPool: "₹50,000+ & Incubation Grants",
    roundsPerTrack: 3,
    eliminationRate: "0% (Full Non-Elimination)"
  }
};

// -----------------------------------------------------------------------------
// 2. FLAGSHIP TRACK 1: INNOVATION MONOPOLY
// -----------------------------------------------------------------------------
export const innovationMonopolyData = {
  id: "innovation-monopoly",
  name: "Innovation Monopoly",
  tagline: "Research → Acquire → Collaborate → Build",
  category: "Innovation & Systems Thinking",
  theme: "UN SDGs & Circular Engineering",
  badge: "Flagship Board Experience",
  color: "#EA580C",
  accentColor: "#C2410C",
  format: "Research → Acquire → Collaborate → Build (Innovation)",
  overview:
    "A Monopoly-style board game in which engineering teams turn a real-world problem — each mapped to a UN Sustainable Development Goal (SDG) — into a practical solution. Teams roll the dice, move across the board, earn engineering resources by completing challenges, collaborate with other teams, and then build and present their solution. Money, auctions and trading are replaced by problem-solving, collaboration and innovation, in line with IUCEE-EWB principles.",
  objectives: [
    "Build engineering reasoning, problem-solving and user-centred thinking.",
    "Encourage purposeful collaboration and multidisciplinary learning between teams.",
    "Reward testing, improvement and reflection, not just speed or board position.",
    "Connect resources a team earns directly to the solution it builds and presents.",
    "Encourage solutions aligned with the UN Sustainable Development Goals (SDGs) and real community impact."
  ],
  teamFormat: {
    totalTeams: 6,
    teamSize: "4–5 participants per team",
    policy: "Non-elimination. Each team keeps its original SDG-mapped problem statement throughout.",
    scoringNote: "No virtual money or purchasing; board position carries 0 points. Evaluation is strictly driven by engineering quality, collaboration, and solution feasibility."
  },
  boardResources: [
    {
      name: "Design",
      description: "Templates, UI/UX sketches, physical form factors, ergonomics, and modular blueprints.",
      icon: "Compass"
    },
    {
      name: "Technology",
      description: "Microcontroller / edge sensor selection, circuit schematics, motor specs, and cloud architecture.",
      icon: "Cpu"
    },
    {
      name: "Prototyping",
      description: "Crafting cardstock, clay, fasteners, breadboards, 3D printing vouchers, and rapid mock-up components.",
      icon: "Hammer"
    },
    {
      name: "Testing",
      description: "Stress scenarios, environmental chamber criteria, sensor calibration targets, and validation benchmarks.",
      icon: "ShieldAlert"
    },
    {
      name: "Community Insight",
      description: "Field surveys, stakeholder persona cards, rural constraints, accessibility requirements, and cost ceilings.",
      icon: "Users"
    }
  ],
  stages: [
    {
      stage: "Pre-Board",
      title: "Research & Discover",
      duration: "15–20 mins",
      deliverable: "Research Passport",
      description:
        "Teams deep-dive into their assigned SDG challenge. They prepare a structured Research Passport summarising core field insights, key beneficiary pain points, technical constraints, and measurable SDG alignment."
    },
    {
      stage: "Round 1",
      title: "Acquire & Strategise",
      duration: "25 mins",
      deliverable: "Resource Portfolio",
      description:
        "Roll dice and navigate the physical diorama board. Landing on board tiles activates engineering micro-challenges (calculating power budgets, sketching sensor interfaces, answering technical trivia) to unlock vital Design, Technology, Prototyping, Testing, and Community Insight resource cards."
    },
    {
      stage: "Round 2",
      title: "Connect & Collaborate",
      duration: "25–30 mins",
      deliverable: "Collaboration Pact & Shared Architecture",
      description:
        "Teams land on cross-track junction hubs. Instead of competitive trading, teams negotiate resource pooling and solve joint engineering challenges (e.g. sharing a high-capacity solar inverter between an irrigation team and a cold-storage team). Mentors provide real-time architectural reviews."
    },
    {
      stage: "Round 3",
      title: "Build & Innovate",
      duration: "30–35 mins",
      deliverable: "Functional Mockup Prototype & 5-Min Pitch",
      description:
        "Convert collected resources into a tangible physical or digital prototype. The diorama soundstage injects surprise real-world constraints (e.g. supply chain shortage or monsoon rain test). Concludes with a 5-minute pitch to the jury panel."
    }
  ],
  sdgProblemStatements: [
    {
      id: "sdg-2",
      sdgNumber: 2,
      sdgName: "Zero Hunger",
      title: "Low-Cost Smart Irrigation for Smallholder Farms",
      targetProblem:
        "Marginal farmers in semi-arid zones suffer crop loss due to erratic groundwater supply, manual over-irrigation, and expensive proprietary automated valves.",
      challengePrompt:
        "Design a solar-assisted soil moisture and drip controller costing under ₹2,000 ($25) that operates without internet connectivity and communicates via audible tones or SMS."
    },
    {
      id: "sdg-6",
      sdgNumber: 6,
      sdgName: "Clean Water & Sanitation",
      title: "Affordable Water-Quality Monitoring & Purification for Rural Communities",
      targetProblem:
        "Borewells in rural communities frequently suffer undetected fluoride, arsenic, and bacterial contamination, while standard lab tests take weeks to report back.",
      challengePrompt:
        "Develop an offline, decentralized test cell that indicates potable versus contaminated status in real-time, coupled with a gravity-fed bio-sand and activated charcoal filtration stage."
    },
    {
      id: "sdg-12",
      sdgNumber: 12,
      sdgName: "Responsible Consumption & Production",
      title: "Reducing Food Wastage in Institutional & College Canteens",
      targetProblem:
        "College cafeterias prepare bulk meals resulting in 25–40% unconsumed food daily, lacking predictive student demand data and localized redistribution pipelines.",
      challengePrompt:
        "Design a tactile scale station and smart pantry management workflow that logs plate waste patterns, predicts next-day meal production volumes, and coordinates zero-waste biogas composting."
    },
    {
      id: "sdg-3",
      sdgNumber: 3,
      sdgName: "Good Health & Well-Being",
      title: "Low-Cost Remote Health Monitoring for Under-Served Areas",
      targetProblem:
        "Primary health centers in tribal and remote villages lack specialized diagnostic doctors for cardiovascular and respiratory vital tracking.",
      challengePrompt:
        "Construct a battery-operated, ruggedized triage hub capturing ECG, pulse oximetry, and respiratory telemetry that encodes diagnostic packets for transmission over low-bandwidth 2G cellular or LoRa networks."
    },
    {
      id: "sdg-7",
      sdgNumber: 7,
      sdgName: "Affordable & Clean Energy",
      title: "Affordable Off-Grid Solar Energy for Homes & Small Businesses",
      targetProblem:
        "Informal micro-enterprises (roadside vendors, artisan weavers) face unpredictable rolling blackouts, forcing reliance on toxic kerosene lamps and lead-acid batteries.",
      challengePrompt:
        "Engineer a modular pay-as-you-go micro-solar generator featuring smart load shedding, USB-C fast charging, and high-efficiency lithium iron phosphate (LiFePO4) safety management."
    },
    {
      id: "sdg-10",
      sdgNumber: 10,
      sdgName: "Reduced Inequalities",
      title: "Assistive Solutions for People with Disabilities",
      targetProblem:
        "Public transport nodes and educational campuses lack tactile or acoustic indoor navigation for visually impaired or mobility-restricted students.",
      challengePrompt:
        "Design a wearable or cane-mountable sensory feedback device using ultrasonic haptic arrays and spatial audio beacons that safely guides individuals without smartphones."
    }
  ],
  judgingRubric: [
    {
      criterion: "Problem & User Needs + SDG Relevance",
      points: 15,
      stageEvaluated: "Research Passport & Round 1",
      description: "Clarity of target community context, depth of SDG alignment, and empathy with real end-user constraints."
    },
    {
      criterion: "Engineering Reasoning & Feasibility",
      points: 25,
      stageEvaluated: "Round 3 Build & Pitch",
      description: "Appropriateness of technology, power budget calculations, material selection, and cost realism."
    },
    {
      criterion: "Innovation & Solution Quality",
      points: 20,
      stageEvaluated: "Round 3 Build",
      description: "Originality of the conceptual approach, cleverness of physical/digital integration, and user-centric craftsmanship."
    },
    {
      criterion: "Collaboration & Multidisciplinary Learning",
      points: 20,
      stageEvaluated: "Round 2 & Round 3",
      description: "Demonstrated resource exchange, joint problem-solving, and willingness to share technical expertise with other teams."
    },
    {
      criterion: "Testing & Improvement",
      points: 10,
      stageEvaluated: "Round 3 Testing Spaces",
      description: "How gracefully the team adapted to surprise constraints, environmental stress tests, and iterative design fixes."
    },
    {
      criterion: "Communication & Reflection",
      points: 10,
      stageEvaluated: "Final Presentation",
      description: "Parchment pitch clarity, team storytelling, honesty regarding limitations, and future roadmap vision."
    }
  ],
  awards: [
    "Overall Winner & Runner-up",
    "Best Collaborator (strongest purposeful collaboration across Rounds 2 & 3)"
  ]
};

// -----------------------------------------------------------------------------
// 3. FLAGSHIP TRACK 2: THE FINAL WORD
// -----------------------------------------------------------------------------
export const finalWordData = {
  id: "final-word",
  name: "The Final Word",
  tagline: "Speak. Challenge. Create.",
  category: "Communication & Rhetoric",
  theme: "Persuasion, Critical Reasoning & Spontaneity",
  badge: "Individual Flagship Arena",
  color: "#D97706",
  accentColor: "#EA580C",
  format: "Speak → Debate → Create (Communication)",
  overview:
    "A three-round individual communication event taking participants through a rising arc of difficulty — from a prepared speech, to a live solo debate, to a completely improvised final round.",
  objectives: [
    "Develop structured rhetorical eloquence and compelling storytelling.",
    "Foster critical thinking under high-pressure debate cross-examination.",
    "Master spontaneous narrative creation without prepared digital slides.",
    "Champion ethical communication, active listening, and persuasive leadership."
  ],
  teamFormat: {
    format: "Solo / Individual Competition",
    policy: "Non-elimination. All speakers participate in Round 1, Round 2, and Round 3. Cumulative scores determine final podium standings."
  },
  rounds: [
    {
      roundNumber: 1,
      name: "Your Take",
      formatType: "Elocution / Prepared Speech",
      points: 30,
      duration: "4–5 minutes per participant",
      description:
        "A prepared speech delivered on an assigned societal, technological, or ethical topic. Participants are evaluated on thesis clarity, argumentative structure, cadence, vocal delivery, and original perspective."
    },
    {
      roundNumber: 2,
      name: "The Other Side",
      formatType: "Solo Debate & Cross-Examination",
      points: 40,
      duration: "3 min opening + 2 min rebuttal + 2 min judge cross-questioning",
      description:
        "Individually assigned FOR or AGAINST an assertive motion minutes prior to stage entry. Demands rapid synthesis, steel-manning opposing arguments, counter-rebuttal, and defending assertions under sharp jury cross-questioning."
    },
    {
      roundNumber: 3,
      name: "The Unwritten",
      formatType: "Improvised Creative Final",
      points: 30,
      duration: "5 mins prep + 5 mins live delivery",
      description:
        "Participants are handed a complex human situation or crisis scenario (not an academic topic). Delivered in any creative format: emergency radio broadcast, narrative monologue, grassroots manifesto, or investigative pitch. Strictly no PowerPoint, written notes, or internet access."
    }
  ],
  sampleDebateMotions: [
    "Hiring people based on gender is justified when historical inequality exists.",
    "If AI can perform a job better than a human, should society preserve the job?",
    "Should a university degree matter less than demonstrated skills?",
    "Has the conversation about gender equality become too focused on women and not enough on men?"
  ],
  judgingCriteria: {
    round1: [
      "Depth of Research & Thesis Clarity (10 pts)",
      "Vocal Projection, Pacing & Body Language (10 pts)",
      "Emotional Resonance & Persuasive Impact (10 pts)"
    ],
    round2: [
      "Strength of Initial Argumentation (15 pts)",
      "Rebuttal Precision & Agility (15 pts)",
      "Poise & Composure during Cross-Examination (10 pts)"
    ],
    round3: [
      "Imaginative Interpretation of Scenario (10 pts)",
      "Structure & Narrative Cohesion without Notes (10 pts)",
      "Unrehearsed Charisma & Conviction (10 pts)"
    ]
  },
  awards: [
    "Best Speaker (Round 1)",
    "Best Debater (Round 2)",
    "Most Creative Response (Round 3)",
    "Overall Winner & Runner-up"
  ]
};

// -----------------------------------------------------------------------------
// 4. FLAGSHIP TRACK 3: SIMCRASH
// -----------------------------------------------------------------------------
export const simCrashData = {
  id: "simcrash",
  name: "SimCrash",
  tagline: "Design. Simulate. Survive.",
  category: "Software & Systems Safety",
  theme: "State Machines, Fault-Tolerance & Disaster Prevention",
  badge: "Automated Safety Hackathon",
  color: "#48A842",
  accentColor: "#EA580C",
  format: "Problem → Design → Simulate → Test → Demo (Innovation)",
  overview:
    "A simulation-based engineering hackathon where teams of 3–5 design and code decision logic and state-machine control for critical automated safety systems inside a virtual environment — without requiring physical hardware.",
  objectives: [
    "Master state-machine architectural design (FSM/HFSM) for mission-critical automation.",
    "Prevent systemic race conditions, priority inversion, and deadlock in safety control.",
    "Build fail-safe degradation algorithms that keep humans safe during hardware failure.",
    "Thrive under dynamic, unannounced edge-case crash testing injected by jury engineers."
  ],
  teamFormat: {
    teamSize: "3–5 participants per team",
    policy: "Non-elimination across all three rounds. All teams present system architecture, logic builds, and face live crash injection."
  },
  rounds: [
    {
      roundNumber: 1,
      name: "System Architecture & Design",
      points: 25,
      duration: "Round 1 Milestone",
      focus: "Domain Selection, I/O Specification & FSM Topology",
      description:
        "Teams select their mission-critical domain. They comprehensively define digital/analog input sensors, emergency triggers, output safety actuators, and document their hierarchical state-machine transition diagrams."
    },
    {
      roundNumber: 2,
      name: "Logic Build & Simulation Setup",
      points: 25,
      duration: "Round 2 Milestone",
      focus: "Virtual Simulation Code & Baseline Verification",
      description:
        "Program decision logic in software simulators (Wokwi, Proteus, Tinkercad, Python SimPy, or Node-RED). Map incoming sensor states to deterministic actuator routines under normal operational loads."
    },
    {
      roundNumber: 3,
      name: "Live Stress-Testing & Crash Scenarios",
      points: 50,
      duration: "Round 3 Spotlight",
      focus: "Real-Time Disaster Injection & Fail-Safe Verification",
      description:
        "Judges inject unexpected multi-variable crash scenarios into running simulations (simultaneous physical hazards, disconnected sensor telemetry, sudden power glitches, erroneous user overrides).",
      scoreBreakdown: {
        hazardResilience: 20,
        conflictingSensorsHandling: 15,
        failSafeExecution: 15
      }
    }
  ],
  problemStatements: [
    {
      id: "sim-1",
      number: 1,
      title: "Smart Emergency Evacuation & Hazard Guidance System",
      domain: "High-Occupancy Infrastructure & Fire Safety",
      context:
        "During multi-floor commercial fires or toxic gas leaks, static emergency exit signs often guide evacuees directly into smoke-filled corridors or bottleneck stairwells.",
      sensors: [
        "Distributed Optical Smoke & Ionization Detectors",
        "MQ-7 Carbon Monoxide & Combustible Gas Sensors",
        "Bi-directional Infrared Passenger Choke-Point Counters",
        "Manual Glass-Break Call Points",
        "Ceiling Thermal Array / Infrared Matrix Thermometers"
      ],
      actuators: [
        "Addressable Dynamic Green/Red LED Floor Path Strips",
        "Automated Fire Damper & Ventilation Fan Relays",
        "Zonal Acoustic Siren & Voice-Synthesizer Annunciators",
        "Electromagnetic Fire Door Hold-Open Magnet Releases"
      ],
      stateMachineStates: [
        "IDLE_STANDBY_MONITORING",
        "LOCALIZED_SMOKE_ALERT",
        "DYNAMIC_REROUTE_ACTIVE",
        "TOTAL_EVACUATION_LOCKDOWN",
        "POST_HAZARD_PURGE_AND_RESET"
      ],
      crashChallenges: [
        "Primary escape stairwell becomes blocked by thermal flare-up 30 seconds into evacuation.",
        "Conflicting sensor data: Corridor A smoke detector reports clean air while temperature sensor exceeds 90°C.",
        "Mains electrical blackout occurs simultaneously with 200 evacuees queuing at a magnetic escape door."
      ]
    },
    {
      id: "sim-2",
      number: 2,
      title: "Intelligent Railway Level-Crossing Safety System",
      domain: "Transportation & High-Speed Rail Interlocks",
      context:
        "Unmanned or poorly coordinated level crossings risk catastrophic collisions between high-speed express trains and stalled motor vehicles or pedestrians.",
      sensors: [
        "Dual Redundant Inductive Wheel Proximity Sensors (Up/Down tracks at 2 km)",
        "Crossing Zone LiDAR & Millimeter-Wave Radar Obstacle Array",
        "Manual Pedestrian Emergency Stop Push-Button",
        "Boom Barrier Optical Position Beam Breaks & Limit Switches"
      ],
      actuators: [
        "Heavy-Duty Stepper Boom Barrier Lower/Raise Servos",
        "High-Intensity Flashing Red Dual-Lamp Strobe Matrix",
        "High-Decibel Directional Acoustic Warning Horns",
        "Automated Trackside Warning Beacon / Cab Signaling Interlock Transmitter"
      ],
      stateMachineStates: [
        "CROSSING_OPEN_ROAD_CLEAR",
        "INBOUND_TRAIN_DETECTED_WARNING",
        "BARRIER_DESCENT_PROGRESS",
        "CROSSING_SEALED_AND_LOCKED",
        "OBSTACLE_TRAPPED_EMERGENCY_HALT",
        "FAILSAFE_FREE_RELEASE"
      ],
      crashChallenges: [
        "A truck stalls inside the track zone when boom barriers have already descended to 50%.",
        "One track sensor fails open-circuit while a high-speed express train is 30 seconds away.",
        "Sudden AC grid collapse accompanied by a pedestrian trying to force the gate upward."
      ]
    },
    {
      id: "sim-3",
      number: 3,
      title: "Smart Warehouse Accident Prevention System",
      domain: "Human-Robot Co-existence & AGV Logistics",
      context:
        "High-density automated logistics hubs see high-speed Autonomous Guided Vehicles (AGVs) operating in close proximity to human order pickers and multi-ton forklifts.",
      sensors: [
        "Ultra-Wideband (UWB) Worker Proximity Lanyard Transponders",
        "AGV 360-degree Safety Time-of-Flight LiDAR Scanners",
        "Rack Footing Piezoresistive Strain-Gauge Overload Sensors",
        "Blind-Corner Overhead Optical Camera Trackers"
      ],
      actuators: [
        "AGV Dynamic Regenerative Braking & Power Kill Solenoid",
        "Acoustic Chime with Spoken Directional Safety Prompts",
        "Projected Dynamic Lasers Painting Safety Exclusion Perimeters on Floor",
        "High-Bay Pallet Shelf Automated Safety Catch Latches"
      ],
      stateMachineStates: [
        "CLEAR_HIGH_EFFICIENCY_RUN",
        "PROXIMITY_CAUTION_SPEED_REDUCTION",
        "BLIND_JUNCTION_RIGHT_OF_WAY_ARBITRATION",
        "EMERGENCY_STOP_BRAKE_ENGAGED",
        "STRUCTURAL_VIBRATION_INTERLOCK"
      ],
      crashChallenges: [
        "Worker drops UWB lanyard; LiDAR is blinded by specular reflection from shrink-wrapped pallets.",
        "Two high-speed AGVs approach a blind four-way crossing with both communication channels congested.",
        "A forklift clips a shelf support causing rapid tilt while an AGV travels directly underneath."
      ]
    },
    {
      id: "sim-4",
      number: 4,
      title: "Smart Public Transport Door Safety Controller",
      domain: "Metro Transit & Urban Mobility Systems",
      context:
        "Metro train passenger crushes and door dragging incidents occur when thin objects, clothing, or limbs get caught without tripping standard mechanical limit switches.",
      sensors: [
        "Full-Height Optical Infrared Multi-Beam Light Curtains",
        "Brushless Door Motor Real-Time Current & Torque Feedback",
        "Axle Tachometer & Wheel Pulse Vehicle Speed Transducers",
        "Mechanical Passenger Emergency Egress Pull Handle",
        "Platform Screen Door Interlock Alignment Sensors"
      ],
      actuators: [
        "Pneumatic / Linear Actuator Bi-Parting Door Drives",
        "Audible Chime Tone & Multilingual Warning Annunciators",
        "Train Traction Motor Power Interlock Relays (No move unless all closed)",
        "Cabin Operator Visual Status Diagnostic Matrix"
      ],
      stateMachineStates: [
        "DOORS_LOCKED_TRACTION_PERMITTED",
        "TRAIN_STATIONARY_ALIGNMENT_VERIFIED",
        "DOORS_POWER_OPENING",
        "DWELL_PASSENGER_EXCHANGE",
        "DOORS_CLOSING_SAFETY_MONITORING",
        "ANTI_PINCH_REVERSAL_RETRY",
        "EMERGENCY_ISOLATION_OVERRIDE"
      ],
      crashChallenges: [
        "A thin backpack strap is trapped in door seal: optical beams pass through, but motor torque spikes 12%.",
        "Driver initiates train acceleration command while one intermediate carriage door reports an indeterminate latch sensor state.",
        "Passenger activates emergency pull lever while train travels inside tunnel at 70 km/h."
      ]
    },
    {
      id: "sim-5",
      number: 5,
      title: "Intelligent Cold-Storage Monitoring & Protection System",
      domain: "Pharma Cryo-Logistics & Perishable Cold Chains",
      context:
        "Critical vaccines, biological enzymes, and perishables spoil irreversibly if cooling loops glitch or thermal excursions go unaddressed during power switchovers.",
      sensors: [
        "Class A Redundant PT100 Platinum RTD Temperature Probes",
        "Capacitive Relative Humidity & Condensation Transmitters",
        "Refrigerant Loop High/Low Pressure Transducers",
        "Emergency Diesel Generator Fuel Gauge & Crank Battery Voltage",
        "Insulated Vault Door Magnetic Reed Open Switches"
      ],
      actuators: [
        "Dual Lead-Lag Refrigeration Compressor Solenoid Contactors",
        "Variable Speed De-icing Defrost Heaters & Evaporator Fans",
        "Automated Transfer Switch (ATS) to Auxiliary Diesel Genset",
        "Encrypted Cloud & GSM SMS Telemetry Dialer",
        "Motorized Thermal Air-Curtain Drop Baffles"
      ],
      stateMachineStates: [
        "OPTIMAL_CRYO_EQUILIBRIUM",
        "CYCLE_DEFROST_MANAGEMENT",
        "THERMAL_EXCURSION_STAGE_1_WARNING",
        "COMPRESSOR_FAILOVER_TO_BACKUP",
        "AUXILIARY_GENSET_TAKEOVER",
        "TOTAL_SEAL_EMERGENCY_LOCKDOWN"
      ],
      crashChallenges: [
        "Primary compressor seized while secondary backup compressor experiences high head-pressure alarm.",
        "Cold room door left open by warehouse loader for >8 minutes during 42°C summer heatwave.",
        "AC power cut occurs and backup generator fails to crank on attempt 1 due to low starter voltage."
      ]
    },
    {
      id: "sim-6",
      number: 6,
      title: "Smart Waste-Segregation & Collection System",
      domain: "Autonomous Municipal Processing & Clean Cities",
      context:
        "Automated recycling collection stations suffer frequent fires and hydraulic jams when non-conforming items (lithium batteries, pressurized aerosol cans) are fed into compactors.",
      sensors: [
        "Inductive Metal Proximity Detector Array",
        "Capacitive Moisture Content Analyzer",
        "Edge Vision Camera Running Lightweight Material Inference",
        "Ultrasonic Compartment Level Sensors (Dry, Wet, Toxic)",
        "Hydraulic Ram Multi-Point Safety Light Barrier"
      ],
      actuators: [
        "Pneumatic Three-Way Diverter Chute Flaps",
        "Heavy-Duty Hydraulic Compaction Ram Motor Relay",
        "Electromagnetic Hopper Access Lockout Mechanism",
        "High-Frequency Hopper Vibration De-clogger",
        "Municipal Collection LoRa Telemetry Transmitter"
      ],
      stateMachineStates: [
        "IDLE_WAITING_DEPOSIT",
        "ITEM_ANALYSIS_AND_INFERENCE",
        "CHUTE_ALIGNMENT_AND_ROUTING",
        "FILL_CAPACITY_ASSESSMENT",
        "HYDRAULIC_COMPACTION_CYCLE",
        "FOREIGN_HAZARD_EJECTION",
        "BIN_FULL_SEALED"
      ],
      crashChallenges: [
        "Combustible lithium battery pack tossed into chute triggering sudden temperature & inductive spike.",
        "Human worker attempts to clear jammed cardboard from compactor hopper while light barrier flickers.",
        "Wet waste compartment reaches 100% capacity while diverter flap jams at 45-degree angle."
      ]
    },
    {
      id: "sim-7",
      number: 7,
      title: "Smart Hospital Patient Monitoring & Emergency Response System",
      domain: "Clinical Healthcare & Intensive Care Safety",
      context:
        "In critical care wards, alarm fatigue causes fatal response delays when false sensor alerts are indistinguishable from genuine physiological cardiac/respiratory arrests.",
      sensors: [
        "Multi-Wavelength Continuous SpO2 Optical Plethysmograph",
        "3-Lead Diagnostic ECG Rhythm & Impedance Sensor",
        "Capnographic End-Tidal CO2 Respiration Transducer",
        "Pneumatic Non-Invasive Blood Pressure (NIBP) Cuff",
        "Bed-Occupancy Piezoelectric Mat & Nurse Call Cord"
      ],
      actuators: [
        "Tiered Multitone Alert Sounder (Tier 1 Advisory / Tier 2 Serious / Tier 3 Code Blue)",
        "Central Nurse Station Real-Time Telemetry Dashboard Sync",
        "Digital Smart Infusion Pump Rate Throttle / Pause Command",
        "Overhead Patient Room Zonal Strobe Lamp"
      ],
      stateMachineStates: [
        "PHYSIOLOGICAL_BASELINE_STABLE",
        "ARTIFACT_FILTERING_ANALYSIS",
        "HEMODYNAMIC_DEVIATION_ADVISORY",
        "CODE_BLUE_CRITICAL_ARREST",
        "SENSOR_LEAD_DISCONNECT_FAULT"
      ],
      crashChallenges: [
        "Pulse oximeter sensor cable disconnects: system must distinguish between artifact drop vs actual flatline.",
        "Patient experiences sudden arrhythmia while automated intravenous drug pump is mid-infusion.",
        "Hospital network switches crash: system must guarantee local audio-visual alert continuity with zero lag."
      ]
    },
    {
      id: "sim-8",
      number: 8,
      title: "Smart Industrial Machine Protection & Fault Recovery System",
      domain: "High-Speed Manufacturing & Mechatronic Safety",
      context:
        "High-torque industrial computer numerical control (CNC) mills and robotic arms can destroy workpieces and maim operators if spindle bearing failure or perimeter breaches occur.",
      sensors: [
        "Tri-Axial High-Bandwidth Piezoelectric Vibration Accelerometers",
        "Spindle Ceramic Bearing Type-K Thermocouple Probes",
        "Dual-Channel Guard Perimeter Laser Safety Scanner",
        "Hardwired Category-4 Emergency Stop (E-Stop) Pushbuttons",
        "Hydraulic Workpiece Clamp Pressure Transducers"
      ],
      actuators: [
        "Dynamic Regenerative Inverter Spindle Brake Controller",
        "Hydraulic Fast-Dump Fluid Bleed Safety Valve",
        "Heavy-Duty Triple-Pole Main Contactor Shunt Trip",
        "Pneumatic Machine Tool Retract Cylinder",
        "Tower Light Tri-Color Status Indicator Beacon"
      ],
      stateMachineStates: [
        "SYSTEM_DE-ENERGIZED_SAFE",
        "PERIMETER_ARMED_READY",
        "SPINDLE_HIGH_RPM_ENGAGED",
        "BEARING_VIBRATION_WARNING_THROTTLE",
        "CONTROLLED_DECELERATION_INTERRUPT",
        "CAT_4_HARDWARE_ESTOP_TRIPPED"
      ],
      crashChallenges: [
        "Technician reaches into machine envelope while spindle is spinning at 15,000 RPM.",
        "Hydraulic pressure to workpiece clamp suddenly drops 60% during a heavy milling pass.",
        "Primary spindle brake controller fails open-circuit when hardware E-Stop is triggered."
      ]
    }
  ],
  awards: [
    "Best System Architecture (Round 1)",
    "Best Simulation Build (Round 2)",
    "Most Resilient System (Round 3 Crash Tests)",
    "Overall Winner & Runner-up"
  ]
};

// -----------------------------------------------------------------------------
// 5. MASTER TWO-DAY FESTIVAL SCHEDULE
// -----------------------------------------------------------------------------
export const masterSchedule = {
  day1: {
    date: "18 December 2026",
    dayLabel: "Day 1",
    theme: "Foundation, Architecture & Collaborative Exchange",
    events: [
      {
        time: "09:00 AM",
        duration: "30 mins",
        title: "Registration & Kit Distribution",
        venue: "HITAM Central Foyer & Soundstage Entrance",
        category: "General",
        description:
          "Team registration, badge stamping, collection of physical Craft Boxes, Research Passports, and diorama passkeys."
      },
      {
        time: "09:30 AM",
        duration: "60 mins",
        title: "Opening Ceremony & Soundstage Inauguration",
        venue: "Main Auditorium & Overhead Lamp Stage",
        category: "General",
        description:
          "Welcome address by IUCEE-EWB leaders, ceremonial lighting of the Overhead Lamp, keynote on UN SDGs, and unveiling of event themes."
      },
      {
        time: "10:30 AM",
        duration: "45 mins",
        title: "Track Briefings & Rulebook Clarifications",
        venue: "Respective Track Soundstages",
        category: "Briefing",
        description:
          "Detailed walkthrough of the non-elimination structure, board rules for Monopoly, debate protocols for Final Word, and simulator sandboxes for SimCrash."
      },
      {
        time: "11:15 AM",
        duration: "105 mins",
        title: "Round 1 — Parallel Flagship Commencements",
        venue: "Parallel Track Arenas",
        category: "Competition",
        parallelTracks: {
          innovationMonopoly: "Pre-Board (Research & Discover) + Round 1 (Acquire & Strategise): Research Passport preparation and initial board navigation.",
          finalWord: "Round 1 — Your Take: 4–5 minute prepared speeches on assigned socio-technological themes.",
          simCrash: "Round 1 — System Architecture & Design: Domain selection, I/O mapping, and state-machine diagram drafting."
        },
        description:
          "High-energy opening rounds across all three tracks in parallel. Non-elimination ensures every team participates fully."
      },
      {
        time: "01:00 PM",
        duration: "60 mins",
        title: "Networking Lunch & Refreshments",
        venue: "HITAM Organic Dining Greens",
        category: "Break",
        description:
          "Eco-friendly dining experience, peer interaction, and casual exchanges between cross-disciplinary teams."
      },
      {
        time: "02:00 PM",
        duration: "210 mins",
        title: "Round 2 — Connect, Debate & Build",
        venue: "Parallel Track Arenas",
        category: "Competition",
        parallelTracks: {
          innovationMonopoly: "Round 2 — Connect & Collaborate: Cross-team resource exchanges, joint problem solving on board junctions, and mentor clinics.",
          finalWord: "Round 2 — The Other Side: High-voltage solo debates, cross-examination, and rebuttals on controversial motions.",
          simCrash: "Round 2 — Logic Build & Simulation Setup: Coding decision logic, state machines, and testing baseline nominal workflows."
        },
        description:
          "Intensive afternoon session focusing on external collaboration, sharp argumentation, and working simulation setups."
      },
      {
        time: "05:30 PM",
        duration: "45 mins",
        title: "Day 1 Debrief & Checkpoint Review",
        venue: "Main Soundstage",
        category: "Review",
        description:
          "Day 1 score checkpoints announced, overnight prototype storage unlocked, and mentor evening feedback."
      }
    ]
  },
  day2: {
    date: "19 December 2026",
    dayLabel: "Day 2",
    theme: "Stress-Testing, Synthesis & Grand Valedictory",
    events: [
      {
        time: "09:00 AM",
        duration: "210 mins",
        title: "Round 3 — The Final Arc (Parallel Spotlight)",
        venue: "Parallel Track Arenas",
        category: "Competition",
        parallelTracks: {
          innovationMonopoly: "Round 3 — Build & Innovate: Rapid physical prototyping, surprise constraint adaptation, and final panel pitch.",
          finalWord: "Round 3 — The Unwritten: Improvised situation handling without notes or slides, tested on raw rhetoric.",
          simCrash: "Round 3 — Live Stress-Testing: Real-time injection of multi-sensor disasters, power outages, and edge-case crash scenarios."
        },
        description:
          "The crowning challenge of INNOFIESTA 2026. Teams prove their resilience, eloquence, and systems engineering under rigorous jury scrutiny."
      },
      {
        time: "12:30 PM",
        duration: "60 mins",
        title: "Networking Lunch & Jury Deliberation",
        venue: "HITAM Organic Dining Greens",
        category: "Break",
        description:
          "Final score tabulation across the 100-point rubrics while participants relax and share learnings."
      },
      {
        time: "01:30 PM",
        duration: "90 mins",
        title: "Interactive Maker Activity & EWB Showcase",
        venue: "Innovation Amphitheater",
        category: "Activity",
        description:
          "Hands-on community design showcase, stop-motion animation booth, and interactive student chapter networking circle."
      },
      {
        time: "03:00 PM",
        duration: "90 mins",
        title: "Grand Award Ceremony & Valedictory",
        venue: "Main Auditorium",
        category: "Ceremony",
        description:
          "Presentation of category track awards, Best Collaborator, Most Resilient System, and announcement of the Grand Champions."
      },
      {
        time: "04:30 PM – 06:30 PM",
        duration: "120 mins",
        title: "Culturals & Festival Celebration",
        venue: "HITAM Open Air Theatre",
        category: "Celebration",
        description:
          "Acoustic music, theatrical stop-motion performances, open-mic celebrations, and official festival closing."
      }
    ]
  }
};

// -----------------------------------------------------------------------------
// 6. CONSOLIDATED TRACK SUMMARIES (FOR BENTO & UI COMPONENTS)
// -----------------------------------------------------------------------------
export const allFlagshipTracks = [
  {
    id: innovationMonopolyData.id,
    title: innovationMonopolyData.name,
    tagline: innovationMonopolyData.tagline,
    shortDesc:
      "A Monopoly-style board game turning UN SDG real-world problems into practical solutions via resource acquisition, cross-team collaboration, and rapid prototyping.",
    category: "Innovation & SDGs",
    isFlagship: true,
    badge: "IUCEE-EWB Flagship",
    color: "#EA580C",
    colSpan: "md:col-span-2 md:row-span-2",
    roundsCount: 3,
    teamSize: "4–5 Makers",
    awardsPool: "Winner, Runner-up & Best Collaborator",
    formatSummary: innovationMonopolyData.format,
    policy: "Non-Elimination (All teams in all rounds)",
    details: innovationMonopolyData
  },
  {
    id: finalWordData.id,
    title: finalWordData.name,
    tagline: finalWordData.tagline,
    shortDesc:
      "A three-round solo communication journey advancing from prepared speeches, to high-voltage live cross-examinations, to purely improvised narrative crises.",
    category: "Communication Arena",
    isFlagship: false,
    badge: "Solo Rhetoric",
    color: "#D97706",
    colSpan: "md:col-span-1 md:row-span-2",
    roundsCount: 3,
    teamSize: "Solo / Individual",
    awardsPool: "Best Speaker, Best Debater, Most Creative & Overall",
    formatSummary: finalWordData.format,
    policy: "Non-Elimination (All speakers in all rounds)",
    details: finalWordData
  },
  {
    id: simCrashData.id,
    title: simCrashData.name,
    tagline: simCrashData.tagline,
    shortDesc:
      "Design, simulate, and stress-test automated safety logic and state machines for mission-critical systems under dynamic live crash scenarios.",
    category: "Systems & Safety",
    isFlagship: false,
    badge: "Automated Hackathon",
    color: "#48A842",
    colSpan: "md:col-span-3 md:row-span-1",
    roundsCount: 3,
    teamSize: "3–5 Engineers",
    awardsPool: "Architecture, Build, Most Resilient & Overall",
    formatSummary: simCrashData.format,
    policy: "Non-Elimination (All teams in all rounds)",
    details: simCrashData
  }
];

export default {
  festMeta,
  innovationMonopolyData,
  finalWordData,
  simCrashData,
  masterSchedule,
  allFlagshipTracks
};

