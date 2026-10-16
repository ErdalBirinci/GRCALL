/**
 * NEXUS: Principled Performance
 * Core Data Structures & Game Foundation
 */

// 1. GameState
const GameState = {
  currentMonth: 1, // 1-12
  totalBudget: 1000000,
  companyReputation: 100, // 0-100 scale
  overallRiskExposure: 50, // 0-100 scale, lower is better
  actionPoints: 3,
  beginnerMode: false,
  heatmapMode: false,
  difficulty: "Normal",
  riskHistory: [50],

  advanceMonth() {
    if (this.currentMonth < 12) {
      this.currentMonth++;
      console.log(`Advancing to Month ${this.currentMonth}`);
      // TODO: Process month-end (resource regen, random events, risk scaling)
      this.updateHUD();
    } else {
      this.triggerEndGame();
    }
  },

  triggerEndGame() {
    console.log("Game Over. Calculating final Principled Performance score...");
    // TODO: Transition to End Game screen
  },

  updateHUD() {
    // Safe HUD update function for comic book theme
    const monthEl = document.getElementById("stat-month");
    const apEl = document.getElementById("stat-ap");
    const budgetEl = document.getElementById("stat-budget");
    const repEl = document.getElementById("stat-reputation");
    const riskEl = document.getElementById("stat-risk");

    if (monthEl)
      monthEl.innerHTML = `<span class="block text-[10px] font-heading uppercase text-black tracking-wider">TIMELINE</span><span class="text-lg font-heading text-black font-extrabold">M${String(this.currentMonth).padStart(2, "0")} <span class="text-slate-500 text-sm">/ 12</span></span>`;
    if (apEl)
      apEl.innerHTML = `<span class="block text-[10px] font-heading uppercase text-black tracking-wider">ACTION PTS</span><span class="text-lg font-heading text-[#FF2E63] font-extrabold">${this.actionPoints} <span class="text-slate-500 text-sm">/ 3</span></span>`;
    if (budgetEl)
      budgetEl.innerHTML = `<span class="block text-[10px] font-heading uppercase text-black tracking-wider">BUDGET</span><span class="text-lg font-heading text-emerald-700 font-extrabold">$${(this.totalBudget / 1000).toLocaleString()}k</span>`;
    if (repEl)
      repEl.innerHTML = `<span class="block text-[10px] font-heading uppercase text-black tracking-wider">REPUTATION</span><span class="text-lg font-heading text-cyan-700 font-extrabold">${Math.max(0, Math.floor(this.companyReputation))}%</span>`;

    const riskColor =
      this.overallRiskExposure > 40 ? "text-[#FF2E63]" : "text-amber-600";
    const riskLabel = this.overallRiskExposure > 40 ? "HIGH!" : "MED";
    if (riskEl)
      riskEl.innerHTML = `<span class="block text-[10px] font-heading uppercase text-black tracking-wider">RISK EXPOSURE</span><span class="text-lg font-heading ${riskColor} font-extrabold">${riskLabel}</span>`;

    const riskBg = document.getElementById("risk-background");
    if (riskBg) {
      const opacity = Math.min(1, this.overallRiskExposure / 100);
      riskBg.style.opacity = opacity;
    }
  },
};

// 2. Departments
const Departments = [
  {
    id: "IT",
    name: "Information Technology",
    siloLevel: 100, // Starts at 100%, needs to be reduced to 0%
    budget: 200000,
    activeRisks: [],
  },
  {
    id: "FIN",
    name: "Finance",
    siloLevel: 100,
    budget: 300000,
    activeRisks: [],
  },
  {
    id: "HR",
    name: "Human Resources",
    siloLevel: 100,
    budget: 150000,
    activeRisks: [],
  },
  {
    id: "LEG",
    name: "Legal",
    siloLevel: 100,
    budget: 150000,
    activeRisks: [],
  },
  {
    id: "OPS",
    name: "Operations",
    siloLevel: 100,
    budget: 200000,
    activeRisks: [],
  },
];

// 3. Card Model
class Card {
  /**
   * @param {string} id - Unique identifier (e.g., LRN-01)
   * @param {string} name - Card name
   * @param {string} component - OCEG Component: "Learn", "Align", "Perform", or "Review"
   * @param {string} type - "Action", "Policy", "Audit", or "Incident"
   * @param {number} costToPlay - Budget required to play
   * @param {function} effect - Function that modifies GameState or Departments
   * @param {string} flavorText - Thematic description
   */
  constructor(
    id,
    name,
    component,
    type,
    costToPlay,
    effect,
    flavorText,
    rarity = null,
  ) {
    this.id = id;
    this.name = name;
    this.component = component;
    this.type = type;
    this.costToPlay = costToPlay;
    this.effect = effect;
    this.flavorText = flavorText;
    this.apCost = component === "Review" ? 2 : 1;

    // Auto-assign rarity based on power level / cost
    if (rarity) {
      this.rarity = rarity;
    } else if (this.costToPlay >= 50000 || this.id.startsWith("FCS")) {
      this.rarity = "Rare";
    } else if (this.costToPlay >= 30000) {
      this.rarity = "Uncommon";
    } else {
      this.rarity = "Common";
    }
  }

  play(targetDepartment = null) {
    if (GameState.totalBudget >= this.costToPlay) {
      GameState.totalBudget -= this.costToPlay;

      // Execute the card's specific effect
      this.effect(GameState, Departments, targetDepartment);

      console.log(
        `Played ${this.name} [${this.component}]. Cost: $${this.costToPlay}`,
      );
      GameState.updateHUD();
      return true;
    } else {
      console.warn(
        `Insufficient budget to play ${this.name}. Required: $${this.costToPlay}`,
      );
      return false;
    }
  }
}

// 4. Card Deck (Player Cards)
const cardDeck = [
  // --- LEARN (Context & Culture) ---
  new Card(
    "LRN-01",
    "Stakeholder Analysis",
    "Learn",
    "Action",
    25000,
    (state, depts) => {
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 5)));
      state.companyReputation = Math.min(100, state.companyReputation + 2);
    },
    "Understanding who cares about what is the first step to principled performance.",
  ),
  new Card(
    "LRN-02",
    "Culture Survey",
    "Learn",
    "Action",
    15000,
    (state, depts) => {
      depts.find((d) => d.id === "HR").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "HR").siloLevel - 10,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 2);
    },
    "Listen to the whispers before they become screams.",
  ),
  new Card(
    "LRN-03",
    "Regulatory Horizon Scanning",
    "Learn",
    "Action",
    30000,
    (state, depts) => {
      depts.find((d) => d.id === "LEG").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "LEG").siloLevel - 15,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 8);
    },
    "Anticipate the rules of tomorrow, today.",
  ),
  new Card(
    "LRN-04",
    "External Threat Intelligence",
    "Learn",
    "Action",
    35000,
    (state, depts) => {
      depts.find((d) => d.id === "IT").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "IT").siloLevel - 15,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 10);
    },
    "Know your enemy, know their methods.",
  ),
  new Card(
    "LRN-05",
    "Process Mapping Workshop",
    "Learn",
    "Action",
    40000,
    (state, depts) => {
      depts.find((d) => d.id === "OPS").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "OPS").siloLevel - 15,
      );
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 2)));
    },
    "You cannot optimize what you cannot see.",
  ),
  new Card(
    "LRN-06",
    "Financial Risk Modeling",
    "Learn",
    "Action",
    45000,
    (state, depts) => {
      depts.find((d) => d.id === "FIN").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "FIN").siloLevel - 15,
      );
      state.totalBudget += 20000; // Identify hidden savings
    },
    "Numbers tell a story if you know how to read them.",
  ),
  new Card(
    "LRN-07",
    "Ethics Hotline Setup",
    "Learn",
    "Action",
    20000,
    (state, depts) => {
      state.companyReputation = Math.min(100, state.companyReputation + 5);
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 5);
    },
    "Give a voice to the concerned.",
  ),
  new Card(
    "LRN-08",
    "Competitor Benchmarking",
    "Learn",
    "Action",
    25000,
    (state, depts) => {
      state.companyReputation = Math.min(100, state.companyReputation + 3);
      depts.find((d) => d.id === "OPS").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "OPS").siloLevel - 5,
      );
    },
    "Look outward to improve inward.",
  ),
  new Card(
    "LRN-09",
    "Data Privacy Impact Assessment",
    "Learn",
    "Action",
    30000,
    (state, depts) => {
      depts.find((d) => d.id === "IT").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "IT").siloLevel - 5,
      );
      depts.find((d) => d.id === "LEG").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "LEG").siloLevel - 5,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 6);
    },
    "Protecting data is protecting trust.",
  ),
  new Card(
    "LRN-10",
    "Board Risk Appetite Review",
    "Learn",
    "Action",
    50000,
    (state, depts) => {
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 10)));
      state.companyReputation = Math.min(100, state.companyReputation + 10);
    },
    "Tone at the top defines the rhythm at the bottom.",
  ),

  // --- ALIGN (Risk & Objectives) ---
  new Card(
    "ALG-01",
    "Unified Risk Register",
    "Align",
    "Policy",
    60000,
    (state, depts) => {
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 15)));
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 10);
    },
    "A single source of truth for all threats.",
  ),
  new Card(
    "ALG-02",
    "Code of Conduct Update",
    "Align",
    "Policy",
    40000,
    (state, depts) => {
      depts.find((d) => d.id === "HR").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "HR").siloLevel - 10,
      );
      state.companyReputation = Math.min(100, state.companyReputation + 8);
    },
    "Written rules for unwritten expectations.",
  ),
  new Card(
    "ALG-03",
    "Cross-Functional Steering Committee",
    "Align",
    "Policy",
    55000,
    (state, depts) => {
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 10)));
      state.companyReputation = Math.min(100, state.companyReputation + 5);
    },
    "Bring leaders to the same table to align objectives.",
  ),
  new Card(
    "ALG-04",
    "IT-Business Alignment Strategy",
    "Align",
    "Policy",
    50000,
    (state, depts) => {
      depts.find((d) => d.id === "IT").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "IT").siloLevel - 20,
      );
      depts.find((d) => d.id === "OPS").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "OPS").siloLevel - 10,
      );
    },
    "Technology should serve the business, not dictate to it.",
  ),
  new Card(
    "ALG-05",
    "Compliance Training Program",
    "Align",
    "Policy",
    45000,
    (state, depts) => {
      depts.find((d) => d.id === "LEG").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "LEG").siloLevel - 10,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 8);
    },
    "Knowledge is the first line of defense.",
  ),
  new Card(
    "ALG-06",
    "KPI & KRI Integration",
    "Align",
    "Policy",
    65000,
    (state, depts) => {
      depts.find((d) => d.id === "FIN").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "FIN").siloLevel - 15,
      );
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 5)));
    },
    "Measure what matters, monitor what threatens.",
  ),
  new Card(
    "ALG-07",
    "Third-Party Risk Management Framework",
    "Align",
    "Policy",
    55000,
    (state, depts) => {
      depts.find((d) => d.id === "LEG").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "LEG").siloLevel - 15,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 12);
    },
    "Their weakness is your weakness.",
  ),
  new Card(
    "ALG-08",
    "Enterprise Architecture Review",
    "Align",
    "Policy",
    40000,
    (state, depts) => {
      depts.find((d) => d.id === "IT").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "IT").siloLevel - 15,
      );
    },
    "A solid blueprint prevents future collapse.",
  ),
  new Card(
    "ALG-09",
    "Performance Incentive Realignment",
    "Align",
    "Policy",
    70000,
    (state, depts) => {
      depts.find((d) => d.id === "HR").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "HR").siloLevel - 20,
      );
      state.companyReputation = Math.min(100, state.companyReputation + 5);
    },
    "Reward the behaviors you want to see.",
  ),
  new Card(
    "ALG-10",
    "Crisis Management Plan Update",
    "Align",
    "Policy",
    50000,
    (state, depts) => {
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 8)));
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 15);
    },
    "Hope for the best, prepare for the worst.",
  ),

  // --- PERFORM (Controls & Actions) ---
  new Card(
    "PRF-01",
    "Automated Access Review",
    "Perform",
    "Control",
    30000,
    (state, depts) => {
      depts.find((d) => d.id === "IT").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "IT").siloLevel - 10,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 15);
    },
    "Trust, but automatically verify.",
  ),
  new Card(
    "PRF-02",
    "Vendor Screening",
    "Perform",
    "Control",
    35000,
    (state, depts) => {
      depts.find((d) => d.id === "LEG").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "LEG").siloLevel - 10,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 10);
    },
    "Keep the bad actors at the gates.",
  ),
  new Card(
    "PRF-03",
    "Expense Report Auditing",
    "Perform",
    "Control",
    25000,
    (state, depts) => {
      depts.find((d) => d.id === "FIN").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "FIN").siloLevel - 10,
      );
      state.totalBudget += 15000; // Recovered funds
    },
    "Pennies make dollars; leaks sink ships.",
  ),
  new Card(
    "PRF-04",
    "Background Checks",
    "Perform",
    "Control",
    20000,
    (state, depts) => {
      depts.find((d) => d.id === "HR").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "HR").siloLevel - 10,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 5);
    },
    "Trust is earned, background is verified.",
  ),
  new Card(
    "PRF-05",
    "Supply Chain Redundancy",
    "Perform",
    "Control",
    60000,
    (state, depts) => {
      depts.find((d) => d.id === "OPS").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "OPS").siloLevel - 15,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 15);
    },
    "Two is one, and one is none.",
  ),
  new Card(
    "PRF-06",
    "Phishing Simulation Exercise",
    "Perform",
    "Control",
    15000,
    (state, depts) => {
      depts.find((d) => d.id === "IT").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "IT").siloLevel - 5,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 10);
    },
    "Test the human firewall.",
  ),
  new Card(
    "PRF-07",
    "Contract Lifecycle Management System",
    "Perform",
    "Control",
    50000,
    (state, depts) => {
      depts.find((d) => d.id === "LEG").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "LEG").siloLevel - 15,
      );
      state.totalBudget += 10000; // Efficiency gains
    },
    "Never miss a renewal or a penalty clause again.",
  ),
  new Card(
    "PRF-08",
    "Automated Reconciliation",
    "Perform",
    "Control",
    40000,
    (state, depts) => {
      depts.find((d) => d.id === "FIN").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "FIN").siloLevel - 15,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 5);
    },
    "Machines don't make transposition errors.",
  ),
  new Card(
    "PRF-09",
    "Physical Security Upgrades",
    "Perform",
    "Control",
    45000,
    (state, depts) => {
      depts.find((d) => d.id === "OPS").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "OPS").siloLevel - 5,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 10);
    },
    "Locks and cameras still matter.",
  ),
  new Card(
    "PRF-10",
    "Diversity & Inclusion Initiative",
    "Perform",
    "Control",
    30000,
    (state, depts) => {
      depts.find((d) => d.id === "HR").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "HR").siloLevel - 15,
      );
      state.companyReputation = Math.min(100, state.companyReputation + 10);
    },
    "Different perspectives foresee different risks.",
  ),

  // --- REVIEW (Audits & Improvement) ---
  new Card(
    "REV-01",
    "Internal Audit",
    "Review",
    "Audit",
    40000,
    (state, depts) => {
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 15);
      state.companyReputation = Math.min(100, state.companyReputation + 5);
    },
    "Integrity is verified, not just declared.",
  ),
  new Card(
    "REV-02",
    "Continuous Control Monitoring",
    "Review",
    "Audit",
    55000,
    (state, depts) => {
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 5)));
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 10);
    },
    "Always watching, always improving.",
  ),
  new Card(
    "REV-03",
    "Root Cause Analysis",
    "Review",
    "Audit",
    25000,
    (state, depts) => {
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 5)));
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 10);
    },
    "Don't just treat the symptom; cure the disease.",
  ),
  new Card(
    "REV-04",
    "External ISO 27001 Certification",
    "Review",
    "Audit",
    80000,
    (state, depts) => {
      depts.find((d) => d.id === "IT").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "IT").siloLevel - 10,
      );
      state.companyReputation = Math.min(100, state.companyReputation + 20);
    },
    "Prove your security to the world.",
  ),
  new Card(
    "REV-05",
    "Financial Statement Audit (Big 4)",
    "Review",
    "Audit",
    100000,
    (state, depts) => {
      depts.find((d) => d.id === "FIN").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "FIN").siloLevel - 10,
      );
      state.companyReputation = Math.min(100, state.companyReputation + 15);
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 5);
    },
    "The gold standard of financial assurance.",
  ),
  new Card(
    "REV-06",
    "Culture & Ethics Audit",
    "Review",
    "Audit",
    35000,
    (state, depts) => {
      depts.find((d) => d.id === "HR").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "HR").siloLevel - 10,
      );
      state.companyReputation = Math.min(100, state.companyReputation + 10);
    },
    "Are we walking the talk?",
  ),
  new Card(
    "REV-07",
    "Compliance Maturity Assessment",
    "Review",
    "Audit",
    40000,
    (state, depts) => {
      depts.find((d) => d.id === "LEG").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "LEG").siloLevel - 10,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 10);
    },
    "Measure where you are to know where to go.",
  ),
  new Card(
    "REV-08",
    "Operational Resilience Testing",
    "Review",
    "Audit",
    50000,
    (state, depts) => {
      depts.find((d) => d.id === "OPS").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "OPS").siloLevel - 10,
      );
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 15);
    },
    "Break it yourself before a disaster breaks it for you.",
  ),
  new Card(
    "REV-09",
    "Management Review Meeting",
    "Review",
    "Audit",
    20000,
    (state, depts) => {
      depts.forEach((d) => (d.siloLevel = Math.max(0, d.siloLevel - 10)));
    },
    "Force the leaders into the same room.",
  ),
  new Card(
    "REV-10",
    "Lessons Learned Repository Update",
    "Review",
    "Audit",
    15000,
    (state, depts) => {
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 5);
      state.companyReputation = Math.min(100, state.companyReputation + 5);
    },
    "Those who cannot remember the past are condemned to repeat it.",
  ),
];

