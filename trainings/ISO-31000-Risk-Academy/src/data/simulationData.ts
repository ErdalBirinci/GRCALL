import { Chapter, ExamQuestion, GlossaryTerm } from '../types';

export const ISO_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "Act I: The Genesis of Risk & The 8 Golden Principles",
    subtitle: "Welcome to NeoCorp! Discover why uncertainty isn't the enemy—and how ISO 31000:2018 changes the game.",
    summary: "Learn the foundational philosophy of ISO 31000, value creation and protection, and master the 8 core risk principles.",
    comicCoverQuote: "Risk is everywhere... But with ISO 31000, we don't guess—we master uncertainty!",
    badgeName: "Principle Pioneer",
    estimatedMinutes: 12,
    scenarios: [
      {
        id: "ch1_sc1",
        title: "Scene 1: Panic in the Boardroom",
        subtitle: "NeoCorp's shares dropped 15% overnight after a supply chain disruption. CEO Marcus is furious.",
        dialogues: [
          {
            speaker: "Marcus (CEO)",
            avatar: "👔",
            expression: "shocked",
            text: "How did this happen?! Our Q3 logistics partner in Southeast Asia went bankrupt overnight! Everything is frozen!",
            actionCallout: "CRISIS ALERT!"
          },
          {
            speaker: "Alex (Risk Rookie)",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "Chief, we didn't evaluate the geopolitical stability or single-source dependency index. We just picked the cheapest vendor."
          },
          {
            speaker: "Captain Risk (ISO 31000 Mentor)",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Hold your fire, NeoCorp! Guesswork is how amateurs lose corporations. We need the global standard: ISO 31000:2018. Risk management isn't about avoiding risk—it's about creating and protecting value!",
            actionCallout: "ENTER CAPTAIN RISK!"
          }
        ],
        question: "According to ISO 31000:2018 Clause 1 & 4, what is the ultimate purpose of risk management in an organization?",
        options: [
          {
            id: "opt_1",
            text: "To completely eliminate all risks so the organization never fails.",
            isCorrect: false,
            feedback: "Incorrect! Risk cannot be completely eliminated. ISO 31000 states risk management creates and protects value, not eliminate uncertainty.",
            xpGain: 10
          },
          {
            id: "opt_2",
            text: "To create and protect value by addressing uncertainty, improving performance, and building trust.",
            isCorrect: true,
            feedback: "Spot on! ISO 31000 explicitly defines the purpose of risk management as creating and protecting value across all organizational activities.",
            isoReference: "ISO 31000:2018 Clause 4",
            xpGain: 100
          },
          {
            id: "opt_3",
            text: "To satisfy insurance companies and regulatory compliance audits only.",
            isCorrect: false,
            feedback: "Too narrow! Compliance is a byproduct, but ISO 31000 is an integrated framework for holistic organizational governance and performance.",
            xpGain: 10
          }
        ],
        explanation: "ISO 31000:2018 emphasizes that uncertainty affects all objectives. Risk management is iterative and assists organizations in setting strategy, achieving objectives, and making informed decisions."
      },
      {
        id: "ch1_sc2",
        title: "Scene 2: The 8 Golden Principles Challenge",
        subtitle: "Captain Risk quizzes Alex on the core tenets that govern every successful risk management system.",
        dialogues: [
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "serious",
            text: "Before we touch a single risk matrix, Alex, you must memorize the 8 Principles of ISO 31000. Which of the following is NOT one of the 8 core principles?"
          },
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "Let me check my guidebook... Tailored? Dynamic? Best-guess intuition? Human and cultural factors?"
          }
        ],
        question: "Which of the following is NOT listed among the 8 Principles of ISO 31000:2018?",
        options: [
          {
            id: "p_opt1",
            text: "Integrated, Structured and comprehensive, Customized, Inclusive.",
            isCorrect: false,
            feedback: "These ARE among the 8 principles!",
            xpGain: 10
          },
          {
            id: "p_opt2",
            text: "Dynamic, Best available information, Human and cultural factors, Continual improvement.",
            isCorrect: false,
            feedback: "These ARE also among the 8 principles!",
            xpGain: 10
          },
          {
            id: "p_opt3",
            text: "Strict bureaucratic siloization and centralized executive veto.",
            isCorrect: true,
            feedback: "Correct! ISO 31000 champions dynamic, integrated, inclusive, and collaborative risk management—never bureaucratic silos!",
            isoReference: "ISO 31000:2018 Clause 5 (Principles)",
            xpGain: 150
          }
        ],
        explanation: "The 8 Principles are: 1. Integrated, 2. Structured and comprehensive, 3. Customized, 4. Inclusive, 5. Dynamic, 6. Best available information, 7. Human and cultural factors, and 8. Continual improvement."
      },
      {
        id: "ch1_sc3",
        title: "Scene 3: The Value Creation Dilemma",
        subtitle: "Alex learns how risk management interacts directly with strategic decision-making.",
        dialogues: [
          {
            speaker: "CFO",
            avatar: "👩‍💼",
            expression: "serious",
            text: "Alex, if we take zero risks, we lose zero money. Why invest in risk management at all?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Because taking zero risk means zero innovation and certain obsolescence! ISO 31000 treats risk as the effect of uncertainty on objectives—both positive (opportunity) and negative (threat)."
          }
        ],
        question: "How does ISO 31000 define the relationship between uncertainty, risk, and value?",
        options: [
          {
            id: "vc_1",
            text: "Uncertainty is purely harmful and must be avoided.",
            isCorrect: false,
            feedback: "Incorrect. ISO 31000 highlights that uncertainty affects objectives in both positive and negative ways.",
            xpGain: 10
          },
          {
            id: "vc_2",
            text: "Risk management addresses uncertainty to create and protect value by seizing opportunities while mitigating downside threats.",
            isCorrect: true,
            feedback: "Spot on! Value creation requires calculated risk-taking governed by structured frameworks.",
            isoReference: "ISO 31000:2018 Clause 4",
            xpGain: 150
          },
          {
            id: "vc_3",
            text: "Value is created solely by accounting departments without regard to risk.",
            isCorrect: false,
            feedback: "Accounting only records past financial transactions; risk management guides future strategic success.",
            xpGain: 10
          }
        ],
        explanation: "Risk management is an integral part of all organizational activities, directly shaping strategic agility and value creation."
      },
      {
        id: "ch1_sc4",
        title: "Scene 4: Tailoring to Organizational Reality",
        subtitle: "Applying Principle 3 (Customized) across NeoCorp's diverse business units.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "Should our R&D startup division use the exact same rigid risk matrix as our heavy manufacturing plants?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Never! Principle 3 states that risk management must be customized to the organization's external and internal context and risk profile."
          }
        ],
        question: "According to ISO 31000 Principle 3 (Customized), how should a risk management framework be structured?",
        options: [
          {
            id: "cs_1",
            text: "One-size-fits-all rigid compliance checklist applied globally without exception.",
            isCorrect: false,
            feedback: "Rigid checklists fail to capture unique operational contexts and organizational agility.",
            xpGain: 10
          },
          {
            id: "cs_2",
            text: "Tailored to the organization's profile, external/internal context, and specific strategic objectives.",
            isCorrect: true,
            feedback: "Correct! Customization ensures relevance, efficiency, and cultural alignment.",
            isoReference: "ISO 31000:2018 Clause 5 (Principle c)",
            xpGain: 150
          }
        ],
        explanation: "Customization ensures that risk management processes fit seamlessly into the organization's governance and operating environment."
      }
    ]
  },
  {
    id: 2,
    title: "Act II: The Governance Architecture (Framework)",
    subtitle: "Building the risk infrastructure: Mandate, Commitment, and the 5-Step Framework Loop.",
    summary: "Master ISO 31000 Clause 5 (Framework), governance alignment, leadership commitment, and designing customized risk architectures.",
    comicCoverQuote: "A great strategy without a robust framework is like a sports car without brakes!",
    badgeName: "Framework Architect",
    estimatedMinutes: 14,
    scenarios: [
      {
        id: "ch2_sc1",
        title: "Scene 1: Designing the Blueprint",
        subtitle: "Alex is tasked with drafting NeoCorp's new risk governance framework. Where should he start?",
        dialogues: [
          {
            speaker: "Chief Compliance Officer",
            avatar: "👩‍⚖️",
            expression: "serious",
            text: "Alex, the board wants to know how our new risk framework links strategy with daily operations. Does ISO 31000 require a standalone risk department?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Negative! The ISO 31000 framework integrates seamlessly into existing governance. It starts with Leadership and Commitment!"
          }
        ],
        question: "According to ISO 31000 Framework (Clause 5.2), what is the vital first operational requirement for successful risk management implementation?",
        options: [
          {
            id: "f_1",
            text: "Purchasing expensive enterprise risk management software.",
            isCorrect: false,
            feedback: "Software is a tool, not leadership commitment. Without top management buy-in, even the best software fails.",
            xpGain: 10
          },
          {
            id: "f_2",
            text: "Leadership and commitment demonstrating sustained support, allocation of resources, and integrating risk into governance.",
            isCorrect: true,
            feedback: "Spot on! Leadership and commitment ensure risk management is valued across every tier of the organization.",
            isoReference: "ISO 31000:2018 Clause 5.2",
            xpGain: 150
          },
          {
            id: "f_3",
            text: "Outsourcing all operational liabilities to third-party consultants.",
            isCorrect: false,
            feedback: "An organization cannot outsource accountability for its own risks.",
            xpGain: 10
          }
        ],
        explanation: "Leadership and commitment (Clause 5.2) ensure that risk management is integrated into all organizational activities, with top management actively championing and resourcing the process."
      },
      {
        id: "ch2_sc2",
        title: "Scene 2: The Framework Integration Cycle",
        subtitle: "Evaluating how the 5 components of the framework interact: Integrate, Design, Implement, Evaluate, Improve.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "So the framework isn't a static document on a shelf. It's an iterative loop!"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "happy",
            text: "Precisely! Integration ensures risk is part of governance. Continual improvement ensures the framework evolves as NeoCorp grows."
          }
        ],
        question: "In the ISO 31000 framework cycle, what follows immediately after designing the risk management framework?",
        options: [
          {
            id: "fc_1",
            text: "Immediate dissolution of the internal audit team.",
            isCorrect: false,
            feedback: "Audits are crucial for evaluation, not dissolution.",
            xpGain: 10
          },
          {
            id: "fc_2",
            text: "Implementation of the framework across all operational units and decision-making processes.",
            isCorrect: true,
            feedback: "Correct! After designing the framework (Clause 5.4), the organization implements it (Clause 5.5) across all levels.",
            isoReference: "ISO 31000:2018 Clause 5.5",
            xpGain: 150
          },
          {
            id: "fc_3",
            text: "Archiving the risk policy for 10 years.",
            isCorrect: false,
            feedback: "Risk frameworks must be active, integrated, and continually reviewed.",
            xpGain: 10
          }
        ],
        explanation: "The framework components are: Leadership & Commitment, Design, Implementation, Evaluation, and Improvement."
      },
      {
        id: "ch2_sc3",
        title: "Scene 3: Allocating Resources & Accountability",
        subtitle: "Ensuring proper resource allocation and role clarity across NeoCorp departments.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "Who specifically is responsible for managing risks within individual project teams?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Everyone! Risk management is everyone's responsibility. Line managers own risk in their operations, supported by executive oversight."
          }
        ],
        question: "According to ISO 31000 Clause 5.4 (Design of the Framework), what must be assigned regarding risk management?",
        options: [
          {
            id: "acc_1",
            text: "Clear accountability, authority, and appropriate resources for risk management roles across all levels.",
            isCorrect: true,
            feedback: "Spot on! Accountability ensures that risk owners actively manage hazards and opportunities.",
            isoReference: "ISO 31000:2018 Clause 5.4",
            xpGain: 150
          },
          {
            id: "acc_2",
            text: "A single scapegoat in legal department to take blame if things fail.",
            isCorrect: false,
            feedback: "Scapegoating destroys psychological safety and transparent risk reporting.",
            xpGain: 10
          }
        ],
        explanation: "Framework design requires clearly defining roles, authorities, and accountability across the organization."
      },
      {
        id: "ch2_sc4",
        title: "Scene 4: Evaluating Framework Effectiveness",
        subtitle: "NeoCorp audits its risk governance after 12 months of operation.",
        dialogues: [
          {
            speaker: "Internal Auditor",
            avatar: "🕵️‍♂️",
            expression: "serious",
            text: "How do we know if our risk framework is actually working or just creating paperwork?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "We evaluate framework performance against objectives, indicators, and feedback (Clause 5.6), then continually improve (Clause 5.7)!"
          }
        ],
        question: "What is the primary objective of Clause 5.6 (Evaluation) in the ISO 31000 Framework?",
        options: [
          {
            id: "ev_1",
            text: "To measure how well the risk management framework is performing against its purpose and expected behaviors.",
            isCorrect: true,
            feedback: "Correct! Evaluation verifies whether the framework remains suitable, adequate, and effective.",
            isoReference: "ISO 31000:2018 Clause 5.6",
            xpGain: 150
          },
          {
            id: "ev_2",
            text: "To reduce employee salaries if risks occur.",
            isCorrect: false,
            feedback: "Evaluation assesses structural framework performance, not arbitrary punitive pay cuts.",
            xpGain: 10
          }
        ],
        explanation: "Evaluation ensures ongoing alignment and continuous enhancement of organizational risk governance."
      }
    ]
  },
  {
    id: 3,
    title: "Act III: Setting the Stage (Scope, Context & Criteria)",
    subtitle: "Before diving into hazards, define the boundaries, external/internal context, and risk criteria.",
    summary: "Master ISO 31000 Clause 6.2 & 6.3—establishing internal/external context, scope definition, and setting precise risk evaluation criteria.",
    comicCoverQuote: "If you don't know your battlefield or your rules of engagement, you've already lost!",
    badgeName: "Context Commander",
    estimatedMinutes: 12,
    scenarios: [
      {
        id: "ch3_sc1",
        title: "Scene 1: The Context Detective",
        subtitle: "NeoCorp is launching a new AI-powered financial advisory app. Alex must define the context.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "We need to look at internal factors like our legacy tech stack, and external factors like evolving AI data privacy regulations (GDPR/EU AI Act)."
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Brilliant! External context includes cultural, social, political, legal, and technological factors. Internal context includes governance, capabilities, and resource constraints."
          }
        ],
        question: "When establishing the scope and context (ISO 31000 Clause 6.3), why is defining 'Risk Criteria' so crucial?",
        options: [
          {
            id: "rc_1",
            text: "To determine how much financial loss or operational downtime the organization is willing to tolerate (risk appetite/tolerance).",
            isCorrect: true,
            feedback: "Spot on! Risk criteria establish the terms of reference against which the significance of risk will be evaluated.",
            isoReference: "ISO 31000:2018 Clause 6.3.3",
            xpGain: 150
          },
          {
            id: "rc_2",
            text: "To guarantee zero budget overruns on software development.",
            isCorrect: false,
            feedback: "Budgets are financial constraints, but risk criteria specifically govern risk evaluation thresholds.",
            xpGain: 10
          },
          {
            id: "rc_3",
            text: "To prevent customers from ever submitting bug reports.",
            isCorrect: false,
            feedback: "Bugs are operational issues; risk criteria define organizational risk thresholds.",
            xpGain: 10
          }
        ],
        explanation: "Risk criteria reflect the organization's values, objectives, and resources. They define what level of risk is acceptable or unacceptable."
      },
      {
        id: "ch3_sc2",
        title: "Scene 2: Stakeholder Expectations",
        subtitle: "Identifying internal and external stakeholders for NeoCorp's new venture.",
        dialogues: [
          {
            speaker: "Head of Product",
            avatar: "👩‍💼",
            expression: "serious",
            text: "Do regulators count as stakeholders? What about our cloud hosting providers?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "happy",
            text: "Every single entity that can affect, be affected by, or perceive themselves to be affected by your decision is a stakeholder!"
          }
        ],
        question: "According to ISO 31000, how should stakeholder perceptions be handled during context establishment?",
        options: [
          {
            id: "st_1",
            text: "Ignored if they conflict with executive bonuses.",
            isCorrect: false,
            feedback: "Ignoring stakeholders leads to blind spots and severe reputational damage.",
            xpGain: 10
          },
          {
            id: "st_2",
            text: "Identified, consulted, and considered as part of understanding internal and external context.",
            isCorrect: true,
            feedback: "Correct! Stakeholder viewpoints directly shape risk criteria and objectives.",
            isoReference: "ISO 31000:2018 Clause 6.3.2",
            xpGain: 150
          }
        ],
        explanation: "Understanding stakeholder needs and expectations is essential for robust risk identification and acceptance."
      },
      {
        id: "ch3_sc3",
        title: "Scene 3: Defining Process Scope Boundaries",
        subtitle: "Setting clear boundaries for NeoCorp's supply chain risk assessment.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "Should our supply chain assessment cover tier-1 suppliers only, or should we include tier-2 component manufacturers too?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Scope definition (Clause 6.2) must be explicit about what is included and excluded so resources are focused effectively."
          }
        ],
        question: "What is the primary purpose of defining the scope (ISO 31000 Clause 6.2) of risk management?",
        options: [
          {
            id: "sc_1",
            text: "To set the boundaries of the risk management activities, clarifying what parts of the organization are included.",
            isCorrect: true,
            feedback: "Spot on! Clear scope boundaries prevent ambiguity and ensure appropriate resource allocation.",
            isoReference: "ISO 31000:2018 Clause 6.2",
            xpGain: 150
          },
          {
            id: "sc_2",
            text: "To hide unprofitable divisions from executive review.",
            isCorrect: false,
            feedback: "Hiding divisions violates the transparency and integrity mandates of ISO 31000.",
            xpGain: 10
          }
        ],
        explanation: "Defining scope ensures that risk management activities are targeted, well-resourced, and aligned with decision-making needs."
      },
      {
        id: "ch3_sc4",
        title: "Scene 4: Aligning Risk Criteria with Strategy",
        subtitle: "Setting quantitative and qualitative risk thresholds for NeoCorp investments.",
        dialogues: [
          {
            speaker: "CFO",
            avatar: "👩‍💼",
            expression: "serious",
            text: "How do we define when a financial investment is too risky to pursue?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "By establishing transparent Risk Criteria (Clause 6.3.3) that reflect financial tolerance, regulatory limits, and brand reputation thresholds."
          }
        ],
        question: "Which factors should be considered when establishing risk criteria (Clause 6.3.3)?",
        options: [
          {
            id: "crit_1",
            text: "Nature and types of causes/consequences, how likelihood is measured, and timeframes.",
            isCorrect: true,
            feedback: "Correct! Risk criteria must comprehensively define how risks will be evaluated.",
            isoReference: "ISO 31000:2018 Clause 6.3.3",
            xpGain: 150
          },
          {
            id: "crit_2",
            text: "Personal intuition of the newest intern.",
            isCorrect: false,
            feedback: "Criteria must be systematic and aligned with organizational objectives, not personal guesses.",
            xpGain: 10
          }
        ],
        explanation: "Risk criteria provide the baseline for evaluating risk significance and determining treatment priorities."
      }
    ]
  },
  {
    id: 4,
    title: "Act IV: The Risk Assessment Crucible",
    subtitle: "Risk Identification, Risk Analysis, and Risk Evaluation in action with interactive workshops.",
    summary: "Deep dive into ISO 31000 Clause 6.4 (Risk Assessment). Master identification tools, likelihood/consequence analysis, and evaluation.",
    comicCoverQuote: "Inspect every shadow! Identify the hazard, analyze the impact, evaluate the priority!",
    badgeName: "Assessment Ace",
    estimatedMinutes: 16,
    scenarios: [
      {
        id: "ch4_sc1",
        title: "Scene 1: The Risk Identification Workshop",
        subtitle: "Alex gathers engineering, legal, and finance to brainstorm potential hazards for NeoCorp's cloud platform.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "Let's list our top threats: 1. Cyber ransomware attack on user DB. 2. Cloud provider outage. 3. Key developer burnout."
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Excellent sources! Remember, risk identification must include sources of risk, areas of impacts, events, causes, and potential consequences."
          }
        ],
        question: "In ISO 31000 Clause 6.4.2 (Risk Identification), what is the primary objective?",
        options: [
          {
            id: "ri_1",
            text: "To find, recognize, and describe risks that might help or prevent an organization from achieving its objectives.",
            isCorrect: true,
            feedback: "Spot on! Identification is comprehensive, capturing both threats (downsides) and opportunities (upsides).",
            isoReference: "ISO 31000:2018 Clause 6.4.2",
            xpGain: 150
          },
          {
            id: "ri_2",
            text: "To punish employees who make mistakes.",
            isCorrect: false,
            feedback: "Blame culture destroys risk reporting and transparency.",
            xpGain: 10
          }
        ],
        explanation: "Risk identification involves finding all potential risks regardless of whether their source is under the organization's control."
      },
      {
        id: "ch4_sc2",
        title: "Scene 2: Risk Matrix Workshop",
        subtitle: "Practice calculating Inherent Risk using Likelihood and Consequence scales.",
        dialogues: [
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "serious",
            text: "Now we analyze! If a data breach has a Consequence rating of 5 (Catastrophic) and a Likelihood rating of 3 (Possible), what is our risk level?"
          },
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "5 multiplied by 3 gives us 15... That falls straight into the 'High / Critical' risk zone!"
          }
        ],
        question: "What does Risk Analysis (Clause 6.4.3) primarily focus on understanding?",
        options: [
          {
            id: "ra_1",
            text: "The nature of risk and its characteristics, including likelihood and consequence levels.",
            isCorrect: true,
            feedback: "Correct! Risk analysis develops an understanding of the risk, considering causes, likelihoods, consequences, and existing controls.",
            isoReference: "ISO 31000:2018 Clause 6.4.3",
            xpGain: 150
          },
          {
            id: "ra_2",
            text: "Firing employees immediately when a risk score exceeds 10.",
            isCorrect: false,
            feedback: "Risk analysis informs treatment decisions, not arbitrary punitive actions.",
            xpGain: 10
          }
        ],
        explanation: "Risk analysis provides the input for risk evaluation and decisions on whether risks need treatment."
      },
      {
        id: "ch4_sc3",
        title: "Scene 3: Risk Evaluation & Prioritization",
        subtitle: "Comparing analysis results with established risk criteria (Clause 6.4.4).",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "We have 50 identified risks on our spreadsheet. How do we decide which ones get funded for mitigation first?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Risk Evaluation (Clause 6.4.4)! We compare our analysis results against our risk criteria to prioritize which risks require immediate treatment."
          }
        ],
        question: "What is the primary outcome of Risk Evaluation (ISO 31000 Clause 6.4.4)?",
        options: [
          {
            id: "re_1",
            text: "A decision about whether risk needs treatment, its priority, and whether to undertake further analysis.",
            isCorrect: true,
            feedback: "Spot on! Evaluation bridges analysis and treatment by prioritizing action items.",
            isoReference: "ISO 31000:2018 Clause 6.4.4",
            xpGain: 150
          },
          {
            id: "re_2",
            text: "Canceling all projects to eliminate uncertainty entirely.",
            isCorrect: false,
            feedback: "Uncertainty cannot be eliminated; risk evaluation prioritizes resource allocation.",
            xpGain: 10
          }
        ],
        explanation: "Risk evaluation supports decision-making by comparing risk levels against established criteria to determine priorities."
      },
      {
        id: "ch4_sc4",
        title: "Scene 4: The Holistic Assessment Loop",
        subtitle: "Integrating Identification, Analysis, and Evaluation into a seamless workflow.",
        dialogues: [
          {
            speaker: "CTO",
            avatar: "👨‍💻",
            expression: "serious",
            text: "Can we skip risk analysis and jump straight from identification to treatment?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "serious",
            text: "Never! Skipping analysis leads to treating ghost risks while missing catastrophic blind spots."
          }
        ],
        question: "Why is the complete three-step Risk Assessment process (Identification, Analysis, Evaluation) mandatory?",
        options: [
          {
            id: "complete_ra",
            text: "Because each step builds critical understanding: finding the risk, measuring its severity, and deciding priority.",
            isCorrect: true,
            feedback: "Correct! The three steps form an interconnected triad ensuring rigorous decision-making.",
            isoReference: "ISO 31000:2018 Clause 6.4",
            xpGain: 150
          },
          {
            id: "complete_rb",
            text: "It is just paperwork required by auditors.",
            isCorrect: false,
            feedback: "Risk assessment directly protects organizational value and operational continuity.",
            xpGain: 10
          }
        ],
        explanation: "Risk assessment is the core analytical engine of ISO 31000, ensuring informed and structured risk decisions."
      }
    ]
  },
  {
    id: 5,
    title: "Act V: Risk Treatment & Action Strategies",
    subtitle: "Choosing how to respond: Avoid, Retain, Share, Modify, or Take on more risk.",
    summary: "Master ISO 31000 Clause 6.5 (Risk Treatment)—evaluating options, formulating treatment plans, and assessing residual risk.",
    comicCoverQuote: "We don't just stand there when danger strikes—we treat, mitigate, and conquer!",
    badgeName: "Treatment Titan",
    estimatedMinutes: 14,
    scenarios: [
      {
        id: "ch5_sc1",
        title: "Scene 1: The Treatment Menu",
        subtitle: "NeoCorp's legacy server poses severe cybersecurity risks. What treatment option should Alex select?",
        dialogues: [
          {
            speaker: "CTO",
            avatar: "👨‍💻",
            expression: "serious",
            text: "Updating the legacy server costs $500,000. Doing nothing risks a $5M ransomware penalty. Buying cyber insurance covers $3M of it."
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Let's review our 5 ISO 31000 treatment options: Avoid, Remove source, Change likelihood/consequence, Share (insurance/contracts), or Retain by informed decision!"
          }
        ],
        question: "Which ISO 31000 risk treatment option involves sharing or distributing the risk with another party (e.g., insurance or contracting)?",
        options: [
          {
            id: "rt_1",
            text: "Risk Avoidance",
            isCorrect: false,
            feedback: "Avoidance means deciding not to start or continue the activity that gives rise to the risk.",
            xpGain: 10
          },
          {
            id: "rt_2",
            text: "Risk Sharing (or Transferring)",
            isCorrect: true,
            feedback: "Spot on! Risk sharing involves another party bearing or sharing part of the risk, such as through insurance, contracts, or joint ventures.",
            isoReference: "ISO 31000:2018 Clause 6.5.3",
            xpGain: 150
          },
          {
            id: "rt_3",
            text: "Risk Ignoring",
            isCorrect: false,
            feedback: "Ignoring risk is negligence, not an ISO 31000 treatment option.",
            xpGain: 10
          }
        ],
        explanation: "Risk treatment options can involve one or more of the following: avoiding the risk, taking or increasing risk to pursue an opportunity, removing the risk source, changing likelihood, changing consequences, sharing the risk, or retaining risk by informed choice."
      },
      {
        id: "ch5_sc2",
        title: "Scene 2: Residual Risk Reality Check",
        subtitle: "After implementing multi-factor authentication and cloud backups, Alex checks the residual risk.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "happy",
            text: "Our inherent risk score was 20. After applying our treatment plan, the residual risk score dropped to 4!"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Fantastic! But remember: residual risk must be evaluated against our established risk criteria to decide if it's acceptable."
          }
        ],
        question: "What must be done if the residual risk remains UNACCEPTABLE according to your risk criteria?",
        options: [
          {
            id: "rr_1",
            text: "Change the risk criteria so everything looks acceptable on paper.",
            isCorrect: false,
            feedback: "Falsifying criteria is a severe compliance violation!",
            xpGain: 10
          },
          {
            id: "rr_2",
            text: "Generate further risk treatments, reconsider avoidance, or implement additional controls.",
            isCorrect: true,
            feedback: "Correct! If residual risk is unacceptable, further treatment is mandatory.",
            isoReference: "ISO 31000:2018 Clause 6.5.4",
            xpGain: 150
          }
        ],
        explanation: "Residual risk evaluation determines whether remaining risks are tolerable. If not, additional treatment cycles are required."
      },
      {
        id: "ch5_sc3",
        title: "Scene 3: Formulating Treatment Plans (Clause 6.5.2)",
        subtitle: "Structuring action plans for NeoCorp's chosen risk treatments.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "What elements must be included in an ISO 31000 risk treatment plan?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Proposed actions, resource requirements, responsibilities, performance measures, deadlines, and reporting timelines!"
          }
        ],
        question: "According to ISO 31000 Clause 6.5.2, what is a key requirement of a risk treatment plan?",
        options: [
          {
            id: "tp_1",
            text: "It should specify proposed actions, responsibilities, timelines, and how actions will be implemented and measured.",
            isCorrect: true,
            feedback: "Spot on! Treatment plans must be actionable, accountable, and measurable.",
            isoReference: "ISO 31000:2018 Clause 6.5.2",
            xpGain: 150
          },
          {
            id: "tp_2",
            text: "It should be kept secret from department managers.",
            isCorrect: false,
            feedback: "Transparency and inclusion are core principles of ISO 31000.",
            xpGain: 10
          }
        ],
        explanation: "Treatment plans bridge strategy and execution by detailing who does what, when, and with what resources."
      },
      {
        id: "ch5_sc4",
        title: "Scene 4: Pursuing Opportunity Risks",
        subtitle: "Using risk treatment to take on positive uncertainty for strategic gain.",
        dialogues: [
          {
            speaker: "CEO Marcus",
            avatar: "👔",
            expression: "thinking",
            text: "Can we use risk treatment to consciously take on *more* risk to enter a lucrative new international market?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "happy",
            text: "Absolutely! ISO 31000 explicitly allows taking or increasing risk to pursue an attractive opportunity."
          }
        ],
        question: "Under ISO 31000 Clause 6.5.1, is risk treatment restricted solely to reducing negative threats?",
        options: [
          {
            id: "opp_1",
            text: "No, treatment can also involve taking or increasing risk in order to pursue a lucrative opportunity.",
            isCorrect: true,
            feedback: "Correct! Risk management embraces both upside opportunities and downside threats.",
            isoReference: "ISO 31000:2018 Clause 6.5.1",
            xpGain: 150
          },
          {
            id: "opp_2",
            text: "Yes, risk management is strictly about eliminating all hazards.",
            isCorrect: false,
            feedback: "Eliminating all risk means zero innovation and business stagnation.",
            xpGain: 10
          }
        ],
        explanation: "Risk treatment includes taking or increasing risk to capture opportunities, perfectly reflecting value creation."
      }
    ]
  },
  {
    id: 6,
    title: "Act VI: Monitoring, Review, Recording & Reporting",
    subtitle: "The endless vigilance loop and institutional memory of risk management.",
    summary: "Master ISO 31000 Clause 6.6 & 6.7—Continuous monitoring, review cycles, risk registers, and executive reporting.",
    comicCoverQuote: "The mission never ends! Vigilance today ensures survival and prosperity tomorrow.",
    badgeName: "Risk Master Supreme",
    estimatedMinutes: 12,
    scenarios: [
      {
        id: "ch6_sc1",
        title: "Scene 1: The Living Risk Register",
        subtitle: "Alex presents NeoCorp's newly updated Risk Register to the Board of Directors.",
        dialogues: [
          {
            speaker: "Board Member",
            avatar: "🧐",
            expression: "serious",
            text: "Why is this risk register a living document instead of an annual PDF report?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Because markets change, tech evolves, and black swans happen daily! ISO 31000 mandates continuous monitoring and review (Clause 6.6)."
          }
        ],
        question: "According to ISO 31000 Clause 6.6 (Monitoring and Review), what is the primary purpose of continuous review?",
        options: [
          {
            id: "mr_1",
            text: "To ensure and improve the quality and effectiveness of process design and implementation.",
            isCorrect: true,
            feedback: "Spot on! Monitoring and review should take place across all stages of the risk management process.",
            isoReference: "ISO 31000:2018 Clause 6.6",
            xpGain: 150
          },
          {
            id: "mr_2",
            text: "To blame department heads when unforeseen events occur.",
            isCorrect: false,
            feedback: "Monitoring is about learning and adaptation, not blame.",
            xpGain: 10
          }
        ],
        explanation: "Monitoring and review ensure that controls remain effective and that changing contexts are rapidly captured."
      },
      {
        id: "ch6_sc2",
        title: "Scene 2: Recording and Reporting (Clause 6.7)",
        subtitle: "Wrapping up NeoCorp's transformation into a world-class risk-resilient organization.",
        dialogues: [
          {
            speaker: "Marcus (CEO)",
            avatar: "👔",
            expression: "happy",
            text: "Alex, Captain Risk—NeoCorp's resilience is soaring. Our stakeholders trust us, our supply chain is diversified, and our risk culture is thriving!"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "That is the true power of ISO 31000! Now, Alex... are you ready for the ultimate Certification Exam?"
          }
        ],
        question: "Why does ISO 31000 emphasize recording and reporting risk management activities (Clause 6.7)?",
        options: [
          {
            id: "rrp_1",
            text: "To communicate risk results throughout the organization, inform decision-making, and assist stakeholders in fulfilling their responsibilities.",
            isCorrect: true,
            feedback: "Correct! Transparent reporting ensures organizational alignment and accountability.",
            isoReference: "ISO 31000:2018 Clause 6.7",
            xpGain: 150
          },
          {
            id: "rrp_2",
            text: "To hide negative audit findings from the public.",
            isCorrect: false,
            feedback: "Transparency and integrity are core tenets of ISO 31000 governance.",
            xpGain: 10
          }
        ],
        explanation: "Recording and reporting activities communicate risk management results, support decision-making, and contribute to continuous organizational learning."
      },
      {
        id: "ch6_sc3",
        title: "Scene 3: Capturing Emerging Risks",
        subtitle: "Setting up radar systems for black swan events and market volatility.",
        dialogues: [
          {
            speaker: "Alex",
            avatar: "🧑‍💻",
            expression: "thinking",
            text: "How do we detect unpredictable macroeconomic shocks before they hit NeoCorp?"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "By combining best available information (Principle f) with dynamic monitoring cycles (Clause 6.6)."
          }
        ],
        question: "What role does dynamic monitoring play in managing emerging risks?",
        options: [
          {
            id: "em_1",
            text: "It enables rapid detection of changes in context so risk registers and treatment plans can adapt in real-time.",
            isCorrect: true,
            feedback: "Spot on! Dynamic monitoring ensures organizational agility against fast-moving threats.",
            isoReference: "ISO 31000:2018 Clause 6.6",
            xpGain: 150
          },
          {
            id: "em_2",
            text: "It freezes all business operations until markets stabilize.",
            isCorrect: false,
            feedback: "Freezing operations halts business; dynamic monitoring informs agile navigation.",
            xpGain: 10
          }
        ],
        explanation: "Continuous monitoring guarantees that risk management is a living, responsive capability."
      },
      {
        id: "ch6_sc4",
        title: "Scene 4: Institutional Risk Culture",
        subtitle: "Embedding ISO 31000 into NeoCorp's permanent DNA.",
        dialogues: [
          {
            speaker: "Marcus (CEO)",
            avatar: "👔",
            expression: "happy",
            text: "Team, we have completed our journey. Risk management is no longer a checklist—it is NeoCorp's superpower!"
          },
          {
            speaker: "Captain Risk",
            avatar: "🦸‍♂️",
            expression: "confident",
            text: "Well spoken, CEO! You are now fully certified in ISO 31000:2018 principles, framework, and process."
          }
        ],
        question: "What is the ultimate cultural hallmark of a mature ISO 31000 organization?",
        options: [
          {
            id: "cul_1",
            text: "Risk-informed decision-making is embedded across every employee's daily actions and strategic planning.",
            isCorrect: true,
            feedback: "Correct! Maturity means risk management is a natural, value-creating habit across the entire organization.",
            isoReference: "ISO 31000:2018 Clause 4 & 5",
            xpGain: 150
          },
          {
            id: "cul_2",
            text: "Fear of taking any action without executive permission.",
            isCorrect: false,
            feedback: "Fear paralyzes innovation; mature risk culture empowers intelligent, calculated action.",
            xpGain: 10
          }
        ],
        explanation: "A healthy risk culture balances empowerment, transparency, and structured risk governance."
      }
    ]
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "Risk",
    definition: "Effect of uncertainty on objectives. An effect is a deviation from the expected—positive and/or negative.",
    isoClause: "ISO 31000:2018 Clause 3.1"
  },
  {
    term: "Risk Management",
    definition: "Coordinated activities to direct and control an organization with regard to risk.",
    isoClause: "ISO 31000:2018 Clause 3.2"
  },
  {
    term: "Risk Appetite",
    definition: "Amount and type of risk that an organization is willing to pursue or retain.",
    isoClause: "ISO 31000:2018 Clause 3.7"
  },
  {
    term: "Risk Criteria",
    definition: "Terms of reference against which the significance of a risk is evaluated.",
    isoClause: "ISO 31000:2018 Clause 3.16"
  },
  {
    term: "Stakeholder",
    definition: "Person or organization that can affect, be affected by, or perceive themselves to be affected by a decision or activity.",
    isoClause: "ISO 31000:2018 Clause 3.13"
  },
  {
    term: "Residual Risk",
    definition: "Risk remaining after risk treatment.",
    isoClause: "ISO 31000:2018 Clause 3.22"
  },
  {
    term: "Risk Assessment",
    definition: "Overall process of risk identification, risk analysis, and risk evaluation.",
    isoClause: "ISO 31000:2018 Clause 3.20"
  },
  {
    term: "Risk Treatment",
    definition: "Process to modify risk (includes avoidance, sharing, retaining, changing likelihood/consequence).",
    isoClause: "ISO 31000:2018 Clause 3.8"
  }
];

