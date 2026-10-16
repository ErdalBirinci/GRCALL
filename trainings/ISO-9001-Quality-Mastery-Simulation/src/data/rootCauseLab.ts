export interface RootCauseCase {
  id: string;
  title: string;
  incidentSummary: string;
  symptom: string;
  fishboneCategories: {
    category: 'Man' | 'Machine' | 'Material' | 'Method' | 'Measurement' | 'Environment';
    finding: string;
    isRootCauseArea: boolean;
  }[];
  fiveWhysSteps: {
    whyNumber: number;
    question: string;
    options: {
      text: string;
      isCorrect: boolean;
      explanation: string;
    }[];
  }[];
  correctiveActionPlan: {
    immediateCorrection: string;
    rootCauseCorrectiveAction: string;
    clauseRef: string;
  };
}

export const ROOT_CAUSE_CASES: RootCauseCase[] = [
  {
    id: 'rc_1',
    title: 'Investigation 1: Cracked Wind Turbine Hub Flange',
    incidentSummary: 'A 500kW Wind Turbine Flange manufactured by Titan Dynamics cracked after 30 days of operation in the North Sea, causing emergency shutdown.',
    symptom: 'Micro-fractures formed along the welded flange seams under heavy torque.',
    fishboneCategories: [
      { category: 'Material', finding: 'Steel chemistry batch met Grade 316 specs.', isRootCauseArea: false },
      { category: 'Machine', finding: 'Robotic welding arm calibration was within 0.02mm tolerance.', isRootCauseArea: false },
      { category: 'Environment', finding: 'Ambient workshop humidity was 45%.', isRootCauseArea: false },
      { category: 'Measurement', finding: 'Ultrasonic flaw detector operated correctly.', isRootCauseArea: false },
      { category: 'Method', finding: 'Pre-heating weld procedure step was omitted during night shift.', isRootCauseArea: true },
      { category: 'Man', finding: 'Night shift welder had not received cold-weather welding procedure training.', isRootCauseArea: true },
    ],
    fiveWhysSteps: [
      {
        whyNumber: 1,
        question: 'Why did the wind turbine flange develop micro-fractures in service?',
        options: [
          { text: 'The turbine was spinning too fast in high winds.', isCorrect: false, explanation: 'Operational wind speed was within rated limits.' },
          { text: 'High cooling thermal stress embrittled the metal weld seam.', isCorrect: true, explanation: 'Correct! Cold ambient cooling caused hydrogen embrittlement micro-cracks.' },
          { text: 'The steel supplier sent copper instead of steel.', isCorrect: false, explanation: 'Material certs confirm Grade 316 steel.' },
        ],
      },
      {
        whyNumber: 2,
        question: 'Why did high cooling thermal stress embrittle the weld seam?',
        options: [
          { text: 'The welding area was not pre-heated to 200°C as required by SOP-WELD-90.', isCorrect: true, explanation: 'Correct! Pre-heating step mandatory for thick steel was omitted.' },
          { text: 'The welder used the wrong safety helmet.', isCorrect: false, explanation: 'Helmets do not affect metal metallurgy.' },
        ],
      },
      {
        whyNumber: 3,
        question: 'Why was the 200°C pre-heating step omitted by the night shift welder?',
        options: [
          { text: 'The pre-heating induction heater was broken.', isCorrect: false, explanation: 'Heater was fully functional in shop bay.' },
          { text: 'The night shift welder was unaware that pre-heating was mandatory for Grade 316 thick flanges.', isCorrect: true, explanation: 'Correct! The welder followed an outdated single-page summary card.' },
        ],
      },
      {
        whyNumber: 4,
        question: 'Why was the night shift welder unaware of mandatory pre-heating rules?',
        options: [
          { text: 'The welder lacked certified training for heavy flange procedures (Clause 7.2 breach).', isCorrect: true, explanation: 'Correct! Competence gap—transferred from light sheet metal without qualification review.' },
          { text: 'The welder forgot to read news headlines.', isCorrect: false, explanation: 'Irrelevant.' },
        ],
      },
      {
        whyNumber: 5,
        question: 'ROOT CAUSE: Why was an unqualified welder assigned to critical flange welds without verified competence records?',
        options: [
          { text: 'The HR shift scheduler assigned workers manually without checking the Clause 7.2 QMS Skill Qualification Matrix.', isCorrect: true, explanation: 'ROOT CAUSE DISCOVERED! Systemic lack of automated skills matrix enforcement during shift scheduling.' },
          { text: 'Because night shifts are always chaotic.', isCorrect: false, explanation: 'Superficial excuse, not systemic root cause.' },
        ],
      },
    ],
    correctiveActionPlan: {
      immediateCorrection: 'Quarantine all 12 flanges produced on that night shift and conduct 100% NDT X-ray inspection.',
      rootCauseCorrectiveAction: 'Update ERP scheduling software to block assigning uncertified personnel to critical weld stations (Clause 7.2) and mandate mandatory pre-heating checklists on shop floor digital terminals.',
      clauseRef: 'Clause 10.2 (Nonconformity & Corrective Action) & Clause 7.2 (Competence)',
    },
  },
  {
    id: 'rc_2',
    title: 'Investigation 2: Wrong Microchip In Delivery Batch',
    incidentSummary: 'Customer received 2,000 drone controllers equipped with 3.3V microchips instead of 5.0V chips, burning out boards upon power-up.',
    symptom: 'Customer returned 100% of delivered lot due to electrical overvoltage failure.',
    fishboneCategories: [
      { category: 'Man', finding: 'Stockroom clerk picked bins during dark morning shift.', isRootCauseArea: false },
      { category: 'Material', finding: 'Chips were physically identical in package shape (QFP-48).', isRootCauseArea: true },
      { category: 'Machine', finding: 'Pick-and-place machine placed components as programmed.', isRootCauseArea: false },
      { category: 'Method', finding: 'Part bin labels were handwritten with faded marker ink.', isRootCauseArea: true },
      { category: 'Measurement', finding: 'No incoming component barcode scan at feeder setup.', isRootCauseArea: true },
      { category: 'Environment', finding: 'Warehouse lighting met standard lux levels.', isRootCauseArea: false },
    ],
    fiveWhysSteps: [
      {
        whyNumber: 1,
        question: 'Why did drone controllers fail at customer testing?',
        options: [
          { text: 'Wrong voltage (3.3V) chips were populated onto 5.0V circuit boards.', isCorrect: true, explanation: 'Correct! Component mismatch caused board burnout.' },
          { text: 'Customer plugged board into high voltage AC outlet.', isCorrect: false, explanation: 'Customer used standard 5V testing rig.' },
        ],
      },
      {
        whyNumber: 2,
        question: 'Why were 3.3V chips loaded onto the SMT machine pick-and-place reel?',
        options: [
          { text: 'The stockroom operator loaded reel bin #B-12 assuming it contained 5.0V chips.', isCorrect: true, explanation: 'Correct! Human picking error from bin.' },
          { text: 'The SMT machine transformed 5V chips into 3.3V chips.', isCorrect: false, explanation: 'Machines cannot alter silicon chip physics.' },
        ],
      },
      {
        whyNumber: 3,
        question: 'Why did bin #B-12 contain mixed 3.3V chips instead of 5.0V chips?',
        options: [
          { text: 'Bin labels were handwritten with faded markers, and two adjacent bins looked identical.', isCorrect: true, explanation: 'Correct! Lack of barcode document control.' },
          { text: 'A ghost swapped the chips overnight.', isCorrect: false, explanation: 'Completely unscientific.' },
        ],
      },
      {
        whyNumber: 4,
        question: 'Why were component bins labeled with handwritten markers instead of scanned barcodes?',
        options: [
          { text: 'Warehouse receiving procedure allowed manual bin labeling without mandatory 2D barcode verification.', isCorrect: true, explanation: 'Correct! Procedural flaw in material receiving (Clause 8.5.2 Traceability).' },
          { text: 'The printer ran out of yellow paper.', isCorrect: false, explanation: 'Superficial reason.' },
        ],
      },
      {
        whyNumber: 5,
        question: 'ROOT CAUSE: Why did warehouse receiving lack automated barcode verification and bin lockouts?',
        options: [
          { text: 'Material Traceability Procedure (Clause 8.5.2) had not been updated to mandate barcode scanning upon stock put-away.', isCorrect: true, explanation: 'ROOT CAUSE DISCOVERED! Process gap in Clause 8.5.2 and Clause 8.5.1 operational controls.' },
          { text: 'Because manual writing was done for 20 years.', isCorrect: false, explanation: 'Status quo bias, not root cause.' },
        ],
      },
    ],
    correctiveActionPlan: {
      immediateCorrection: 'Recall all affected drone controller shipments and replace 3.3V chips with 5.0V verified units.',
      rootCauseCorrectiveAction: 'Implement mandatory 2D barcode scanning at receiving & SMT machine feeder setup (Clause 8.5.2 Traceability) preventing machine run unless reel barcode matches CAD bill of materials.',
      clauseRef: 'Clause 8.5.2 (Identification & Traceability) & Clause 10.2 (CAPA)',
    },
  },
  {
    id: 'rc_3',
    title: 'Investigation 3: De-Laminated Composite Aircraft Wings',
    incidentSummary: 'Three experimental composite wing panels de-laminated during structural stress testing at 80% rated load.',
    symptom: 'Epoxy resin matrix failed to bond carbon fiber sheets effectively.',
    fishboneCategories: [
      { category: 'Material', finding: 'Carbon fiber weaves were from certified supplier batch.', isRootCauseArea: false },
      { category: 'Environment', finding: 'Cleanroom humidity spiked to 88% due to air conditioner breakdown.', isRootCauseArea: true },
      { category: 'Machine', finding: 'Autoclave pressure sensor reading was verified.', isRootCauseArea: false },
      { category: 'Method', finding: 'Resin mixing ratio complied with SOP-COMP-01.', isRootCauseArea: false },
      { category: 'Measurement', finding: 'Hygrometer in cleanroom was uncalibrated.', isRootCauseArea: true },
      { category: 'Man', finding: 'Technicians noticed moisture droplets on carbon weave but proceeded.', isRootCauseArea: true },
    ],
    fiveWhysSteps: [
      {
        whyNumber: 1,
        question: 'Why did carbon fiber composite wing panels de-laminate under load?',
        options: [
          { text: 'Moisture contamination trapped inside carbon layers prevented epoxy chemical bonding.', isCorrect: true, explanation: 'Correct! High moisture creates steam pockets during autoclave curing.' },
          { text: 'The wing was painted the wrong color.', isCorrect: false, explanation: 'Paint color does not affect internal laminate bond.' },
        ],
      },
      {
        whyNumber: 2,
        question: 'Why was moisture trapped inside carbon layers during layup?',
        options: [
          { text: 'Cleanroom relative humidity exceeded the maximum 45% threshold during layup.', isCorrect: true, explanation: 'Correct! Layup occurred at 88% humidity.' },
          { text: 'The technicians spilled tea on the wing.', isCorrect: false, explanation: 'No tea spillage recorded.' },
        ],
      },
      {
        whyNumber: 3,
        question: 'Why did cleanroom humidity reach 88% without triggering an automated line shutdown?',
        options: [
          { text: 'The cleanroom environmental monitoring alarm was broken and uncalibrated.', isCorrect: true, explanation: 'Correct! Clause 7.1.5 failure on cleanroom sensors.' },
          { text: 'Technicians opened all windows for fresh air.', isCorrect: false, explanation: 'Cleanrooms have sealed windows.' },
        ],
      },
      {
        whyNumber: 4,
        question: 'Why did technicians proceed with composite layup despite seeing fogging on cleanroom glass?',
        options: [
          { text: 'Technicians lacked Clause 7.3 Awareness regarding how humidity affects epoxy resin chemistry.', isCorrect: true, explanation: 'Correct! Awareness and training deficit.' },
          { text: 'Technicians wanted to go home early.', isCorrect: false, explanation: 'Blaming staff ignores lack of training.' },
        ],
      },
      {
        whyNumber: 5,
        question: 'ROOT CAUSE: Why did cleanroom operations lack automated environmental interlocks connected to production authorization?',
        options: [
          { text: 'Environmental Control Procedure (Clause 7.1.4 & 8.1) lacked automated interlock lockouts halting layup when humidity exceeds 45%.', isCorrect: true, explanation: 'ROOT CAUSE DISCOVERED! Systemic process flaw connecting environmental monitoring to machine interlocks.' },
          { text: 'Because rain in summer is unpredictable.', isCorrect: false, explanation: 'Superficial excuse.' },
        ],
      },
    ],
    correctiveActionPlan: {
      immediateCorrection: 'Scrap affected wing panels and re-inspect all in-process composite builds.',
      rootCauseCorrectiveAction: 'Install calibrated digital humidity interlocks linked to cleanroom door badges and autoclave controls (Clause 7.1.4 / 8.1).',
      clauseRef: 'Clause 7.1.4 (Environment for Operation) & Clause 8.1 (Operational Control)',
    },
  },
  {
    id: 'rc_4',
    title: 'Investigation 4: Overheated Medical Laser Units',
    incidentSummary: 'Hospital returned 15 surgical laser units due to thermal shutdown after 10 minutes of operation.',
    symptom: 'Cooling pump power supply wiring melted under standard operational thermal load.',
    fishboneCategories: [
      { category: 'Material', finding: 'Wiring harness insulation rating was 80°C instead of specified 150°C.', isRootCauseArea: true },
      { category: 'Machine', finding: 'Laser diode emission met wattage target.', isRootCauseArea: false },
      { category: 'Method', finding: 'Assembly line routing traveler omitted wire gauge verification step.', isRootCauseArea: true },
      { category: 'Man', finding: 'Assembly line operator used whichever wire spool was on the cart.', isRootCauseArea: true },
      { category: 'Measurement', finding: 'Final electrical testing rig checked voltage but not wire thermal rating.', isRootCauseArea: true },
      { category: 'Environment', finding: 'Operating room ambient temperature was 22°C.', isRootCauseArea: false },
    ],
    fiveWhysSteps: [
      {
        whyNumber: 1,
        question: 'Why did surgical laser units undergo thermal shutdown at hospital operating rooms?',
        options: [
          { text: 'Cooling pump wiring insulation melted, causing short circuit and thermal safety shutoff.', isCorrect: true, explanation: 'Correct! Insulation breakdown under heat.' },
          { text: 'Hospital electricity was too strong.', isCorrect: false, explanation: 'Hospital used standard medical outlet.' },
        ],
      },
      {
        whyNumber: 2,
        question: 'Why did cooling pump wiring insulation melt at normal operating temperature?',
        options: [
          { text: 'Low-temperature 80°C wire was installed instead of high-temp 150°C Teflon wire.', isCorrect: true, explanation: 'Correct! Substituted lower specification component.' },
          { text: 'Wiring was eaten by warehouse mice.', isCorrect: false, explanation: 'No rodent damage present.' },
        ],
      },
      {
        whyNumber: 3,
        question: 'Why was 80°C wire present on the assembly bench for medical laser production?',
        options: [
          { text: 'Warehouse issued commercial wire spools to medical line due to identical color coding.', isCorrect: true, explanation: 'Correct! Material identification flaw.' },
          { text: 'Operator brought wire from home garage.', isCorrect: false, explanation: 'Unrealistic.' },
        ],
      },
      {
        whyNumber: 4,
        question: 'Why did incoming inspection and wire issuing procedures fail to catch the rating difference?',
        options: [
          { text: 'Part numbers on wire spools differed by only one digit, and receiving lacked 2D scanning verification.', isCorrect: true, explanation: 'Correct! Clause 8.4 and 8.5.2 gap.' },
          { text: 'Receiving clerk lost their reading glasses.', isCorrect: false, explanation: 'Superficial excuse.' },
        ],
      },
      {
        whyNumber: 5,
        question: 'ROOT CAUSE: Why did medical device manufacturing lack distinct color-coded stock storage and ERP component verification locks?',
        options: [
          { text: 'Clause 8.5.2 Identification & Traceability procedure failed to mandate visual color differentiation and barcode scanning for critical internal wire harnesses.', isCorrect: true, explanation: 'ROOT CAUSE DISCOVERED! Lack of error-proofing (Poka-Yoke) in component issuing for medical lines.' },
          { text: 'Because wire is just wire.', isCorrect: false, explanation: 'Ignorance of critical specs.' },
        ],
      },
    ],
    correctiveActionPlan: {
      immediateCorrection: 'Recall affected medical laser units and replace internal wiring with certified 150°C Teflon harnesses.',
      rootCauseCorrectiveAction: 'Establish color-coded component kitting bins and barcode-scanned validation locks prior to bench assembly release (Clause 8.5.2 & 8.5.1).',
      clauseRef: 'Clause 8.5.2 (Identification & Traceability) & Clause 8.4 (External Providers)',
    },
  },
  {
    id: 'rc_5',
    title: 'Investigation 5: Corroded Subsea Connector Bolts',
    incidentSummary: 'Oil rig subsea connectors rusted completely after 60 days in saltwater, causing hydraulic fluid leakage.',
    symptom: 'Fastener surface showed deep pitting corrosion.',
    fishboneCategories: [
      { category: 'Material', finding: 'Fastener raw metal was Grade 304 stainless instead of Marine Grade 316L.', isRootCauseArea: true },
      { category: 'Machine', finding: 'Thread cutting lathe operated smoothly.', isRootCauseArea: false },
      { category: 'Method', finding: 'Supplier certificate of analysis was accepted without laboratory validation.', isRootCauseArea: true },
      { category: 'Measurement', finding: 'X-ray Fluorescence (XRF) alloy analyzer was kept locked in QA manager office.', isRootCauseArea: true },
      { category: 'Man', finding: 'Receiving inspector did not know how to run XRF alloy analyzer.', isRootCauseArea: true },
      { category: 'Environment', finding: 'Subsea saltwater environment matched design parameters.', isRootCauseArea: false },
    ],
    fiveWhysSteps: [
      {
        whyNumber: 1,
        question: 'Why did subsea connector bolts corrode in 60 days?',
        options: [
          { text: 'Bolts were made from Grade 304 steel instead of molybdenum-enriched Grade 316L stainless steel.', isCorrect: true, explanation: 'Correct! Grade 304 lacks corrosion resistance in marine environments.' },
          { text: 'Seawater was unusually salty.', isCorrect: false, explanation: 'Seawater salinity was standard.' },
        ],
      },
      {
        whyNumber: 2,
        question: 'Why were Grade 304 bolts used in subsea manufacturing?',
        options: [
          { text: 'Supplier shipped Grade 304 bolts falsely labeled as Grade 316L.', isCorrect: true, explanation: 'Correct! External provider nonconformance.' },
          { text: 'The bolts turned into Grade 304 under ocean pressure.', isCorrect: false, explanation: 'Metallurgy does not alter in salt water.' },
        ],
      },
      {
        whyNumber: 3,
        question: 'Why did Titan Dynamics receiving inspection fail to detect the false alloy labeling?',
        options: [
          { text: 'Receiving inspector accepted supplier paperwork without running positive material identification (PMI).', isCorrect: true, explanation: 'Correct! Inadequate incoming verification (Clause 8.4.3).' },
          { text: 'Receiving inspector tested metal by tasting it.', isCorrect: false, explanation: 'Absurd.' },
        ],
      },
      {
        whyNumber: 4,
        question: 'Why was Positive Material Identification (PMI XRF scan) skipped at receiving?',
        options: [
          { text: 'Receiving inspector was never trained on operating the hand-held XRF spectrometer.', isCorrect: true, explanation: 'Correct! Competence gap (Clause 7.2).' },
          { text: 'XRF spectrometer was out of battery.', isCorrect: false, explanation: 'Superficial reason.' },
        ],
      },
      {
        whyNumber: 5,
        question: 'ROOT CAUSE: Why did purchasing and receiving procedures permit paper-only acceptance for critical marine subsea alloys?',
        options: [
          { text: 'Clause 8.4 External Provider Verification procedure lacked mandatory XRF testing lockouts for subsea raw materials before stock clearance.', isCorrect: true, explanation: 'ROOT CAUSE DISCOVERED! Systemic verification procedure omission for critical alloy grades.' },
          { text: 'Because suppliers usually don’t lie.', isCorrect: false, explanation: 'Naïve assumption, not QMS control.' },
        ],
      },
    ],
    correctiveActionPlan: {
      immediateCorrection: 'Quarantine all raw stock subsea fasteners and initiate XRF alloy audit across entire warehouse.',
      rootCauseCorrectiveAction: 'Mandate 100% XRF spectrometer alloy verification for subsea raw materials at receiving and train all receiving staff (Clause 8.4 & 7.2).',
      clauseRef: 'Clause 8.4.3 (Information for External Providers) & Clause 7.2 (Competence)',
    },
  },
  {
    id: 'rc_6',
    title: 'Investigation 6: Contaminated Pharmaceutical Syringe Vials',
    incidentSummary: 'FDA issued warning letter after microscopic rubber fragments were discovered inside sterile vaccine vials.',
    symptom: 'Particulate contamination found during customer visual inspection.',
    fishboneCategories: [
      { category: 'Material', finding: 'Rubber stopper formulation met elasticity requirements.', isRootCauseArea: false },
      { category: 'Machine', finding: 'Capping machine needle height setting drifted by 0.8mm.', isRootCauseArea: true },
      { category: 'Method', finding: 'Preventive maintenance check interval was extended from 7 days to 90 days.', isRootCauseArea: true },
      { category: 'Measurement', finding: 'Vision inspection camera lens was smudged with grease.', isRootCauseArea: true },
      { category: 'Man', finding: 'Maintenance technician bypassed needle alignment gauge.', isRootCauseArea: true },
      { category: 'Environment', finding: 'Cleanroom air pressure was positive.', isRootCauseArea: false },
    ],
    fiveWhysSteps: [
      {
        whyNumber: 1,
        question: 'Why were rubber micro-particles found inside sterile vaccine vials?',
        options: [
          { text: 'Misaligned capping needle gouged the inner rim of the rubber stoppers during insertion.', isCorrect: true, explanation: 'Correct! Mechanical gouging generated rubber shaves.' },
          { text: 'Vials were washed in soapy water.', isCorrect: false, explanation: 'Vials undergo automated sterile wash.' },
        ],
      },
      {
        whyNumber: 2,
        question: 'Why did the capping machine needle gouge the rubber stoppers?',
        options: [
          { text: 'Capping needle height drifted by 0.8mm past allowable mechanical tolerance.', isCorrect: true, explanation: 'Correct! Equipment alignment drift.' },
          { text: 'Stoppers were too hard.', isCorrect: false, explanation: 'Stopper hardness met specs.' },
        ],
      },
      {
        whyNumber: 3,
        question: 'Why was mechanical alignment drift allowed to persist on the production line?',
        options: [
          { text: 'Preventive maintenance alignment schedule was changed from weekly to quarterly to cut costs.', isCorrect: true, explanation: 'Correct! Unplanned change in maintenance frequency (Clause 6.3 & 7.1.3).' },
          { text: 'Maintenance lead was sleeping.', isCorrect: false, explanation: 'Unsubstantiated accusation.' },
        ],
      },
      {
        whyNumber: 4,
        question: 'Why did automated vision inspection cameras fail to stop the line when rubber fragments appeared?',
        options: [
          { text: 'Vision camera lens was smudged with grease and had not been cleaned per daily verification SOP.', isCorrect: true, explanation: 'Correct! Monitoring resource maintenance failure (Clause 7.1.5).' },
          { text: 'Cameras were turned off by electricity outage.', isCorrect: false, explanation: 'Power was stable.' },
        ],
      },
      {
        whyNumber: 5,
        question: 'ROOT CAUSE: Why were equipment maintenance intervals modified without QMS risk evaluation (Clause 6.3)?',
        options: [
          { text: 'Maintenance department altered PM schedules unilaterally without conducting a Clause 6.3 Change Risk Assessment or QA approval.', isCorrect: true, explanation: 'ROOT CAUSE DISCOVERED! Uncontrolled modification of critical infrastructure maintenance schedules.' },
          { text: 'Because cutting costs is always good.', isCorrect: false, explanation: 'Violates core ISO 9001 planning principles.' },
        ],
      },
    ],
    correctiveActionPlan: {
      immediateCorrection: 'Quarantine and destroy all affected vaccine vial lots; halt capping line for complete overhaul.',
      rootCauseCorrectiveAction: 'Re-instate weekly PM alignment SOP, lock maintenance schedules in QMS, and implement mandatory daily camera calibration checks (Clause 6.3, 7.1.3, 7.1.5).',
      clauseRef: 'Clause 6.3 (Planning of Changes) & Clause 7.1.3 (Infrastructure Maintenance)',
    },
  },
  {
    id: 'rc_7',
    title: 'Investigation 7: Structural Bolt Shearing on Bridge Girders',
    incidentSummary: 'High-strength M24 bolts sheared during highway bridge girder erection under design torque.',
    symptom: 'Brittle hydrogen embrittlement fracture observed across bolt shanks.',
    fishboneCategories: [
      { category: 'Material', finding: 'Steel wire rod had excess hydrogen content from acid pickling.', isRootCauseArea: true },
      { category: 'Machine', finding: 'De-embrittlement baking oven temperature controller calibrated.', isRootCauseArea: false },
      { category: 'Method', finding: 'Baking time reduced from 8 hours to 2 hours during shift rush.', isRootCauseArea: true },
      { category: 'Measurement', finding: 'Oven temperature logger clock was set to wrong timezone.', isRootCauseArea: false },
      { category: 'Man', finding: 'Oven operator pulled batch early without QA sign-off stamp.', isRootCauseArea: true },
      { category: 'Environment', finding: 'Ambient workshop temperature normal.', isRootCauseArea: false },
    ],
    fiveWhysSteps: [
      {
        whyNumber: 1,
        question: 'Why did structural M24 bolts shear during bridge assembly torqueing?',
        options: [
          { text: 'Hydrogen embrittlement caused brittle fracture inside the high-strength steel shank.', isCorrect: true, explanation: 'Correct! Trapped hydrogen gas embrittles heat-treated steel.' },
          { text: 'Ironworkers used sledgehammers to install bolts.', isCorrect: false, explanation: 'Standard calibrated torque wrenches were used.' },
        ],
      },
      {
        whyNumber: 2,
        question: 'Why was trapped hydrogen gas present inside the finished bolts?',
        options: [
          { text: 'De-embrittlement baking heat treatment was conducted for only 2 hours instead of required 8 hours.', isCorrect: true, explanation: 'Correct! Incomplete thermal baking process.' },
          { text: 'Bolts were left in the rain.', isCorrect: false, explanation: 'Rain does not cause internal steel embrittlement.' },
        ],
      },
      {
        whyNumber: 3,
        question: 'Why was the baking heat treatment cycle cut short by 6 hours?',
        options: [
          { text: 'The oven operator pulled the batch early to meet daily shipment quotas.', isCorrect: true, explanation: 'Correct! Process traveler violation.' },
          { text: 'The oven caught fire.', isCorrect: false, explanation: 'No fire occurred.' },
        ],
      },
      {
        whyNumber: 4,
        question: 'Why was the oven door able to be unlocked and product removed before completing the 8-hour cycle?',
        options: [
          { text: 'Oven controller lacked physical door lock interlocks linked to timer completion.', isCorrect: true, explanation: 'Correct! Lack of error-proofing (Clause 8.5.1).' },
          { text: 'The clock ran 4 times faster than normal.', isCorrect: false, explanation: 'Clocks run at standard rate.' },
        ],
      },
      {
        whyNumber: 5,
        question: 'ROOT CAUSE: Why did heat treatment operational controls rely on manual operator memory rather than automated timer lockouts?',
        options: [
          { text: 'Clause 8.5.1 Operational Control procedure did not mandate automated timer interlocks on critical heat treatment ovens.', isCorrect: true, explanation: 'ROOT CAUSE DISCOVERED! Systemic reliance on human compliance rather than error-proofed process controls.' },
          { text: 'Because operators should just follow rules.', isCorrect: false, explanation: 'Fails to consider process error-proofing.' },
        ],
      },
    ],
    correctiveActionPlan: {
      immediateCorrection: 'Recall all M24 structural bolts shipped from that heat-treat batch and replace on bridge site.',
      rootCauseCorrectiveAction: 'Install automated electromagnetic door locks on heat-treat ovens that remain locked until 8-hour thermal cycle completes (Clause 8.5.1 Poka-Yoke).',
      clauseRef: 'Clause 8.5.1 (Control of Production) & Clause 10.2 (Corrective Action)',
    },
  },
  {
    id: 'rc_8',
    title: 'Investigation 8: Software Crash in Autonomous Drone Navigation',
    incidentSummary: 'Drone navigation firmware crashed mid-flight, causing 4 commercial survey drones to lose GPS lock and crash.',
    symptom: 'Stack overflow memory exception triggered during high-wind recalculation.',
    fishboneCategories: [
      { category: 'Method', finding: 'Code review gate bypassed for emergency hotfix v2.4.1.', isRootCauseArea: true },
      { category: 'Man', finding: 'Software developer committed code directly to production branch at 2 AM.', isRootCauseArea: true },
      { category: 'Machine', finding: 'Drone onboard flight computer hardware functioned normally.', isRootCauseArea: false },
      { category: 'Measurement', finding: 'Automated unit test suite coverage was 35%.', isRootCauseArea: true },
      { category: 'Environment', finding: 'Wind speed was 25 knots (within operational flight specs).', isRootCauseArea: false },
      { category: 'Material', finding: 'Microcontroller flash RAM met specifications.', isRootCauseArea: false },
    ],
    fiveWhysSteps: [
      {
        whyNumber: 1,
        question: 'Why did commercial survey drones crash during mid-flight navigation?',
        options: [
          { text: 'Firmware stack overflow exception caused onboard flight computer reboot.', isCorrect: true, explanation: 'Correct! Software crash lost flight control stability.' },
          { text: 'Birds attacked the drones.', isCorrect: false, explanation: 'No bird strikes occurred.' },
        ],
      },
      {
        whyNumber: 2,
        question: 'Why did the stack overflow exception occur during wind recalculation?',
        options: [
          { text: 'Hotfix v2.4.1 contained an unhandled recursive loop in wind vector math.', isCorrect: true, explanation: 'Correct! Coding bug in emergency patch.' },
          { text: 'The drone ran out of fuel.', isCorrect: false, explanation: 'Battery levels were above 70%.' },
        ],
      },
      {
        whyNumber: 3,
        question: 'Why was hotfix v2.4.1 released without detecting the recursive math bug?',
        options: [
          { text: 'Mandatory peer code review and automated regression testing were bypassed for the hotfix release.', isCorrect: true, explanation: 'Correct! Design control gate bypass (Clause 8.3.4 & 8.5.6).' },
          { text: 'The test server was offline.', isCorrect: false, explanation: 'Test server was active.' },
        ],
      },
      {
        whyNumber: 4,
        question: 'Why was a developer able to push unverified firmware directly into production release builds?',
        options: [
          { text: 'Git repository permissions allowed direct push to main branch without pull-request approval locks.', isCorrect: true, explanation: 'Correct! Document & software version control flaw (Clause 7.5.3).' },
          { text: 'Developer used a secret backdoor password.', isCorrect: false, explanation: 'Permissions were misconfigured.' },
        ],
      },
      {
        whyNumber: 5,
        question: 'ROOT CAUSE: Why did software release controls lack branch protection rules and automated CI/CD pipeline gating?',
        options: [
          { text: 'Software Development & Configuration Control Procedure (Clause 8.3 & 7.5.3) failed to enforce branch protection rules blocking pushes without passing unit tests and peer approval.', isCorrect: true, explanation: 'ROOT CAUSE DISCOVERED! Missing system guardrails in software delivery controls.' },
          { text: 'Because emergency hotfixes are exempt from QMS.', isCorrect: false, explanation: 'Changes must ALWAYS follow planned control.' },
        ],
      },
    ],
    correctiveActionPlan: {
      immediateCorrection: 'Ground affected drone fleet and roll back firmware to validated version v2.4.0.',
      rootCauseCorrectiveAction: 'Enforce mandatory Git main branch protection requiring 2 peer reviews and 100% passing CI/CD automated test suite before build release (Clause 8.3.4 & 7.5.3).',
      clauseRef: 'Clause 8.3.4 (Design & Development Controls) & Clause 7.5.3 (Control of Documented Info)',
    },
  },
];