// 5. Incident Deck (Negative Events)
const incidentDeck = [
  {
    id: "INC-01",
    name: "Ransomware Attack",
    targetDept: "IT",
    baseRisk: 15,
    baseCost: 50000,
    baseRepDamage: 10,
    description: "A severe ransomware infection locks down critical servers.",
  },
  {
    id: "INC-02",
    name: "Data Privacy Breach",
    targetDept: "IT",
    baseRisk: 20,
    baseCost: 80000,
    baseRepDamage: 15,
    description: "Customer data exposed due to an unpatched vulnerability.",
  },
  {
    id: "INC-03",
    name: "Compliance Fine",
    targetDept: "FIN",
    baseRisk: 10,
    baseCost: 120000,
    baseRepDamage: 5,
    description: "Regulatory body issues a fine for inaccurate reporting.",
  },
  {
    id: "INC-04",
    name: "Embezzlement Scandal",
    targetDept: "FIN",
    baseRisk: 5,
    baseCost: 200000,
    baseRepDamage: 20,
    description: "A mid-level manager siphoned funds through fake vendors.",
  },
  {
    id: "INC-05",
    name: "Toxic Workplace Lawsuit",
    targetDept: "HR",
    baseRisk: 15,
    baseCost: 75000,
    baseRepDamage: 15,
    description:
      "Multiple employees file a class-action lawsuit over harassment.",
  },
  {
    id: "INC-06",
    name: "Mass Resignation",
    targetDept: "HR",
    baseRisk: 20,
    baseCost: 60000,
    baseRepDamage: 5,
    description: "Key talent leaves abruptly due to poor culture.",
  },
  {
    id: "INC-07",
    name: "Intellectual Property Theft",
    targetDept: "LEG",
    baseRisk: 15,
    baseCost: 150000,
    baseRepDamage: 10,
    description: "A competitor launches a product using your stolen designs.",
  },
  {
    id: "INC-08",
    name: "Contract Dispute",
    targetDept: "LEG",
    baseRisk: 10,
    baseCost: 50000,
    baseRepDamage: 5,
    description: "A major vendor sues over a poorly drafted SLA.",
  },
  {
    id: "INC-09",
    name: "Supply Chain Disruption",
    targetDept: "OPS",
    baseRisk: 20,
    baseCost: 100000,
    baseRepDamage: 10,
    description: "A key supplier goes bankrupt, halting production.",
  },
  {
    id: "INC-10",
    name: "Workplace Safety Incident",
    targetDept: "OPS",
    baseRisk: 15,
    baseCost: 90000,
    baseRepDamage: 15,
    description:
      "An employee is severely injured due to ignored safety protocols.",
  },
  {
    id: "INC-11",
    name: "Cloud Outage",
    targetDept: "IT",
    baseRisk: 10,
    baseCost: 40000,
    baseRepDamage: 5,
    description: "Primary cloud provider goes down for 8 hours.",
  },
  {
    id: "INC-12",
    name: "Phishing Campaign Success",
    targetDept: "IT",
    baseRisk: 15,
    baseCost: 30000,
    baseRepDamage: 5,
    description: "Credentials compromised, leading to unauthorized access.",
  },
  {
    id: "INC-13",
    name: "Tax Audit Penalty",
    targetDept: "FIN",
    baseRisk: 5,
    baseCost: 80000,
    baseRepDamage: 5,
    description:
      "Aggressive accounting practices result in back taxes and penalties.",
  },
  {
    id: "INC-14",
    name: "Wire Fraud",
    targetDept: "FIN",
    baseRisk: 10,
    baseCost: 150000,
    baseRepDamage: 10,
    description:
      "Social engineering leads to a massive fraudulent wire transfer.",
  },
  {
    id: "INC-15",
    name: "Payroll Error",
    targetDept: "HR",
    baseRisk: 5,
    baseCost: 20000,
    baseRepDamage: 5,
    description: "System glitch delays employee paychecks, killing morale.",
  },
  {
    id: "INC-16",
    name: "Discriminatory Hiring Practice",
    targetDept: "HR",
    baseRisk: 15,
    baseCost: 50000,
    baseRepDamage: 15,
    description: "An audit reveals systemic bias in the recruitment algorithm.",
  },
  {
    id: "INC-17",
    name: "Regulatory Change Missed",
    targetDept: "LEG",
    baseRisk: 20,
    baseCost: 100000,
    baseRepDamage: 10,
    description: "Operating illegally due to missing a crucial new regulation.",
  },
  {
    id: "INC-18",
    name: "Expired Licenses",
    targetDept: "LEG",
    baseRisk: 10,
    baseCost: 30000,
    baseRepDamage: 5,
    description: "Core business software licenses lapse, halting operations.",
  },
  {
    id: "INC-19",
    name: "Quality Control Failure",
    targetDept: "OPS",
    baseRisk: 15,
    baseCost: 120000,
    baseRepDamage: 20,
    description: "A defective batch of products reaches consumers.",
  },
  {
    id: "INC-20",
    name: "Natural Disaster at Key Hub",
    targetDept: "OPS",
    baseRisk: 10,
    baseCost: 200000,
    baseRepDamage: 5,
    description: "A flood destroys inventory at a major distribution center.",
  },
];

const AchievementsData = [
  { id: "survivor", name: "Survivor", desc: "Win the simulation." },
  {
    id: "perfect_alignment",
    name: "Perfect Alignment",
    desc: "Win with 0% silo levels across all departments.",
  },
  {
    id: "risk_averse",
    name: "Risk Averse",
    desc: "Win with no active incidents on the board.",
  },
  {
    id: "budget_surplus",
    name: "Budget Surplus",
    desc: "Win with over $500k remaining budget.",
  },
  {
    id: "reputable",
    name: "Sterling Reputation",
    desc: "Win with 100% Company Reputation.",
  },
];

function loadAchievements() {
  try {
    const saved = localStorage.getItem("nexus_achievements");
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    return {};
  }
}

function saveAchievement(id) {
  const unlocked = loadAchievements();
  if (!unlocked[id]) {
    unlocked[id] = true;
    localStorage.setItem("nexus_achievements", JSON.stringify(unlocked));
    console.log(`Unlocked Achievement: ${id}`);
  }
}

function checkAchievements(win) {
  if (!win) return;

  saveAchievement("survivor");

  const maxSilo = Math.max(...Departments.map((d) => d.siloLevel));
  if (maxSilo <= 0) saveAchievement("perfect_alignment");

  const totalIncidents = Departments.reduce(
    (sum, d) => sum + d.activeRisks.length,
    0,
  );
  if (totalIncidents === 0) saveAchievement("risk_averse");

  if (GameState.totalBudget >= 500000) saveAchievement("budget_surplus");

  if (GameState.companyReputation >= 100) saveAchievement("reputable");
}

// Active Game State
let gameSeed = null;
function getRandom() {
  if (gameSeed !== null) {
    const a = 1664525;
    const c = 1013904223;
    const m = 4294967296; // 2^32
    gameSeed = (a * gameSeed + c) % m;
    return gameSeed / m;
  }
  return Math.random();
}

let playerHand = [];

function generateDeck() {
  let deck = [];
  cardDeck.forEach((card) => {
    if (card.rarity === "Common") {
      deck.push(card, { ...card }, { ...card }); // 3 copies
    } else if (card.rarity === "Uncommon") {
      deck.push(card, { ...card }); // 2 copies
    } else {
      deck.push(card); // 1 copy
    }
  });
  return deck.sort(() => 0.5 - getRandom());
}

let drawDeck = generateDeck();
let currentIncidentDeck = [...incidentDeck].sort(() => 0.5 - getRandom());
let discardPile = [];

