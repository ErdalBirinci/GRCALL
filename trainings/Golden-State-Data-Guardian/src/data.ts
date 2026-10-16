import { GameEvent } from './types';

export const initialEvents: GameEvent[] = [
  {
    id: 'event_1',
    sender: 'Consumer Request #492',
    subject: 'Right to Know: What data do you hold?',
    body: 'I am a California resident. Please provide the specific pieces of personal information you have collected about me over the past 12 months, the categories of sources, and your business purpose for collecting it.',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c1_1',
        text: 'Verify identity rigorously, compile a comprehensive report, and send securely within 45 days.',
        impact: { complianceScore: 15, consumerTrust: 10, budget: -1500, days: 5 },
        feedback: 'Correct. CCPA mandates strict identity verification before releasing specific pieces of data to prevent breaches, and gives you 45 days to comply.'
      },
      {
        id: 'c1_2',
        text: 'Email them a database dump immediately to save time and look responsive.',
        impact: { complianceScore: -40, consumerTrust: -30, budget: 0, days: 1 },
        feedback: 'Violation! Sending personal data without verifying the requester’s identity is a severe data breach.'
      },
      {
        id: 'c1_3',
        text: 'Send a generic template listing the categories of data you generally collect, but no specific pieces.',
        impact: { complianceScore: -15, consumerTrust: -10, budget: -100, days: 2 },
        feedback: 'Partial compliance. They asked for *specific pieces* of information. Failing to provide that violates their Right to Know.'
      }
    ]
  },
  {
    id: 'event_2',
    sender: 'Privacy Rights Org (Authorized Agent)',
    subject: 'Opt-out of Sale for Client',
    body: 'We are an authorized agent acting on behalf of Jane Smith. We demand that you immediately opt her out of the sale of her personal information.',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c2_1',
        text: 'Require the agent to provide written permission signed by the consumer and verify the consumer\'s identity directly.',
        impact: { complianceScore: 10, consumerTrust: 5, budget: -500, days: 3 },
        feedback: 'Compliant. Under CCPA, you can require an authorized agent to provide proof of signed permission and verify the consumer\'s identity yourself.'
      },
      {
        id: 'c2_2',
        text: 'Ignore it. We only deal directly with consumers, not third-party organizations.',
        impact: { complianceScore: -25, consumerTrust: -15, budget: 0, days: 2 },
        feedback: 'Violation! CCPA explicitly allows consumers to use authorized agents to submit opt-out requests.'
      },
      {
        id: 'c2_3',
        text: 'Process the opt-out immediately without checking authorization to avoid hassle.',
        impact: { complianceScore: -5, consumerTrust: 10, budget: -100, days: 1 },
        feedback: 'Risky. While good for the consumer, processing unauthorized requests could lead to malicious actors altering user preferences.'
      }
    ]
  },
  {
    id: 'event_3',
    sender: 'Marketing Dept',
    subject: 'Monetizing Teen Data',
    body: 'We found a lucrative partner for data on our teenage demographic (ages 13-15). We\'re just going to add them to the standard data sale pipeline. Okay?',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c3_1',
        text: 'Halt immediately. Implement a strict opt-in system specifically for users under 16 before selling their data.',
        impact: { complianceScore: 20, consumerTrust: 15, budget: -2500, days: 4 },
        feedback: 'Crucial! CCPA requires *opt-in* consent to sell data of consumers aged 13-15. Opt-out is not enough.'
      },
      {
        id: 'c3_2',
        text: 'Proceed, but make sure the standard "Do Not Sell" link is visible.',
        impact: { complianceScore: -35, consumerTrust: -20, budget: 5000, days: 1 },
        feedback: 'Massive violation. Selling data of minors without affirmative opt-in consent is a direct violation of CCPA.'
      },
      {
        id: 'c3_3',
        text: 'Don\'t sell it, but use the teen data internally to build aggressive profiling models.',
        impact: { complianceScore: 5, consumerTrust: -15, budget: -500, days: 2 },
        feedback: 'Technically compliant with the sale restriction, but aggressive profiling of minors damages trust heavily.'
      }
    ]
  },
  {
    id: 'event_4',
    sender: 'VP of Sales',
    subject: 'Financial Incentive Program',
    body: 'We want to offer a 20% discount code, but ONLY to users who explicitly agree NOT to opt-out of data sales. If they click "Do Not Sell", they lose the discount.',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c4_1',
        text: 'Require a Notice of Financial Incentive detailing how the discount value relates to the data value.',
        impact: { complianceScore: 15, consumerTrust: 5, budget: -1500, days: 4 },
        feedback: 'Compliant. You can offer financial incentives, but you must provide a specific notice explaining the material terms and calculating the data\'s value.'
      },
      {
        id: 'c4_2',
        text: 'Great idea! Launch the discount without any extra notices to boost opt-in rates.',
        impact: { complianceScore: -25, consumerTrust: -10, budget: 3000, days: 1 },
        feedback: 'Violation. Offering financial incentives requires specific disclosures to ensure non-discrimination.'
      },
      {
        id: 'c4_3',
        text: 'Deny the campaign entirely. It\'s too risky to offer different prices based on privacy choices.',
        impact: { complianceScore: 5, consumerTrust: 10, budget: -3000, days: 2 },
        feedback: 'Safe, but hurts the business. CCPA does allow financial incentives if properly documented, so you cost the company revenue unnecessarily.'
      }
    ]
  },
  {
    id: 'event_5',
    sender: 'Consumer Request #510',
    subject: 'DELETE EVERYTHING NOW',
    body: 'I just placed a $500 order that is shipping tomorrow. However, I want you to delete all my data immediately under my Right to Delete.',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c5_1',
        text: 'Deny the request partially, retaining the data necessary to fulfill the pending $500 order, but delete the rest.',
        impact: { complianceScore: 15, consumerTrust: 5, budget: -200, days: 3 },
        feedback: 'Correct! CCPA provides an exemption for deleting data if it\'s necessary to complete the transaction for which the personal information was collected.'
      },
      {
        id: 'c5_2',
        text: 'Comply fully. Delete all data immediately, which cancels the shipment.',
        impact: { complianceScore: -5, consumerTrust: -25, budget: -500, days: 1 },
        feedback: 'Bad business decision. While strictly compliant with the deletion request, you angered the customer by canceling their order and lost revenue.'
      },
      {
        id: 'c5_3',
        text: 'Ignore the request entirely because they have a pending order.',
        impact: { complianceScore: -20, consumerTrust: -15, budget: 0, days: 1 },
        feedback: 'Violation. You must still respond to the request, explain the exemption, and delete data not covered by the exemption (like marketing profiles).'
      }
    ]
  },
  {
    id: 'event_6',
    sender: 'Legal Counsel',
    subject: 'Privacy Policy Anniversary',
    body: 'It\'s been exactly 12 months since we last updated our Privacy Policy. Do we need to do anything?',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c6_1',
        text: 'Conduct a full data inventory and update the policy to reflect any new data practices over the past year.',
        impact: { complianceScore: 15, consumerTrust: 10, budget: -3000, days: 7 },
        feedback: 'Required! CCPA mandates that businesses update their privacy policies at least once every 12 months.'
      },
      {
        id: 'c6_2',
        text: 'Just change the "Last Updated" date at the top to today to make it look fresh.',
        impact: { complianceScore: -20, consumerTrust: -5, budget: 0, days: 1 },
        feedback: 'Deceptive and non-compliant. The policy must accurately reflect current practices, which requires actual review.'
      },
      {
        id: 'c6_3',
        text: 'Leave it as is. If nothing major changed, why spend the money?',
        impact: { complianceScore: -15, consumerTrust: 0, budget: 0, days: 1 },
        feedback: 'Violation. The CCPA strictly requires a review and update every 12 months, even if changes are minimal.'
      }
    ]
  },
  {
    id: 'event_7',
    sender: 'Data Broker Co.',
    subject: 'Purchasing your consumer list',
    body: 'We are willing to pay $50,000 for your list of California consumers. We promise we won\'t misuse it.',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c7_1',
        text: 'Ensure the "Do Not Sell" list is scrubbed from the file and draft a strict contract outlining data usage.',
        impact: { complianceScore: 10, consumerTrust: -10, budget: 45000, days: 5 },
        feedback: 'Compliant sale. You honored opt-outs and established contractual boundaries, though selling data always hits trust slightly.'
      },
      {
        id: 'c7_2',
        text: 'Sell the raw, unscrubbed list. It\'s the buyer\'s responsibility to handle CCPA compliance, right?',
        impact: { complianceScore: -40, consumerTrust: -30, budget: 50000, days: 1 },
        feedback: 'Massive violation! Selling data of users who opted out is a direct violation and carries heavy fines.'
      },
      {
        id: 'c7_3',
        text: 'Refuse the sale completely to protect consumer privacy.',
        impact: { complianceScore: 5, consumerTrust: 20, budget: 0, days: 1 },
        feedback: 'Very safe and builds trust, but you walked away from significant revenue.'
      }
    ]
  },
  {
    id: 'event_8',
    sender: 'IT Operations',
    subject: 'Data Deletion Backups',
    body: 'When a user requests deletion, deleting them from live databases is easy. But scrubbing them from our cold-storage backups is incredibly expensive and risks data corruption. What do we do?',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c8_1',
        text: 'Document that the data is in archived backups, and delete it automatically when the backup is next restored or overwritten.',
        impact: { complianceScore: 15, consumerTrust: 5, budget: -500, days: 3 },
        feedback: 'Compliant. CCPA allows you to delay deletion from archived/backup systems until the system is restored or accessed.'
      },
      {
        id: 'c8_2',
        text: 'Force IT to scrub the cold-storage backups immediately, regardless of cost.',
        impact: { complianceScore: 10, consumerTrust: 5, budget: -10000, days: 7 },
        feedback: 'Compliant but overly expensive. You wasted budget when the law allows for delayed deletion from backups.'
      },
      {
        id: 'c8_3',
        text: 'Just ignore the backups. Nobody looks there anyway.',
        impact: { complianceScore: -20, consumerTrust: -10, budget: 0, days: 1 },
        feedback: 'Violation. You must have a documented process ensuring the data is eventually deleted from backups.'
      }
    ]
  },
  {
    id: 'event_9',
    sender: 'Customer Support Lead',
    subject: 'Verifying Requests by Phone',
    body: 'We have consumers calling our toll-free number making CCPA requests. They don\'t have online accounts with us. How do we verify them?',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c9_1',
        text: 'Implement a process to match 2-3 pieces of information provided by the caller against data we already hold.',
        impact: { complianceScore: 15, consumerTrust: 10, budget: -1500, days: 4 },
        feedback: 'Correct. For non-account holders, you must verify identity by matching data points to a reasonable degree of certainty.'
      },
      {
        id: 'c9_2',
        text: 'Tell them they must create an online account to submit a request.',
        impact: { complianceScore: -20, consumerTrust: -15, budget: 0, days: 1 },
        feedback: 'Violation! You cannot force a consumer to create an account simply to exercise their CCPA rights.'
      },
      {
        id: 'c9_3',
        text: 'Ask them to email us a scanned copy of their driver\'s license and passport.',
        impact: { complianceScore: -10, consumerTrust: -25, budget: -500, days: 2 },
        feedback: 'Over-collection. Requesting highly sensitive documents for basic verification creates unnecessary security risks.'
      }
    ]
  },
  {
    id: 'event_10',
    sender: 'Web Dev Team',
    subject: 'Global Privacy Control (GPC)',
    body: 'Users are visiting our site with browsers sending the "Global Privacy Control" (GPC) signal. Do we need to build a system to read this?',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c10_1',
        text: 'Yes. Invest in engineering to detect GPC signals and automatically opt those users out of data sales.',
        impact: { complianceScore: 20, consumerTrust: 15, budget: -4000, days: 6 },
        feedback: 'Required! The California Attorney General mandates that businesses must honor user-enabled global privacy controls like GPC.'
      },
      {
        id: 'c10_2',
        text: 'No, just rely on our footer "Do Not Sell" link. That\'s enough.',
        impact: { complianceScore: -25, consumerTrust: -10, budget: 0, days: 1 },
        feedback: 'Violation. Sephora was fined $1.2M specifically for failing to process user opt-out requests via GPC.'
      },
      {
        id: 'c10_3',
        text: 'Read the signal, but show them a popup asking them to confirm they *really* want to opt out.',
        impact: { complianceScore: -15, consumerTrust: -20, budget: -1000, days: 3 },
        feedback: 'Friction. You cannot add unnecessary steps or friction to a valid opt-out request via GPC.'
      }
    ]
  },
  {
    id: 'event_11',
    sender: 'HR Department',
    subject: 'Employee Data Requests',
    body: 'An ex-employee is demanding to see all internal performance reviews and HR files we have on them, citing CCPA.',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c11_1',
        text: 'Treat it as a standard CCPA request. Verify identity and provide the HR data within 45 days.',
        impact: { complianceScore: 15, consumerTrust: 5, budget: -2000, days: 5 },
        feedback: 'Correct. As of 2023, the CPRA amendments removed the employee exemption; employees have full CCPA rights.'
      },
      {
        id: 'c11_2',
        text: 'Deny it. CCPA only applies to "consumers" (customers), not employees.',
        impact: { complianceScore: -30, consumerTrust: -10, budget: 0, days: 1 },
        feedback: 'Violation. The employee exemption expired. Employees, applicants, and contractors now have CCPA rights.'
      },
      {
        id: 'c11_3',
        text: 'Provide only basic payroll data, withholding performance reviews to protect management.',
        impact: { complianceScore: -20, consumerTrust: -15, budget: -500, days: 3 },
        feedback: 'Violation. You must provide all specific pieces of personal information requested, unless a specific legal exemption applies.'
      }
    ]
  },
  {
    id: 'event_12',
    sender: 'Product Manager',
    subject: 'Service Provider vs Contractor',
    body: 'We are sharing user data with an analytics company. Do we need a "Do Not Sell" link for this?',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c12_1',
        text: 'Draft a strict "Service Provider" contract prohibiting them from using the data for anything other than our analytics.',
        impact: { complianceScore: 15, consumerTrust: 5, budget: -1500, days: 4 },
        feedback: 'Correct. If bound by a strict Service Provider contract, the data transfer is not considered a "sale", so no opt-out link is needed for this transfer.'
      },
      {
        id: 'c12_2',
        text: 'Just send them the data. Analytics isn\'t really a "sale".',
        impact: { complianceScore: -25, consumerTrust: -10, budget: 0, days: 1 },
        feedback: 'Violation. Under CCPA, sharing data for a benefit (like analytics) is a "sale" UNLESS you have a strict Service Provider contract in place.'
      },
      {
        id: 'c12_3',
        text: 'Treat it as a sale. Add a "Do Not Sell" link just to be safe.',
        impact: { complianceScore: 10, consumerTrust: -5, budget: -500, days: 2 },
        feedback: 'Compliant, but you may lose analytics data if users opt-out. A Service Provider contract is usually the better business move.'
      }
    ]
  },
  {
    id: 'event_13',
    sender: 'Consumer Request #601',
    subject: 'Format of Data Request',
    body: 'I requested my data 30 days ago. You sent me a 500-page PDF. I want it in an Excel file so I can actually use it!',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c13_1',
        text: 'Apologize and resend the data in a structured, commonly used, machine-readable format like CSV or JSON.',
        impact: { complianceScore: 10, consumerTrust: 15, budget: -800, days: 3 },
        feedback: 'Correct. CCPA requires data to be provided in a readily useable format that allows the consumer to transmit the info to another entity.'
      },
      {
        id: 'c13_2',
        text: 'Tell them a PDF satisfies the legal requirement and close the ticket.',
        impact: { complianceScore: -20, consumerTrust: -25, budget: 0, days: 1 },
        feedback: 'Violation. A massive, unstructured PDF is not "readily useable" or "machine-readable" under the law.'
      },
      {
        id: 'c13_3',
        text: 'Mail them physical printed copies of the 500 pages.',
        impact: { complianceScore: -15, consumerTrust: -30, budget: -300, days: 4 },
        feedback: 'Malicious compliance. This frustrates the consumer and likely violates the "readily useable format" requirement.'
      }
    ]
  },
  {
    id: 'event_14',
    sender: 'Marketing Dept',
    subject: 'Loyalty Program',
    body: 'We want to launch a loyalty program. Free shipping for members, but they must provide their email and browsing history.',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c14_1',
        text: 'Create a Notice of Financial Incentive explaining the program and obtain clear opt-in consent.',
        impact: { complianceScore: 15, consumerTrust: 10, budget: -2000, days: 5 },
        feedback: 'Compliant. Loyalty programs are allowed as long as you provide the proper financial incentive notices.'
      },
      {
        id: 'c14_2',
        text: 'Launch it quietly. It\'s just a standard loyalty program.',
        impact: { complianceScore: -25, consumerTrust: -15, budget: 1000, days: 1 },
        feedback: 'Violation. Because the program relies on collecting personal information, it triggers the Financial Incentive notice requirements.'
      },
      {
        id: 'c14_3',
        text: 'If a user opts-out of data collection later, immediately kick them out of the loyalty program.',
        impact: { complianceScore: 5, consumerTrust: -20, budget: -500, days: 2 },
        feedback: 'Gray area/Risky. You can withdraw the incentive if the data is necessary for the program, but it must be handled carefully to avoid discrimination claims.'
      }
    ]
  },
  {
    id: 'event_15',
    sender: 'Executive Board',
    subject: 'CCPA Metrics Report',
    body: 'The board wants to know exactly how many requests to know, delete, and opt-out we received and denied last year. Do we have to track this?',
    read: false,
    handled: false,
    choices: [
      {
        id: 'c15_1',
        text: 'Compile the metrics and publish them in our privacy policy as required for large businesses.',
        impact: { complianceScore: 15, consumerTrust: 15, budget: -1500, days: 4 },
        feedback: 'Correct. Businesses that buy/receive/sell personal info of 10M+ consumers must compile and disclose these metrics annually.'
      },
      {
        id: 'c15_2',
        text: 'We didn\'t track denials. Just estimate the numbers for the report.',
        impact: { complianceScore: -25, consumerTrust: -10, budget: 0, days: 1 },
        feedback: 'Violation. Falsifying metrics or failing to track them when required is a serious compliance failure.'
      },
      {
        id: 'c15_3',
        text: 'Keep the metrics strictly internal. Don\'t publish them publicly.',
        impact: { complianceScore: -15, consumerTrust: -5, budget: -500, days: 2 },
        feedback: 'Violation. The law requires these metrics to be disclosed in the privacy policy or on the website.'
      }
    ]
  }
];

