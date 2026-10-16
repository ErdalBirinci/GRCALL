import React from 'react';
import { CASE_STUDIES } from '../data/clauseReference';
import { FileText, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';

export const CaseStudiesView: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="bg-purple-300 border-3 border-black rounded-xl p-6 shadow-[5px_5px_0_0_#000]">
        <div className="flex items-center gap-3 mb-2">
          <FileText className="w-8 h-8 text-black" />
          <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
            Real-World Compliance Case Studies
          </h2>
        </div>
        <p className="text-sm font-bold text-gray-800">
          Analyze historical corporate failures and understand how ISO 37301 standards prevent catastrophic regulatory breaches.
        </p>
      </div>

      {/* Case Studies List */}
      <div className="space-y-6">
        {CASE_STUDIES.map((study) => (
          <div key={study.id} className="bg-white border-3 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_0_#000] space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b-2 border-black pb-3">
              <span className="bg-yellow-300 border border-black px-3 py-1 rounded-full text-xs font-black uppercase">
                {study.industry}
              </span>
              <span className="text-xs font-black text-gray-700 bg-gray-100 px-3 py-1 rounded-full border border-black">
                Company: {study.company}
              </span>
            </div>

            <h3 className="text-2xl font-black text-black">{study.title}</h3>

            <p className="text-sm font-medium text-gray-800 bg-gray-50 p-4 rounded-xl border-2 border-black">
              {study.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-rose-50 border-2 border-black p-4 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-black text-rose-900 uppercase">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>ISO Failure Point</span>
                </div>
                <p className="text-xs font-bold text-gray-900">{study.isoFailurePoint}</p>
              </div>

              <div className="bg-emerald-50 border-2 border-black p-4 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900 uppercase">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>ISO 37301 Lesson Learned</span>
                </div>
                <p className="text-xs font-bold text-gray-900">{study.lessonLearned}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