function logAction(msg, type = "normal") {
  const logEl = document.getElementById("activity-log");
  if (!logEl) return;

  const p = document.createElement("p");
  if (type === "error") p.className = "text-red-600";
  else if (type === "success") p.className = "text-green-600";
  else if (type === "system") p.className = "text-teal-600 font-bold";
  else p.className = "text-slate-600";

  p.textContent = `[M${GameState.currentMonth}] ${msg}`;
  logEl.prepend(p);
}

const majorEvents = [
  {
    month: 3,
    name: "New EU Regulation Passes",
    description:
      "Strict data privacy laws enacted. Any department over 50% silo suffers 15% risk and $100k cost.",
    effect: (state, depts) => {
      let triggered = false;
      depts.forEach((d) => {
        if (d.siloLevel > 50) {
          d.activeRisks.push({
            name: "EU Reg Violation",
            baseRisk: 15,
            baseCost: 100000,
            baseRepDamage: 10,
            description: "Compliance failure",
          });
          state.overallRiskExposure = Math.min(
            100,
            state.overallRiskExposure + 15,
          );
          triggered = true;
        }
      });
      return triggered
        ? "Departments with high silos failed compliance!"
        : "All departments successfully aligned with new regulations.";
    },
  },
  {
    month: 6,
    name: "Merger & Acquisition",
    description:
      "Acquiring a smaller firm. Requires broad alignment. High silos increase risk.",
    effect: (state, depts) => {
      let triggered = false;
      depts.forEach((d) => {
        if (d.siloLevel > 40) {
          d.activeRisks.push({
            name: "M&A Integration Failure",
            baseRisk: 10,
            baseCost: 150000,
            baseRepDamage: 5,
            description: "Integration hindered",
          });
          state.overallRiskExposure = Math.min(
            100,
            state.overallRiskExposure + 10,
          );
          triggered = true;
        }
      });
      return triggered
        ? "Integration hindered by silos!"
        : "Smooth integration!";
    },
  },
  {
    month: 9,
    name: "Global Supply Chain Shock",
    description:
      "Ops and Finance need to be tightly coupled. If either > 40% silo, massive penalties.",
    effect: (state, depts) => {
      const ops = depts.find((d) => d.id === "OPS");
      const fin = depts.find((d) => d.id === "FIN");
      if (ops.siloLevel > 40 || fin.siloLevel > 40) {
        ops.activeRisks.push({
          name: "Supply Collapse",
          baseRisk: 20,
          baseCost: 200000,
          baseRepDamage: 15,
          description: "Supply chain broke",
        });
        state.overallRiskExposure = Math.min(
          100,
          state.overallRiskExposure + 20,
        );
        return "Supply chain broke under pressure due to poor alignment!";
      }
      return "Supply chain shock absorbed effectively!";
    },
  },
  {
    month: 12,
    name: "Year-End Board Audit",
    description:
      "Final review. Any silo > 30% causes immediate reputation damage.",
    effect: (state, depts) => {
      let triggered = false;
      depts.forEach((d) => {
        if (d.siloLevel > 30) {
          state.companyReputation -= 15;
          triggered = true;
        }
      });
      return triggered
        ? "Board disappointed by lingering silos."
        : "Board commends seamless integration.";
    },
  },
];

function updateBoardEventsUI() {
  const nameEl = document.getElementById("upcoming-event-name");
  const descEl = document.getElementById("upcoming-event-desc");
  const monthEl = document.getElementById("next-event-month");

  const nextEvent = majorEvents.find((e) => e.month >= GameState.currentMonth);

  if (nextEvent) {
    nameEl.textContent = nextEvent.name;
    descEl.textContent = nextEvent.description;
    monthEl.textContent = `Month ${nextEvent.month}`;

    if (nextEvent.month === GameState.currentMonth) {
      monthEl.classList.add("text-rose-500", "animate-pulse");
      monthEl.classList.remove("text-amber-400");
    } else {
      monthEl.classList.remove("text-rose-500", "animate-pulse");
      monthEl.classList.add("text-amber-400");
    }
  } else {
    nameEl.textContent = "No Major Events";
    descEl.textContent = "The year is ending.";
    monthEl.textContent = "";
  }
}

function startMonth() {
  logAction(`Started Month ${GameState.currentMonth}`, "system");

  GameState.actionPoints = 3;

  // Deduct baseline costs
  GameState.totalBudget -= 50000;

  // Check for Major Event
  const currentEvent = majorEvents.find(
    (e) => e.month === GameState.currentMonth,
  );
  if (currentEvent) {
    logAction(`MAJOR EVENT: ${currentEvent.name}`, "error");
    const outcome = currentEvent.effect(GameState, Departments);
    logAction(outcome, "system");
  }

  let incidentsToDraw = 1;
  if (GameState.difficulty === "Easy") {
    incidentsToDraw = getRandom() < 0.5 ? 0 : 1;
  } else if (
    GameState.difficulty === "Challenging" ||
    GameState.difficulty === "Executive" ||
    GameState.difficulty === "Daily Scenario"
  ) {
    incidentsToDraw = getRandom() < 0.5 ? 2 : 1;
  }

  for (let i = 0; i < incidentsToDraw; i++) {
    if (currentIncidentDeck.length > 0) {
      const incident = currentIncidentDeck.pop();
      const targetDept = Departments.find((d) => d.id === incident.targetDept);
      if (targetDept) {
        targetDept.activeRisks.push(incident);
        GameState.overallRiskExposure = Math.min(
          100,
          GameState.overallRiskExposure + incident.baseRisk,
        );
        logAction(
          `Incident: ${incident.name} emerged in ${targetDept.id}`,
          "error",
        );
      }
    }
  }

  updateBoardEventsUI();
  GameState.updateHUD();
  renderDepartments();
  renderHealthGraph();
}

window.addEventListener("resize", () => {
  renderHealthGraph();
});

function drawCards() {
  console.log("Drawing cards...");
  const newlyDrawnIds = [];
  while (playerHand.length < 5 && drawDeck.length > 0) {
    const card = drawDeck.pop();
    playerHand.push(card);
    newlyDrawnIds.push(card.id);
  }
  renderHand(newlyDrawnIds);
}

function getCardCost(card) {
  let finalCost = card.costToPlay;

  // Executive mode multiplier: costs scale inversely with reputation
  if (GameState.difficulty === "Executive") {
    const costMultiplier = 2 - GameState.companyReputation / 100; // 1x to 2x cost
    finalCost = Math.floor(finalCost * costMultiplier);
  }

  if (card.component === "Perform") {
    const it = Departments.find((d) => d.id === "IT");
    const leg = Departments.find((d) => d.id === "LEG");
    if (it && leg && it.siloLevel <= 50 && leg.siloLevel <= 50) {
      finalCost = Math.max(0, finalCost - 15000); // $15k discount
    }
  }
  return finalCost;
}

// Ensure the cards are accessible globally for drag drop if needed
window.playCard = function (cardId, targetDepartmentId) {
  const cardIndex = playerHand.findIndex((c) => c.id === cardId);
  if (cardIndex === -1) return;

  const card = playerHand[cardIndex];

  if (GameState.actionPoints < card.apCost) {
    logAction(
      `Failed to play ${card.name}: Insufficient AP (${card.apCost} required).`,
      "error",
    );
    return;
  }

  let finalCost = getCardCost(card);

  if (GameState.totalBudget >= finalCost) {
    GameState.totalBudget -= finalCost;
    GameState.actionPoints -= card.apCost;
    playerHand.splice(cardIndex, 1);

    discardPile.unshift(card);
    if (discardPile.length > 5) discardPile.pop();

    const targetDept = targetDepartmentId
      ? Departments.find((d) => d.id === targetDepartmentId)
      : null;

    // Execute the effect
    card.effect(GameState, Departments, targetDept);

    // If it's a Perform (Control) card, try to mitigate an active incident on the target department
    if (
      card.component === "Perform" &&
      targetDept &&
      targetDept.activeRisks.length > 0
    ) {
      const mitigated = targetDept.activeRisks.shift();
      GameState.overallRiskExposure = Math.max(
        0,
        GameState.overallRiskExposure - mitigated.baseRisk,
      );
      logAction(
        `Mitigated incident: ${mitigated.name} in ${targetDept.id}`,
        "success",
      );
    }

    logAction(
      `Played ${card.name} ${targetDept ? "on " + targetDept.id : ""} (Cost: ${card.apCost} AP, $${(finalCost / 1000).toFixed(0)}k)`,
      "normal",
    );

    GameState.updateHUD();
    renderDepartments();
    renderHand();
  } else {
    logAction(`Failed to play ${card.name}: Insufficient budget.`, "error");
  }
};

function resolveIncidents() {
  let unmitigatedCost = 0;
  let unmitigatedRep = 0;

  Departments.forEach((dept) => {
    const multiplier = dept.siloLevel / 100;
    dept.activeRisks.forEach((incident) => {
      const cost = incident.baseCost * multiplier;
      const repDamage = incident.baseRepDamage * multiplier;

      unmitigatedCost += cost;
      unmitigatedRep += repDamage;
      logAction(
        `Unresolved risk in ${dept.id}: -$${(cost / 1000).toFixed(0)}k, -${repDamage.toFixed(1)} Rep`,
        "error",
      );
    });
  });

  GameState.totalBudget -= unmitigatedCost;
  GameState.companyReputation -= unmitigatedRep;
}

window.endMonth = function () {
  logAction(`--- Ending Month ${GameState.currentMonth} ---`, "system");

  resolveIncidents();
  GameState.updateHUD();
  renderDepartments();

  if (GameState.companyReputation <= 0 || GameState.totalBudget < 0) {
    gameOver(false);
    return;
  }

  if (GameState.currentMonth >= 12) {
    const allSilosLow = Departments.every((d) => d.siloLevel <= 20);
    gameOver(allSilosLow);
    return;
  }

  GameState.currentMonth++;
  GameState.riskHistory.push(GameState.overallRiskExposure);
  GameState.updateHUD();
  renderHealthGraph();

  startMonth();
  drawCards();

  if (GameState.beginnerMode && GameState.currentMonth === 2) {
    setTimeout(() => runTutorial(2), 500);
  }
};

