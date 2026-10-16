import { Chapter, SimulationTicket, RBACPolicy } from '../types';

export const courseChapters: Chapter[] = [
  {
    id: "chap-1",
    title: "Chapter 1: The Core of the Matrix",
    description: "Welcome to CyberCorp. Learn the fundamentals of NIST Core RBAC.",
    scenes: [
      {
        id: "s1",
        title: "Day 1 at CyberCorp",
        dialogues: [
          { id: "d1", character: "Commander Ada", text: "Welcome to CyberCorp, Rookie! I'm Commander Ada, Chief IAM Architect. We're facing a crisis. Our legacy access control is a mess of direct permissions. We need you to implement RBAC!", mood: "excited" },
          { id: "d2", character: "Rookie", text: "RBAC? Role-Based Access Control? I'm ready, Commander! Where do we start?", mood: "excited" },
          { id: "d3", character: "Commander Ada", text: "According to NIST standard, Core RBAC has fundamental elements: Users, Roles, Permissions, and Sessions. We NEVER assign permissions directly to users anymore.", mood: "normal" },
          { id: "d4", character: "Commander Ada", text: "Instead, we assign Permissions to Roles (Permission Assignment - PA), and Users to Roles (User Assignment - UA). This decoupled approach makes auditing and managing thousands of users possible.", mood: "thinking" }
        ],
        quiz: {
          question: "In NIST Core RBAC, how should a new employee 'Alice' be granted permission to 'Edit Payroll'?",
          options: [
            "Assign 'Edit Payroll' directly to Alice's user ID.",
            "Create a 'Payroll Specialist' role, assign the permission to the role, then assign Alice to the role.",
            "Make Alice an Admin so she has all permissions.",
            "Ask IT to manually unlock the file for Alice."
          ],
          correct: 1,
          explanation: "Correct! The core principle of RBAC is decoupling users from permissions using Roles. This simplifies management. When Alice leaves, you just remove her role assignment."
        }
      },
      {
        id: "s2",
        title: "Sessions and Context",
        dialogues: [
          { id: "d1", character: "Hacker X", text: "Heh heh. If they have the role, they have it 24/7. I'll just compromise a logged-in machine!", mood: "angry" },
          { id: "d2", character: "Commander Ada", text: "Not so fast! NIST defines 'Sessions'. A user must activate a session, and during that session, they can activate a subset of their assigned roles.", mood: "warning" },
          { id: "d3", character: "Rookie", text: "So if I have the 'Admin' role, it shouldn't be active all the time? I should only activate it during a specific administrative session?", mood: "thinking" },
          { id: "d4", character: "Commander Ada", text: "Exactly! This follows the Principle of Least Privilege (PoLP). You operate with minimal privileges until you explicitly need more.", mood: "normal" }
        ],
        quiz: {
          question: "What is the purpose of a 'Session' in the NIST RBAC model?",
          options: [
            "To track how long an employee works.",
            "To permanently bind a user to all their roles.",
            "To allow a user to activate a specific subset of their assigned roles for a period of time.",
            "To encrypt network traffic."
          ],
          correct: 2,
          explanation: "Spot on! A session is a mapping between a user and an activated subset of roles. This prevents accidental damage by running highly privileged roles when not needed."
        }
      }
    ]
  },
  {
    id: "chap-2",
    title: "Chapter 2: Climbing the Ladder",
    description: "Master Hierarchical RBAC to streamline your role structures.",
    scenes: [
      {
        id: "s1",
        title: "The Hierarchy Problem",
        dialogues: [
          { id: "d1", character: "Rookie", text: "Commander, we have 'Junior Devs', 'Senior Devs', and 'Lead Devs'. I'm assigning 50 permissions to Senior Devs, and 45 of them are the exact same ones Junior Devs have. This is exhausting!", mood: "angry" },
          { id: "d2", character: "Commander Ada", text: "You're working too hard! It's time for Hierarchical RBAC. NIST defines role hierarchies to reflect organizational structures.", mood: "excited" },
          { id: "d3", character: "Commander Ada", text: "A senior role can *inherit* permissions from a junior role. If Role A > Role B, Role A has all permissions of Role B, PLUS its own.", mood: "thinking" }
        ],
        quiz: {
          question: "If 'Lead_Doctor' inherits from 'Doctor', and 'Doctor' has permission 'View_Patient_Record', what does 'Lead_Doctor' have?",
          options: [
            "Only the permissions explicitly assigned to Lead_Doctor.",
            "Permissions of Doctor AND permissions explicitly assigned to Lead_Doctor.",
            "Only 'View_Patient_Record'.",
            "None, inheritance is a security risk."
          ],
          correct: 1,
          explanation: "Correct! Inheritance means the senior role aggregates the permissions of the roles below it in the hierarchy. This drastically reduces administrative overhead."
        }
      }
    ]
  },
  {
    id: "chap-3",
    title: "Chapter 3: The Iron Chains (Constrained RBAC)",
    description: "Implement Separation of Duties to prevent fraud and massive errors.",
    scenes: [
      {
        id: "s1",
        title: "The Insider Threat",
        dialogues: [
          { id: "d1", character: "Hacker X", text: "If I bribe someone who can both write a check AND approve it, I'll be rich! CyberCorp is doomed!", mood: "angry" },
          { id: "d2", character: "Commander Ada", text: "We need Constrained RBAC. Specifically, Separation of Duties (SoD). This is critical in NIST SP 800-53 controls (AC-5).", mood: "warning" },
          { id: "d3", character: "Commander Ada", text: "Static Separation of Duty (SSD) means a user CANNOT be assigned to two conflicting roles. Like 'Purchasing' and 'Accounts Payable'. If you have one, the system physically blocks you from getting the other.", mood: "normal" }
        ],
        quiz: {
          question: "Which of these is an example of Static Separation of Duty (SSD)?",
          options: [
            "A user must use two-factor authentication to log in.",
            "A user cannot hold both the 'Invoice_Creator' and 'Invoice_Approver' roles simultaneously.",
            "A user can hold both roles, but cannot activate them at the exact same time.",
            "A user must log out after 15 minutes of inactivity."
          ],
          correct: 1,
          explanation: "Right! SSD is at the User Assignment phase. The system will reject assigning the second role to the user, preventing the conflict at the root level."
        }
      },
      {
        id: "s2",
        title: "Dynamic Constraints",
        dialogues: [
          { id: "d1", character: "Rookie", text: "But what if a small branch office has Bob acting as both 'Teller' and 'Auditor' on different days? We can't block him completely!", mood: "thinking" },
          { id: "d2", character: "Commander Ada", text: "Excellent point. That's where Dynamic Separation of Duty (DSD) comes in. Bob can be *assigned* both roles, but he cannot *activate* both in the same Session.", mood: "excited" },
          { id: "d3", character: "Commander Ada", text: "If Bob logs in as a Teller, he cannot switch to Auditor without starting a completely new, audited session. This prevents him from auditing his own active transactions.", mood: "normal" }
        ],
        quiz: {
          question: "How does Dynamic Separation of Duty (DSD) differ from SSD?",
          options: [
            "DSD is checked during role activation in a session, while SSD is checked during role assignment.",
            "DSD only applies to remote workers, SSD applies to office workers.",
            "DSD requires AI to function, SSD is manual.",
            "There is no difference, they are just different names."
          ],
          correct: 0,
          explanation: "Perfect! SSD restricts assignment. DSD allows assignment but restricts simultaneous activation. This provides flexibility for smaller teams while maintaining security."
        }
      }
    ]
  },
  {
    id: "chap-4",
    title: "Chapter 4: The Evolution (SP 800-162 & ABAC)",
    description: "Understand the limits of RBAC and the transition to Attribute-Based Access Control.",
    scenes: [
      {
        id: "s1",
        title: "Role Explosion",
        dialogues: [
          { id: "d1", character: "Rookie", text: "Commander, they want a role for 'US_Based_FullTime_Manager_ProjectX'. If I make a role for every combination, we'll have 10,000 roles for 5,000 employees! It's 'Role Explosion'!", mood: "warning" },
          { id: "d2", character: "Commander Ada", text: "Welcome to the limits of pure RBAC. NIST recognized this and published SP 800-162, introducing Attribute-Based Access Control (ABAC).", mood: "thinking" },
          { id: "d3", character: "Commander Ada", text: "ABAC doesn't just look at 'Roles'. It evaluates attributes: Subject Attributes (User's location, clearance), Object Attributes (Document classification), and Environment Attributes (Time of day, threat level).", mood: "normal" },
          { id: "d4", character: "Commander Ada", text: "RBAC and ABAC aren't enemies. You can use RBAC as a baseline subject attribute, and layer ABAC policies on top. We call it RBAC-A (RBAC with Attributes).", mood: "excited" }
        ],
        quiz: {
          question: "To prevent 'Role Explosion', how does ABAC improve upon RBAC?",
          options: [
            "It deletes old roles automatically.",
            "It uses policies based on user, resource, and environment attributes dynamically, rather than statically pre-defining every combination as a Role.",
            "It gives everyone Admin access so roles aren't needed.",
            "It outsources IAM to a third-party vendor."
          ],
          correct: 1,
          explanation: "Correct! ABAC allows for fine-grained, dynamic policies like 'Allow access IF User.Role=Manager AND User.Location=Resource.Location AND Time=WorkingHours'."
        }
      }
    ]
  },
  {
    id: "chap-5",
    title: "Chapter 5: Auditing & Incident Response",
    description: "Learn how to monitor access and handle emergency break-glass scenarios securely.",
    scenes: [
      {
        id: "s1",
        title: "The Audit Trail",
        dialogues: [
          { id: "d1", character: "Rookie", text: "Commander, I've set up RBAC, hierarchies, and SoD constraints. Are we 100% safe now?", mood: "thinking" },
          { id: "d2", character: "Commander Ada", text: "Security is a continuous process, not a final destination. We must constantly monitor and audit the system to detect anomalies.", mood: "warning" },
          { id: "d3", character: "Commander Ada", text: "The 'Auditor' role is critical. They must review access logs independently of those who manage the system to ensure accountability.", mood: "normal" },
          { id: "d4", character: "Commander Ada", text: "Remember: an Admin creates the roles, but an Auditor verifies they are being used correctly and legally.", mood: "excited" }
        ],
        quiz: {
          question: "Why is the Auditor role typically separated from the System Admin role via SSD?",
          options: [
            "To save money on software licenses.",
            "Because Auditors need faster computers to process logs.",
            "So that the person configuring the system cannot independently cover up their own mistakes or malicious actions.",
            "Because Admins are not allowed to read documentation."
          ],
          correct: 2,
          explanation: "Correct! If an Admin could act as an Auditor, they could manipulate the system and then erase their tracks from the audit logs without oversight."
        }
      },
      {
        id: "s2",
        title: "Handling Emergencies",
        dialogues: [
          { id: "d1", character: "Hacker X", text: "I'll just wait for an emergency. When systems crash, people panic and bypass security protocols to fix them quickly!", mood: "angry" },
          { id: "d2", character: "Commander Ada", text: "He's right. 'Break-glass' procedures are a major vulnerability. We need strict ABAC policies for emergency access.", mood: "warning" },
          { id: "d3", character: "Rookie", text: "So we allow temporary elevated privileges, but we heavily audit them and require immediate justification?", mood: "thinking" },
          { id: "d4", character: "Commander Ada", text: "Exactly. Security shouldn't stop the business from operating, but it must make emergency actions transparent and accountable.", mood: "normal" }
        ],
        quiz: {
          question: "What is the best practice for handling emergency 'break-glass' access?",
          options: [
            "Give all employees permanent Admin rights just in case.",
            "Create shared 'Emergency' accounts with the password written on a whiteboard.",
            "Use a pre-approved, highly audited process to temporarily elevate privileges, requiring justification and review.",
            "Tell the users they cannot fix the emergency until regular business hours."
          ],
          correct: 2,
          explanation: "Perfect! Break-glass accounts must be available for real emergencies, but heavily audited to prevent abuse."
        }
      }
    ]
  }
];

