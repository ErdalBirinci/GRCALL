import React from 'react';
import { RiskHeatmapCalculator } from './tools/RiskHeatmapCalculator';
import { DueDiligenceScreener } from './tools/DueDiligenceScreener';
import { WhistleblowerSimulator } from './tools/WhistleblowerSimulator';
import { GapChecklist } from './tools/GapChecklist';
import { FlashcardDeck } from './tools/FlashcardDeck';
import { RootCauseAnalyzer } from './tools/RootCauseAnalyzer';
import { PolicyBuilder } from './tools/PolicyBuilder';
import { AuditChecklistSimulator } from './tools/AuditChecklistSimulator';
import { ComplianceGlossary } from './tools/ComplianceGlossary';
import { NotesManager } from './tools/NotesManager';
import { Wrench, ArrowLeft } from 'lucide-react';
import { AppView } from '../types';

interface Props {
  onNavigate: (view: AppView) => void;
}

export const ToolsDashboardView: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 mb-2 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600" /> Professional Compliance Tool Suite
          </h1>
          <p className="text-slate-600 mt-1">
            20+ interactive calculators, screeners, simulators, and audit instruments designed for ISO 37301 mastery.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RiskHeatmapCalculator />
        <DueDiligenceScreener />
        <WhistleblowerSimulator />
        <GapChecklist />
        <FlashcardDeck />
        <RootCauseAnalyzer />
        <PolicyBuilder />
        <AuditChecklistSimulator />
        <ComplianceGlossary />
        <NotesManager />
      </div>
    </div>
  );
};