function gameOver(win) {
  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-[#f8f6f0]/90 z-50 flex items-center justify-center animate-fade-in-overlay overflow-hidden backdrop-blur-sm";

  if (win) {
    for (let i = 0; i < 75; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.animationDelay = Math.random() * 3 + "s";
      confetti.style.backgroundColor = [
        "#fbbf24",
        "#34d399",
        "#60a5fa",
        "#a78bfa",
        "#f472b6",
      ][Math.floor(Math.random() * 5)];
      overlay.appendChild(confetti);
    }
  } else {
    const dither = document.createElement("div");
    dither.className = "dither-effect";
    overlay.appendChild(dither);
  }

  // Calculate Final Score
  let avgSilo =
    Departments.reduce((sum, d) => sum + d.siloLevel, 0) / Departments.length;
  let score = 0;
  if (win) {
    checkAchievements(win);
    score += GameState.totalBudget / 10000; // 1 pt per $10k
    score += GameState.companyReputation * 2; // up to 200 pts
    score += (100 - avgSilo) * 3; // up to 300 pts

    // Save High Score
    const currentHighScore = parseInt(
      localStorage.getItem("nexus_high_score") || "0",
      10,
    );
    if (score > currentHighScore) {
      localStorage.setItem("nexus_high_score", Math.floor(score).toString());
    }
  }

  const message = win
    ? "🏆 PRINCIPLED PERFORMANCE ACHIEVED! POW!"
    : "💥 ENTERPRISE COLLAPSE! KA-BOOM!";
  const desc = win
    ? "VICTORY! You successfully guided Nexus Corporation through a tumultuous year, tearing down silos and managing risks like a true hero!"
    : "CRASH! The company collapsed under the weight of unmitigated risks and departmental silos!";
  const color = win ? "text-black" : "text-[#FF2E63]";
  const headerBg = win ? "bg-[#00E676]" : "bg-[#FF2E63]";
  const dailyTag =
    GameState.difficulty === "Daily Scenario"
      ? `<div class="mb-3 text-xs font-heading uppercase tracking-wider text-black bg-[#FFDE00] border border-black px-3 py-1 rounded inline-block shadow-[2px_2px_0px_#000]">DAILY CHALLENGE: ${new Date().toISOString().split("T")[0]}</div>`
      : "";

  const content = document.createElement("div");
  content.className =
    "bg-white border-4 border-black p-6 rounded-2xl max-w-md text-center shadow-[12px_12px_0px_#000] relative z-10 comic-halftone-bg";
  content.innerHTML = `
        ${dailyTag}
        <div class="${headerBg} p-3 border-2 border-black rounded-lg mb-4 shadow-[3px_3px_0px_#000]">
          <h2 class="text-2xl font-heading ${win ? "text-black" : "text-white"} uppercase tracking-wider leading-tight">${message}</h2>
        </div>
        <p class="text-slate-900 font-sans text-sm mb-6 font-medium">${desc}</p>
        ${win ? `<div class="text-3xl font-heading text-black bg-[#FFDE00] border-2 border-black p-2 rounded-lg mb-6 shadow-[3px_3px_0px_#000]">FINAL SCORE: ${Math.floor(score)} PTS</div>` : ""}
        <div class="grid grid-cols-2 gap-3 mb-6 bg-slate-100 border-2 border-black p-3 rounded-lg shadow-[2px_2px_0px_#000]">
            <div>
                <span class="block text-[10px] font-heading text-black uppercase tracking-wider">Final Reputation</span>
                <span class="text-xl font-heading text-black">${Math.max(0, Math.floor(GameState.companyReputation))}%</span>
            </div>
            <div>
                <span class="block text-[10px] font-heading text-black uppercase tracking-wider">Final Budget</span>
                <span class="text-xl font-heading text-emerald-700">$${(GameState.totalBudget / 1000).toFixed(0)}k</span>
            </div>
        </div>
        <div class="flex flex-col gap-3">
            <button onclick="location.reload()" class="comic-btn bg-[#FFDE00] text-black font-heading py-3 px-6 rounded-lg uppercase tracking-wider text-lg">
                🔄 RESTART SIMULATION!
            </button>
            <button onclick="window.exportActivityLog()" class="comic-btn bg-[#00E5FF] text-black font-heading py-2.5 px-6 rounded-lg uppercase tracking-wider text-sm">
                📄 EXPORT ACTIVITY LOG
            </button>
        </div>
    `;

  overlay.appendChild(content);
  document.body.appendChild(overlay);
}

window.exportActivityLog = function () {
  const logEl = document.getElementById("activity-log");
  if (!logEl) return;

  const logLines = Array.from(logEl.children).map((p) => p.textContent);

  let content = "=== NEXUS CORP: STRATEGY & ACTIVITY LOG ===\n";
  content +=
    "Final Status: " +
    (GameState.companyReputation > 0 && GameState.totalBudget >= 0
      ? "Principled Performance Achieved"
      : "Enterprise Collapse") +
    "\n";
  content +=
    "Final Reputation: " +
    Math.max(0, Math.floor(GameState.companyReputation)) +
    "%\n";
  content +=
    "Final Budget: $" + (GameState.totalBudget / 1000).toFixed(0) + "k\n";
  content += "===========================================\n\n";
  content += logLines.join("\n");

  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Nexus_Activity_Log.txt";
  a.click();
  URL.revokeObjectURL(url);
};

// UI Initialization Helper
function renderHealthGraph() {
  const svg = document.getElementById("health-graph-svg");
  if (!svg) return;

  // Clear previous
  svg.innerHTML = "";

  const history = GameState.riskHistory;
  if (history.length === 0) return;

  const maxMonths = 12;
  const w = svg.clientWidth || 300;
  const h = svg.clientHeight || 60;

  // Create points
  // Map index 0..11 to 0..w
  // Map value 0..100 to h..0

  let pathD = "";
  const points = history.map((val, i) => {
    const x = (i / Math.max(1, maxMonths - 1)) * w;
    const y = h - (val / 100) * h;
    if (i === 0) pathD += `M ${x} ${y} `;
    else pathD += `L ${x} ${y} `;
    return { x, y, val };
  });

  // Create gradient
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  defs.innerHTML = `
        <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.5" />
            <stop offset="100%" stop-color="#14b8a6" stop-opacity="0.1" />
        </linearGradient>
    `;
  svg.appendChild(defs);

  // Create filled area
  if (points.length > 1) {
    const lastX = points[points.length - 1].x;
    const areaD = pathD + `L ${lastX} ${h} L 0 ${h} Z`;
    const area = document.createElementNS("http://www.w3.org/2000/svg", "path");
    area.setAttribute("d", areaD);
    area.setAttribute("fill", "url(#riskGrad)");
    svg.appendChild(area);
  }

  // Create line
  if (pathD) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", pathD);
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "#14b8a6");
    line.setAttribute("stroke-width", "2");
    svg.appendChild(line);
  }

  // Create dots
  points.forEach((p, i) => {
    const circle = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle",
    );
    circle.setAttribute("cx", p.x);
    circle.setAttribute("cy", p.y);
    circle.setAttribute("r", i === points.length - 1 ? "4" : "3");
    circle.setAttribute("fill", p.val > 40 ? "#f43f5e" : "#14b8a6");
    circle.setAttribute(
      "class",
      i === points.length - 1 ? "animate-pulse" : "",
    );
    svg.appendChild(circle);
  });
}

function renderDepartments() {
  const deptsPanel = document.getElementById("departments-panel");
  if (!deptsPanel) return;

  if (deptsPanel.children.length === 0) {
    Departments.forEach((dept) => {
      const card = document.createElement("div");
      card.id = `dept-card-${dept.id}`;
      card.className = `comic-panel p-3 flex flex-col transition-all relative overflow-hidden bg-white hover:rotate-[-0.5deg]`;
      card.setAttribute(
        "data-tooltip",
        `Department: ${dept.name}. Keep silo levels low to prevent massive incident damage.`,
      );

      card.innerHTML = `
                <div class="flex flex-col mb-3 relative z-10 border-b-2 border-black pb-2">
                    <span class="text-[10px] uppercase font-heading text-black tracking-widest bg-[#FFDE00] border border-black px-1.5 py-0.5 rounded shadow-[2px_2px_0px_#000] w-fit mb-1 font-bold">ZONE ${dept.id}</span>
                    <h3 class="text-base font-heading text-black tracking-wider uppercase leading-none">${dept.name}</h3>
                </div>
                
                <div class="mb-4 relative z-10" data-tooltip="Silo Isolation: Higher percentage multiplies the damage and reputation loss from unmitigated incidents.">
                    <div class="flex justify-between text-xs font-heading mb-1 uppercase tracking-wider text-black">
                        <span>SILO ISOLATION</span>
                        <span id="silo-text-${dept.id}" class="font-extrabold text-black">0%</span>
                    </div>
                    <div class="h-3 w-full bg-white border-2 border-black rounded-full overflow-hidden shadow-[2px_2px_0px_#000]">
                        <div id="silo-bar-${dept.id}" class="h-full transition-all duration-500 bg-[#FFDE00]" style="width: 0%"></div>
                    </div>
                </div>
                
                <!-- Active Incidents Slot -->
                <div class="flex-1 bg-white border-2 border-black rounded-lg p-2 flex flex-col mb-3 relative z-10 shadow-[3px_3px_0px_#000]" data-tooltip="Incidents cause budget and reputation damage at the end of the month based on Silo level. Use Perform (Control) cards to mitigate them.">
                    <h4 class="text-[10px] uppercase tracking-wider font-heading text-black border-b border-black pb-1 mb-1.5 flex justify-between">
                        <span>ACTIVE INCIDENTS</span>
                        <span>💥</span>
                    </h4>
                    <div class="flex-1 flex flex-col overflow-y-auto gap-1" id="incidents-${dept.id}">
                    </div>
                </div>

                <!-- Play Card Area -->
                <div class="drop-zone flex-1 mt-auto bg-[#FFDE00] border-3 border-dashed border-black rounded-lg flex flex-col items-center justify-center hover:bg-[#FFE833] transition-all cursor-pointer group relative z-10 min-h-[90px] shadow-[3px_3px_0px_#000]" data-dept="${dept.id}">
                    <div class="w-8 h-8 rounded-full bg-white border-2 border-black flex items-center justify-center mb-1 group-hover:scale-110 transition-transform shadow-[2px_2px_0px_#000]">
                        <span class="text-lg font-heading text-black">+</span>
                    </div>
                    <span class="text-xs font-heading text-black uppercase tracking-wider group-hover:underline">DROP CARD HERE!</span>
                </div>
                
                <!-- Background Decoration -->
                <div class="absolute -bottom-8 -right-8 text-slate-900/5 font-heading font-extrabold text-8xl pointer-events-none select-none z-0">
                    ${dept.id[0]}
                </div>
                
                <!-- Heatmap Overlay -->
                <div id="heatmap-overlay-${dept.id}" class="absolute inset-0 pointer-events-none z-20 transition-all duration-500" style="opacity: 0;"></div>
            `;
      deptsPanel.appendChild(card);
    });

    // Add drop event listeners
    document.querySelectorAll(".drop-zone").forEach((zone) => {
      zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        zone.classList.add("bg-amber-300", "scale-105");
      });
      zone.addEventListener("dragleave", (e) => {
        zone.classList.remove("bg-amber-300", "scale-105");
      });
      zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("bg-amber-300", "scale-105");
        const cardId = e.dataTransfer.getData("text/plain");
        const targetDeptId = zone.getAttribute("data-dept");
        if (cardId) {
          window.playCard(cardId, targetDeptId);
        }
      });
    });
  }

  // Update existing DOM elements
  Departments.forEach((dept) => {
    const textEl = document.getElementById(`silo-text-${dept.id}`);
    const barEl = document.getElementById(`silo-bar-${dept.id}`);
    const incEl = document.getElementById(`incidents-${dept.id}`);
    if (!textEl || !barEl || !incEl) return;

    let barColor = "bg-[#00E676]";
    let textClass = "text-emerald-700 font-extrabold";

    if (dept.siloLevel > 70) {
      barColor = "bg-[#FF2E63]";
      textClass = "text-[#FF2E63] font-extrabold";
    } else if (dept.siloLevel > 30) {
      barColor = "bg-[#FFDE00]";
      textClass = "text-amber-700 font-extrabold";
    } else {
      barColor = "bg-[#00E5FF]";
      textClass = "text-cyan-700 font-extrabold";
    }

    textEl.className = `font-heading ${textClass}`;
    textEl.textContent = `${dept.siloLevel}%`;

    barEl.className = `h-full transition-all duration-500 ${barColor}`;
    setTimeout(() => {
      barEl.style.width = `${dept.siloLevel}%`;
    }, 10);

    let incidentsHtml = "";
    if (dept.activeRisks.length === 0) {
      incidentsHtml = `<div class="flex-1 flex items-center justify-center opacity-40"><span class="text-xs font-heading text-slate-800 uppercase">ALL CLEAR!</span></div>`;
    } else {
      incidentsHtml = dept.activeRisks
        .map(
          (inc) => `
                <div class="bg-[#FF2E63] text-white border-2 border-black rounded p-1.5 mb-1 shadow-[2px_2px_0px_#000]" data-tooltip="${inc.description}">
                    <span class="text-[10px] font-heading uppercase block leading-tight text-yellow-300">💥 ${inc.name}</span>
                    <span class="text-[9px] font-sans block mt-0.5 opacity-90">Damage: $${((inc.baseCost * (dept.siloLevel / 100)) / 1000).toFixed(1)}k</span>
                </div>
            `,
        )
        .join("");
    }
    incEl.innerHTML = incidentsHtml;

    const heatmapEl = document.getElementById(`heatmap-overlay-${dept.id}`);
    if (heatmapEl) {
      if (GameState.heatmapMode) {
        let riskColor = "transparent";
        if (dept.activeRisks.length >= 2) {
            riskColor = "rgba(255, 46, 99, 0.4)";
        } else if (dept.activeRisks.length === 1) {
            riskColor = "rgba(255, 222, 0, 0.4)";
        } else {
            riskColor = "rgba(0, 229, 255, 0.2)";
        }
        heatmapEl.style.backgroundColor = riskColor;
        heatmapEl.style.opacity = "1";
      } else {
        heatmapEl.style.opacity = "0";
      }
    }
  });
}

function initTooltips() {
  const tooltip = document.getElementById("global-tooltip");
  if (!tooltip) return;

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("[data-tooltip]");
    if (target) {
      tooltip.innerHTML = target.getAttribute("data-tooltip");
      tooltip.classList.remove("opacity-0");

      // Position tooltip
      const rect = target.getBoundingClientRect();
      let top = rect.top - tooltip.offsetHeight - 10;
      let left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2;

      // Adjust if off-screen
      if (top < 0) top = rect.bottom + 10;
      if (left < 0) left = 10;
      if (left + tooltip.offsetWidth > window.innerWidth)
        left = window.innerWidth - tooltip.offsetWidth - 10;

      tooltip.style.top = `${top}px`;
      tooltip.style.left = `${left}px`;
    }
  });

  document.addEventListener("mouseout", (e) => {
    const target = e.target.closest("[data-tooltip]");
    if (target) {
      tooltip.classList.add("opacity-0");
    }
  });
}

