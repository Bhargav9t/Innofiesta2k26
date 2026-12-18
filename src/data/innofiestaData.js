/**
 * INNOFIESTA 2026 (INNOFESTA 2026) Official Dataset
 * 
 * Sourced strictly from the official Participant Brochure:
 * "INNOFESTA 2026 PARTICIPANT BROCHURE"
 * 
 * Host: IUCEE-EWB HITAM Student Chapter
 * Location: Hyderabad Institute of Technology & Management (HITAM), Hyderabad
 * Tagline: "Where Ideas Get Real."
 * Mantra: "CONVERSE. CONCEPTUALISE. CREATE."
 * Core Policy: 100% Non-elimination across all three flagship tracks.
 */

// -----------------------------------------------------------------------------
// 1. FESTIVAL METADATA & ORGANIZING COMMITTEE
// -----------------------------------------------------------------------------
export const festMeta = {
  title: "INNOFIESTA 2026",
  brochureTitle: "INNOFESTA 2026 PARTICIPANT BROCHURE",
  shortTitle: "Innofiesta '26",
  tagline: "Where Ideas Get Real.",
  mantra: "CONVERSE. CONCEPTUALISE. CREATE.",
  subTagline: "National-level student innovation event by IUCEE-EWB HITAM Student Chapter",
  dates: "POSTPONED • New Dates TBA",
  lastDateToRegister: "Extended — New Dates TBA",
  startDate: "2026-12-18T09:00:00+05:30",
  endDate: "2026-12-19T18:30:00+05:30",
  venue: {
    college: "Hyderabad Institute of Technology & Management (HITAM)",
    accreditation: "UGC Autonomous College | A+ Rating by NAAC | NBA Accredited Programs | Affiliated to JNTUH",
    campus: "HITAM Campus, Hyderabad",
    location: "Gowdavelly, Near Kompally, Medchal, Hyderabad - 501401. Telangana, India.",
    mapLink: "https://maps.google.com/?q=HITAM+Hyderabad",
    website: "www.hitam.org",
    chapterWebsite: "iucee.hitam.org",
  },
  welcomeText:
    "A national student innovation fest by IUCEE-EWB HITAM. Two days, three flagship tracks, zero eliminations — where ideas get real.",
  organizer: {
    name: "IUCEE-EWB HITAM Student Chapter",
    parentChapterUrl: "https://iucee.hitam.org",
    collegeUrl: "https://www.hitam.org",
    email: "iucee-ewb@hitam.org",
    contacts: [
      {
        role: "FACILITATOR",
        name: "Santosh Naik",
        designation: "Facilitator",
        phone: "+91 99802 99366",
        tel: "+919980299366",
      },
      {
        role: "PRESIDENT",
        name: "Ameena",
        designation: "President",
        phone: "+91 99668 64664",
        tel: "+919966864664",
      },
      {
        role: "VICE PRESIDENT",
        name: "Kanishka",
        designation: "Vice President",
        phone: "+91 94947 53922",
        tel: "+919494753922",
      },
      {
        role: "SECRETARY",
        name: "Alankrusha",
        designation: "Secretary",
        phone: "+91 90634 12373",
        tel: "+919063412373",
      },
      {
        role: "MARKETING LEAD",
        name: "Harshith Reddy",
        designation: "Marketing Lead",
        phone: "+91 86399 53462",
        tel: "+918639953462",
      },
      {
        role: "HOSPITALITY & EVENT LEAD",
        name: "Kristhapathi Kranthi Reddy",
        designation: "Hospitality Lead & Lead Event Coordinator (IUCEE)",
        phone: "+91 95025 54999",
        tel: "+919502554999",
      },
    ],
  },
  registrationFeesNote:
    "Fee information is subject to the official registration portal/organising committee.",
  registrationFees: [],
  policy: "All participants complete all rounds; there are no eliminations.",
  stats: {
    tracks: 3,
    roundsPerTrack: 3,
    totalPointsPerTrack: 100,
    eliminationRate: "0% (Non-Elimination)",
  },
};

