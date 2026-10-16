import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Calendar, Clock, Plus } from 'lucide-react';
import { AuditSchedule } from '../types';

const initialSchedule: AuditSchedule[] = [
  { id: 'A001', title: 'ISO 42001 Certification Audit', date: '2026-08-15T09:00:00Z', status: 'Scheduled' }
];

export const AuditCalendar = () => {
  const [schedule] = useState<AuditSchedule[]>(initialSchedule);

  const getCountdown = (date: string) => {
    const now = new Date();
    const target = new Date(date);
    const diff = target.getTime() - now.getTime();
    if (diff <= 0) return 'Started/Finished';
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    return `${days} days, ${hours} hours`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-vp-dark">Audit Calendar</h2>
         <button className="flex items-center gap-2 px-4 py-2 bg-vp-dark text-white text-white rounded-xl hover:bg-slate-900 transition-colors">
            <Plus className="w-4 h-4" /> Add New Audit
        </button>
      </div>
      <div className="grid gap-4">
        {schedule.map(s => (
          <Card key={s.id}>
            <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-vp-teal/10 flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-vp-teal" />
                    </div>
                    <div>
                        <h3 className="font-bold text-vp-dark">{s.title}</h3>
                        <p className="text-sm text-vp-dark/60">{new Date(s.date).toLocaleDateString()}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 bg-vp-bg/60 px-4 py-2 rounded-xl border border-vp-dark/10">
                    <Clock className="w-4 h-4 text-vp-teal" />
                    <span className="text-sm font-semibold text-vp-dark/90">{getCountdown(s.date)}</span>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