function getCardBackHtml(activeBack) {
  let bgClass = "bg-[#FFDE00] comic-dots-yellow";
  let icon = "⚡";
  let label = "HERO";

  if (activeBack === "silver") {
    bgClass = "bg-slate-200";
    icon = "🛡️";
    label = "SILVER";
  } else if (activeBack === "gold") {
    bgClass = "bg-amber-300";
    icon = "🌟";
    label = "GOLD";
  } else if (activeBack === "cosmic") {
    bgClass = "bg-purple-300";
    icon = "🪐";
    label = "COSMIC";
  }

  return `
    <div class="w-full h-full ${bgClass} border-3 border-black rounded-xl flex flex-col items-center justify-center p-2 relative overflow-hidden shadow-[4px_4px_0px_#000]">
      <div class="w-10 h-10 border-3 border-black rounded-full bg-white flex items-center justify-center shadow-[2px_2px_0px_#000] mb-1">
        <span class="text-xl font-heading text-black">${icon}</span>
      </div>
      <span class="text-[10px] font-heading uppercase tracking-widest text-black bg-white border border-black px-1.5 py-0.5 rounded shadow-[1px_1px_0px_#000]">${label}</span>
      <div class="absolute inset-0 border-2 border-dashed border-black/30 m-1 rounded-lg pointer-events-none"></div>
    </div>
  `;
}

function renderHand(animatedCardIds = []) {
  const handPanel = document.getElementById("hand-panel");
  if (!handPanel) return;

  const activeBack = localStorage.getItem("nexus_active_card_back") || "basic";
  let deckStyle = "bg-[#FFDE00] border-3 border-black shadow-[4px_4px_0px_#000]";
  let icon = "⚡";
  let label = "HERO DECK";

  if (activeBack === "silver") {
    deckStyle = "bg-slate-200 border-3 border-black shadow-[4px_4px_0px_#000]";
    icon = "🛡️";
    label = "SILVER DECK";
  } else if (activeBack === "gold") {
    deckStyle = "bg-amber-300 border-3 border-black shadow-[4px_4px_0px_#000]";
    icon = "🌟";
    label = "GOLD DECK";
  } else if (activeBack === "cosmic") {
    deckStyle = "bg-purple-300 border-3 border-black shadow-[4px_4px_0px_#000]";
    icon = "🪐";
    label = "COSMIC DECK";
  }

  handPanel.innerHTML = `
        <div class="w-24 h-48 ${deckStyle} rounded-xl flex flex-col items-center justify-center gap-1 shrink-0 relative overflow-hidden transition-all duration-300 hover:rotate-[-2deg] hover:scale-105 active:scale-95 cursor-pointer shadow-[5px_5px_0px_#000]" id="draw-deck" data-tooltip="Hero Deck: Click to draw cards up to 5 max per turn.">
            <div class="w-10 h-10 border-3 border-black rounded-full bg-white flex items-center justify-center shadow-[2px_2px_0px_#000]">
                <span class="text-xl font-heading text-black">${icon}</span>
            </div>
            <span class="text-[10px] font-heading uppercase text-black tracking-wider mt-1 bg-white border border-black px-1 rounded shadow-[1px_1px_0px_#000]">${label}</span>
            <span class="text-2xl font-heading text-black font-extrabold">${drawDeck.length}</span>
            <div class="absolute inset-0 border-2 border-dashed border-black/20 m-1 rounded-lg pointer-events-none"></div>
        </div>
    `;

  const drawDeckEl = document.getElementById("draw-deck");
  if (drawDeckEl) {
    drawDeckEl.addEventListener("click", () => {
      if (playerHand.length < 5 && drawDeck.length > 0) {
        drawCards();
      }
    });
  }

  playerHand.forEach((card, index) => {
    let badgeColor = "bg-[#FFDE00]";
    let cardBg = "bg-white";

    if (card.component === "Align") {
      badgeColor = "bg-[#FFDE00]";
    } else if (card.component === "Perform") {
      badgeColor = "bg-[#00E676]";
    } else if (card.component === "Review") {
      badgeColor = "bg-[#00E5FF]";
    }

    const currentCost = getCardCost(card);

    let effectDesc = "";
    if (card.type === "Action")
      effectDesc = "Reduces silos, affects reputation.";
    else if (card.type === "Policy")
      effectDesc = "Aligns departments, drops multiple silos.";
    else if (card.type === "Control")
      effectDesc = "Strengthens defenses, saves budget.";
    else effectDesc = "Audits past actions, boosts reputation globally.";

    let rarityBadge = "COMMON";
    if (card.rarity === "Uncommon") rarityBadge = "UNCOMMON ⭐";
    if (card.rarity === "Rare") rarityBadge = "RARE 🌟";

    const isAnimated =
      animatedCardIds === true ||
      animatedCardIds === "all" ||
      (Array.isArray(animatedCardIds) && animatedCardIds.includes(card.id));

    let animIndex = 0;
    if (Array.isArray(animatedCardIds)) {
      animIndex = animatedCardIds.indexOf(card.id);
      if (animIndex === -1) animIndex = index;
    } else {
      animIndex = index;
    }

    const cardEl = document.createElement("div");
    cardEl.className = `group w-48 h-52 card-perspective cursor-grab active:cursor-grabbing shrink-0 transition-transform duration-200 hover:-translate-y-3 hover:rotate-1`;

    cardEl.draggable = true;
    cardEl.dataset.id = card.id;
    cardEl.setAttribute(
      "data-tooltip",
      `Play this card onto a department to trigger its effect. Costs ${card.apCost} AP and $${(currentCost / 1000).toFixed(0)}k.`,
    );

    const cardBackHtml = getCardBackHtml(activeBack);
    const innerAnimClass = isAnimated ? "animate-card-deal" : "";
    const delayStyle = isAnimated
      ? `style="animation-delay: ${animIndex * 0.12}s;"`
      : "";

    cardEl.innerHTML = `
      <div class="card-inner ${innerAnimClass}" ${delayStyle}>
        <!-- Back Face (Visible during deal/flip animation) -->
        <div class="card-face card-face-back">
          ${cardBackHtml}
        </div>

        <!-- Front Face (Card details) -->
        <div class="card-face card-face-front ${cardBg} border-3 border-black rounded-xl p-2.5 flex flex-col relative shadow-[5px_5px_0px_#000] overflow-hidden">
          <div class="absolute top-0 right-0 ${badgeColor} text-[10px] font-heading px-2 py-0.5 rounded-bl-lg text-black border-l-2 border-b-2 border-black uppercase tracking-wider z-10 shadow-[2px_2px_0px_#000]">${card.component}</div>
          
          <div class="flex flex-col mb-2 mt-0.5">
              <div class="text-[8px] font-heading uppercase tracking-widest text-slate-600 mb-0.5">${rarityBadge}</div>
              <h4 class="text-sm font-heading leading-tight text-black pr-8 z-10 relative pointer-events-none uppercase tracking-wide">${card.name}</h4>
          </div>
          
          <div class="flex justify-between items-center mb-2 z-10 relative pointer-events-none">
              <span class="bg-black text-white font-heading text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-black">${card.type}</span>
              <span class="bg-[#FFDE00] text-black font-heading text-xs px-2 py-0.5 rounded border border-black shadow-[2px_2px_0px_#000]">${card.apCost} AP • $${(currentCost / 1000).toFixed(0)}k</span>
          </div>
          
          <div class="flex-1 bg-amber-50 rounded p-1.5 mb-2 border-2 border-black z-10 relative pointer-events-none shadow-[2px_2px_0px_#000]">
              <p class="text-[10px] leading-snug text-slate-900 font-sans">
                  ${effectDesc} <br>
                  <span class="text-black font-heading text-[10px] uppercase font-bold">DRAG TO PLAY! POW!</span>
              </p>
          </div>
          
          <p class="text-[9px] font-marker italic text-slate-700 border-t border-black pt-1 leading-tight line-clamp-1 z-10 relative pointer-events-none">
              "${card.flavorText}"
          </p>
        </div>
      </div>
    `;

    cardEl.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", card.id);
      setTimeout(() => cardEl.classList.add("opacity-50"), 0);

      const tooltip = document.getElementById("global-tooltip");
      if (tooltip) tooltip.classList.add("opacity-0");
    });

    cardEl.addEventListener("dragend", (e) => {
      cardEl.classList.remove("opacity-50");
    });

    handPanel.appendChild(cardEl);
  });

  // Render Discard Pile
  if (discardPile.length > 0) {
    const discardContainer = document.createElement("div");
    discardContainer.className =
      "flex flex-col items-center shrink-0 ml-auto pl-4 border-l border-[#e8e4db]";

    const discardLabel = document.createElement("span");
    discardLabel.className =
      "text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-2";
    discardLabel.textContent = "Discard Pile";
    discardContainer.appendChild(discardLabel);

    const pileStack = document.createElement("div");
    pileStack.className = "relative w-24 h-36";

    const reversedDiscard = [...discardPile].reverse();
    reversedDiscard.forEach((card, index) => {
      const isTop = index === reversedDiscard.length - 1;
      const cEl = document.createElement("div");
      cEl.className = `absolute top-0 left-0 w-24 h-32 bg-white border border-[#d6cebc] rounded-lg shadow-md flex items-center justify-center p-2 text-center transition-transform overflow-hidden ${isTop ? "opacity-100 hover:-translate-y-2" : "opacity-40 grayscale"}`;
      cEl.style.transform = `translateY(${index * 5}px) rotate(${index % 2 === 0 ? 3 : -3}deg)`;
      cEl.style.zIndex = index;

      let badgeColor = "bg-teal-500";
      if (card.component === "Align") badgeColor = "bg-amber-600";
      if (card.component === "Perform") badgeColor = "bg-emerald-600";
      if (card.component === "Review") badgeColor = "bg-purple-600";

      cEl.innerHTML = `
        <div class="absolute top-0 right-0 ${badgeColor} text-[8px] font-bold px-1.5 py-0.5 rounded-bl-md text-white uppercase">${card.component.substring(0, 3)}</div>
        <div class="text-[9px] font-bold text-slate-700 leading-tight pointer-events-none">${card.name}</div>
      `;

      if (isTop) {
        cEl.setAttribute("data-tooltip", `Last Played: ${card.name}`);
      }
      pileStack.appendChild(cEl);
    });

    discardContainer.appendChild(pileStack);
    handPanel.appendChild(discardContainer);
  }
}

function showProfile() {
  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/70 z-[60] flex items-center justify-center animate-fade-in-overlay backdrop-blur-sm p-4 sm:p-8";

  const modal = document.createElement("div");
  modal.className =
    "bg-white border-4 border-black rounded-2xl w-full max-w-4xl h-auto max-h-full flex flex-col shadow-[10px_10px_0px_#000] relative overflow-hidden comic-halftone-bg";

  const header = document.createElement("div");
  header.className =
    "flex justify-between items-center p-5 bg-[#FFDE00] border-b-4 border-black shrink-0";
  header.innerHTML = `
        <div>
            <h2 class="text-3xl font-heading text-black uppercase tracking-wider leading-none">🦸 HERO PROFILE & CARD BACKS</h2>
            <p class="text-xs font-heading uppercase text-black mt-1">Check your personal high score and select custom card back skins!</p>
        </div>
        <button id="close-profile-btn" class="comic-btn bg-[#FF2E63] text-white px-3 py-1 rounded text-sm hover:scale-105">
            ✕ CLOSE
        </button>
  `;

  const highScore = parseInt(
    localStorage.getItem("nexus_high_score") || "0",
    10,
  );
  const activeBack = localStorage.getItem("nexus_active_card_back") || "basic";

  const backs = [
    {
      id: "basic",
      name: "Standard Hero",
      threshold: 0,
      desc: "Default comic hero deck.",
      style: "bg-[#FFDE00] border-3 border-black shadow-[4px_4px_0px_#000]",
    },
    {
      id: "silver",
      name: "Silver Defender",
      threshold: 500,
      desc: "Unlocked at 500 points.",
      style:
        "bg-slate-300 border-3 border-black shadow-[4px_4px_0px_#000]",
    },
    {
      id: "gold",
      name: "Golden Parachute",
      threshold: 800,
      desc: "Unlocked at 800 points.",
      style:
        "bg-amber-300 border-3 border-black shadow-[4px_4px_0px_#000]",
    },
    {
      id: "cosmic",
      name: "Cosmic Champion",
      threshold: 1000,
      desc: "Unlocked at 1000 points.",
      style:
        "bg-purple-300 border-3 border-black shadow-[4px_4px_0px_#000]",
    },
  ];

  const body = document.createElement("div");
  body.className = "p-6 overflow-y-auto flex-1 flex flex-col gap-6";

  let backsHtml = backs
    .map((b) => {
      const isUnlocked = highScore >= b.threshold;
      const isActive = activeBack === b.id;
      return `
      <div class="flex flex-col items-center gap-2 relative">
        <div class="w-32 h-48 rounded-xl flex items-center justify-center relative overflow-hidden transition-all duration-300 ${isUnlocked ? "cursor-pointer hover:scale-105" : "opacity-40 grayscale"} ${isActive ? "ring-4 ring-black ring-offset-2" : ""} ${b.style}" 
             ${isUnlocked ? `onclick="window.setActiveCardBack('${b.id}')"` : ""}>
          ${isActive ? '<div class="absolute top-2 right-2 bg-black text-white px-2 py-0.5 rounded text-[10px] font-heading">EQUIPPED!</div>' : ""}
          <div class="w-10 h-10 border-3 border-black rounded-full bg-white flex items-center justify-center shadow-[2px_2px_0px_#000]">
            <div class="w-4 h-4 bg-black rounded-full"></div>
          </div>
          ${!isUnlocked ? '<div class="absolute inset-0 bg-slate-900/60 flex items-center justify-center text-white font-heading text-xl">🔒 LOCKED</div>' : ""}
        </div>
        <div class="text-center">
          <div class="font-heading text-black text-sm uppercase">${b.name}</div>
          <div class="text-[10px] text-slate-700 font-sans mt-0.5">${b.desc}</div>
        </div>
      </div>
    `;
    })
    .join("");

  body.innerHTML = `
    <div class="bg-amber-50 p-5 rounded-xl border-3 border-black flex justify-between items-center shadow-[4px_4px_0px_#000]">
      <span class="text-xl font-heading text-black uppercase">🏆 PERSONAL BEST SCORE</span>
      <span class="text-4xl font-heading text-black font-extrabold">${highScore} <span class="text-base text-slate-700">PTS</span></span>
    </div>
    
    <div>
      <h3 class="text-xl font-heading text-black uppercase tracking-wider mb-4 border-b-2 border-black pb-1">🎴 UNLOCKED CARD BACK SKINS</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        ${backsHtml}
      </div>
    </div>
  `;

  modal.appendChild(header);
  modal.appendChild(body);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  document.getElementById("close-profile-btn").addEventListener("click", () => {
    overlay.classList.remove("animate-fade-in-overlay");
    overlay.style.opacity = "0";
    setTimeout(() => overlay.remove(), 200);
  });
}

