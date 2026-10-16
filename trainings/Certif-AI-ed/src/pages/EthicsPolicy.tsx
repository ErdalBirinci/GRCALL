import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { FileText, Save, RefreshCw } from 'lucide-react';

const initialPolicy = `ISO 42001 AI ETHICS POLICY

1. PURPOSE AND SCOPE
This policy establishes the ethical principles and standards for the development, use, and management of artificial intelligence (AI) systems in our organization.

2. CORE PRINCIPLES
- Transparency: Clear and understandable information will be provided on how AI systems operate.
- Fairness and Impartiality: Biases in AI models will be proactively identified and mitigated.
- Accountability: The organization's management will be held accountable for the outcomes and impact of AI systems.
- Security and Privacy: AI applications will be developed with a secure architecture to protect user data.

3. GOVERNANCE
AI processes will be regularly audited in alignment with ISO 42001 certification goals.

4. MONITORING AND IMPROVEMENT
This policy will be reviewed annually and updated according to current legal regulations and technological advancements.`;

export const EthicsPolicy = () => {
  const [policy, setPolicy] = useState(initialPolicy);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-vp-dark">AI Ethics Policy</h2>
        <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-vp-dark/10 rounded-xl text-vp-dark/90 hover:bg-vp-bg/60 transition-colors">
                <RefreshCw className="w-4 h-4" /> Reset
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-vp-teal text-vp-dark text-white rounded-xl hover:bg-vp-teal/80 text-vp-dark transition-colors">
                <Save className="w-4 h-4" /> Save
            </button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <textarea
            value={policy}
            onChange={(e) => setPolicy(e.target.value)}
            className="w-full h-[400px] p-4 text-sm text-vp-dark/90 bg-vp-bg/60 border border-vp-dark/10 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            spellCheck={false}
          />
        </CardContent>
      </Card>
      
      <p className="text-xs text-vp-dark/60">
        * This document is a draft created in accordance with ISO 42001 requirements. It should be customized according to your organization's context.
      </p>
    </div>
  );
};
