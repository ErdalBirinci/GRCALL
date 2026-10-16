import { Chapter, InventoryItem, AuditCase, QuizQuestion } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    code: 'ISO 14064-1: PART 1',
    title: 'Foundations & Organizational Boundaries',
    description: 'Master the core principles of greenhouse gas accounting, organizational boundaries (operational vs. financial control, equity share), setting the baseline, and materiality.',
    estimatedMinutes: 15,
    iconName: 'Globe',
    scenarios: [
      {
        id: 'c1_s1',
        title: 'Episode 1: The Carbon Awakening at EcoCorp',
        subtitle: 'Meet Eco-Detective Maya and Dr. Carbon in the boardroom.',
        heroImageKeyword: 'factory board room',
        dialogues: [
          {
            id: 'd1',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'Listen up team! Global carbon regulations are tightening faster than a supercomputer cooling loop. If EcoCorp wants to survive the 2030 green transition, we need absolute mastery of ISO 14064-1!',
            soundEffect: 'BAM!',
            emotion: 'excited'
          },
          {
            id: 'd2',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Don’t worry, Dr. Carbon! I have my ISO 14064-1 standard handbook right here. Before we count a single molecule of CO2, we must define our Organizational Boundaries with surgical precision.',
            soundEffect: 'ZAP!',
            emotion: 'success'
          },
          {
            id: 'd3',
            speaker: 'CFO Sterling',
            avatar: '👔',
            text: 'Hold on! We own 40% of a logistics warehouse in Rotterdam, 100% of our main assembly plant in Munich, and we lease a fleet of delivery vans. How do we account for all of them under ISO 14064?',
            soundEffect: 'QUESTION!',
            emotion: 'thinking'
          }
        ],
        interactivePrompt: {
          question: 'Under ISO 14064-1, what are the three recognized approaches for establishing organizational boundaries?',
          options: [
            {
              text: 'Equity Share, Financial Control, and Operational Control',
              isCorrect: true,
              feedback: 'Spot on! ISO 14064-1 allows organizations to choose between Equity Share, Financial Control, or Operational Control.'
            },
            {
              text: 'Revenue Share, Headcount Ratio, and Geographic Zone',
              isCorrect: false,
              feedback: 'Incorrect. Revenue and headcount are not boundary consolidation approaches in ISO 14064.'
            },
            {
              text: 'Scope 1, Scope 2, and Scope 3 Boundaries',
              isCorrect: false,
              feedback: 'Incorrect. Scope 1, 2, and 3 refer to operational categorization (emissions types), not organizational boundaries.'
            }
          ]
        }
      },
      {
        id: 'c1_s2',
        title: 'Episode 2: Control vs. Equity in the Boardroom',
        subtitle: 'Deciding the boundary consolidation methodology.',
        heroImageKeyword: 'office meeting',
        dialogues: [
          {
            id: 'd4',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Great question CFO Sterling! If we use **Operational Control**, EcoCorp accounts for 100% of emissions from facilities where we have the full authority to introduce and implement our operating policies.',
            soundEffect: 'CALC!',
            emotion: 'excited'
          },
          {
            id: 'd5',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'And if we use **Financial Control**, we account for 100% if we have financial control (directing financial and business policies to gain economic benefits). **Equity Share** reflects our percentage economic interest.',
            soundEffect: 'POW!',
            emotion: 'success'
          }
        ],
        interactivePrompt: {
          question: 'When should an organization choose Equity Share over Operational Control?',
          options: [
            {
              text: 'When financial investments and joint ventures dictate that emissions should be shared strictly proportional to equity ownership.',
              isCorrect: true,
              feedback: 'Correct! Equity share aligns reporting with financial ownership stakes across complex joint ventures.'
            },
            {
              text: 'When the company wants to hide its emissions completely.',
              isCorrect: false,
              feedback: 'Incorrect. ISO 14064 forbids hiding emissions; all consolidation methods require transparent disclosure.'
            },
            {
              text: 'When there are no leased assets in the portfolio.',
              isCorrect: false,
              feedback: 'Incorrect. Consolidation choice depends on organizational structure, not leasing status alone.'
            }
          ]
        }
      },
      {
        id: 'c1_s3',
        title: 'Episode 3: Setting the Base Year Benchmark',
        subtitle: 'Establishing the historical baseline for emission targets.',
        heroImageKeyword: 'historical charts',
        dialogues: [
          {
            id: 'd_c1_3_1',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Now that our organizational perimeter is set, we must select our **Base Year**. This is our historical benchmark year against which all future carbon reductions will be measured.',
            soundEffect: 'BAM!',
            emotion: 'excited'
          },
          {
            id: 'd_c1_3_2',
            speaker: 'CFO Sterling',
            avatar: '👔',
            text: 'Can we pick 2015 when our factory was running at half-capacity to make our current emissions look impressive?',
            soundEffect: 'WAIT!',
            emotion: 'thinking'
          },
          {
            id: 'd_c1_3_3',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'Absolutely not! ISO 14064-1 requires reliable, verifiable data and accurate representation. Picking an unrepresentative base year violates the core principle of accuracy and transparency.',
            soundEffect: 'ZAP!',
            explanation: 'Base year data must be backed by verifiable records and accurately reflect normal operational conditions.'
          }
        ],
        quiz: [
          {
            id: 'q1',
            question: 'An organization uses the Operational Control approach. It leases a warehouse where it has full authority over safety and operating procedures, but owns only 20% equity. What percentage of the warehouse emissions must be reported?',
            options: [
              '20% (matching equity share)',
              '100% (because it has operational control)',
              '0% (because leased assets are never reported)',
              '50% (industry average)'
            ],
            correctIndex: 1,
            explanation: 'Under operational control, if the organization has full operational authority over the facility, 100% of the emissions from that facility are reported under Scope 1 & 2.'
          },
          {
            id: 'q2',
            question: 'What is the primary purpose of setting a Base Year in ISO 14064-1?',
            options: [
              'To pay taxes based on historical output',
              'To establish a reference point against which greenhouse gas emissions performance can be tracked over time',
              'To comply with financial auditing standards only',
              'To calculate employee salaries'
            ],
            correctIndex: 1,
            explanation: 'The base year provides a consistent historical baseline to compare emissions trends over multi-year reduction targets.'
          },
          {
            id: 'q3',
            question: 'Which ISO 14064-1 principle ensures that the GHG inventory appropriately reflects the greenhouse gas emissions of the company and serves the decision-making needs of users?',
            options: ['Relevance', 'Randomness', 'Speed', 'Confidentiality'],
            correctIndex: 0,
            explanation: 'Relevance is the foundational principle ensuring boundaries and data fit user and organizational needs.'
          }
        ]
      },
      {
        id: 'c1_s4',
        title: 'Episode 4: Significance Thresholds & Exclusions',
        subtitle: 'Deciding what to include or exclude without violating completeness.',
        heroImageKeyword: 'data screening',
        dialogues: [
          {
            id: 'd_c1_4_1',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Some minor emission sources in our remote regional office consume negligible energy. Can we exclude them?',
            soundEffect: 'THINK!',
            emotion: 'neutral'
          },
          {
            id: 'd_c1_4_2',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'We can exclude minor sources only if their cumulative impact falls below our defined significance threshold, and we must document and justify every single exclusion in our GHG report!',
            soundEffect: 'EXACT!',
            explanation: 'Completeness is mandatory under ISO 14064-1. Any exclusion must be justified and quantified if material.'
          }
        ],
        interactivePrompt: {
          question: 'If an exclusion is made under ISO 14064-1, what is required in the final GHG report?',
          options: [
            {
              text: 'Clear justification and documentation explaining why the source was excluded.',
              isCorrect: true,
              feedback: 'Correct! Transparency requires all exclusions to be justified.'
            },
            {
              text: 'Hiding the exclusion so auditors do not notice.',
              isCorrect: false,
              feedback: 'Incorrect. Hiding omissions leads to immediate verification failure.'
            },
            {
              text: 'Paying a penalty fee to the ISO committee.',
              isCorrect: false,
              feedback: 'Incorrect. ISO 14064 is a standard, not a taxing authority.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 2,
    code: 'ISO 14064-1: PART 2',
    title: 'Operational Boundaries & GHG Quantification',
    description: 'Dive deep into Direct (Scope 1), Energy Indirect (Scope 2), and Other Indirect (Scope 3) emissions, quantification methodologies, emission factors, and GWP calculations.',
    estimatedMinutes: 18,
    iconName: 'Factory',
    scenarios: [
      {
        id: 'c2_s1',
        title: 'Episode 1: The Emission Categorization Matrix',
        subtitle: 'Sorting Scopes 1, 2, and 3 with Eco-Detective Maya.',
        heroImageKeyword: 'industrial plant',
        dialogues: [
          {
            id: 'd6',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Now that our organizational fence is built, let\'s look inside! ISO 14064-1 categorizes emissions into Direct GHG (Scope 1), Energy Indirect (Scope 2), and Indirect GHG categories (Scope 3, split into 5 subcategories).',
            soundEffect: 'WHAM!',
            emotion: 'excited'
          },
          {
            id: 'd7',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'Remember: Scope 1 is direct emissions from sources owned or controlled (e.g. factory boilers, company vehicles, refrigerant leaks). Scope 2 is purchased electricity, heating, or cooling.',
            soundEffect: 'ZAP!',
            emotion: 'neutral'
          }
        ],
        interactivePrompt: {
          question: 'Which of the following is classified strictly as a Scope 1 (Direct GHG) emission under ISO 14064-1?',
          options: [
            {
              text: 'Emissions from natural gas burned in onsite facility boilers',
              isCorrect: true,
              feedback: 'Correct! Onsite fuel combustion in owned or controlled equipment is a direct Scope 1 emission.'
            },
            {
              text: 'Emissions from electricity purchased from the municipal grid',
              isCorrect: false,
              feedback: 'Incorrect. Purchased electricity is Scope 2 (Energy Indirect).'
            },
            {
              text: 'Emissions from business flights taken by employees on commercial airlines',
              isCorrect: false,
              feedback: 'Incorrect. Commercial business travel is a Category (Scope 3) indirect emission.'
            }
          ]
        }
      },
      {
        id: 'c2_s2',
        title: 'Episode 2: The Quantification Equation',
        subtitle: 'Activity Data × Emission Factor = Emissions!',
        heroImageKeyword: 'laboratory computer',
        dialogues: [
          {
            id: 'd8',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'To calculate GHG emissions in tonnes of CO2 equivalent (tCO2e), we use the golden formula: **Activity Data × Emission Factor × Global Warming Potential (GWP)**.',
            soundEffect: 'CALC!',
            explanation: 'Activity data is the magnitude of human activity resulting in GHG emissions (e.g., litres of diesel, kWh of electricity). Emission factor is the mass of GHG emitted per unit of activity.'
          }
        ],
        interactivePrompt: {
          question: 'If EcoCorp consumes 100,000 kWh of electricity with a grid emission factor of 0.4 kg CO2e/kWh, what are the total emissions in tCO2e?',
          options: [
            {
              text: '40 tCO2e',
              isCorrect: true,
              feedback: 'Correct! 100,000 × 0.4 = 40,000 kg CO2e = 40 tonnes CO2e.'
            },
            {
              text: '400 tCO2e',
              isCorrect: false,
              feedback: 'Incorrect. Check your decimal places (100,000 × 0.4 / 1000).'
            },
            {
              text: '4,000 tCO2e',
              isCorrect: false,
              feedback: 'Incorrect. That is 10 times too high.'
            }
          ]
        }
      },
      {
        id: 'c2_s3',
        title: 'Episode 3: Scope 3 Value Chain Deep Dive',
        subtitle: 'Unraveling the 5 mandatory categories of Scope 3.',
        heroImageKeyword: 'supply chain',
        dialogues: [
          {
            id: 'd_c2_3_1',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Scope 3 is where the real detective work begins! ISO 14064-1:2018 specifies 5 mandatory categories of indirect emissions in the value chain.',
            soundEffect: 'ZOOM!',
            emotion: 'excited'
          },
          {
            id: 'd_c2_3_2',
            speaker: 'Purchasing Director Tom',
            avatar: '📦',
            text: 'Does that include raw material extraction, upstream transportation, employee commuting, and the end-of-life disposal of our sold products?',
            soundEffect: 'EXACT!',
            emotion: 'success'
          },
          {
            id: 'd_c2_3_3',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'Precisely! Categories cover transportation, products used by the organization, use of sold products, end-of-life treatment, and other sources.',
            soundEffect: 'POW!',
            explanation: 'Scope 3 category mapping ensures companies take responsibility for their entire upstream and downstream carbon footprint.'
          }
        ],
        quiz: [
          {
            id: 'q4',
            question: 'Under ISO 14064-1, how should Global Warming Potentials (GWPs) be applied when quantifying GHG inventories?',
            options: [
              'GWPs from the latest IPCC Assessment Report recognized by the reporting authority or jurisdiction must be used.',
              'Any GWP from 1990 can be used indefinitely.',
              'GWPs are optional and can be ignored if calculations are complex.',
              'Only CO2 requires a GWP.'
            ],
            correctIndex: 0,
            explanation: 'ISO 14064-1 requires organizations to use scientifically validated GWPs (typically from IPCC AR5 or AR6) and document the source clearly.'
          },
          {
            id: 'q5',
            question: 'What are the five mandatory categories of indirect GHG emissions (Scope 3) specified in ISO 14064-1:2018?',
            options: [
              '1. Transport, 2. Products used by organization, 3. Associated with use of products, 4. From other sources, 5. Employee commutes',
              'Only electricity, water, gas, waste, and paper',
              'Scope 3 categories are completely optional with no guidelines',
              'Direct, Indirect, Upstream, Downstream, and Biogenic'
            ],
            correctIndex: 0,
            explanation: 'ISO 14064-1:2018 defines category 1 (transport), category 2 (products used), category 3 (use of products), category 4 (other sources), and category 5 (associated with services/products).'
          },
          {
            id: 'q6',
            question: 'How should biogenic emissions (e.g. burning sustainable wood pellets) be accounted for in ISO 14064-1?',
            options: [
              'Reported separately from fossil Scope 1 emissions',
              'Ignored completely as if they never happened',
              'Counted as double fossil emissions',
              'Treated as Scope 2 electricity'
            ],
            correctIndex: 0,
            explanation: 'Biogenic emissions are quantified and reported separately from fossil fuel emissions in GHG inventories.'
          }
        ]
      },
      {
        id: 'c2_s4',
        title: 'Episode 4: Fugitive Emissions & Refrigerant Leaks',
        subtitle: 'Tracking unexpected greenhouse gas releases.',
        heroImageKeyword: 'air conditioning unit',
        dialogues: [
          {
            id: 'd_c2_4_1',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Look at this industrial chiller! It uses HFC-134a refrigerant. If a seal leaks, HFCs have a GWP of over 1,430 times CO2!',
            soundEffect: 'ALARM!',
            emotion: 'warning'
          },
          {
            id: 'd_c2_4_2',
            speaker: 'Engineer Liam',
            avatar: '👷‍♂️',
            text: 'We calculate fugitive emissions using equipment recharge logs, inventory mass balance, or manufacturer leakage rates.',
            soundEffect: 'CHECK!',
            explanation: 'Fugitive emissions from refrigeration and air conditioning must be rigorously tracked under Scope 1.'
          }
        ],
        interactivePrompt: {
          question: 'Why are refrigerants like HFCs particularly critical to track in ISO 14064-1 inventories?',
          options: [
            {
              text: 'Because they possess extremely high Global Warming Potentials (GWPs), making small leaks impactful.',
              isCorrect: true,
              feedback: 'Correct! Even minor physical leakage weights result in massive tCO2e totals due to high GWPs.'
            },
            {
              text: 'Because they taste sweet like candy.',
              isCorrect: false,
              feedback: 'Incorrect. Refrigerants are toxic and harmful chemical compounds.'
            },
            {
              text: 'Because they are generated by solar panels.',
              isCorrect: false,
              feedback: 'Incorrect. Solar panels do not emit refrigerants.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 3,
    code: 'ISO 14064-1: PART 3',
    title: 'GHG Report, Uncertainty & Data Quality',
    description: 'Learn how to assess uncertainty, ensure data quality management, handle base year recalculations, and draft an ISO 14064-1 compliant GHG Report.',
    estimatedMinutes: 15,
    iconName: 'FileText',
    scenarios: [
      {
        id: 'c3_s1',
        title: 'Episode 1: The Uncertainty Trap',
        subtitle: 'Navigating statistical uncertainty and systematic errors.',
        heroImageKeyword: 'data charts',
        dialogues: [
          {
            id: 'd9',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Listen team! An inventory without an uncertainty assessment is like a ship navigating without a compass. ISO 14064-1 requires us to evaluate both **scientific uncertainty** (due to emission factor limitations) and **estimation uncertainty**.',
            soundEffect: 'WARN!',
            emotion: 'warning'
          },
          {
            id: 'd10',
            speaker: 'Quality Manager Sue',
            avatar: '👩‍💼',
            text: 'We implemented strict data quality management procedures: traceability from utility bills all the way to our central database, peer reviews, and calibration of our continuous emission monitors (CEMs).',
            soundEffect: 'SUCCESS!',
            emotion: 'success'
          }
        ],
        interactivePrompt: {
          question: 'When should an organization recalculate its base year GHG inventory according to ISO 14064-1?',
          options: [
            {
              text: 'Whenever there is a significant structural change, calculation methodology shift, or discovery of significant errors',
              isCorrect: true,
              feedback: 'Spot on! Base year recalculation ensures fair comparability over time when mergers, acquisitions, or major methodology changes occur.'
            },
            {
              text: 'Every single month regardless of changes',
              isCorrect: false,
              feedback: 'Incorrect. Recalculating monthly defeats the purpose of having a stable historical baseline.'
            },
            {
              text: 'Never under any circumstances',
              isCorrect: false,
              feedback: 'Incorrect. Failing to recalculate after a major acquisition or error correction distorts emission reduction claims.'
            }
          ]
        }
      },
      {
        id: 'c3_s2',
        title: 'Episode 2: Data Traceability & Audit Trails',
        subtitle: 'From invoice to spreadsheet with zero gaps.',
        heroImageKeyword: 'audit trail',
        dialogues: [
          {
            id: 'd_c3_2_1',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'An auditor will test our data trail. If someone types a number into our carbon accounting spreadsheet without a matching vendor invoice or meter reading, it triggers an audit non-conformity!',
            soundEffect: 'ALERT!',
            emotion: 'warning'
          },
          {
            id: 'd_c3_2_2',
            speaker: 'Quality Manager Sue',
            avatar: '👩‍💼',
            text: 'Every kilowatt-hour and cubic meter of gas is linked directly to digitized invoices in our enterprise resource planning system.',
            soundEffect: 'SECURE!',
            explanation: 'Robust data management and traceable documentation are absolute requirements for ISO compliance.'
          }
        ],
        interactivePrompt: {
          question: 'What is an "audit trail" in greenhouse gas accounting?',
          options: [
            {
              text: 'A verifiable paper and digital trail linking final reported emissions back to original primary source data and invoices.',
              isCorrect: true,
              feedback: 'Correct! Auditors rely on a transparent audit trail to verify numbers.'
            },
            {
              text: 'A running track around the factory for exercising.',
              isCorrect: false,
              feedback: 'Incorrect. Audit trails are data documentation pathways, not athletic tracks.'
            },
            {
              text: 'A receipt for lunch bought by the CEO.',
              isCorrect: false,
              feedback: 'Incorrect. Employee meals are not part of facility GHG audit trails.'
            }
          ]
        }
      },
      {
        id: 'c3_s3',
        title: 'Episode 3: Drafting the GHG Report',
        subtitle: 'The mandatory disclosures required by ISO 14064-1 Clause 9.',
        heroImageKeyword: 'report writing',
        dialogues: [
          {
            id: 'd11',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'The GHG report is our grand thesis! It must include: organizational boundaries, reporting period, direct emissions, energy indirect emissions, indirect emissions broken down by category, GWP sources, emission factor citations, and uncertainty evaluations.',
            soundEffect: 'BOOM!',
            emotion: 'excited'
          }
        ],
        quiz: [
          {
            id: 'q7',
            question: 'According to ISO 14064-1, what must be included in the GHG report regarding exclusions?',
            options: [
              'Exclusions can be hidden to make the report look better.',
              'Any excluded significant GHGs, activities, or facilities must be justified and explained.',
              'Exclusions are forbidden; everything in the universe must be quantified.',
              'Only financial exclusions matter.'
            ],
            correctIndex: 1,
            explanation: 'Transparency is a core ISO principle. Exclusions must be explicitly stated and justified.'
          },
          {
            id: 'q8',
            question: 'What is the difference between scientific uncertainty and estimation uncertainty in ISO 14064-1?',
            options: [
              'Scientific uncertainty stems from emission factor limitations, while estimation uncertainty arises from activity data measurement gaps.',
              'There is zero difference.',
              'Scientific uncertainty only applies to chemistry labs.',
              'Estimation uncertainty is illegal.'
            ],
            correctIndex: 0,
            explanation: 'Evaluating both types of uncertainty ensures a comprehensive assessment of inventory reliability.'
          },
          {
            id: 'q9',
            question: 'Why is management review mandatory prior to releasing the ISO 14064-1 GHG report?',
            options: [
              'To ensure executive accountability, data integrity, and sign-off on the GHG assertion',
              'To approve vacation days',
              'To design company logos',
              'To order office pizza'
            ],
            correctIndex: 0,
            explanation: 'Management review guarantees leadership endorsement of the reported carbon performance.'
          }
        ]
      },
      {
        id: 'c3_s4',
        title: 'Episode 4: Continuous Improvement Cycles',
        subtitle: 'PDCA (Plan-Do-Check-Act) in carbon accounting.',
        heroImageKeyword: 'improvement cycle',
        dialogues: [
          {
            id: 'd_c3_4_1',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'ISO standards follow the Plan-Do-Check-Act (PDCA) continuous improvement cycle. Every year, our GHG inventory process must become more accurate and refined!',
            soundEffect: 'GROW!',
            emotion: 'success'
          }
        ],
        interactivePrompt: {
          question: 'How does continuous improvement apply to annual GHG inventories?',
          options: [
            {
              text: 'By upgrading data collection methods, reducing estimation reliance, and fixing past audit findings year over year.',
              isCorrect: true,
              feedback: 'Spot on! Continuous improvement drives higher data quality over successive reporting cycles.'
            },
            {
              text: 'By reporting fewer emissions by ignoring data.',
              isCorrect: false,
              feedback: 'Incorrect. Ignoring data violates transparency.'
            },
            {
              text: 'By changing the company name every year.',
              isCorrect: false,
              feedback: 'Incorrect. Corporate renaming has nothing to do with PDCA.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 4,
    code: 'ISO 14064-2',
    title: 'GHG Project Quantification & Mitigation',
    description: 'Explore ISO 14064-2 for greenhouse gas emission reduction and removal enhancement projects, baselines, additionality, monitoring plans, and leakage.',
    estimatedMinutes: 15,
    iconName: 'Compass',
    scenarios: [
      {
        id: 'c4_s1',
        title: 'Episode 1: The Solar Farm Project',
        subtitle: 'Designing a renewable energy offset project under ISO 14064-2.',
        heroImageKeyword: 'solar panels',
        dialogues: [
          {
            id: 'd12',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Part 1 is for organizations, but **ISO 14064-2** is all about specific GHG projects! For instance, our new 50MW Solar Farm in the sunny desert. We need to prove **additionality** and set a robust **baseline scenario**.',
            soundEffect: 'ZAP!',
            emotion: 'excited'
          },
          {
            id: 'd13',
            speaker: 'Engineer Liam',
            avatar: '👷‍♂️',
            text: 'The baseline scenario represents what would have happened in the absence of our solar project—namely, coal-fired grid electricity emitting 0.85 kg CO2e per kWh!',
            soundEffect: 'CALC!',
            emotion: 'success'
          }
        ],
        interactivePrompt: {
          question: 'What is "Additionality" in the context of ISO 14064-2 GHG projects?',
          options: [
            {
              text: 'Demonstrating that the GHG emission reductions or removal enhancements are surplus to what would have occurred in the absence of the project',
              isCorrect: true,
              feedback: 'Exactly! Additionality proves the project actively drove new emission reductions rather than subsidizing business-as-usual.'
            },
            {
              text: 'Adding extra workers to the construction site',
              isCorrect: false,
              feedback: 'Incorrect. Additionality is a carbon accounting principle, not a workforce metric.'
            },
            {
              text: 'Purchasing extra carbon offsets from a broker',
              isCorrect: false,
              feedback: 'Incorrect. ISO 14064-2 projects generate credits through direct intervention.'
            }
          ]
        }
      },
      {
        id: 'c4_s2',
        title: 'Episode 2: The Monitoring Plan & Leakage',
        subtitle: 'Keeping track of project emissions and unintended side-effects.',
        heroImageKeyword: 'monitoring dashboard',
        dialogues: [
          {
            id: 'd14',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'Don’t forget **leakage**! If our solar project causes increased fossil fuel usage elsewhere due to market shifts, we must account for it in our net quantification.',
            soundEffect: 'WARN!',
            emotion: 'thinking'
          }
        ],
        interactivePrompt: {
          question: 'What is GHG "Leakage" in ISO 14064-2 project accounting?',
          options: [
            {
              text: 'Unintended increases in GHG emissions outside the project boundary caused by project activities.',
              isCorrect: true,
              feedback: 'Correct! Leakage accounts for secondary emissions displaced outside the direct project boundary.'
            },
            {
              text: 'Rain leaking through the site office roof.',
              isCorrect: false,
              feedback: 'Incorrect. Weather leaks are physical facility issues, not carbon leakage.'
            },
            {
              text: 'Water leaking from solar panel cooling pipes.',
              isCorrect: false,
              feedback: 'Incorrect. That is plumbing maintenance.'
            }
          ]
        }
      },
      {
        id: 'c4_s3',
        title: 'Episode 3: Afforestation & Carbon Removals',
        subtitle: 'Enhancing carbon sinks under ISO 14064-2.',
        heroImageKeyword: 'forest planting',
        dialogues: [
          {
            id: 'd_c4_3_1',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'In addition to emission reductions, ISO 14064-2 covers **removal enhancement** projects, such as planting 10,000 hectares of native forest to absorb atmospheric CO2.',
            soundEffect: 'GROW!',
            emotion: 'excited'
          },
          {
            id: 'd_c4_3_2',
            speaker: 'Forester Ben',
            avatar: '🌲',
            text: 'We must account for permanence, potential fire risks, and soil carbon saturation to ensure our carbon sinks remain locked away for decades!',
            soundEffect: 'CAUTION!',
            explanation: 'Removal projects require long-term monitoring and risk management to guarantee carbon permanence.'
          }
        ],
        quiz: [
          {
            id: 'q10',
            question: 'What is the primary function of a monitoring plan under ISO 14064-2?',
            options: [
              'To track project emission reductions and removals, data quality, and parameters reliably over time',
              'To spy on competing companies',
              'To manage employee attendance',
              'To calculate marketing budgets'
            ],
            correctIndex: 0,
            explanation: 'A rigorous monitoring plan ensures transparent, verifiable quantification of project outcomes.'
          },
          {
            id: 'q11',
            question: 'Why is baseline establishment critical for an ISO 14064-2 GHG project?',
            options: [
              'It provides the counterfactual scenario of what emissions would have been without the project.',
              'It dictates the color of the project sign.',
              'It sets employee working hours.',
              'It calculates local property taxes.'
            ],
            correctIndex: 0,
            explanation: 'Emission reductions are calculated as the difference between the baseline scenario and project emissions.'
          },
          {
            id: 'q12',
            question: 'What does "Permanence" mean in carbon removal projects under ISO 14064-2?',
            options: [
              'The risk that stored carbon might be released back into the atmosphere via fire, disease, or land-use change.',
              'Permanent employee contracts.',
              'Permanent office buildings.',
              'Permanent ink on audit reports.'
            ],
            correctIndex: 0,
            explanation: 'Permanence evaluates how long sequestered carbon remains isolated from the atmosphere.'
          }
        ]
      },
      {
        id: 'c4_s4',
        title: 'Episode 4: Project Validation & Crediting Period',
        subtitle: 'Preparing the project design document for independent sign-off.',
        heroImageKeyword: 'project signoff',
        dialogues: [
          {
            id: 'd_c4_4_1',
            speaker: 'Eco-Detective Maya',
            avatar: '🕵️‍♀️',
            text: 'Before our project can issue verified carbon units, an independent validator must review our Project Design Document (PDD) under ISO 14064-2!',
            soundEffect: 'READY!',
            emotion: 'success'
          }
        ],
        interactivePrompt: {
          question: 'What is the difference between validation and verification in the ISO 14064 series?',
          options: [
            {
              text: 'Validation evaluates a project plan before or during implementation, whereas verification evaluates historical emission reductions already achieved.',
              isCorrect: true,
              feedback: 'Spot on! Validation looks forward at project design, while verification looks backward at achieved results.'
            },
            {
              text: 'There is no difference between them.',
              isCorrect: false,
              feedback: 'Incorrect. They apply to different stages of project development.'
            },
            {
              text: 'Validation is only for financial audits.',
              isCorrect: false,
              feedback: 'Incorrect. Validation is a core ISO 14064-2 project requirement.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 5,
    code: 'ISO 14064-3',
    title: 'Verification, Validation & Auditor Mindset',
    description: 'Step into the shoes of an independent GHG verifier. Master verification planning, materiality thresholds, sampling risk, and issuing verification opinions.',
    estimatedMinutes: 18,
    iconName: 'ShieldCheck',
    scenarios: [
      {
        id: 'c5_s1',
        title: 'Episode 1: The Verification Audit Begins',
        subtitle: 'Eco-Detective Maya becomes Lead GHG Verifier.',
        heroImageKeyword: 'audit office',
        dialogues: [
          {
            id: 'd15',
            speaker: 'Lead Verifier Maya',
            avatar: '🕵️‍♀️',
            text: 'Welcome to **ISO 14064-3**! As an independent verification body, my job is to evaluate EcoCorp’s GHG assertion with absolute impartiality and professional skepticism.',
            soundEffect: 'VERIFY!',
            emotion: 'excited'
          },
          {
            id: 'd16',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'We are ready for your audit, Maya! We have our emission reports, utility invoices, fuel logs, and calibration certificates laid out.',
            soundEffect: 'SUCCESS!',
            emotion: 'success'
          }
        ],
        interactivePrompt: {
          question: 'What is the definition of Materiality in ISO 14064-3 verification?',
          options: [
            {
              text: 'The concept that individual or aggregate misstatements, omissions, or discrepancies could affect the intended user’s decision',
              isCorrect: true,
              feedback: 'Spot on! Materiality sets the threshold for whether an error or omission is large enough to distort the GHG assertion.'
            },
            {
              text: 'The physical weight of machinery in the factory',
              isCorrect: false,
              feedback: 'Incorrect. Materiality in auditing refers to financial and quantitative significance of data errors.'
            },
            {
              text: 'The cost of hiring external consultants',
              isCorrect: false,
              feedback: 'Incorrect. It is about data accuracy thresholds, not consulting fees.'
            }
          ]
        }
      },
      {
        id: 'c5_s2',
        title: 'Episode 2: Reasonable vs. Limited Assurance',
        subtitle: 'Choosing the right assurance level for stakeholders.',
        heroImageKeyword: 'signed document',
        dialogues: [
          {
            id: 'd17',
            speaker: 'Lead Verifier Maya',
            avatar: '🕵️‍♀️',
            text: 'Under ISO 14064-3, verifiers can provide **reasonable assurance** (high confidence, positive expression) or **limited assurance** (moderate confidence, negative expression). EcoCorp asked for reasonable assurance, so we dug deep!',
            soundEffect: 'POW!',
            emotion: 'success'
          }
        ],
        interactivePrompt: {
          question: 'What level of evidence gathering is required for Reasonable Assurance compared to Limited Assurance?',
          options: [
            {
              text: 'Reasonable assurance requires extensive substantive testing, detailed sampling, and rigorous data verification to reduce verification risk to an acceptably low level.',
              isCorrect: true,
              feedback: 'Correct! Reasonable assurance provides high confidence and thorough evidence collection.'
            },
            {
              text: 'Reasonable assurance requires zero tests and just a quick phone call.',
              isCorrect: false,
              feedback: 'Incorrect. That would be completely invalid.'
            },
            {
              text: 'Limited assurance requires more testing than reasonable assurance.',
              isCorrect: false,
              feedback: 'Incorrect. Limited assurance involves primarily inquiry and analytical procedures.'
            }
          ]
        }
      },
      {
        id: 'c5_s3',
        title: 'Episode 3: Spotting Non-Conformities',
        subtitle: 'Uncovering calculation errors and missing documentation.',
        heroImageKeyword: 'magnifying glass audit',
        dialogues: [
          {
            id: 'd_c5_3_1',
            speaker: 'Lead Verifier Maya',
            avatar: '🕵️‍♀️',
            text: 'Aha! I found an uncalibrated flow meter in the boiler house and an omitted facility in Rotterdam. These are classic **non-conformities**!',
            soundEffect: 'FOUND!',
            emotion: 'warning'
          },
          {
            id: 'd_c5_3_2',
            speaker: 'CFO Sterling',
            avatar: '👔',
            text: 'Can we fix them before you issue your final opinion?',
            soundEffect: 'PLEASE!',
            emotion: 'thinking'
          },
          {
            id: 'd_c5_3_3',
            speaker: 'Lead Verifier Maya',
            avatar: '🕵️‍♀️',
            text: 'Under ISO 14064-3, we issue corrective action requests (CARs). If EcoCorp corrects them and re-submits before the opinion deadline, you can still achieve a clean verification statement!',
            soundEffect: 'SAVED!',
            explanation: 'Verifiers issue CARs (Corrective Action Requests) allowing clients to rectify non-conformities during the audit.'
          }
        ],
        quiz: [
          {
            id: 'q13',
            question: 'What is the final output issued by a verification body upon successful completion of an ISO 14064-3 verification?',
            options: [
              'A Verification Statement / Opinion',
              'A building permit',
              'A tax exemption certificate',
              'An employee performance review'
            ],
            correctIndex: 0,
            explanation: 'The verification opinion confirms whether the GHG assertion is materially correct and prepared in accordance with ISO 14064-1.'
          },
          {
            id: 'q14',
            question: 'What is "Professional Skepticism" during verification?',
            options: [
              'An attitude that includes a questioning mind, being alert to conditions indicating possible misstatement, and critical assessment of audit evidence',
              'Being cynical and refusing to talk to clients',
              'Assuming all spreadsheets are 100% perfect',
              'Ignoring calculation errors'
            ],
            correctIndex: 0,
            explanation: 'Verifiers must maintain professional skepticism to ensure objective evaluation.'
          },
          {
            id: 'q15',
            question: 'What happens if material misstatements exceed the materiality threshold and are not corrected by the client?',
            options: [
              'The verifier must issue a modified (qualified or adverse) verification opinion.',
              'The verifier gives them a gold star anyway.',
              'The audit is canceled with no record.',
              'The client receives a tax refund.'
            ],
            correctIndex: 0,
            explanation: 'Uncorrected material errors result in a qualified or adverse verification opinion.'
          }
        ]
      },
      {
        id: 'c5_s4',
        title: 'Episode 4: Issuing the Final Opinion & Celebration',
        subtitle: 'EcoCorp earns its official ISO 14064 Verified Badge!',
        heroImageKeyword: 'celebration trophy',
        dialogues: [
          {
            id: 'd_c5_4_1',
            speaker: 'Lead Verifier Maya',
            avatar: '🕵️‍♀️',
            text: 'All non-conformities have been successfully resolved, calculations are bulletproof, and the materiality threshold was respected. I am officially issuing EcoCorp’s Clean Reasonable Assurance Verification Statement!',
            soundEffect: 'VICTORY!',
            emotion: 'success'
          },
          {
            id: 'd_c5_4_2',
            speaker: 'Dr. Carbon',
            avatar: '👨‍🔬',
            text: 'We did it team! We are fully certified under ISO 14064. Onward to a net-zero future!',
            soundEffect: 'HURRAH!',
            explanation: 'Successful verification crowns the carbon accounting journey with internationally recognized accreditation.'
          }
        ],
        interactivePrompt: {
          question: 'What is the ultimate benefit of passing an independent ISO 14064-3 verification?',
          options: [
            {
              text: 'Providing stakeholders, investors, and regulators with high trust and credibility in the organization\'s carbon disclosures.',
              isCorrect: true,
              feedback: 'Spot on! Independent verification provides unassailable market trust.'
            },
            {
              text: 'Free parking spaces at the municipal hall.',
              isCorrect: false,
              feedback: 'Incorrect. Verification is about carbon credibility, not parking spaces.'
            },
            {
              text: 'Exemption from all electricity bills.',
              isCorrect: false,
              feedback: 'Incorrect. Utility bills must still be paid.'
            }
          ]
        }
      }
    ]
  }
];

export const INVENTORY_ITEMS: InventoryItem[] = [
  {
    id: 'inv_1',
    sourceName: 'Natural Gas Boiler (Headquarters)',
    description: 'Combustion of natural gas for space heating in the main office building owned by EcoCorp.',
    category: 'Scope 1',
    correctCategory: 'Scope 1',
    tCo2e: 450,
    explanation: 'Direct emissions from stationary combustion in owned/controlled equipment.'
  },
  {
    id: 'inv_2',
    sourceName: 'Company Fleet Delivery Vans',
    description: 'Gasoline and diesel burned by delivery vans owned and operated by EcoCorp delivery drivers.',
    category: 'Scope 1',
    correctCategory: 'Scope 1',
    tCo2e: 280,
    explanation: 'Direct emissions from mobile combustion in company-owned vehicles.'
  },
  {
    id: 'inv_3',
    sourceName: 'Purchased Electricity (Munich Plant)',
    description: 'Grid electricity consumed by assembly lines and lighting at the Munich manufacturing plant.',
    category: 'Scope 2',
    correctCategory: 'Scope 2',
    tCo2e: 1250,
    explanation: 'Energy indirect emissions from consumption of purchased electricity.'
  },
  {
    id: 'inv_4',
    sourceName: 'Commercial Employee Air Travel',
    description: 'Flights taken by executives and sales staff on commercial airlines for business meetings.',
    category: 'Scope 3',
    correctCategory: 'Scope 3',
    tCo2e: 180,
    explanation: 'Other indirect emissions under ISO 14064-1 Category 1 (Transportation).'
  },
  {
    id: 'inv_5',
    sourceName: 'Purchased Raw Steel & Components',
    description: 'Emissions associated with the extraction and manufacturing of raw steel supplied to EcoCorp.',
    category: 'Scope 3',
    correctCategory: 'Scope 3',
    tCo2e: 3400,
    explanation: 'Upstream emissions from purchased products used in manufacturing (Category 2).'
  },
  {
    id: 'inv_6',
    sourceName: 'Rented Storage Facility Solar Panels',
    description: 'Zero-emission solar energy generated on a leased warehouse roof.',
    category: 'Excluded',
    correctCategory: 'Excluded',
    tCo2e: 0,
    explanation: 'Renewable generation on-site often results in net-zero or export credits, accounted appropriately under operational rules.'
  },
  {
    id: 'inv_7',
    sourceName: 'Emergency Diesel Backup Generator',
    description: 'Diesel fuel burned during monthly emergency generator testing at the data center.',
    category: 'Scope 1',
    correctCategory: 'Scope 1',
    tCo2e: 45,
    explanation: 'Stationary combustion of diesel in owned emergency backup equipment.'
  },
  {
    id: 'inv_8',
    sourceName: 'District Steam Heating (HQ Annex)',
    description: 'Purchased steam heat from the municipal district heating network for winter warmth.',
    category: 'Scope 2',
    correctCategory: 'Scope 2',
    tCo2e: 210,
    explanation: 'Energy indirect emissions from purchased heating.'
  },
  {
    id: 'inv_9',
    sourceName: 'Employee Commuting (Subway & Cars)',
    description: 'Daily travel by 1,200 employees commuting to and from corporate offices.',
    category: 'Scope 3',
    correctCategory: 'Scope 3',
    tCo2e: 520,
    explanation: 'Scope 3 Category 5 employee commuting emissions.'
  },
  {
    id: 'inv_10',
    sourceName: 'End-of-Life Disposal of Sold Products',
    description: 'Municipal waste processing and landfill decomposition of sold electronic products after use.',
    category: 'Scope 3',
    correctCategory: 'Scope 3',
    tCo2e: 890,
    explanation: 'Scope 3 Category 4 downstream end-of-life treatment of sold goods.'
  },
  {
    id: 'inv_11',
    sourceName: 'Industrial Chiller Refrigerant Leakage',
    description: 'Accidental leakage of HFC-134a refrigerant from cooling towers.',
    category: 'Scope 1',
    correctCategory: 'Scope 1',
    tCo2e: 310,
    explanation: 'Fugitive emissions from refrigeration equipment owned by EcoCorp.'
  },
  {
    id: 'inv_12',
    sourceName: 'Externally Owned Franchise Outlets',
    description: 'Independent franchise stores operating under license but owned by third parties.',
    category: 'Excluded',
    correctCategory: 'Excluded',
    tCo2e: 0,
    explanation: 'Outside the operational and financial control boundary defined for EcoCorp.'
  }
];

export const AUDIT_CASES: AuditCase[] = [
  {
    id: 'aud_1',
    section: 'Organizational Boundaries',
    documentSnippet: 'The company calculated emissions for 100% of the Munich plant, but omitted a newly acquired subsidiary in Vienna because the merger paperwork is still processing.',
    issueDescription: 'Omitting a newly acquired facility within the defined operational boundary without formal exclusion justification.',
    isNonConformity: true,
    isoClause: 'ISO 14064-1 Clause 5',
    explanation: 'Operational control requires including all operations within the established boundary during the reporting period.'
  },
  {
    id: 'aud_2',
    section: 'Emission Factors',
    documentSnippet: 'Electricity emissions were calculated using 2010 grid emission factors from a blog post instead of official national grid factors.',
    issueDescription: 'Using outdated and unverified emission factors leading to quantification inaccuracy.',
    isNonConformity: true,
    isoClause: 'ISO 14064-1 Clause 7',
    explanation: 'Quantification methodologies and emission factors must be scientifically valid and up-to-date.'
  },
  {
    id: 'aud_3',
    section: 'Base Year Recalculation',
    documentSnippet: 'EcoCorp divested its largest chemical plant in 2024. The 2022 base year emissions were kept exactly the same without adjustments.',
    issueDescription: 'Failure to recalculate base year emissions following a significant structural divestment.',
    isNonConformity: true,
    isoClause: 'ISO 14064-1 Clause 5.3',
    explanation: 'When structural changes occur, base year emissions must be recalculated to maintain valid trend comparison.'
  },
  {
    id: 'aud_4',
    section: 'GHG Report Sign-off',
    documentSnippet: 'The annual GHG report was compiled by the sustainability intern and published directly without management review or internal audit.',
    issueDescription: 'Lack of internal quality control and management review prior to final assertion.',
    isNonConformity: true,
    isoClause: 'ISO 14064-1 Clause 9',
    explanation: 'ISO 14064-1 requires management oversight and data quality control procedures.'
  },
  {
    id: 'aud_5',
    section: 'Uncertainty Assessment',
    documentSnippet: 'The inventory report states zero uncertainty across all Scope 1 and Scope 2 calculations due to perfect meter precision.',
    issueDescription: 'Claiming zero uncertainty without scientific or statistical justification.',
    isNonConformity: true,
    isoClause: 'ISO 14064-1 Clause 8',
    explanation: 'All greenhouse gas inventories carry inherent estimation and scientific uncertainties that must be evaluated.'
  },
  {
    id: 'aud_6',
    section: 'Biogenic Emissions',
    documentSnippet: 'Biogenic CO2 emissions from burning biomass were added directly into the fossil Scope 1 total to offset natural gas reductions.',
    issueDescription: 'Failing to report biogenic emissions separately from fossil fuel Scope 1 emissions.',
    isNonConformity: true,
    isoClause: 'ISO 14064-1 Clause 7.2',
    explanation: 'Biogenic emissions must be quantified and reported separately, not mixed into fossil totals.'
  },
  {
    id: 'aud_7',
    section: 'Scope 3 Completeness',
    documentSnippet: 'All Category 3 (upstream transportation) emissions were omitted because invoices were difficult to collect from third-party logistics firms.',
    issueDescription: 'Omitting a mandatory Scope 3 category without valid significance justification.',
    isNonConformity: true,
    isoClause: 'ISO 14064-1 Clause 6',
    explanation: 'Mandatory categories must be assessed and reported unless justified by transparent insignificance criteria.'
  },
  {
    id: 'aud_8',
    section: 'Documentation Traceability',
    documentSnippet: 'Electricity consumption figures in the final report matched utility invoices with a complete digital audit trail.',
    issueDescription: 'Compliant data traceability and verification evidence.',
    isNonConformity: false,
    isoClause: 'ISO 14064-1 Clause 9',
    explanation: 'A complete and verifiable audit trail demonstrates full conformity with ISO standards.'
  }
];

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'ex_1',
    question: 'What is the primary standard governing organizational-level greenhouse gas inventories?',
    options: ['ISO 14064-1', 'ISO 14064-2', 'ISO 14064-3', 'ISO 9001'],
    correctIndex: 0,
    explanation: 'ISO 14064-1 specifies principles and requirements for designing, developing, managing, and reporting organization-level GHG inventories.'
  },
  {
    id: 'ex_2',
    question: 'Which boundary-setting approach accounts for emissions based on the organization’s operating authority?',
    options: ['Equity Share', 'Operational Control', 'Financial Control', 'Revenue Share'],
    correctIndex: 1,
    explanation: 'Operational control means the organization has the full authority to introduce and implement operating policies.'
  },
  {
    id: 'ex_3',
    question: 'Direct greenhouse gas emissions from sources owned or controlled by the organization are categorized as:',
    options: ['Scope 1', 'Scope 2', 'Scope 3', 'Category 5'],
    correctIndex: 0,
    explanation: 'Scope 1 covers direct GHG emissions such as fuel combustion and industrial processes.'
  },
  {
    id: 'ex_4',
    question: 'Purchased electricity, heating, and cooling emissions fall under:',
    options: ['Scope 1', 'Scope 2', 'Scope 3', 'Direct Emissions'],
    correctIndex: 1,
    explanation: 'Scope 2 covers energy indirect GHG emissions from imported energy.'
  },
  {
    id: 'ex_5',
    question: 'What is the formula used for quantifying GHG emissions in ISO 14064-1?',
    options: [
      'Activity Data × Emission Factor × GWP',
      'Revenue × Tax Rate',
      'Headcount ÷ Electricity Usage',
      'Floor Area + Carbon Offset'
    ],
    correctIndex: 0,
    explanation: 'Quantification relies on multiplying activity data by emission factors and global warming potentials.'
  },
  {
    id: 'ex_6',
    question: 'What does ISO 14064-2 specifically focus on?',
    options: [
      'Organization-level reporting',
      'GHG projects designed to reduce GHG emissions or enhance removals',
      'Financial accounting audits',
      'Product life-cycle assessments only'
    ],
    correctIndex: 1,
    explanation: 'ISO 14064-2 is dedicated to project-level quantification, monitoring, and reporting.'
  },
  {
    id: 'ex_7',
    question: 'What is "Additionality" in ISO 14064-2?',
    options: [
      'Adding more employees to the team',
      'Proving emission reductions are additional to what would have occurred without the project',
      'Calculating extra taxes',
      'Adding extra servers'
    ],
    correctIndex: 1,
    explanation: 'Additionality is essential for carbon project credibility to ensure credits represent real, extra emission reductions.'
  },
  {
    id: 'ex_8',
    question: 'What is the main purpose of ISO 14064-3?',
    options: [
      'Designing solar panels',
      'Providing requirements for verifying and validating GHG statements',
      'Manufacturing electric vehicles',
      'Setting corporate salaries'
    ],
    correctIndex: 1,
    explanation: 'ISO 14064-3 details the specification and guidance for conducting or managing GHG verification and validation.'
  },
  {
    id: 'ex_9',
    question: 'What is a "Materiality Threshold" in verification?',
    options: [
      'The physical weight limit of a warehouse shelf',
      'The quantitative threshold above which misstatements could influence decisions of intended users',
      'The speed of audit completion',
      'The cost of laboratory equipment'
    ],
    correctIndex: 1,
    explanation: 'Materiality determines if errors or omissions in the GHG report are significant enough to impact stakeholders.'
  },
  {
    id: 'ex_10',
    question: 'Which of the following is a mandatory element in an ISO 14064-1 GHG Report?',
    options: [
      'Organizational boundaries and reporting period',
      'CEO personal diary',
      'Stock market ticker symbol',
      'Office cafeteria menu'
    ],
    correctIndex: 0,
    explanation: 'Reports must transparently disclose organizational boundaries, reporting period, methodologies, and emission totals.'
  },
  {
    id: 'ex_11',
    question: 'When must an organization recalculate its base year GHG inventory?',
    options: [
      'Never',
      'When significant structural changes or calculation methodology shifts occur',
      'Every week',
      'Only when sued'
    ],
    correctIndex: 1,
    explanation: 'Structural changes like acquisitions or divestments require base year recalculation for fair comparison.'
  },
  {
    id: 'ex_12',
    question: 'What is the difference between reasonable and limited assurance in ISO 14064-3?',
    options: [
      'Reasonable assurance provides higher confidence and rigorous evidence gathering compared to limited assurance.',
      'There is no difference.',
      'Limited assurance is always more expensive.',
      'Reasonable assurance is only for small shops.'
    ],
    correctIndex: 0,
    explanation: 'Reasonable assurance involves more extensive testing and provides a positive expression of opinion.'
  },
  {
    id: 'ex_13',
    question: 'Which greenhouse gas is the primary baseline reference for Global Warming Potential (GWP = 1)?',
    options: ['Methane (CH4)', 'Nitrous Oxide (N2O)', 'Carbon Dioxide (CO2)', 'Sulfur Hexafluoride (SF6)'],
    correctIndex: 2,
    explanation: 'Carbon dioxide (CO2) has a GWP of 1 and serves as the reference gas.'
  },
  {
    id: 'ex_14',
    question: 'What is GHG "Leakage" in ISO 14064-2 projects?',
    options: [
      'Water leaking from factory pipes',
      'Unintended upstream or downstream increases in GHG emissions outside the project boundary',
      'Gas leaking from a stove',
      'Information leaking to competitors'
    ],
    correctIndex: 1,
    explanation: 'Leakage refers to secondary GHG effects occurring outside the project boundary.'
  },
  {
    id: 'ex_15',
    question: 'Why are emission factors important in GHG quantification?',
    options: [
      'They convert raw activity data into estimated greenhouse gas emissions (tCO2e)',
      'They calculate payroll taxes',
      'They measure employee happiness',
      'They dictate office internet speed'
    ],
    correctIndex: 0,
    explanation: 'Emission factors translate physical activities into carbon equivalence.'
  },
  {
    id: 'ex_16',
    question: 'What is the role of professional skepticism during ISO 14064-3 verification?',
    options: [
      'Trusting every claim without looking at invoices',
      'Maintaining an inquiring mind and critically assessing audit evidence',
      'Being rude to the client',
      'Ignoring calculation errors'
    ],
    correctIndex: 1,
    explanation: 'Verifiers must maintain professional skepticism to catch potential errors or misstatements.'
  },
  {
    id: 'ex_17',
    question: 'Under ISO 14064-1, how should biogenic CO2 emissions (e.g. from burning biomass) be reported?',
    options: [
      'Ignored completely',
      'Quantified and reported separately from fossil Scope 1 emissions',
      'Counted as Scope 2',
      'Reported as hazardous waste'
    ],
    correctIndex: 1,
    explanation: 'Biogenic emissions are quantified and reported separately in GHG inventories.'
  },
  {
    id: 'ex_18',
    question: 'What is a "GHG Assertion" in ISO 14064-3?',
    options: [
      'A factual and objective declaration made by the responsible party regarding GHG emissions',
      'An angry complaint by a customer',
      'A marketing slogan',
      'An invoice from a supplier'
    ],
    correctIndex: 0,
    explanation: 'The GHG assertion is the declaration presented by the client for verification.'
  },
  {
    id: 'ex_19',
    question: 'Which of the following is NOT one of the core principles of ISO 14064-1?',
    options: ['Relevance', 'Completeness', 'Consistency', 'Arbitrary Estimation'],
    correctIndex: 3,
    explanation: 'Core principles include Relevance, Completeness, Consistency, Transparency, and Accuracy. Arbitrary estimation violates these.'
  },
  {
    id: 'ex_20',
    question: 'What is the primary benefit of achieving ISO 14064 certification for an enterprise?',
    options: [
      'Demonstrated credibility, rigorous carbon accountability, regulatory compliance, and investor trust',
      'Free coffee in the breakroom',
      'Exemption from paying all taxes',
      'Faster computer processors'
    ],
    correctIndex: 0,
    explanation: 'ISO 14064 provides internationally recognized credibility for carbon accounting and reduction claims.'
  },
  {
    id: 'ex_21',
    question: 'What is the primary role of the inventory boundary in ISO 14064-1?',
    options: ['To determine which facilities, operations, and activities are included in the GHG inventory', 'To set office security gates', 'To calculate employee wages', 'To design product packaging'],
    correctIndex: 0,
    explanation: 'Boundaries define the operational and organizational scope of the inventory.'
  },
  {
    id: 'ex_22',
    question: 'Which ISO standard provides guidance for greenhouse gas validation and verification bodies?',
    options: ['ISO 14064-3', 'ISO 9001', 'ISO 14001', 'ISO 45001'],
    correctIndex: 0,
    explanation: 'ISO 14064-3 specifies requirements for verifying and validating GHG statements.'
  },
  {
    id: 'ex_23',
    question: 'What is a Corrective Action Request (CAR) issued during verification?',
    options: ['A formal notice of non-conformity requiring rectification by the client', 'A parking ticket', 'A software bug report', 'A marketing proposal'],
    correctIndex: 0,
    explanation: 'CARs identify non-conformities that must be resolved for successful verification.'
  },
  {
    id: 'ex_24',
    question: 'What is the significance of the IPCC Assessment Reports in carbon accounting?',
    options: ['They provide scientifically verified Global Warming Potential (GWP) values for greenhouse gases.', 'They set global tax rates.', 'They regulate stock exchanges.', 'They design solar panels.'],
    correctIndex: 0,
    explanation: 'IPCC GWP figures are the standard global reference used in ISO 14064 inventories.'
  },
  {
    id: 'ex_25',
    question: 'Can an organization exclude Scope 3 emissions entirely under ISO 14064-1?',
    options: ['Only if justified and documented as immaterial or outside significance criteria, though category assessments are required.', 'Yes, Scope 3 is completely optional with no explanation needed.', 'No, never under any circumstances.', 'Only on weekends.'],
    correctIndex: 0,
    explanation: 'Excluding categories requires transparent justification and relevance assessment.'
  },
  {
    id: 'ex_26',
    question: 'What is "Permanence risk" in carbon offset forestry projects?',
    options: ['The risk that sequestered carbon is released back via fire, pests, or logging', 'The risk of losing office keys', 'The risk of ink fading', 'The risk of inflation'],
    correctIndex: 0,
    explanation: 'Permanence risk addresses the temporary nature of biological carbon storage.'
  },
  {
    id: 'ex_27',
    question: 'What is the difference between direct and indirect GHG emissions?',
    options: ['Direct emissions come from owned/controlled sources; indirect emissions are a consequence of activities but occur at sources owned by others.', 'Direct emissions are loud; indirect are quiet.', 'Direct emissions are liquid; indirect are solid.', 'There is no difference.'],
    correctIndex: 0,
    explanation: 'Ownership and operational control define the boundary between direct (Scope 1) and indirect (Scopes 2 & 3).'
  },
  {
    id: 'ex_28',
    question: 'Why is transparency considered a core principle of ISO 14064?',
    options: ['It ensures that all assumptions, methodologies, and data sources are disclosed clearly so reviewers can replicate results.', 'It makes reports invisible.', 'It hides financial records.', 'It speeds up printing.'],
    correctIndex: 0,
    explanation: 'Transparency allows intended users to have confidence in the integrity of the GHG assertion.'
  },
  {
    id: 'ex_29',
    question: 'What is an emission factor?',
    options: ['A coefficient that relates activity data to the quantity of greenhouse gas released', 'A factory supervisor', 'An electricity bill', 'A carbon credit price'],
    correctIndex: 0,
    explanation: 'Emission factors translate activity metrics into carbon dioxide equivalents.'
  },
  {
    id: 'ex_30',
    question: 'What is the role of a Lead Verifier in ISO 14064-3?',
    options: ['To direct the verification engagement, assess evidence, and issue the independent verification opinion', 'To manage factory production', 'To sell solar panels', 'To design company websites'],
    correctIndex: 0,
    explanation: 'Lead Verifiers oversee the audit team and sign off on verification statements.'
  },
  {
    id: 'ex_31',
    question: 'What is the purpose of materiality in greenhouse gas reporting and audits?',
    options: ['To establish whether errors or omissions could influence the decisions of users relying on the report', 'To weigh raw materials on a scale', 'To measure building height', 'To calculate shipping costs'],
    correctIndex: 0,
    explanation: 'Materiality focuses audit resources on significant quantitative and qualitative discrepancies.'
  },
  {
    id: 'ex_32',
    question: 'What is the difference between a GHG project (ISO 14064-2) and an organizational inventory (ISO 14064-1)?',
    options: ['An inventory measures an entire enterprise’s footprint; a project measures specific emission reductions or removals from a discrete intervention.', 'They are identical.', 'Projects are only for individuals.', 'Inventories are only for governments.'],
    correctIndex: 0,
    explanation: 'Part 1 covers organizational inventories; Part 2 covers discrete mitigation projects.'
  },
  {
    id: 'ex_33',
    question: 'What is an "Emission Reduction" in ISO 14064-2?',
    options: ['The quantified decrease in GHG emissions relative to a baseline', 'Lowering employee salaries', 'Reducing office lighting', 'Decreasing sales volume'],
    correctIndex: 0,
    explanation: 'Reductions equal baseline emissions minus project emissions.'
  },
  {
    id: 'ex_34',
    question: 'What is data traceability?',
    options: ['The ability to trace reported metrics back through documentation to original source measurements', 'Tracking employee steps', 'Tracing delivery van GPS routes', 'Tracing internet cable lengths'],
    correctIndex: 0,
    explanation: 'Traceability is essential for verifying inventory accuracy.'
  },
  {
    id: 'ex_35',
    question: 'Why must base year emissions be recalculated following structural changes like mergers?',
    options: ['To ensure fair and meaningful comparisons of emissions performance over time', 'To pay higher taxes', 'To confuse competitors', 'To change company branding'],
    correctIndex: 0,
    explanation: 'Recalculation prevents artificial emission changes caused by buying or selling facilities.'
  },
  {
    id: 'ex_36',
    question: 'What is the primary greenhouse gas covered by international reduction treaties?',
    options: ['Carbon dioxide (CO2)', 'Helium', 'Neon', 'Argon'],
    correctIndex: 0,
    explanation: 'Carbon dioxide is the most prevalent anthropogenic greenhouse gas.'
  },
  {
    id: 'ex_37',
    question: 'What does "GWP-100" mean in climate accounting?',
    options: ['Global Warming Potential evaluated over a 100-year time horizon', 'A speed limit of 100 mph', 'A 100-year warranty', 'A temperature of 100 degrees'],
    correctIndex: 0,
    explanation: 'GWP-100 is the standard multi-decade metric established by the IPCC.'
  },
  {
    id: 'ex_38',
    question: 'What is the main objective of GHG quantification?',
    options: ['To determine the mass of greenhouse gases emitted or removed in tCO2e', 'To calculate employee bonuses', 'To measure office floor space', 'To evaluate marketing campaigns'],
    correctIndex: 0,
    explanation: 'Quantification calculates total greenhouse gas emissions in carbon dioxide equivalents.'
  },
  {
    id: 'ex_39',
    question: 'What is a "GHG Assertion" statement?',
    options: ['A declaration of greenhouse gas emissions made by the responsible party', 'A customer complaint', 'An invoice from a supplier', 'A legal lawsuit'],
    correctIndex: 0,
    explanation: 'The GHG assertion is the formal claim subjected to audit verification.'
  },
  {
    id: 'ex_40',
    question: 'Why is ISO 14064 considered a vital tool for global climate action?',
    options: ['It provides standardized, verifiable, and internationally harmonized rules for carbon accounting and verification.', 'It is a video game.', 'It is a cooking recipe book.', 'It is a fictional novel.'],
    correctIndex: 0,
    explanation: 'ISO 14064 builds global trust and rigorous standardization in carbon markets and reporting.'
  }
];

export const GLOSSARY_TERMS = [
  {
    term: 'ISO 14064-1',
    definition: 'Specification with guidance at the organization level for quantification and reporting of greenhouse gas emissions and removals.'
  },
  {
    term: 'ISO 14064-2',
    definition: 'Specification with guidance at the project level for quantification, monitoring, and reporting of GHG emission reductions or removal enhancements.'
  },
  {
    term: 'ISO 14064-3',
    definition: 'Specification with guidance for the verification and validation of greenhouse gas statements.'
  },
  {
    term: 'Scope 1 (Direct GHG)',
    definition: 'Direct greenhouse gas emissions from sources that are owned or controlled by the organization (e.g., boilers, fleet vehicles).'
  },
  {
    term: 'Scope 2 (Energy Indirect)',
    definition: 'Indirect greenhouse gas emissions from the generation of imported electricity, heating, or cooling consumed by the organization.'
  },
  {
    term: 'Scope 3 (Other Indirect)',
    definition: 'All other indirect GHG emissions that occur in the value chain, including both upstream and downstream activities.'
  },
  {
    term: 'Global Warming Potential (GWP)',
    definition: 'A factor describing the radiative forcing impact of one mass unit of a given GHG relative to an equivalent unit of carbon dioxide over a given period.'
  },
  {
    term: 'Base Year',
    definition: 'A specific historical period (usually a year) against which an organization’s greenhouse gas emissions can be compared over time.'
  },
  {
    term: 'Materiality',
    definition: 'The concept that quantitative or qualitative misstatements, omissions, or errors could influence the decisions of intended users.'
  },
  {
    term: 'Additionality',
    definition: 'The principle that a GHG project results in emission reductions or removals that are additional to any that would occur in the absence of the project.'
  },
  {
    term: 'Verification',
    definition: 'Systematic, independent, and documented process for evaluation of a GHG assertion against agreed verification criteria.'
  },
  {
    term: 'Validation',
    definition: 'Systematic, independent, and documented process for the evaluation of a GHG project plan against applicable requirements.'
  },
  {
    term: 'Corrective Action Request (CAR)',
    definition: 'A formal document issued by a verifier identifying a non-conformity that must be rectified by the client.'
  },
  {
    term: 'Assurance Level',
    definition: 'The degree of confidence established by the verifier regarding the GHG assertion (reasonable or limited).'
  },
  {
    term: 'Biogenic Emissions',
    definition: 'Emissions originating from biological sources (such as biomass or organic waste) reported separately from fossil sources.'
  }
];