window.setActiveCardBack = function (id) {
  localStorage.setItem("nexus_active_card_back", id);
  // Refresh profile to show active state
  const overlay = document.querySelector(".fixed.z-\\[60\\]");
  if (overlay) {
    overlay.remove();
    showProfile();
  }
  // Refresh draw deck visually if running
  renderHand();
};

function showEncyclopedia() {
  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/70 z-50 flex items-center justify-center animate-fade-in-overlay backdrop-blur-sm p-4 sm:p-8";

  const modal = document.createElement("div");
  modal.className =
    "bg-white border-4 border-black rounded-2xl w-full max-w-5xl h-full max-h-full flex flex-col shadow-[10px_10px_0px_#000] relative overflow-hidden comic-halftone-bg";

  // Header
  const header = document.createElement("div");
  header.className =
    "flex justify-between items-center p-5 bg-[#FFDE00] border-b-4 border-black shrink-0";
  header.innerHTML = `
        <div>
            <h2 class="text-3xl font-heading text-black uppercase tracking-wider leading-none drop-shadow-sm">📚 HERO & CARD ENCYCLOPEDIA!</h2>
            <p class="text-xs font-heading uppercase text-black mt-1">Review core GRC concepts, cards, and your unlocked achievements!</p>
        </div>
        <button id="close-encyclopedia-btn" class="comic-btn bg-[#FF2E63] text-white px-3 py-1 rounded text-sm hover:scale-105">
            ✕ CLOSE
        </button>
    `;

  // Main scrollable area
  const scrollArea = document.createElement("div");
  scrollArea.className = "p-6 overflow-y-auto flex-1 flex flex-col gap-8";

  // Achievements Section
  const unlocked = loadAchievements();
  let achievementsHtml = AchievementsData.map((a) => {
    const isUnlocked = unlocked[a.id];
    const opacity = isUnlocked ? "opacity-100" : "opacity-50 grayscale";
    const bgClass = isUnlocked ? "bg-[#FFDE00]" : "bg-slate-100";
    return `
            <div class="flex items-center gap-3 p-3 border-2 border-black rounded-lg ${bgClass} ${opacity} shadow-[3px_3px_0px_#000]" data-tooltip="${isUnlocked ? "Unlocked" : "Locked"}">
                <div class="w-10 h-10 rounded-full border-2 border-black bg-white flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#000]">
                    <span class="text-xl">${isUnlocked ? "🏆" : "🔒"}</span>
                </div>
                <div>
                    <h5 class="text-xs font-heading text-black uppercase">${a.name}</h5>
                    <p class="text-[10px] text-slate-800 font-sans">${a.desc}</p>
                </div>
            </div>
        `;
  }).join("");

  const achievementsContainer = document.createElement("div");
  achievementsContainer.innerHTML = `
        <h3 class="text-xl font-heading text-black uppercase tracking-wider mb-3 border-b-2 border-black pb-1">🏆 YOUR BADGES & ACHIEVEMENTS</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            ${achievementsHtml}
        </div>
    `;

  // Content Grid for Cards
  const cardsSection = document.createElement("div");
  cardsSection.innerHTML = `<h3 class="text-xl font-heading text-black uppercase tracking-wider mb-3 border-b-2 border-black pb-1">📚 COMPLETE HERO CARD LIBRARY</h3>`;

  const content = document.createElement("div");
  content.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5";

  // Sort cards by component
  const sortedCards = [...cardDeck].sort((a, b) =>
    a.component.localeCompare(b.component),
  );

  sortedCards.forEach((card) => {
    let badgeColor = "bg-[#FFDE00]";

    if (card.component === "Align") {
      badgeColor = "bg-[#FFDE00]";
    } else if (card.component === "Perform") {
      badgeColor = "bg-[#00E676]";
    } else if (card.component === "Review") {
      badgeColor = "bg-[#00E5FF]";
    }

    let effectDesc = "";
    if (card.type === "Action")
      effectDesc = "Reduces silos, affects reputation.";
    else if (card.type === "Policy")
      effectDesc = "Aligns departments, drops multiple silos.";
    else if (card.type === "Control")
      effectDesc = "Strengthens defenses, saves budget.";
    else effectDesc = "Audits past actions, boosts reputation globally.";

    let encRarityText = "COMMON";
    if (card.rarity === "Uncommon") encRarityText = "UNCOMMON ⭐";
    if (card.rarity === "Rare") encRarityText = "RARE 🌟";

    const cardView = document.createElement("div");
    cardView.className = `bg-white border-3 border-black rounded-xl p-3.5 flex flex-col relative shadow-[4px_4px_0px_#000] hover:shadow-[7px_7px_0px_#000] transition-all hover:-translate-y-1 overflow-hidden`;
    cardView.innerHTML = `
            <div class="absolute top-0 right-0 ${badgeColor} text-[10px] font-heading px-2 py-0.5 rounded-bl-lg text-black border-l-2 border-b-2 border-black uppercase tracking-wider shadow-[2px_2px_0px_#000] z-10">${card.component}</div>
            <div class="mb-2">
                <div class="text-[8px] font-heading uppercase tracking-widest text-slate-700 mb-0.5">${encRarityText}</div>
                <h4 class="text-base font-heading leading-tight text-black pr-10 uppercase tracking-wide">${card.name}</h4>
                <div class="flex gap-1.5 mt-2">
                    <span class="bg-black text-white font-heading text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-black">${card.type}</span>
                    <span class="bg-[#FFDE00] text-black font-heading text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">${card.apCost} AP</span>
                    <span class="bg-[#00E5FF] text-black font-heading text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">$${(card.costToPlay / 1000).toFixed(0)}k</span>
                </div>
            </div>
            <div class="flex-1 bg-amber-50 rounded p-2 mb-2 border-2 border-black shadow-[2px_2px_0px_#000]">
                <p class="text-[11px] leading-snug text-slate-900 font-sans font-medium">
                    <span class="text-black font-heading text-[10px] uppercase font-bold block mb-0.5">MECHANIC:</span>
                    ${effectDesc}
                </p>
            </div>
            <p class="text-[10px] font-marker italic text-slate-700 border-t-2 border-black pt-1 leading-tight">
                "${card.flavorText}"
            </p>
        `;
    content.appendChild(cardView);
  });

  cardsSection.appendChild(content);
  scrollArea.appendChild(achievementsContainer);
  scrollArea.appendChild(cardsSection);

  modal.appendChild(header);
  modal.appendChild(scrollArea);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Close button logic
  document
    .getElementById("close-encyclopedia-btn")
    .addEventListener("click", () => {
      overlay.classList.remove("animate-fade-in-overlay");
      overlay.style.opacity = "0";
      setTimeout(() => overlay.remove(), 200);
    });
}

function showHowToPlay() {
  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/70 z-50 flex items-center justify-center animate-fade-in-overlay p-4 sm:p-8 backdrop-blur-sm";

  const modal = document.createElement("div");
  modal.className =
    "bg-white border-4 border-black rounded-2xl w-full max-w-3xl h-full max-h-full flex flex-col shadow-[10px_10px_0px_#000] relative overflow-hidden comic-halftone-bg";

  // Header
  const header = document.createElement("div");
  header.className =
    "flex justify-between items-center p-5 bg-[#FFDE00] border-b-4 border-black shrink-0";
  header.innerHTML = `
        <div>
            <h2 class="text-3xl font-heading text-black uppercase tracking-wider leading-none drop-shadow-sm">📖 HOW TO PLAY - HERO'S HANDBOOK!</h2>
            <p class="text-xs font-heading uppercase text-black mt-1">Master Governance, Risk, and Compliance (GRC) like a comic hero!</p>
        </div>
        <button id="close-htp-btn" class="comic-btn bg-[#FF2E63] text-white px-3 py-1 rounded text-sm hover:scale-105">
            ✕ CLOSE
        </button>
    `;

  // Main scrollable area
  const scrollArea = document.createElement("div");
  scrollArea.className = "p-6 overflow-y-auto flex-1 flex flex-col gap-6 text-slate-900 leading-relaxed text-sm font-sans";

  scrollArea.innerHTML = `
        <section class="comic-panel p-4 bg-amber-50">
            <h3 class="text-xl font-heading text-black mb-2 uppercase tracking-wider border-b-2 border-black pb-1 flex items-center gap-2">
              <span>🎯 ULTIMATE MISSION</span>
            </h3>
            <p class="font-medium text-slate-800">You have 12 months to stabilize the company. To win, by Month 12, reduce ALL Department Silos below 20% while keeping Budget and Reputation above zero!</p>
        </section>

        <section class="comic-panel p-4 bg-white">
            <h3 class="text-xl font-heading text-black mb-2 uppercase tracking-wider border-b-2 border-black pb-1 flex items-center gap-2">
              <span>⚡ CORE MECHANICS</span>
            </h3>
            <ul class="list-disc pl-5 space-y-2 font-medium">
                <li><strong>Silos:</strong> Departments start with high isolation. Play cards onto zones to lower silo levels.</li>
                <li><strong>Incidents:</strong> Random risk incidents hit departments monthly. Unresolved incidents trigger end-of-month damage!</li>
                <li><strong>Action Points (AP):</strong> You get 3 AP every month to play cards and resolve threats.</li>
                <li><strong>Budget:</strong> Playing cards costs budget. If budget drops below zero, bankrupt!</li>
                <li><strong>Reputation:</strong> Market trust. If it hits zero, game over!</li>
            </ul>
        </section>

        <section class="comic-panel p-4 bg-cyan-50">
            <h3 class="text-xl font-heading text-black mb-2 uppercase tracking-wider border-b-2 border-black pb-1 flex items-center gap-2">
              <span>🃏 PLAYING CARDS</span>
            </h3>
            <p class="font-medium mb-3">Drag and drop cards onto department panels. Cards belong to 3 GRC disciplines:</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div class="border-2 border-black p-2.5 rounded bg-[#FFDE00] shadow-[2px_2px_0px_#000]">
                <strong class="font-heading uppercase text-black text-sm block mb-1">ALIGN (Yellow)</strong>
                <p class="text-xs text-slate-900">Strategic policies that crush silo isolation across departments.</p>
              </div>
              <div class="border-2 border-black p-2.5 rounded bg-[#00E676] shadow-[2px_2px_0px_#000]">
                <strong class="font-heading uppercase text-black text-sm block mb-1">PERFORM (Green)</strong>
                <p class="text-xs text-slate-900">Tactical actions that neutralize active incidents immediately!</p>
              </div>
              <div class="border-2 border-black p-2.5 rounded bg-[#00E5FF] shadow-[2px_2px_0px_#000]">
                <strong class="font-heading uppercase text-black text-sm block mb-1">REVIEW (Blue)</strong>
                <p class="text-xs text-slate-900">Audits and controls that boost reputation and improve budget.</p>
              </div>
            </div>
        </section>

        <section class="comic-panel p-4 bg-rose-50">
            <h3 class="text-xl font-heading text-black mb-2 uppercase tracking-wider border-b-2 border-black pb-1 flex items-center gap-2">
              <span>💥 ENDING THE MONTH</span>
            </h3>
            <p class="font-medium">Press <strong>END MONTH POW!</strong> or hit Spacebar when out of AP:</p>
            <ol class="list-decimal pl-5 space-y-1 mt-2 font-medium">
                <li>Active incidents deal damage based on Silo level.</li>
                <li>Board events trigger strategic shifts.</li>
                <li>Draw new cards to refill your hand to 5.</li>
                <li>Action Points reset to 3 AP.</li>
            </ol>
        </section>
        
        <section class="comic-panel p-4 bg-emerald-50">
            <h3 class="text-xl font-heading text-black mb-2 uppercase tracking-wider border-b-2 border-black pb-1">
              💡 PRO HERO TIPS!
            </h3>
            <ul class="list-disc pl-5 space-y-1 font-medium">
                <li>Click <strong>Heatmap</strong> to highlight departments under heavy attack.</li>
                <li>Click <strong>Consult</strong> to spend 1 Reputation for instant strategic hints!</li>
            </ul>
        </section>
  `;

  modal.appendChild(header);
  modal.appendChild(scrollArea);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Close button logic
  document.getElementById("close-htp-btn").addEventListener("click", () => {
    overlay.classList.remove("animate-fade-in-overlay");
    overlay.style.opacity = "0";
    setTimeout(() => overlay.remove(), 200);
  });
}