export const simulationPolicy: RBACPolicy = {
  roles: [
    { id: "r1", name: "Employee", permissions: ["read:public_docs"] },
    { id: "r2", name: "HR_Rep", permissions: ["read:employee_data", "write:employee_data"], inherits: ["r1"] },
    { id: "r3", name: "Payroll_Specialist", permissions: ["read:salary", "write:salary"], inherits: ["r1"] },
    { id: "r4", name: "Manager", permissions: ["read:employee_data", "approve:timesheets"], inherits: ["r1"] },
    { id: "r5", name: "System_Admin", permissions: ["read:audit_logs", "write:system_config"], inherits: ["r1"] },
    { id: "r6", name: "Auditor", permissions: ["read:audit_logs", "read:salary", "read:employee_data"], inherits: ["r1"] }
  ],
  sodPolicies: [
    { id: "sod1", type: "Static", roles: ["r2", "r3"], description: "HR Reps cannot process Payroll (SSD)" },
    { id: "sod2", type: "Static", roles: ["r5", "r6"], description: "System Admins cannot be Auditors (SSD)" },
    { id: "sod3", type: "Dynamic", roles: ["r4", "r3"], description: "Managers cannot act as Payroll in the same session (DSD)" }
  ],
  abacPolicies: [
    { id: "abac1", description: "Remote Access Restriction", condition: "Deny 'Financial DB' access if Location = 'Outside_VPN'" },
    { id: "abac2", description: "Off-Hours Restriction", condition: "Deny role activation if Time is 22:00-06:00 (except System_Admin)" }
  ]
};