// -----------------------------------------------------------------------------
// 2. EVENT 01: THE FINAL WORD
// -----------------------------------------------------------------------------
export const finalWordData = {
  id: "final-word",
  eventNumber: "EVENT 01",
  name: "The Final Word",
  tagline: "Speak. Persuade. Make your case.",
  category: "Individual Communication Challenge",
  venue: "G04",
  participation: "Individual",
  totalScore: 100,
  scoreLabel: "100 Points",
  badge: "G04 Solo Arena",
  color: "#F0FAF5",
  accentColor: "#009865",
  overview:
    "A three-round individual communication challenge that tests prepared elocution, solo debate and rebuttal, and improvised crisis response. All participants complete all three rounds; there are no eliminations.",
  policy: "All participants complete all three rounds; there are no eliminations.",
  rounds: [
    {
      roundNumber: 1,
      name: "YOUR TAKE",
      points: 30,
      format: "Prepared Elocution",
      keyRule: "No visual slides.",
      description:
        "Prepared elocution on an assigned topic. Tested on rhetorical clarity, eloquence and persuasive presence without digital presentation aids.",
    },
    {
      roundNumber: 2,
      name: "THE OTHER SIDE",
      points: 40,
      format: "Solo Debate and Rebuttal",
      duration: "5 minutes (2-min opening, 2-min judge cross-examination, 1-min summary)",
      keyRule: "FOR or AGAINST is assigned 15 minutes before the slot.",
      description:
        "Solo debate and rebuttal. Defend an assigned stance under high-pressure judge cross-examination and deliver a concise closing summary.",
    },
    {
      roundNumber: 3,
      name: "THE UNWRITTEN",
      points: 30,
      format: "Improvised Crisis Response",
      duration: "5 minutes preparation + 5 minutes delivery",
      keyRule: "No internet, PowerPoint or written scripts.",
      description:
        "Improvised crisis response to an unannounced emergency scenario. Evaluated on presence of mind, rapid critical thinking, and spontaneous narrative delivery.",
    },
  ],
  awards: [
    "Overall Champion & Runner-up",
    "Best Speaker (Round 1)",
    "Best Debater (Round 2)",
    "Most Creative Crisis Response (Round 3)",
  ],
  // Legacy compatibility helpers
  sampleDebateMotions: [],
  judgingCriteria: { round1: [], round2: [], round3: [] },
};

// -----------------------------------------------------------------------------
// 3. EVENT 02: ROLEX
// -----------------------------------------------------------------------------
export const rolexData = {
  id: "rolex",
  legacyId: "innoquest",
  eventNumber: "EVENT 02",
  name: "Rolex",
  fullName: "ROLEX - Roll. Learn. Explore.",
  formerName: "Innovation Monopoly",
  tagline: "ROLL. LEARN. EXPLORE.",
  category: "Team-Based Innovation Challenge",
  focus: "SDG-based problem solving",
  venue: "AB Ground",
  participation: "Team",
  teamSize: "Teams of 3–4 members",
  totalScore: 100,
  scoreLabel: "100 Points",
  badge: "AB Ground Arena",
  color: "#F0FAF5",
  accentColor: "#009865",
  overview:
    "A team-based innovation challenge where participants solve real-world, SDG-based problems through creativity, collaboration and quick thinking.",
  policy: "100% Non-elimination. All teams compete across Round 1, Round 2, and Round 3.",
  rounds: [
    {
      roundNumber: 1,
      name: "SDG DISCOVERY",
      points: 20,
      format: "Problem Formulation & Stakeholder Mapping",
      description:
        "Receive an SDG-based problem, identify stakeholders and propose an initial solution.",
    },
    {
      roundNumber: 2,
      name: "CHAOS SPRINT",
      points: 40,
      format: "Constraint Adaptation & Rapid Iteration",
      description:
        "Adapt the solution to two changing constraints, collaborate and refine the approach.",
    },
    {
      roundNumber: 3,
      name: "FINAL SHOWCASE",
      points: 40,
      format: "Pitch & Jury Q&A",
      description:
        "Present the final solution through a pitch, followed by jury questions.",
    },
  ],
  awards: [
    "Overall Winner, First & Second Runners-up",
    "Best SDG Discovery & Research",
    "Best Constraint Adaptation",
    "Most Creative Final Pitch",
  ],
  // Legacy aliases for backward compatibility
  sdgProblemStatements: [],
  wheelOfChaosConstraints: [],
  judgingRubric: [],
  teamFormat: {
    teamSize: "Teams of 3–4 (Max 4)",
    policy: "100% Non-Elimination",
  },
  format: "SDG Discovery → Chaos Sprint → Final Showcase",
};