const focusCards = [
  new Card(
    "FCS-01",
    "Open Door Initiative",
    "Align",
    "Policy",
    0,
    (state, depts) => {
      depts.find((d) => d.id === "HR").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "HR").siloLevel - 20,
      );
      depts.find((d) => d.id === "OPS").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "OPS").siloLevel - 20,
      );
    },
    "Transparency starts from day one.",
  ),
  new Card(
    "FCS-02",
    "Zero-Trust Architecture",
    "Perform",
    "Policy",
    0,
    (state, depts) => {
      state.overallRiskExposure = Math.max(0, state.overallRiskExposure - 25);
      depts.find((d) => d.id === "IT").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "IT").siloLevel - 15,
      );
    },
    "Never trust, always verify.",
  ),
  new Card(
    "FCS-03",
    "Aggressive Expansion",
    "Align",
    "Policy",
    0,
    (state, depts) => {
      state.totalBudget += 250000;
      state.overallRiskExposure = Math.min(100, state.overallRiskExposure + 20);
    },
    "Growth at any cost, or calculated risk?",
  ),
  new Card(
    "FCS-04",
    "Culture of Compliance",
    "Review",
    "Policy",
    0,
    (state, depts) => {
      state.companyReputation = Math.min(100, state.companyReputation + 15);
      depts.find((d) => d.id === "LEG").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "LEG").siloLevel - 25,
      );
    },
    "Reputation is our strongest shield.",
  ),
  new Card(
    "FCS-05",
    "Lean Operations",
    "Perform",
    "Policy",
    0,
    (state, depts) => {
      state.totalBudget += 100000;
      depts.find((d) => d.id === "FIN").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "FIN").siloLevel - 15,
      );
      depts.find((d) => d.id === "OPS").siloLevel = Math.max(
        0,
        depts.find((d) => d.id === "OPS").siloLevel - 15,
      );
    },
    "Trimming the fat to build muscle.",
  ),
];

function startDraftPhase() {
  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center animate-fade-in-overlay backdrop-blur-sm p-4 sm:p-8 comic-halftone-bg";

  const selectedCards = [];
  const maxSelection = 2;

  const content = document.createElement("div");
  content.className = "max-w-4xl w-full text-center flex flex-col items-center bg-white border-4 border-black p-6 rounded-2xl shadow-[12px_12px_0px_#000]";

  content.innerHTML = `
        <h2 class="text-4xl font-heading text-black uppercase tracking-wider mb-2">⚡ HERO STRATEGY & DRAFT!</h2>
        <div class="w-full max-w-md mb-6">
            <button id="daily-scenario-btn" class="comic-btn bg-[#00E5FF] text-black font-heading text-lg py-3 px-6 rounded-lg uppercase tracking-wider w-full shadow-[4px_4px_0px_#000]">
                🚀 PLAY DAILY SCENARIO CHALLENGE!
            </button>
            <p class="text-xs font-heading text-black mt-1 uppercase">Shared daily seed • High score leaderboard</p>
        </div>
        <div class="flex items-center w-full max-w-md mb-6">
            <div class="flex-1 border-t-2 border-black"></div>
            <span class="px-3 text-black font-heading uppercase text-xs">OR CRAFT CUSTOM METHODOLOGY</span>
            <div class="flex-1 border-t-2 border-black"></div>
        </div>
        <p class="text-slate-800 font-sans text-sm mb-6">Pick <span class="text-black font-heading underline" id="draft-count">2 FOCUS CARDS</span> to customize your starting deck (0 AP cost!):</p>
        <div class="grid grid-cols-1 md:grid-cols-5 gap-3 w-full mb-6" id="draft-options">
        </div>
        <div class="flex flex-col items-center gap-4 w-full">
            <div class="flex gap-3 items-center flex-wrap justify-center">
                <span class="text-black font-heading uppercase text-sm">DIFFICULTY:</span>
                <select id="difficulty-select" class="bg-[#FFDE00] border-2 border-black font-heading text-black py-1.5 px-3 rounded-lg focus:outline-none shadow-[2px_2px_0px_#000]">
                    <option value="Easy">Easy ($1.5M, Low Risk)</option>
                    <option value="Normal" selected>Normal ($1M, Normal Risk)</option>
                    <option value="Challenging">Challenging ($500k, High Risk)</option>
                    <option value="Executive">Executive ($250k, Dynamic Costs, High Risk)</option>
                </select>
            </div>
            <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="beginner-mode-toggle" class="form-checkbox h-5 w-5 text-black bg-white border-2 border-black rounded cursor-pointer" checked>
                <span class="text-xs font-heading uppercase text-black">ENABLE GUIDED TUTORIAL</span>
            </label>
            <button id="confirm-draft-btn" class="comic-btn bg-slate-300 text-slate-600 font-heading text-xl py-3 px-8 rounded-lg uppercase tracking-wider cursor-not-allowed opacity-60" disabled>
                CONFIRM HERO STRATEGY!
            </button>
        </div>
    `;

  overlay.appendChild(content);
  document.body.appendChild(overlay);

  const optionsContainer = document.getElementById("draft-options");
  const confirmBtn = document.getElementById("confirm-draft-btn");
  const countEl = document.getElementById("draft-count");

  focusCards.forEach((card) => {
    const cardEl = document.createElement("div");
    cardEl.className =
      "bg-white border-3 border-black rounded-xl p-3 flex flex-col relative cursor-pointer transition-all hover:-translate-y-2 text-left h-64 shadow-[4px_4px_0px_#000] hover:shadow-[7px_7px_0px_#000] overflow-hidden";

    let effectDesc = "Special starting policy.";
    if (card.id === "FCS-01") effectDesc = "Reduces HR and OPS silos by 20%.";
    if (card.id === "FCS-02")
      effectDesc = "Reduces overall risk by 25 and IT silo by 15%.";
    if (card.id === "FCS-03")
      effectDesc = "Grants $250k budget but increases risk by 20.";
    if (card.id === "FCS-04")
      effectDesc = "Boosts reputation by 15 and reduces LEG silo by 25%.";
    if (card.id === "FCS-05")
      effectDesc = "Grants $100k budget and reduces FIN & OPS silos by 15%.";

    let badgeColor = "bg-[#FFDE00]";
    if (card.component === "Perform") badgeColor = "bg-[#00E676]";
    if (card.component === "Review") badgeColor = "bg-[#00E5FF]";

    let rarityBadge = "COMMON";
    if (card.rarity === "Uncommon") rarityBadge = "UNCOMMON ⭐";
    if (card.rarity === "Rare") rarityBadge = "RARE 🌟";

    cardEl.innerHTML = `
            <div class="absolute top-0 right-0 ${badgeColor} text-[10px] font-heading px-2 py-0.5 rounded-bl-lg text-black border-l-2 border-b-2 border-black uppercase tracking-wider shadow-[2px_2px_0px_#000] z-10">${card.component}</div>
            <div class="text-[8px] font-heading uppercase tracking-widest text-slate-700 mb-0.5">${rarityBadge}</div>
            <h4 class="text-sm font-heading leading-tight text-black pr-8 mb-2 uppercase tracking-wide">${card.name}</h4>
            <div class="flex gap-1.5 mb-2 z-10">
                <span class="bg-black text-white font-heading text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-black">${card.type}</span>
                <span class="bg-[#FFDE00] text-black font-heading text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">0 AP</span>
            </div>
            <div class="flex-1 bg-amber-50 rounded p-2 mb-2 border-2 border-black z-10 relative pointer-events-none shadow-[2px_2px_0px_#000]">
                <p class="text-[10px] leading-snug text-slate-900 font-sans font-medium">
                    <span class="text-black font-heading text-[10px] uppercase font-bold block mb-0.5">EFFECT:</span>
                    ${effectDesc}
                </p>
            </div>
            <p class="text-[9px] font-marker italic text-slate-700 border-t-2 border-black pt-1 leading-tight line-clamp-2 z-10 pointer-events-none">
                "${card.flavorText}"
            </p>
            <div class="absolute inset-0 border-4 border-[#FF2E63] rounded-xl opacity-0 transition-opacity pointer-events-none z-20 flex items-start justify-start p-1 bg-black/10" id="sel-${card.id}">
                <span class="bg-[#FF2E63] text-white text-[10px] font-heading px-2 py-0.5 rounded border-2 border-black shadow-[2px_2px_0px_#000] uppercase tracking-wider">SELECTED! POW!</span>
            </div>
        `;

    cardEl.addEventListener("click", () => {
      const index = selectedCards.indexOf(card);
      if (index > -1) {
        selectedCards.splice(index, 1);
        document.getElementById(`sel-${card.id}`).classList.add("opacity-0");
      } else {
        if (selectedCards.length < maxSelection) {
          selectedCards.push(card);
          document
            .getElementById(`sel-${card.id}`)
            .classList.remove("opacity-0");
        } else {
          // Flash the counter
          countEl.classList.add("text-[#FF2E63]");
          setTimeout(() => countEl.classList.remove("text-[#FF2E63]"), 300);
        }
      }

      if (selectedCards.length === maxSelection) {
        confirmBtn.disabled = false;
        confirmBtn.className =
          "comic-btn bg-[#00E676] text-black font-heading text-xl py-3 px-8 rounded-lg uppercase tracking-wider cursor-pointer shadow-[4px_4px_0px_#000] hover:scale-105 active:scale-95 animate-bounce";
      } else {
        confirmBtn.disabled = true;
        confirmBtn.className =
          "comic-btn bg-slate-200 text-slate-500 font-heading text-xl py-3 px-8 rounded-lg uppercase tracking-wider cursor-not-allowed opacity-60 border-2 border-black";
      }
    });

    optionsContainer.appendChild(cardEl);
  });

  const dailyBtn = document.getElementById("daily-scenario-btn");
  if (dailyBtn) {
    dailyBtn.addEventListener("click", () => {
      // Generate a numeric seed from today's date
      const dateStr = new Date().toISOString().split("T")[0];
      let hash = 0;
      for (let i = 0; i < dateStr.length; i++) {
        hash = (hash << 5) - hash + dateStr.charCodeAt(i);
        hash |= 0;
      }
      gameSeed = Math.abs(hash) + 1; // Ensure non-zero positive seed

      // Set Daily Rules
      GameState.beginnerMode = false;
      GameState.difficulty = "Daily Scenario";
      GameState.totalBudget = 600000;

      // Re-shuffle decks with daily seed
      drawDeck = generateDeck();
      currentIncidentDeck = [...incidentDeck].sort(() => 0.5 - getRandom());

      // Apply starting conditions based on seed
      const deptIndex = Math.floor(getRandom() * Departments.length);
      Departments[deptIndex].siloLevel = 80;
      Departments[(deptIndex + 1) % Departments.length].siloLevel = 60;

      // Add a random draft policy to the deck for variety
      const randomPolicy =
        focusCards[Math.floor(getRandom() * focusCards.length)];
      drawDeck.push(randomPolicy);
      cardDeck.push(...focusCards);
      drawDeck = drawDeck.sort(() => 0.5 - getRandom());

      overlay.classList.remove("animate-fade-in-overlay");
      overlay.style.opacity = "0";
      setTimeout(() => {
        overlay.remove();
        logAction(`Started Daily Scenario: ${dateStr}`, "system");
        startMonth();
        drawCards();
      }, 300);
    });
  }

  confirmBtn.addEventListener("click", () => {
    if (selectedCards.length === maxSelection) {
      GameState.beginnerMode = document.getElementById(
        "beginner-mode-toggle",
      ).checked;

      GameState.difficulty = document.getElementById("difficulty-select").value;
      if (GameState.difficulty === "Easy") {
        GameState.totalBudget = 1500000;
      } else if (GameState.difficulty === "Challenging") {
        GameState.totalBudget = 500000;
      } else if (GameState.difficulty === "Executive") {
        GameState.totalBudget = 250000;
      } else {
        GameState.totalBudget = 1000000;
      }

      // Add to deck
      drawDeck.push(...selectedCards);
      drawDeck = drawDeck.sort(() => 0.5 - getRandom());
      cardDeck.push(...focusCards); // add to global so they show in encyclopedia if needed

      overlay.classList.remove("animate-fade-in-overlay");
      overlay.style.opacity = "0";
      setTimeout(() => {
        overlay.remove();
        startMonth();
        drawCards();
        if (GameState.beginnerMode) setTimeout(() => runTutorial(1), 500);
      }, 300);
    }
  });
}

