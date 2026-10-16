export const accessLevels = {
  NONE: 'None',
  READ: 'Read',
  WRITE: 'Write'
};

export const levels = [
  {
    id: 1,
    title: "SCENARIO 1: Basic RBAC & PoLP",
    description: "Configure the matrix according to the Principle of Least Privilege (PoLP). Give each role the minimum access levels required to perform its function.",
    roles: [
      { id: 'developer', name: 'Software Developer', lore: 'Writes code, builds features. Should never touch live customer data or company financials.', dept: 'Engineering', clearance: 'Level 2' },
      { id: 'hr_specialist', name: 'HR Specialist', lore: 'Manages employee records and payroll. Has no business looking at source code or managing IT infrastructure.', dept: 'Human Resources', clearance: 'Level 3' },
      { id: 'sales_rep', name: 'Sales Representative', lore: 'Closes deals and manages customer relations. Needs access to CRM but not to inner workings of the company.', dept: 'Sales', clearance: 'Level 2' },
      { id: 'grc_manager', name: 'GRC Manager', lore: 'Ensures compliance and audits systems. Needs read access to verify things, but write access only to their own audit records to maintain Segregation of Duties.', dept: 'Risk & Compliance', clearance: 'Level 4' }
    ],
    systems: [
      { id: 'source_code', name: 'Source Code Repository' },
      { id: 'customer_crm', name: 'Customer CRM' },
      { id: 'payroll_hris', name: 'Payroll & HRIS' },
      { id: 'entra_id', name: 'Entra ID Admin' },
      { id: 'audit_evidence', name: 'Audit Evidence Folder' }
    ],
    solutionKey: {
      developer: {
        source_code: accessLevels.WRITE,
        customer_crm: accessLevels.NONE,
        payroll_hris: accessLevels.NONE,
        entra_id: accessLevels.NONE,
        audit_evidence: accessLevels.NONE
      },
      hr_specialist: {
        source_code: accessLevels.NONE,
        customer_crm: accessLevels.NONE,
        payroll_hris: accessLevels.WRITE,
        entra_id: accessLevels.NONE,
        audit_evidence: accessLevels.NONE
      },
      sales_rep: {
        source_code: accessLevels.NONE,
        customer_crm: accessLevels.WRITE,
        payroll_hris: accessLevels.NONE,
        entra_id: accessLevels.NONE,
        audit_evidence: accessLevels.NONE
      },
      grc_manager: {
        source_code: accessLevels.NONE,
        customer_crm: accessLevels.NONE,
        payroll_hris: accessLevels.READ,
        entra_id: accessLevels.READ,
        audit_evidence: accessLevels.WRITE
      }
    },
    hints: {
      developer: {
        customer_crm: "PoLP Violation: Developers do not need access to customer data.",
        payroll_hris: "PoLP Violation: Developers viewing employee payrolls is a privacy violation.",
        entra_id: "PoLP Violation: Developers do not need to manage company-wide permissions (IAM).",
        audit_evidence: "PoLP Violation: Only GRC/Audit teams should access audit evidence."
      },
      hr_specialist: {
        source_code: "PoLP Violation: HR personnel accessing company source code is a security risk.",
        customer_crm: "PoLP Violation: HR manages company personnel, not customer data or sales.",
        entra_id: "PoLP Violation: HR only requests access from IT; they should not manage the entire directory.",
        audit_evidence: "PoLP Violation: While HR provides some evidence, they should not manage the official audit folder."
      },
      sales_rep: {
        source_code: "PoLP Violation: Sales representatives do not need access to intellectual property (source code).",
        payroll_hris: "PoLP Violation: Sales personnel cannot access salary and personal information of other employees.",
        entra_id: "PoLP Violation: Sales personnel should have no authority over the IAM panel.",
        audit_evidence: "PoLP Violation: Audit data is strictly for GRC management."
      },
      grc_manager: {
        source_code: "PoLP Violation: The GRC Manager does not need direct read or write access to source code.",
        customer_crm: "PoLP Violation: The GRC team reviews processes, not customer-specific sales data.",
        payroll_hris: "PoLP Violation: To maintain Segregation of Duties (SoD), the GRC Manager cannot have write access to payroll.",
        entra_id: "PoLP Violation: Read-only access to logs is fine, but write/admin access violates Segregation of Duties (SoD).",
        audit_evidence: "Logic Error: The Audit Evidence folder is the primary workspace for the GRC Manager; write access is required."
      }
    }
  },
  {
    id: 2,
    title: "SCENARIO 2: Segregation of Duties (SoD)",
    description: "Enforce strict Segregation of Duties to prevent fraud. The person who approves a payment cannot be the same person who requests it or manages the vendor.",
    roles: [
      { id: 'procurement', name: 'Procurement Officer', lore: 'Finds vendors and creates purchase orders. Cannot approve payments to prevent self-dealing.', dept: 'Operations', clearance: 'Level 2' },
      { id: 'ap_clerk', name: 'Accounts Payable', lore: 'Processes invoices and prepares payments. Should not be able to create new vendors.', dept: 'Finance', clearance: 'Level 3' },
      { id: 'cfo', name: 'Chief Financial Officer', lore: 'Approves large payments and oversees finances. Does not get into the weeds of creating purchase orders.', dept: 'Executive', clearance: 'Level 5' },
      { id: 'auditor', name: 'External Auditor', lore: 'Independent reviewer. Needs to see everything, but change absolutely nothing.', dept: 'External', clearance: 'Level 4' }
    ],
    systems: [
      { id: 'vendor_db', name: 'Vendor Database' },
      { id: 'po_system', name: 'Purchase Orders' },
      { id: 'invoice_system', name: 'Invoice Processing' },
      { id: 'payment_gateway', name: 'Payment Gateway' }
    ],
    solutionKey: {
      procurement: { vendor_db: accessLevels.WRITE, po_system: accessLevels.WRITE, invoice_system: accessLevels.READ, payment_gateway: accessLevels.NONE },
      ap_clerk: { vendor_db: accessLevels.READ, po_system: accessLevels.READ, invoice_system: accessLevels.WRITE, payment_gateway: accessLevels.NONE },
      cfo: { vendor_db: accessLevels.READ, po_system: accessLevels.READ, invoice_system: accessLevels.READ, payment_gateway: accessLevels.WRITE },
      auditor: { vendor_db: accessLevels.READ, po_system: accessLevels.READ, invoice_system: accessLevels.READ, payment_gateway: accessLevels.READ }
    },
    hints: {
      procurement: { payment_gateway: 'SoD Violation: Procurement creating POs and making payments allows fraud.', invoice_system: 'Procurement only needs to read invoices to verify PO matches.' },
      ap_clerk: { vendor_db: 'SoD Violation: AP should not create vendors, only read them, to prevent fake vendor fraud.', payment_gateway: 'AP preps invoices, CFO approves payments.' },
      cfo: { vendor_db: 'SoD Violation: CFO should only read, not manage daily vendor data.', po_system: 'CFO reads POs but does not create them.' },
      auditor: { vendor_db: 'SoD Violation: Auditors must never have write access to maintain independence.', payment_gateway: 'SoD Violation: Auditors must never have write access.' }
    }
  }
];

/**
 * Validates user selections on the grid for a specific level.
 * @param {Object} userSelections - Object keyed by role IDs with nested system IDs and level.
 * @param {number} levelIndex - The current level index.
 * @returns {Object} - Validation status, correct items, and a list of errors.
 */
export function validateRBACMatrix(userSelections, levelIndex = 0) {
  const currentLevel = levels[levelIndex];
  let isCorrect = true;
  const errors = [];
  const corrects = [];
  let correctCount = 0;
  let totalCount = 0;

  for (const role of currentLevel.roles) {
    for (const system of currentLevel.systems) {
      totalCount++;
      const expected = currentLevel.solutionKey[role.id][system.id];
      const actual = userSelections[role.id]?.[system.id] || accessLevels.NONE;

      if (actual !== expected) {
        isCorrect = false;
        errors.push({
          role: role.id,
          system: system.id,
          expected: expected,
          actual: actual,
          hint: currentLevel.hints[role.id]?.[system.id] || "PoLP Violation: Unnecessary or missing permission assignment."
        });
      } else {
        correctCount++;
        corrects.push({
          role: role.id,
          system: system.id
        });
      }
    }
  }

  return {
    isCorrect,
    correctCount,
    totalCount,
    errors,
    corrects
  };
}