// Backwards-compatible aliases
export const innoQuestData = rolexData;
export const innovationMonopolyData = rolexData;

// -----------------------------------------------------------------------------
// 4. EVENT 03: SIM-CRASH
// -----------------------------------------------------------------------------
export const simCrashData = {
  id: "simcrash",
  eventNumber: "EVENT 03",
  name: "SIM-CRASH",
  tagline: "SIMULATE. ANALYZE. PREVENT IMPACT.",
  category: "Interdisciplinary Safety Engineering & Simulation",
  venue: "F09",
  participation: "Interdisciplinary team (3–4 members)",
  teamSize: "3–4 members per team",
  eligibleDisciplines: ["Mechanical", "EEE", "CSE", "ECE"],
  totalScore: 100,
  scoreLabel: "100 Points",
  hardwareRequirement: "Simulation-based challenge; physical hardware is not required.",
  badge: "F09 Simulation Bunker",
  color: "#F0FAF5",
  accentColor: "#009865",
  overview:
    "SIM-CRASH is an interdisciplinary safety engineering and simulation challenge. Teams design system architecture and state machine logic, configure simulation and control logic, then test system behaviour under crash and fault scenarios. Simulation-based challenge; physical hardware is not required.",
  policy: "100% Non-elimination. All teams participate across all 3 rounds.",
  rounds: [
    {
      roundNumber: 1,
      name: "SYSTEM ARCHITECTURE & STATE-MACHINE DESIGN",
      points: 25,
      format: "Architecture, Sensor Mapping & State Machine",
      description:
        "Design the system architecture, map sensors and define state machine logic across interdisciplinary domains.",
    },
    {
      roundNumber: 2,
      name: "SIMULATION & LOGIC INTEGRATION",
      points: 25,
      format: "Control Logic & Virtual Environment",
      description:
        "Integrate control logic and configure the simulation environment for reliable actuation.",
    },
    {
      roundNumber: 3,
      name: "LIVE STRESS-TESTING & CRASH SCENARIOS",
      points: 50,
      format: "Dynamic Crash Testing & Fail-Safe Recovery",
      description:
        "Test performance, fault detection, concurrent sensor failures and fail-safe recovery under simulated crash scenarios.",
    },
  ],
  awards: [
    "Overall Winner, First & Second Runners-up",
    "Best System Architecture & Logic Design",
    "Best Simulation & Logic Integration",
    "Most Resilient Fail-Safe System",
  ],
  // Legacy aliases
  problemStatements: [],
  teamFormat: {
    teamSize: "Teams of 3–4 (Interdisciplinary)",
    policy: "100% Non-Elimination",
  },
  format: "Architecture → Simulation Integration → Crash Stress-Testing",
};