function runTutorial(month) {
  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/70 z-[60] animate-fade-in-overlay backdrop-blur-sm transition-all duration-300 pointer-events-auto";

  const content = document.createElement("div");
  content.className =
    "absolute bg-white border-4 border-black p-6 rounded-2xl w-[450px] shadow-[10px_10px_0px_#000] transition-all duration-300 z-[75] opacity-0 translate-y-4 comic-halftone-bg overflow-hidden";

  setTimeout(() => {
    content.classList.remove("opacity-0", "translate-y-4");
  }, 100);

  let steps = [];
  if (month === 1) {
    steps = [
      {
        title: "WELCOME TO NEXUS CORP!",
        text: "You are the new executive hero tasked with fixing our Principled Performance. We have a lot of Risk and high 'Silo Isolation' in our departments. Your mission is to survive 12 months!",
        target: null,
      },
      {
        title: "ACTION POINTS & RESOURCES",
        text: "Check the top banner. You get 3 Action Points (AP) per month. Playing cards costs AP and Budget. If Reputation or Budget hits 0, game over!",
        target: "#hud",
      },
      {
        title: "DEPARTMENTS & SILOS",
        text: "These are your department zones. High 'Silo Isolation' increases the damage of unmitigated incidents. Tearing down silos is your key objective!",
        target: "#departments-panel",
      },
      {
        title: "CARDS & MITIGATION",
        text: "Your hero hand is at the bottom. Drag cards onto Departments to play them. 'Action' and 'Policy' cards reduce Silos. 'Control' cards mitigate active incidents!",
        target: "#hand-panel",
      },
      {
        title: "END OF MONTH POW!",
        text: "When out of AP, press 'End Month'. Unmitigated incidents will deal damage based on Silo Isolation. Good luck, hero!",
        target: "#end-month-btn",
      },
    ];
  } else if (month === 2) {
    steps = [
      {
        title: "MONTH 2 BEGINS!",
        text: "Notice how unmitigated incidents damaged your budget and reputation? New risks and major events appear every month!",
        target: null,
      },
      {
        title: "HERO STRATEGY TIP",
        text: "Click 'Encyclopedia' at the top to review cards, badges, and achievements. Keep an eye on your risk exposure radar!",
        target: "#encyclopedia-btn",
      },
    ];
  }

  if (steps.length === 0) return;

  let currentStep = 0;
  let currentTargetEl = null;
  let originalStyles = {};

  function clearHighlight() {
    if (currentTargetEl) {
      currentTargetEl.style.position = originalStyles.position;
      currentTargetEl.style.zIndex = originalStyles.zIndex;
      currentTargetEl.style.boxShadow = originalStyles.boxShadow;
      currentTargetEl.style.pointerEvents = originalStyles.pointerEvents;
      currentTargetEl.classList.remove("animate-pulse");
      currentTargetEl = null;
    }
  }

  function highlightElement(selector) {
    clearHighlight();
    if (!selector) return null;
    const el = document.querySelector(selector);
    if (!el) return null;

    currentTargetEl = el;
    originalStyles = {
      position: el.style.position,
      zIndex: el.style.zIndex,
      boxShadow: el.style.boxShadow,
      pointerEvents: el.style.pointerEvents,
    };

    const currentPos = window.getComputedStyle(el).position;
    if (currentPos === "static") {
      el.style.position = "relative";
    }
    el.style.zIndex = "70";
    el.style.pointerEvents = "none";
    el.style.boxShadow =
      "0 0 0 4px #000000, 0 0 0 8px #FFDE00, 0 0 25px 8px #000000";
    el.classList.add("animate-pulse");
    return el;
  }

  function positionTooltip(el) {
    if (!el) {
      content.style.top = "50%";
      content.style.left = "50%";
      content.style.transform = "translate(-50%, -50%)";
      return;
    }

    const rect = el.getBoundingClientRect();
    let top = rect.bottom + 20;
    let left = rect.left + rect.width / 2 - 225; // 450/2 = 225

    if (top + 260 > window.innerHeight) {
      top = rect.top - 20 - 260;
    }
    if (left < 20) left = 20;
    if (left + 450 > window.innerWidth) left = window.innerWidth - 470;

    top = Math.max(20, Math.min(top, window.innerHeight - 280));

    content.style.top = `${top}px`;
    content.style.left = `${left}px`;
    content.style.transform = "none";
  }

  function renderStep() {
    const step = steps[currentStep];
    const el = highlightElement(step.target);
    positionTooltip(el);

    content.innerHTML = `
            <div class="absolute top-0 right-0 bg-[#FFDE00] border-l-3 border-b-3 border-black text-xs font-heading px-3 py-1 rounded-bl-lg text-black uppercase tracking-wider font-extrabold shadow-[2px_2px_0px_#000]">TUTORIAL</div>
            <h2 class="text-2xl font-heading text-black uppercase tracking-wider mb-3 leading-tight pr-12 drop-shadow-sm">${step.title}</h2>
            <div class="comic-panel p-3.5 bg-yellow-50 border-2 border-black rounded-lg mb-5 shadow-[3px_3px_0px_#000]">
                <p class="text-slate-900 font-sans text-sm leading-relaxed font-medium">${step.text}</p>
            </div>
            <div class="flex justify-between items-center mt-3 pt-3 border-t-2 border-black">
                <div class="flex gap-2 items-center">
                    ${steps
                      .map(
                        (_, i) =>
                          `<div class="w-3.5 h-3.5 rounded-full border-2 border-black transition-all duration-300 ${i === currentStep ? "bg-[#FFDE00] scale-125 shadow-[1px_1px_0px_#000]" : "bg-white"}"></div>`,
                      )
                      .join("")}
                </div>
                <button id="tut-next-btn" class="comic-btn bg-[#00E5FF] hover:bg-[#33ECFF] text-black font-heading py-2 px-5 rounded-lg uppercase tracking-wider text-base">
                    ${currentStep === steps.length - 1 ? "GOT IT! ➔" : "NEXT ➔"}
                </button>
            </div>
        `;

    document.getElementById("tut-next-btn").addEventListener("click", () => {
      currentStep++;
      if (currentStep < steps.length) {
        renderStep();
      } else {
        clearHighlight();
        overlay.style.opacity = "0";
        content.style.opacity = "0";
        setTimeout(() => {
          overlay.remove();
          content.remove();
        }, 500);
      }
    });
  }

  document.body.appendChild(overlay);
  document.body.appendChild(content);

  setTimeout(renderStep, 50);
}

function showConsult() {
  if (GameState.companyReputation <= 1) {
    logAction(
      "Consultation denied. Insufficient Reputation (Requires > 1 to avoid game over).",
      "error",
    );
    return;
  }

  GameState.companyReputation -= 1;
  GameState.updateHUD();

  let highestSiloDept = Departments[0];
  let mostSevereIncident = null;
  let severeIncidentDept = null;

  Departments.forEach((dept) => {
    if (dept.siloLevel > highestSiloDept.siloLevel) {
      highestSiloDept = dept;
    }
    dept.activeRisks.forEach((risk) => {
      if (!mostSevereIncident || risk.baseRisk > mostSevereIncident.baseRisk) {
        mostSevereIncident = risk;
        severeIncidentDept = dept;
      }
    });
  });

  let hint = "";
  if (mostSevereIncident && mostSevereIncident.baseRisk >= 15) {
    hint = `Critical Insight: A severe incident (${mostSevereIncident.name}) is threatening ${severeIncidentDept.name}. Use a Control card immediately to mitigate it before the month ends.`;
  } else if (highestSiloDept.siloLevel > 60) {
    hint = `Strategic Focus: ${highestSiloDept.name} is dangerously isolated (Silo Level: ${highestSiloDept.siloLevel}%). Focus on Action or Policy cards to align them, or incidents hitting them will cause massive damage.`;
  } else if (mostSevereIncident) {
    hint = `Tactical Alert: There is a pending incident (${mostSevereIncident.name}) in ${severeIncidentDept.name}. Don't forget to resolve it with a Control card.`;
  } else {
    hint = `Operational Status: Things are relatively stable. Keep lowering Silos across all departments and hold onto AP for unexpected events next month.`;
  }

  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/70 z-[60] flex items-center justify-center animate-fade-in-overlay backdrop-blur-sm p-4";

  const modal = document.createElement("div");
  modal.className =
    "bg-white border-4 border-black rounded-2xl w-full max-w-md flex flex-col shadow-[10px_10px_0px_#000] relative overflow-hidden comic-halftone-bg";

  modal.innerHTML = `
        <div class="p-4 border-b-4 border-black flex justify-between items-center bg-[#FFDE00]">
            <h2 class="text-2xl font-heading text-black uppercase tracking-wider flex items-center gap-2">
                <span>📞 EXECUTIVE HERO HOTLINE!</span>
            </h2>
        </div>
        <div class="p-6">
            <div class="comic-panel p-4 bg-yellow-100 text-slate-900 font-sans text-sm leading-relaxed mb-4 border-2 border-black relative">
                <span class="font-heading text-black block mb-1 uppercase text-xs">💬 STRATEGIC ADVICE:</span>
                "${hint}"
            </div>
            <div class="text-xs font-heading text-black uppercase tracking-wider text-center border-t-2 border-black pt-3">
               ⚡ PAID 1 REPUTATION FOR THIS INTEL!
            </div>
            <button id="close-consult-btn" class="comic-btn mt-4 w-full bg-[#00E676] text-black font-heading py-3 px-4 rounded-lg uppercase tracking-wider text-lg">
                GOT IT, HERO!
            </button>
        </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  document.getElementById("close-consult-btn").addEventListener("click", () => {
    overlay.classList.remove("animate-fade-in-overlay");
    overlay.style.opacity = "0";
    setTimeout(() => overlay.remove(), 200);
  });

  logAction("Consulted outside experts for strategic advice.", "system");
}

// Initialization
function initGame() {
  console.log("Initializing Nexus: Principled Performance...");

  initTooltips();

  // Wire up top UI button
  const endBtn = document.getElementById("end-month-btn");
  if (endBtn) {
    endBtn.addEventListener("click", window.endMonth);
  }

  const heatmapBtn = document.getElementById("heatmap-btn");
  if (heatmapBtn) {
    heatmapBtn.addEventListener("click", () => {
      GameState.heatmapMode = !GameState.heatmapMode;
      if (GameState.heatmapMode) {
        heatmapBtn.classList.replace("bg-[#f0ece3]", "bg-teal-500");
        heatmapBtn.classList.replace("text-slate-800", "text-white");
      } else {
        heatmapBtn.classList.replace("bg-teal-500", "bg-[#f0ece3]");
        heatmapBtn.classList.replace("text-white", "text-slate-800");
      }
      renderDepartments();
    });
  }

  const htpBtn = document.getElementById("how-to-play-btn");
  if (htpBtn) {
    htpBtn.addEventListener("click", showHowToPlay);
  }

  const encBtn = document.getElementById("encyclopedia-btn");
  if (encBtn) {
    encBtn.addEventListener("click", showEncyclopedia);
  }

  const profBtn = document.getElementById("profile-btn");
  if (profBtn) {
    profBtn.addEventListener("click", showProfile);
  }

  const consultBtn = document.getElementById("consult-btn");
  if (consultBtn) {
    consultBtn.addEventListener("click", showConsult);
  }

  document.addEventListener("keydown", (e) => {
    // Ignore if typing in an input or textarea
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    // Ignore if a modal is open (indicated by the fixed inset-0 overlay class)
    const isModalOpen = document.querySelector(".fixed.inset-0");
    if (isModalOpen) return;

    if (e.code === "Space") {
      e.preventDefault();
      window.endMonth();
    } else if (e.code === "KeyC" || e.key === "c" || e.key === "C") {
      e.preventDefault();
      showConsult();
    } else if (e.code === "KeyE" || e.key === "e" || e.key === "E") {
      e.preventDefault();
      showEncyclopedia();
    }
  });

  startDraftPhase();
}

document.addEventListener("DOMContentLoaded", initGame);

export { GameState, Departments, Card, cardDeck, incidentDeck };
