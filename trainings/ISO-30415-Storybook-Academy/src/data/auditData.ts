import { AuditItem } from '../types';

export const INITIAL_AUDIT_ITEMS: AuditItem[] = [
  {
    id: "audit-1",
    department: "Human Resources",
    itemTitle: "Blind Recruitment Screening",
    description: "Job application forms currently require candidate photos, dates of birth, and gender indicators prior to initial resume screening.",
    status: "non-compliant",
    correctiveAction: "Implement anonymous resume screening software to strip demographic indicators and focus strictly on core competencies.",
    clause: "Clause 8.2 (Recruitment)"
  },
  {
    id: "audit-2",
    department: "Facilities & Operations",
    itemTitle: "Building Accessibility & Ergonomics",
    description: "Main cafeteria and restrooms on floor 3 lack automated doors and adjustable height workspaces for employees with mobility impairments.",
    status: "non-compliant",
    correctiveAction: "Install automated push-button doors, wheelchair ramps, and provide height-adjustable ergonomic desks upon request.",
    clause: "Clause 8.5 (Working Conditions)"
  },
  {
    id: "audit-3",
    department: "Executive Leadership",
    itemTitle: "D&I Objectives & KPI Tracking",
    description: "Board established a high-level D&I policy statement last year, but no measurable metrics or departmental diversity targets have been set.",
    status: "non-compliant",
    correctiveAction: "Establish quantifiable Key Performance Indicators (KPIs) for leadership retention, promotion equity, and pay parity reviews.",
    clause: "Clause 6.2 (D&I Objectives)"
  },
  {
    id: "audit-4",
    department: "Learning & Development",
    itemTitle: "Unconscious Bias & Inclusion Training",
    description: "All team leaders and hiring managers complete mandatory interactive workshops on mitigating unconscious bias annually.",
    status: "compliant",
    correctiveAction: "Continue annual training refreshers and add peer-to-peer psychological safety check-ins.",
    clause: "Clause 7.2 (Competence & Awareness)"
  },
  {
    id: "audit-5",
    department: "Procurement & Supply Chain",
    itemTitle: "Supplier Diversity Program",
    description: "Vendor selection criteria currently awards contracts solely on lowest bid without considering minority-owned, women-owned, or social enterprise suppliers.",
    status: "non-compliant",
    correctiveAction: "Revise vendor onboarding policy to include a supplier diversity quota and equitable procurement outreach.",
    clause: "Clause 8.7 (Supply Chain & Procurement)"
  },
  {
    id: "audit-6",
    department: "Internal Communications",
    itemTitle: "Multilingual & Accessible Content",
    description: "All internal town halls and HR newsletters provide live AI-generated closed captioning and are translated into primary regional languages.",
    status: "compliant",
    correctiveAction: "Maintain accessibility standards and gather quarterly feedback from Employee Resource Groups (ERGs).",
    clause: "Clause 7.4 (Communication)"
  }
];