// -----------------------------------------------------------------------------
// 5. MASTER TWO-DAY FESTIVAL SCHEDULE (OFFICIAL BROCHURE)
// -----------------------------------------------------------------------------
export const masterSchedule = {
  day1: {
    date: "Day 01 (Date TBA — Postponed)",
    dayLabel: "Day 1",
    theme: "Inauguration, Track Briefings & Commencements",
    events: [
      {
        time: "09:00 – 09:30",
        title: "Reporting",
        venue: "HITAM Campus",
        category: "General",
        description: "Participant reporting and registration verification.",
      },
      {
        time: "09:30 – 10:30",
        title: "Inauguration",
        venue: "Main Auditorium",
        category: "General",
        description: "Official opening ceremony, welcome addresses, and ceremonial commencement.",
      },
      {
        time: "10:30 – 11:15",
        title: "Track Briefings",
        venue: "Assigned Venues (G04, AB Ground, F09)",
        category: "Briefing",
        description: "Detailed track briefings, arena walk-through, and round instructions.",
      },
      {
        time: "11:15 – 13:00",
        title: "Round 1",
        venue: "Parallel Arenas",
        category: "Competition",
        description:
          "Parallel Round 1 commencement across all tracks: The Final Word (Your Take in G04), Rolex (SDG Discovery at AB Ground), and SIM-CRASH (Architecture Design in F09).",
      },
      {
        time: "13:00 – 14:00",
        title: "Lunch",
        venue: "Dining Greens",
        category: "Break",
        description: "Common lunch break for all participants.",
      },
      {
        time: "14:00 – 16:00",
        title: "Round 2",
        venue: "Parallel Arenas",
        category: "Competition",
        description:
          "Parallel Round 2 execution: The Final Word (The Other Side debate in G04), Rolex (Chaos Sprint at AB Ground), and SIM-CRASH (Simulation Integration in F09).",
      },
      {
        time: "16:00 – 16:30",
        title: "Refreshments",
        venue: "Campus Grounds",
        category: "Break",
        description: "Evening refreshments and Day 1 wrap-up.",
      },
    ],
  },
  day2: {
    date: "Day 02 (Date TBA — Postponed)",
    dayLabel: "Day 2",
    theme: "Final Rounds, Showcase, Awards & Culturals",
    events: [
      {
        time: "09:00 – 12:30",
        title: "Round 3",
        venue: "Parallel Arenas",
        category: "Competition",
        description:
          "The climactic Round 3: The Final Word (The Unwritten in G04), Rolex (Final Showcase at AB Ground), and SIM-CRASH (Live Stress-Testing & Crash Scenarios in F09).",
      },
      {
        time: "12:30 – 13:30",
        title: "Lunch",
        venue: "Dining Greens",
        category: "Break",
        description: "Common lunch break while scores are compiled.",
      },
      {
        time: "13:30 – 15:00",
        title: "Activity / Showcase",
        venue: "Campus Amphitheatre",
        category: "Showcase",
        description: "Interactive showcases, presentations, and student networking.",
      },
      {
        time: "15:00 – 16:30",
        title: "Awards",
        venue: "Main Auditorium",
        category: "Ceremony",
        description: "Grand valedictory and announcement of podium winners across all events.",
      },
      {
        time: "16:30 – 18:30",
        title: "Culturals & Closing",
        venue: "HITAM Open Air Theatre",
        category: "Celebration",
        description: "Flagship cultural performances and official festival closing ceremony.",
      },
    ],
  },
};

// -----------------------------------------------------------------------------
// 6. CONSOLIDATED TRACK SUMMARIES
// -----------------------------------------------------------------------------
export const allFlagshipTracks = [
  {
    id: finalWordData.id,
    eventNumber: finalWordData.eventNumber,
    title: finalWordData.name,
    tagline: finalWordData.tagline,
    shortDesc: finalWordData.overview,
    category: finalWordData.category,
    venue: finalWordData.venue,
    participation: finalWordData.participation,
    totalScore: finalWordData.totalScore,
    badge: finalWordData.badge,
    roundsCount: 3,
    rounds: finalWordData.rounds,
    policy: "100% Non-Elimination",
  },
  {
    id: rolexData.id,
    eventNumber: rolexData.eventNumber,
    title: rolexData.name,
    tagline: rolexData.tagline,
    shortDesc: rolexData.overview,
    category: rolexData.category,
    venue: rolexData.venue,
    participation: rolexData.participation,
    focus: rolexData.focus,
    totalScore: rolexData.totalScore,
    badge: rolexData.badge,
    roundsCount: 3,
    rounds: rolexData.rounds,
    policy: "100% Non-Elimination",
  },
  {
    id: simCrashData.id,
    eventNumber: simCrashData.eventNumber,
    title: simCrashData.name,
    tagline: simCrashData.tagline,
    shortDesc: simCrashData.overview,
    category: simCrashData.category,
    venue: simCrashData.venue,
    participation: simCrashData.participation,
    eligibleDisciplines: simCrashData.eligibleDisciplines,
    totalScore: simCrashData.totalScore,
    hardwareRequirement: simCrashData.hardwareRequirement,
    badge: simCrashData.badge,
    roundsCount: 3,
    rounds: simCrashData.rounds,
    policy: "100% Non-Elimination",
  },
];

export default {
  festMeta,
  finalWordData,
  rolexData,
  simCrashData,
  masterSchedule,
  allFlagshipTracks,
};
