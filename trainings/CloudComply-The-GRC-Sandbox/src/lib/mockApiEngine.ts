export interface MockApiResponse<T = any> {
  data?: T;
  error?: string;
  status: number;
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const firstNames = ["James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen"];
const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"];
const departments = ["Engineering", "Sales", "Marketing", "HR", "Finance", "IT Support"];

const generateMockUsers = () => {
  const users = [];
  for (let i = 0; i < 47; i++) {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
    users.push({
      id: `usr-${1000 + i}`,
      displayName: `${fn} ${ln}`,
      userPrincipalName: `${fn.toLowerCase()}.${ln.toLowerCase()}@sandbox.local`,
      jobTitle: "Staff",
      department: departments[Math.floor(Math.random() * departments.length)],
      accountEnabled: true,
      assignedRoles: ["User"],
      isMfaRegistered: Math.random() > 0.2 // ~80% have MFA
    });
  }
  
  // Add 3 vulnerable Global Admins
  users.push({
    id: "usr-admin-1",
    displayName: "Admin Alice",
    userPrincipalName: "alice.admin@sandbox.local",
    jobTitle: "IT Director",
    department: "IT Support",
    accountEnabled: true,
    assignedRoles: ["Global Administrator"],
    isMfaRegistered: false
  });
  users.push({
    id: "usr-admin-2",
    displayName: "Admin Bob",
    userPrincipalName: "bob.admin@sandbox.local",
    jobTitle: "Systems Administrator",
    department: "IT Support",
    accountEnabled: true,
    assignedRoles: ["Global Administrator"],
    isMfaRegistered: false
  });
  users.push({
    id: "usr-admin-3",
    displayName: "Admin Charlie",
    userPrincipalName: "charlie.admin@sandbox.local",
    jobTitle: "Cloud Architect",
    department: "Engineering",
    accountEnabled: true,
    assignedRoles: ["Global Administrator"],
    isMfaRegistered: false
  });
  
  return users;
};

const mockUsers = generateMockUsers();

export const mockApiEngine = {
  /**
   * Simulates checking a user's Multi-Factor Authentication (MFA) status.
   * @param userId The ID or UPN of the user to check.
   */
  async getUserMfaStatus(userId: string): Promise<MockApiResponse> {
    await delay(500); // Simulate network latency

    if (!userId) {
      return { status: 400, error: 'User ID is required' };
    }

    // Simulate different MFA states based on userId content for testing
    const mfaEnabled = !userId.includes('unsecured');

    return {
      status: 200,
      data: {
        userId,
        mfaEnabled,
        methods: mfaEnabled ? ['authenticator_app', 'fido2_key'] : [],
        lastMfaChallenge: mfaEnabled 
          ? new Date(Date.now() - Math.floor(Math.random() * 100000000)).toISOString() 
          : null,
      },
    };
  },

  /**
   * Simulates fetching conditional access policies for the tenant.
   */
  async getConditionalAccessPolicies(): Promise<MockApiResponse> {
    await delay(650); // Simulate network latency

    return {
      status: 200,
      data: {
        policies: [
          {
            id: 'cap-001',
            displayName: 'Require MFA for Administrators',
            state: 'enabled',
            conditions: {
              users: { includeRoles: ['Global Administrator', 'Security Administrator'] },
              clientAppTypes: ['all'],
            },
            grantControls: { operator: 'OR', builtInControls: ['mfa'] },
          },
          {
            id: 'cap-002',
            displayName: 'Block Legacy Authentication',
            state: 'enabled',
            conditions: {
              clientAppTypes: ['exchangeActiveSync', 'other'],
            },
            grantControls: { operator: 'OR', builtInControls: ['block'] },
          },
          {
            id: 'cap-003',
            displayName: 'Require Compliant Device for External Access',
            state: 'reportOnly',
            conditions: {
              users: { includeGroups: ['External Contractors'] },
              locations: { excludeLocations: ['Trusted IPs'] },
            },
            grantControls: { operator: 'OR', builtInControls: ['compliantDevice'] },
          }
        ],
      },
    };
  },

  /**
   * Simulates fetching Azure AD users.
   */
  async getAdUsers(filter?: string): Promise<MockApiResponse> {
    await delay(600); // Simulate network latency

    let filteredUsers = mockUsers;
    if (filter === 'mfa=false') {
      filteredUsers = mockUsers.filter(u => !u.isMfaRegistered);
    }

    return {
      status: 200,
      data: {
        '@odata.context': 'https://graph.microsoft.com/v1.0/$metadata#users',
        value: filteredUsers
      }
    };
  },

  /**
   * Simulates retrieving tenant-wide security configurations.
   */
  async getTenantSecurityConfig(): Promise<MockApiResponse> {
    await delay(450); // Simulate network latency

    return {
      status: 200,
      data: {
        tenantId: 'tenant-guid-1234-5678-90ab',
        securityDefaultsEnabled: false,
        identityProtection: {
          userRiskPolicy: 'enabled',
          signinRiskPolicy: 'enabled',
        },
        passwordPolicy: {
          enforceBannedPasswords: true,
          smartLockoutThreshold: 10,
          smartLockoutDurationInSeconds: 60,
        },
        guestUserAccess: {
          restrictGuestUserAccess: true,
          allowGuestUserInvites: false,
        }
      },
    };
  },

  /**
   * Simulates retrieving CI/CD pipeline execution logs with static code analysis.
   */
  async getCicdLogs(): Promise<MockApiResponse> {
    await delay(500);
    return {
      status: 200,
      data: {
        jobId: "job-8832-prod-deploy",
        status: "completed_with_warnings",
        logs: [
          "[00:00:01] Starting job: Deploy to Prod",
          "[00:00:03] Step 1: Check out repository... DONE",
          "[00:00:05] Step 2: Install dependencies... DONE",
          "[00:00:15] Step 3: Run static code analysis (CodeQL)...",
          "[00:00:22] CodeQL: Analyzing codebase...",
          "[00:00:25] CodeQL: Found 2 issues.",
          "           - [Medium] Insecure randomness in utils/crypto.ts:45",
          "           - [Critical] Hardcoded credentials in .github/workflows/deploy.yml:12",
          "[00:00:30] Step 4: Build assets... DONE",
          "[00:00:45] Step 5: Deploying to AWS...",
          "[00:00:48] AWS CLI: Configuring credentials...",
          "[00:00:49] WARNING: Detected potential secret in logs:",
          "  export PROD_API_KEY=pk_prod_99xx88zz77yy",
          "  aws s3 sync ./dist s3://legacy-logs-01",
          "[00:01:12] Uploading files to s3://legacy-logs-01",
          "[00:01:25] DEPLOYMENT SUCCESSFUL."
        ]
      }
    };
  },

  /**
   * Simulates retrieving OAuth applications.
   */
  async getOauthApps(): Promise<MockApiResponse> {
    await delay(700);
    return {
      status: 200,
      data: {
        apps: [
          {
            id: 'app-001',
            name: 'Microsoft Graph',
            type: 'System',
            scopes: ['User.Read'],
            riskLevel: 'low',
            tokenId: 'tok_mg_11x99'
          },
          {
            id: 'app-002',
            name: 'HRPortalApp',
            type: 'Internal',
            scopes: ['Directory.Read.All'],
            riskLevel: 'medium',
            tokenId: 'tok_hr_44x55'
          },
          {
            id: 'app-003',
            name: 'AnalyticsPro',
            type: 'Third-Party SaaS',
            scopes: ['AuditLog.Read.All', 'SecurityEvents.ReadWrite.All'],
            riskLevel: 'high',
            tokenId: 'tok_ap_88x22'
          }
        ]
      }
    };
  }
};