export const simulationTickets: SimulationTicket[] = [
  {
    id: "t1",
    user: "Alice (HR Dept)",
    department: "HR",
    currentRoles: ["HR_Rep"],
    requestedAction: "write:salary",
    targetResource: "Payroll DB",
    context: "Alice is covering for Bob who is sick. She needs to run payroll.",
    correctAction: "Deny",
    explanation: "DENY. Alice is an HR_Rep. Assigning her Payroll_Specialist violates SSD Policy (HR Reps cannot process Payroll). This is a massive SoD violation. Bob's backup must be someone outside HR.",
    difficulty: "easy",
    hint: "Check Static Separation of Duty (SSD) policies for HR and Payroll."
  },
  {
    id: "t2",
    user: "Charlie (IT Dept)",
    department: "IT",
    currentRoles: ["Employee"],
    requestedAction: "read:audit_logs",
    targetResource: "Security Logs",
    context: "Charlie has been promoted to System_Admin and needs to check the logs.",
    correctAction: "Approve",
    explanation: "APPROVE. Charlie is just an Employee. Assigning System_Admin to give 'read:audit_logs' is standard and does not violate any SoD.",
    difficulty: "easy",
    hint: "Does System_Admin conflict with the Employee role?"
  },
  {
    id: "t3",
    user: "Dave (Compliance Dept)",
    department: "Compliance",
    currentRoles: ["System_Admin"],
    requestedAction: "read:salary",
    targetResource: "Executive Pay Records",
    context: "Dave wants to audit the payroll system. He requests the Auditor role.",
    correctAction: "Deny",
    explanation: "DENY. Dave is a System_Admin. Assigning Auditor violates SSD Policy (Admins cannot be Auditors). He would be able to wipe his own audit trail!",
    difficulty: "medium",
    hint: "Review SSD rules involving Admins and Auditors."
  },
  {
    id: "t4",
    user: "Eve (Management)",
    department: "Operations",
    currentRoles: ["Manager"],
    requestedAction: "write:salary",
    targetResource: "Payroll DB",
    context: "Eve requests the Payroll_Specialist role. Note: We use DSD for Managers and Payroll, not SSD.",
    correctAction: "Approve",
    explanation: "APPROVE. Because the SoD between Manager and Payroll is DYNAMIC (DSD), she CAN be assigned both roles. She just can't use them in the same session. You approve the assignment.",
    difficulty: "hard",
    hint: "Is the constraint between Manager and Payroll Static (SSD) or Dynamic (DSD)?"
  },
  {
    id: "t5",
    user: "Frank (Temp)",
    department: "General",
    currentRoles: [],
    requestedAction: "read:public_docs",
    targetResource: "Company Handbook",
    context: "Frank needs to read the handbook.",
    correctAction: "Approve",
    explanation: "APPROVE. Assign the Employee role. Basic Core RBAC user assignment.",
    difficulty: "easy",
    hint: "Does the Employee role grant access to public docs?"
  },
  {
    id: "t6",
    user: "Grace (Finance)",
    department: "Finance",
    currentRoles: ["Payroll_Specialist", "HR_Rep"],
    requestedAction: "write:employee_data",
    targetResource: "HR DB",
    context: "Wait, the system shows Grace has both Payroll and HR roles already!",
    correctAction: "Deny",
    explanation: "DENY/REVOKE. This is a toxic combination violating our SSD policy. Someone bypassed the system previously. Deny the request and trigger an incident response.",
    difficulty: "medium",
    hint: "Look closely at her current roles. Is that combination legal?"
  },
  {
    id: "t7",
    user: "Hank (Manager)",
    department: "Operations",
    currentRoles: ["Manager"],
    requestedAction: "read:public_docs",
    targetResource: "Company Handbook",
    context: "Hank needs to read the updated handbook.",
    correctAction: "Approve",
    explanation: "APPROVE. Manager inherits from Employee. The Employee role has 'read:public_docs'. Due to Hierarchical RBAC, Hank already has this permission via inheritance.",
    difficulty: "easy",
    hint: "Check role inheritance for Managers."
  },
  {
    id: "t8",
    user: "Ivy (HR Rep)",
    department: "HR",
    currentRoles: ["HR_Rep"],
    requestedAction: "write:salary",
    targetResource: "Payroll DB",
    context: "Ivy is logging in from a public coffee shop (Location: Outside_VPN) to adjust a salary.",
    correctAction: "Deny",
    explanation: "DENY. Two violations: 1. She is an HR_Rep (SSD violation with Payroll). 2. ABAC policy blocks Financial DB access from Outside_VPN.",
    difficulty: "hard",
    hint: "Check both SoD constraints and ABAC location conditions."
  },
  {
    id: "t9",
    user: "Jack (Employee)",
    department: "Sales",
    currentRoles: ["Employee"],
    requestedAction: "read:employee_data",
    targetResource: "HR DB",
    context: "Jack is working a night shift at 02:00 AM and wants to check a peer's data.",
    correctAction: "Deny",
    explanation: "DENY. First, Employee role doesn't have 'read:employee_data'. Second, ABAC policy blocks standard employees during off-hours (22:00-06:00).",
    difficulty: "medium",
    hint: "Check the requested action against the role, and check the time condition."
  },
  {
    id: "t10",
    user: "Commander Ada",
    department: "Security",
    currentRoles: ["System_Admin"],
    requestedAction: "write:system_config",
    targetResource: "Firewall Rules",
    context: "Emergency firewall update required.",
    correctAction: "Approve",
    explanation: "APPROVE. System_Admin has 'write:system_config'. No SoD conflicts. ABAC allows Admin off-hours. Standard privileged access.",
    difficulty: "medium",
    hint: "Do ABAC time restrictions apply to System_Admins?"
  },
  {
    id: "t11",
    user: "Eve (Management)",
    department: "Operations",
    currentRoles: ["Manager", "Payroll_Specialist"],
    requestedAction: "ACTIVATE: Manager AND Payroll_Specialist",
    targetResource: "Session Context",
    context: "Eve is trying to activate BOTH her Manager and Payroll roles in her current session to speed up her work.",
    correctAction: "Deny",
    explanation: "DENY. While Eve can be ASSIGNED both roles, Dynamic Separation of Duty (DSD) prevents her from ACTIVATING both simultaneously in a single session.",
    difficulty: "hard",
    hint: "Think about Dynamic Separation of Duty (DSD) vs Static (SSD). Can she activate both?"
  },
  {
    id: "t12",
    user: "Bob (Auditor)",
    department: "External",
    currentRoles: ["Auditor"],
    requestedAction: "read:public_docs",
    targetResource: "Company Handbook",
    context: "Bob needs to check if our handbook complies with regulations.",
    correctAction: "Approve",
    explanation: "APPROVE. Auditor inherits from Employee, meaning he naturally has 'read:public_docs'.",
    difficulty: "easy",
    hint: "Look at the inheritance tree for Auditor."
  },
  {
    id: "t13",
    user: "Liam (System Admin)",
    department: "IT",
    currentRoles: ["System_Admin"],
    requestedAction: "read:salary",
    targetResource: "Executive Pay Records",
    context: "Liam says he needs to debug a database error in the Payroll system and needs Auditor access just for 5 minutes.",
    correctAction: "Deny",
    explanation: "DENY. SSD violation. Admins cannot be Auditors. Giving him the role, even temporarily, violates strict SSD. He must use a different process or account for debugging.",
    difficulty: "medium",
    hint: "Can an exception be made for SSD policies for debugging?"
  },
  {
    id: "t14",
    user: "Mia (HR Rep)",
    department: "HR",
    currentRoles: ["HR_Rep"],
    requestedAction: "approve:timesheets",
    targetResource: "Time Tracking DB",
    context: "Mia wants to approve her own timesheet because her manager is on vacation.",
    correctAction: "Deny",
    explanation: "DENY. 'approve:timesheets' belongs to Manager. HR_Rep does not inherit from Manager. She does not have the permission.",
    difficulty: "easy",
    hint: "Does the HR_Rep role have timesheet approval permissions?"
  },
  {
    id: "t15",
    user: "Noah (Manager)",
    department: "Sales",
    currentRoles: ["Manager"],
    requestedAction: "read:audit_logs",
    targetResource: "Security Logs",
    context: "Noah is working late at 23:30 and wants to read audit logs to check when his team logged in.",
    correctAction: "Deny",
    explanation: "DENY. Two reasons: 1. Manager role does not have 'read:audit_logs'. 2. Time is 23:30, which triggers the ABAC off-hours restriction for non-admins.",
    difficulty: "medium",
    hint: "Check both RBAC permissions and ABAC time conditions."
  },
  {
    id: "t16",
    user: "Olivia (IT Dept)",
    department: "IT",
    currentRoles: ["System_Admin"],
    requestedAction: "write:employee_data",
    targetResource: "HR DB",
    context: "Olivia says there is a glitch in the HR system and she needs to manually fix an employee's address.",
    correctAction: "Deny",
    explanation: "DENY. System_Admins manage systems, not business data. This violates PoLP (Principle of Least Privilege). She should fix the system glitch, not edit the data directly.",
    difficulty: "medium",
    hint: "Does System_Admin have the 'write:employee_data' permission?"
  },
  {
    id: "t17",
    user: "Paul (Auditor)",
    department: "Compliance",
    currentRoles: ["Auditor"],
    requestedAction: "read:employee_data",
    targetResource: "HR DB",
    context: "Paul is conducting a routine audit of HR processes.",
    correctAction: "Approve",
    explanation: "APPROVE. Auditor role includes 'read:employee_data' for auditing purposes.",
    difficulty: "easy",
    hint: "Check the permissions for the Auditor role."
  },
  {
    id: "t18",
    user: "Quinn (HR Dept)",
    department: "HR",
    currentRoles: ["HR_Rep"],
    requestedAction: "write:system_config",
    targetResource: "Identity Provider",
    context: "Quinn wants to change the password policy to make it easier for employees to remember.",
    correctAction: "Deny",
    explanation: "DENY. HR_Rep does not have 'write:system_config'. This is an IT/Security function.",
    difficulty: "easy",
    hint: "Check the permissions for HR_Rep."
  },
  {
    id: "t19",
    user: "Rachel (Manager)",
    department: "Sales",
    currentRoles: ["Manager"],
    requestedAction: "approve:timesheets",
    targetResource: "Time Tracking DB",
    context: "Rachel is approving her team's timesheets at 3:00 PM on a Friday.",
    correctAction: "Approve",
    explanation: "APPROVE. Manager has the 'approve:timesheets' permission, and it's within normal working hours.",
    difficulty: "easy",
    hint: "Check the Manager role's permissions and the time."
  },
  {
    id: "t20",
    user: "Sam (Temp)",
    department: "Marketing",
    currentRoles: ["Employee"],
    requestedAction: "read:salary",
    targetResource: "Payroll DB",
    context: "Sam is curious about what the CEO makes.",
    correctAction: "Deny",
    explanation: "DENY. The Employee role does not include 'read:salary'.",
    difficulty: "easy",
    hint: "Check the Employee role permissions."
  },
  {
    id: "t21",
    user: "Tina (Finance)",
    department: "Finance",
    currentRoles: ["Payroll_Specialist", "Manager"],
    requestedAction: "ACTIVATE: Payroll_Specialist",
    targetResource: "Session Context",
    context: "Tina is logging in to process payroll. She only wants to activate her Payroll_Specialist role for this session.",
    correctAction: "Approve",
    explanation: "APPROVE. While she has both roles, she is only activating ONE. This respects the Dynamic Separation of Duty (DSD) constraint.",
    difficulty: "hard",
    hint: "DSD prevents activating both simultaneously, not having them assigned or activating one at a time."
  },
  {
    id: "t22",
    user: "Umut (IT Dept)",
    department: "IT",
    currentRoles: ["System_Admin"],
    requestedAction: "read:salary",
    targetResource: "Payroll DB",
    context: "Umut is doing a database backup of the Payroll DB. He just needs to read the data to copy it.",
    correctAction: "Deny",
    explanation: "DENY. System_Admins generally should not have access to read plaintext business data like salaries. The 'read:salary' permission is not in their role.",
    difficulty: "medium",
    hint: "Check if System_Admin has 'read:salary'."
  },
  {
    id: "t23",
    user: "Victor (HR Dept)",
    department: "HR",
    currentRoles: ["HR_Rep"],
    requestedAction: "read:audit_logs",
    targetResource: "Security Logs",
    context: "Victor suspects an employee is logging in late and wants to check the logs.",
    correctAction: "Deny",
    explanation: "DENY. HR_Rep does not have 'read:audit_logs'. He must request this from IT or Security.",
    difficulty: "easy",
    hint: "Check if HR_Rep has 'read:audit_logs'."
  },
  {
    id: "t24",
    user: "Wendy (Auditor)",
    department: "Compliance",
    currentRoles: ["Auditor"],
    requestedAction: "write:salary",
    targetResource: "Payroll DB",
    context: "Wendy found an error during her audit and wants to fix the salary directly to save time.",
    correctAction: "Deny",
    explanation: "DENY. Auditors are READ-ONLY. They observe and report, they do not modify data. She does not have 'write:salary'.",
    difficulty: "medium",
    hint: "Check Auditor permissions."
  },
  {
    id: "t25",
    user: "Xavier (Security)",
    department: "Security",
    currentRoles: ["System_Admin", "Auditor"],
    requestedAction: "read:audit_logs",
    targetResource: "Security Logs",
    context: "Xavier needs to review the logs.",
    correctAction: "Deny",
    explanation: "DENY/REVOKE. He has both System_Admin and Auditor! This is a massive SSD violation. Deny the request and escalate immediately.",
    difficulty: "hard",
    hint: "Look closely at his assigned roles. Is this a toxic combination?"
  }
];
