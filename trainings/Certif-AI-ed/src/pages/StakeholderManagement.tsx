import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Users, Plus, UserPlus } from 'lucide-react';
import { Stakeholder } from '../types';

const initialStakeholders: Stakeholder[] = [
  { id: 'S001', name: 'Dr. Jane Smith', role: 'AI Ethics Board Member', interest: 'High', influence: 'High' },
  { id: 'S002', name: 'John Doe', role: 'Data Scientist', interest: 'Medium', influence: 'High' }
];

export const StakeholderManagement = () => {
  const [stakeholders] = useState<Stakeholder[]>(initialStakeholders);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-vp-dark">Stakeholder Management</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-vp-teal text-vp-dark text-white rounded-xl hover:bg-vp-teal/80 text-vp-dark transition-colors">
            <UserPlus className="w-4 h-4" /> Add Stakeholder
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {stakeholders.map(s => (
          <Card key={s.id}>
            <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <Users className="w-6 h-6 text-vp-teal" />
                    </div>
                    <div>
                        <h3 className="font-bold text-vp-dark">{s.name}</h3>
                        <p className="text-xs text-vp-dark/60">Role: {s.role} | Interest: {s.interest} | Influence: {s.influence}</p>
                    </div>
                </div>
                <button className="px-3 py-1 bg-vp-bg/80 text-vp-dark/90 rounded text-xs font-semibold hover:bg-slate-200">
                    Edit
                </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