export const CERTIFICATION_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    question: "What is the fundamental definition of 'Risk' according to ISO 31000:2018?",
    options: [
      "The probability of financial bankruptcy.",
      "The effect of uncertainty on objectives, which can be positive, negative, or both.",
      "A negative hazard that must be avoided at all costs.",
      "An insurance liability calculation."
    ],
    correctIndex: 1,
    explanation: "ISO 31000 defines risk as the effect of uncertainty on objectives, emphasizing that effects can create positive opportunities or negative threats.",
    clause: "ISO 31000:2018 Clause 3.1"
  },
  {
    id: 2,
    question: "How many core Principles are defined in ISO 31000:2018 to create and protect value?",
    options: ["5 Principles", "7 Principles", "8 Principles", "10 Principles"],
    correctIndex: 2,
    explanation: "ISO 31000 outlines 8 core principles ranging from 'Integrated' and 'Structured' to 'Dynamic' and 'Continual Improvement'.",
    clause: "ISO 31000:2018 Clause 5 (Principles)"
  },
  {
    id: 3,
    question: "What is the primary role of Top Management in the ISO 31000 Framework?",
    options: [
      "Delegating all risk decisions to junior interns.",
      "Demonstrating leadership and commitment by integrating risk into governance and resourcing.",
      "Signing off insurance paperwork once a year.",
      "Eliminating all operational hazards."
    ],
    correctIndex: 1,
    explanation: "Clause 5.2 stresses that leadership and commitment are essential for integrating risk management throughout the organization.",
    clause: "ISO 31000:2018 Clause 5.2"
  },
  {
    id: 4,
    question: "Which of the following best describes 'Risk Criteria'?",
    options: [
      "The exact budget allocated for software testing.",
      "Terms of reference against which the significance of risk is evaluated based on organizational values and objectives.",
      "Legal penalties issued by government regulators.",
      "Employee performance metrics."
    ],
    correctIndex: 1,
    explanation: "Risk criteria define what level of risk is acceptable or unacceptable based on organizational appetite and context.",
    clause: "ISO 31000:2018 Clause 6.3.3"
  },
  {
    id: 5,
    question: "What are the three core sub-processes that comprise 'Risk Assessment' (Clause 6.4)?",
    options: [
      "Planning, Execution, Closure",
      "Risk Identification, Risk Analysis, Risk Evaluation",
      "Avoidance, Sharing, Retention",
      "Monitoring, Review, Reporting"
    ],
    correctIndex: 1,
    explanation: "Risk assessment is the overall process comprising identification, analysis, and evaluation.",
    clause: "ISO 31000:2018 Clause 6.4"
  },
  {
    id: 6,
    question: "When identifying risks (Clause 6.4.2), what should an organization consider?",
    options: [
      "Only financial threats.",
      "Only historical failures from the past 5 years.",
      "Sources of risk, areas of impacts, events, causes, and potential consequences (both positive and negative).",
      "Only risks that insurance companies cover."
    ],
    correctIndex: 2,
    explanation: "Risk identification must be comprehensive, capturing all potential sources, causes, and consequences.",
    clause: "ISO 31000:2018 Clause 6.4.2"
  },
  {
    id: 7,
    question: "What does Risk Analysis (Clause 6.4.3) primarily focus on?",
    options: [
      "Developing an understanding of the risk, including likelihood, consequences, and existing controls.",
      "Firing employees responsible for hazards.",
      "Buying commercial insurance policies.",
      "Eliminating uncertainty entirely."
    ],
    correctIndex: 0,
    explanation: "Risk analysis examines the nature of risk, assessing likelihood and consequence levels to understand severity.",
    clause: "ISO 31000:2018 Clause 6.4.3"
  },
  {
    id: 8,
    question: "What is 'Residual Risk'?",
    options: [
      "The total risk before any treatment is applied.",
      "The risk remaining after risk treatment has been implemented.",
      "Risk that has been completely eliminated.",
      "Uninsured financial debt."
    ],
    correctIndex: 1,
    explanation: "Residual risk is what remains after controls and treatments are applied.",
    clause: "ISO 31000:2018 Clause 3.22"
  },
  {
    id: 9,
    question: "Which treatment option involves transferring or distributing a portion of risk to a third party?",
    options: [
      "Risk Avoidance",
      "Risk Retention",
      "Risk Sharing (Transfer)",
      "Risk Denial"
    ],
    correctIndex: 2,
    explanation: "Risk sharing involves another party bearing or sharing part of the risk (e.g., insurance contracts, joint ventures).",
    clause: "ISO 31000:2018 Clause 6.5.3"
  },
  {
    id: 10,
    question: "What should an organization do if evaluated residual risk exceeds established risk criteria?",
    options: [
      "Ignore it and hope for the best.",
      "Modify the risk criteria so it looks acceptable.",
      "Implement further risk treatments, reconsider avoidance, or apply additional controls.",
      "Shut down the entire organization."
    ],
    correctIndex: 2,
    explanation: "Unacceptable residual risk requires additional treatment actions until tolerance thresholds are met.",
    clause: "ISO 31000:2018 Clause 6.5.4"
  },
  {
    id: 11,
    question: "What is the purpose of Monitoring and Review (Clause 6.6)?",
    options: [
      "To ensure and improve the quality and effectiveness of risk management process design and implementation.",
      "To micromanage daily employee attendance.",
      "To produce paperwork for annual audits.",
      "To prevent any changes in the business environment."
    ],
    correctIndex: 0,
    explanation: "Monitoring and review ensure continuous learning and adaptation as internal and external contexts evolve.",
    clause: "ISO 31000:2018 Clause 6.6"
  },
  {
    id: 12,
    question: "Why are Recording and Reporting (Clause 6.7) vital components?",
    options: [
      "To hide failures from shareholders.",
      "To communicate risk activities and outcomes, inform decision-making, and assist stakeholders.",
      "To increase administrative bureaucracy.",
      "To comply with tax laws."
    ],
    correctIndex: 1,
    explanation: "Transparent recording and reporting ensure stakeholders have accurate risk insights for informed decision-making.",
    clause: "ISO 31000:2018 Clause 6.7"
  },
  {
    id: 13,
    question: "Which principle states that risk management should be aligned with the organization's governance and objectives?",
    options: [
      "Integrated",
      "Static",
      "Bureaucratic",
      "Isolated"
    ],
    correctIndex: 0,
    explanation: "Principle 1 (Integrated) mandates that risk management is an integral part of all organizational activities.",
    clause: "ISO 31000:2018 Clause 5 (Principle a)"
  },
  {
    id: 14,
    question: "What does 'External Context' encompass?",
    options: [
      "Only the internal breakroom snack budget.",
      "Cultural, social, political, legal, regulatory, technological, and economic environments.",
      "Employee medical records.",
      "Internal server architecture."
    ],
    correctIndex: 1,
    explanation: "External context includes all external environment factors affecting the organization's objectives.",
    clause: "ISO 31000:2018 Clause 6.3.1"
  },
  {
    id: 15,
    question: "What does 'Internal Context' include?",
    options: [
      "Competence, contractual relationships, organizational culture, flows of information, and resource capabilities.",
      "Global stock market indices.",
      "International trade tariffs.",
      "Weather patterns."
    ],
    correctIndex: 0,
    explanation: "Internal context relates to internal structures, capabilities, culture, and governance.",
    clause: "ISO 31000:2018 Clause 6.3.2"
  },
  {
    id: 16,
    question: "Can risk management ever be treated as a standalone, isolated department activity under ISO 31000?",
    options: [
      "Yes, it should be kept strictly separate from operations.",
      "No, it must be integrated into all organizational structures and decision-making.",
      "Only during financial audits.",
      "Only in government agencies."
    ],
    correctIndex: 1,
    explanation: "ISO 31000 explicitly rejects risk silos; risk management is everyone's responsibility and integrated everywhere.",
    clause: "ISO 31000:2018 Clause 5"
  },
  {
    id: 17,
    question: "What is 'Risk Appetite'?",
    options: [
      "How many cups of coffee risk managers drink per day.",
      "The amount and type of risk that an organization is willing to pursue or retain.",
      "The maximum financial penalty allowed by law.",
      "The total insurance deductible."
    ],
    correctIndex: 1,
    explanation: "Risk appetite defines the boundaries of risk an organization is willing to accept in pursuit of value.",
    clause: "ISO 31000:2018 Clause 3.7"
  },
  {
    id: 18,
    question: "What is the primary output of the Risk Evaluation step (Clause 6.4.4)?",
    options: [
      "A comparison of risk analysis results with risk criteria to decide whether treatment is needed.",
      "Immediate termination of high-risk projects.",
      "Automated stock trades.",
      "Signed insurance policies."
    ],
    correctIndex: 0,
    explanation: "Risk evaluation compares analysis results against criteria to prioritize which risks require treatment.",
    clause: "ISO 31000:2018 Clause 6.4.4"
  },
  {
    id: 19,
    question: "Which ISO 31000 principle highlights human and cultural factors?",
    options: [
      "Principle 7: Human and cultural factors significantly influence all levels of risk management.",
      "Principle 3: Machines make better risk decisions than humans.",
      "Principle 8: Culture can be ignored if metrics are good.",
      "None of the above."
    ],
    correctIndex: 0,
    explanation: "Principle g explicitly recognizes that human behavior and culture heavily shape risks and responses.",
    clause: "ISO 31000:2018 Clause 5 (Principle g)"
  },
  {
    id: 20,
    question: "How does ISO 31000 define the relationship between risk and opportunity?",
    options: [
      "Risk is exclusively negative; opportunity is entirely separate.",
      "Uncertainty affects objectives, creating both threats (negative effects) and opportunities (positive effects).",
      "Opportunities have zero risk.",
      "Risk only applies to financial losses."
    ],
    correctIndex: 1,
    explanation: "Risk is the effect of uncertainty on objectives—uncertainty can create both downside threats and upside opportunities.",
    clause: "ISO 31000:2018 Clause 3.1"
  },
  {
    id: 21,
    question: "What does 'Risk Avoidance' mean as a treatment option?",
    options: [
      "Ignoring the risk until it goes away.",
      "Deciding not to start or continue the activity that gives rise to the risk.",
      "Insuring the risk with a third party.",
      "Accepting the risk without controls."
    ],
    correctIndex: 1,
    explanation: "Avoidance stops the risk-generating activity entirely.",
    clause: "ISO 31000:2018 Clause 6.5.3"
  },
  {
    id: 22,
    question: "What is the role of 'Best Available Information' in ISO 31000 (Principle f)?",
    options: [
      "Risk inputs should be based on historical data, experience, feedback, and forecasts while acknowledging limitations.",
      "Decisions must rely exclusively on rumors and social media.",
      "Information is optional if leadership has good intuition.",
      "Only use information that is 100 years old."
    ],
    correctIndex: 0,
    explanation: "Principle f mandates that risk management is based on current and historical information, expert input, and realistic expectations.",
    clause: "ISO 31000:2018 Clause 5 (Principle f)"
  },
  {
    id: 23,
    question: "Who is ultimately accountable for risk management within an organization according to ISO 31000?",
    options: [
      "The external auditor.",
      "The junior risk intern.",
      "Top management and governance bodies.",
      "The insurance broker."
    ],
    correctIndex: 2,
    explanation: "Top management retains ultimate accountability for ensuring risk management is integrated and effective.",
    clause: "ISO 31000:2018 Clause 5.2"
  },
  {
    id: 24,
    question: "What is the primary benefit of the 'Continual Improvement' principle in ISO 31000?",
    options: [
      "It ensures the organization constantly learns, adapts, and enhances its risk management framework as conditions change.",
      "It allows the organization to stop doing risk assessments after year one.",
      "It guarantees zero financial loss forever.",
      "It eliminates the need for employee training."
    ],
    correctIndex: 0,
    explanation: "Continual improvement ensures maturity, resilience, and adaptability against emerging threats and opportunities.",
    clause: "ISO 31000:2018 Clause 5 (Principle h)"
  },
  {
    id: 25,
    question: "What is the ultimate outcome of successfully mastering and implementing ISO 31000:2018?",
    options: [
      "Achieving absolute certainty in all future business ventures.",
      "Creating and protecting value, making informed decisions, and thriving amidst uncertainty.",
      "Eliminating all regulatory oversight.",
      "Reducing staff size to zero."
    ],
    correctIndex: 1,
    explanation: "ISO 31000 empowers organizations to navigate uncertainty with confidence, creating and protecting enduring value.",
    clause: "ISO 31000:2018 Clause 4"
  },
  {
    id: 26,
    question: "Which ISO 31000 clause defines the overarching architecture and design of the Risk Management Framework?",
    options: ["Clause 4", "Clause 5", "Clause 6.3", "Clause 7"],
    correctIndex: 1,
    explanation: "Clause 5 covers the Framework, including mandate, commitment, design, implementation, and evaluation.",
    clause: "ISO 31000:2018 Clause 5"
  },
  {
    id: 27,
    question: "What does 'Inclusive' (Principle d) mean in the context of ISO 31000?",
    options: [
      "Involving appropriate and timely stakeholder involvement to ensure knowledge, views, and perceptions are considered.",
      "Including external audit firms in executive payroll.",
      "Mandating that all employees attend weekly parties.",
      "None of the above."
    ],
    correctIndex: 0,
    explanation: "Inclusiveness ensures diverse perspectives enhance risk awareness and informed decision-making.",
    clause: "ISO 31000:2018 Clause 5 (Principle d)"
  },
  {
    id: 28,
    question: "What is the distinction between 'Risk Appetite' and 'Risk Tolerance'?",
    options: [
      "There is zero difference; they are exact synonyms.",
      "Risk appetite is the broader pursuit/retention willingness, while risk tolerance is the specific variance boundary around objectives.",
      "Risk tolerance is set by junior staff, risk appetite by external auditors.",
      "Risk appetite only applies to financial debt."
    ],
    correctIndex: 1,
    explanation: "Appetite reflects overarching pursuit willingness, whereas tolerance specifies measurable boundaries of acceptable variation.",
    clause: "ISO 31000:2018 Clause 3.7"
  },
  {
    id: 29,
    question: "How does ISO 31000 treat external legal and regulatory obligations?",
    options: [
      "They can be ignored if profits are high.",
      "They form a critical component of external context and must be factored into risk criteria.",
      "They replace the need for risk management entirely.",
      "They only apply to government entities."
    ],
    correctIndex: 1,
    explanation: "Legal and regulatory compliance is part of the external context and directly shapes risk criteria.",
    clause: "ISO 31000:2018 Clause 6.3.1"
  },
  {
    id: 30,
    question: "What is the primary function of a Risk Owner?",
    options: [
      "To purchase insurance policies.",
      "The person or entity with accountability and authority to manage a specific risk.",
      "To audit financial statements annually.",
      "To eliminate all organizational uncertainty."
    ],
    correctIndex: 1,
    explanation: "Risk owners are accountable for monitoring and treating specific assigned risks.",
    clause: "ISO 31000:2018 Clause 3.4"
  },
  {
    id: 31,
    question: "When should risk management be integrated into organizational decision-making?",
    options: [
      "Only after a crisis occurs.",
      "At all levels and across all strategic, operational, and project decisions.",
      "Once every ten years during board elections.",
      "Only in financial departments."
    ],
    correctIndex: 1,
    explanation: "Principle 1 (Integrated) requires risk management to be part of all organizational activities and decision-making.",
    clause: "ISO 31000:2018 Clause 5 (Principle a)"
  },
  {
    id: 32,
    question: "What does 'Structured and Comprehensive' (Principle b) achieve?",
    options: [
      "It ensures consistent, comparable, and effective risk management outcomes.",
      "It maximizes bureaucratic paperwork.",
      "It slows down business operations intentionally.",
      "It prevents any innovation."
    ],
    correctIndex: 0,
    explanation: "A structured and comprehensive approach ensures no critical hazards or opportunities are overlooked.",
    clause: "ISO 31000:2018 Clause 5 (Principle b)"
  },
  {
    id: 33,
    question: "Can an organization have zero residual risk?",
    options: [
      "Yes, if enough insurance is purchased.",
      "No, residual risk almost always remains because uncertainty cannot be 100% eradicated.",
      "Yes, by shutting down all operations.",
      "Only in software engineering."
    ],
    correctIndex: 1,
    explanation: "Some degree of residual risk remains after treatment, which must be consciously retained or further treated.",
    clause: "ISO 31000:2018 Clause 6.5.4"
  },
  {
    id: 34,
    question: "What is the role of 'Human and Cultural Factors' in risk management (Principle g)?",
    options: [
      "Human behavior and culture heavily influence how risks are perceived, communicated, and managed.",
      "They are irrelevant to technical risk scores.",
      "They only matter in human resources departments.",
      "They can be completely automated away by algorithms."
    ],
    correctIndex: 0,
    explanation: "Human capabilities, perceptions, and cultural norms shape every facet of organizational risk management.",
    clause: "ISO 31000:2018 Clause 5 (Principle g)"
  },
  {
    id: 35,
    question: "What is the relationship between ISO 31000 and other management system standards (e.g., ISO 9001, ISO 27001)?",
    options: [
      "ISO 31000 conflicts with all other ISO standards.",
      "ISO 31000 provides the overarching risk management guidance that integrates seamlessly with specialized management systems.",
      "ISO 31000 replaces all quality management standards.",
      "They have no relationship."
    ],
    correctIndex: 1,
    explanation: "ISO 31000 is designed as a universal risk framework that integrates with any management standard.",
    clause: "ISO 31000:2018 Clause 1"
  },
  {
    id: 36,
    question: "What is the primary danger of operating without established risk criteria?",
    options: [
      "Inconsistent risk evaluations, subjective decision-making, and misallocated resources.",
      "Higher corporate tax rates.",
      "Slower internet speeds.",
      "Increased printer ink usage."
    ],
    correctIndex: 0,
    explanation: "Without objective criteria, different teams evaluate identical risks inconsistently.",
    clause: "ISO 31000:2018 Clause 6.3.3"
  },
  {
    id: 37,
    question: "How does ISO 31000 define 'Controls'?",
    options: [
      "Measures that maintain and/or modify risk.",
      "Police officers stationed in the lobby.",
      "Software firewalls only.",
      "Strict executive censorship."
    ],
    correctIndex: 0,
    explanation: "Controls encompass any process, policy, device, practice, or other conditions that modify risk.",
    clause: "ISO 31000:2018 Clause 3.8"
  },
  {
    id: 38,
    question: "What should happen when an external context factor (such as a new geopolitical regulation) changes?",
    options: [
      "Ignore it until the annual audit.",
      "Review and update context, risk identification, and treatment plans dynamically.",
      "Sue the government.",
      "Close the business."
    ],
    correctIndex: 1,
    explanation: "Dynamic monitoring ensures that changes in internal and external context trigger timely updates.",
    clause: "ISO 31000:2018 Clause 6.6"
  },
  {
    id: 39,
    question: "What is the purpose of recording risk management activities (Clause 6.7)?",
    options: [
      "To build institutional memory, demonstrate accountability, and facilitate continuous learning.",
      "To fill up file cabinets with unread paper.",
      "To increase office storage costs.",
      "To comply with fictional laws."
    ],
    correctIndex: 0,
    explanation: "Documentation ensures continuity, accountability, and traceability of risk decisions over time.",
    clause: "ISO 31000:2018 Clause 6.7"
  },
  {
    id: 40,
    question: "Which of the following is an example of Risk Modification (Changing likelihood or consequence)?",
    options: [
      "Installing sprinkler systems to reduce the consequence of a fire.",
      "Shutting down the company permanently to avoid work.",
      "Ignoring fire safety codes entirely.",
      "Buying lottery tickets."
    ],
    correctIndex: 0,
    explanation: "Modifying risk alters likelihood or consequence through preventive or mitigative controls.",
    clause: "ISO 31000:2018 Clause 6.5.3"
  },
  {
    id: 41,
    question: "What is the role of communication and consultation (Clause 6.1) during the risk process?",
    options: [
      "To assist relevant stakeholders in understanding risk, the basis on which decisions are made, and why particular actions are required.",
      "To broadcast advertisements to the public.",
      "To hold silent meetings where no one speaks.",
      "To negotiate salary bonuses."
    ],
    correctIndex: 0,
    explanation: "Communication and consultation engage internal and external stakeholders throughout all stages of risk management.",
    clause: "ISO 31000:2018 Clause 6.1"
  },
  {
    id: 42,
    question: "Why must risk management be dynamic (Principle e)?",
    options: [
      "Because risks emerge, change, or vanish as external and internal contexts evolve.",
      "Because static documents look boring.",
      "Because software updates require it.",
      "It does not need to be dynamic."
    ],
    correctIndex: 0,
    explanation: "Dynamic risk management anticipates and responds to real-time contextual changes.",
    clause: "ISO 31000:2018 Clause 5 (Principle e)"
  },
  {
    id: 43,
    question: "What is the primary risk of treating risk management as a once-a-year compliance exercise?",
    options: [
      "Blind spots develop, emerging threats go unnoticed, and organizational resilience collapses.",
      "Saved administrative expenses.",
      "Happier employees.",
      "Faster product delivery."
    ],
    correctIndex: 0,
    explanation: "Periodic compliance checklists fail to capture dynamic operational hazards and strategic shifts.",
    clause: "ISO 31000:2018 Clause 5 & 6.6"
  },
  {
    id: 44,
    question: "How does ISO 31000 view the role of expert judgment and historical data?",
    options: [
      "Both contribute to the 'best available information' principle, balancing experience with objective data.",
      "Expert judgment is strictly prohibited.",
      "Historical data is completely useless.",
      "Only gut feelings matter."
    ],
    correctIndex: 0,
    explanation: "Best available information leverages both empirical data and expert insights while acknowledging limitations.",
    clause: "ISO 31000:2018 Clause 5 (Principle f)"
  },
  {
    id: 45,
    question: "What is the distinction between Inherent Risk and Residual Risk?",
    options: [
      "Inherent risk is before treatment; residual risk is what remains after treatment.",
      "They are identical terms.",
      "Inherent risk is insured; residual risk is illegal.",
      "Residual risk is before treatment; inherent risk is after."
    ],
    correctIndex: 0,
    explanation: "Inherent risk is raw exposure before controls; residual risk is net exposure after treatment controls.",
    clause: "ISO 31000:2018 Clause 3.22"
  },
  {
    id: 46,
    question: "What does NeoCorp's successful adoption of ISO 31000 ultimately demonstrate?",
    options: [
      "That structured risk management protects value, fosters trust, and ensures long-term resilience.",
      "That paperwork can replace business strategy.",
      "That uncertainty can be completely annihilated.",
      "That insurance companies run the company."
    ],
    correctIndex: 0,
    explanation: "ISO 31000 empowers organizations to thrive amidst uncertainty through structured value creation and protection.",
    clause: "ISO 31000:2018 Clause 4"
  },
  {
    id: 47,
    question: "Who should participate in Risk Identification workshops according to ISO 31000 inclusivity principles?",
    options: [
      "A multidisciplinary team of stakeholders across different operational functions.",
      "Only the Chief Executive Officer.",
      "Only external IT contractors.",
      "Only internal auditors."
    ],
    correctIndex: 0,
    explanation: "Inclusiveness requires diverse cross-functional perspectives to capture comprehensive risk insights.",
    clause: "ISO 31000:2018 Clause 5 (Principle d) & 6.4.2"
  },
  {
    id: 48,
    question: "What is the ultimate goal of the ISO 31000 certification exam and simulation?",
    options: [
      "To equip you with practical, rigorous mastery of ISO 31000 principles, framework, and process to lead risk resilience.",
      "To memorize random clause numbers without understanding.",
      "To pass time during breaks.",
      "To buy software."
    ],
    correctIndex: 0,
    explanation: "The simulation provides deep, immersive mastery of ISO 31000 risk management for real-world application.",
    clause: "ISO 31000:2018 Overview"
  },
  {
    id: 49,
    question: "Which ISO 31000 clause explicitly covers Risk Treatment selection and implementation?",
    options: ["Clause 5.2", "Clause 6.3", "Clause 6.5", "Clause 6.7"],
    correctIndex: 2,
    explanation: "Clause 6.5 governs risk treatment options, treatment plans, and residual risk evaluation.",
    clause: "ISO 31000:2018 Clause 6.5"
  },
  {
    id: 50,
    question: "What is the golden rule of ISO 31000 risk management?",
    options: [
      "Risk management creates and protects value across all organizational activities.",
      "Never take any risks ever.",
      "Outsource all liability to insurance firms.",
      "Rely entirely on luck and intuition."
    ],
    correctIndex: 0,
    explanation: "Creating and protecting value is the foundational core mandate of ISO 31000:2018.",
    clause: "ISO 31000:2018 Clause 4"
  }
];
