import React, { useState } from 'react';
import { ShieldCheck, Printer, ArrowLeft, AlertTriangle } from 'lucide-react';

interface CertificateProps {
  name: string;
  score: number;
  maxScore: number;
  onBack: () => void;
}

export function Certificate({ name, score, maxScore, onBack }: CertificateProps) {
  const [showPrintWarning, setShowPrintWarning] = useState(false);
  const percentage = Math.round((score / maxScore) * 100);
  
  let rank = 'Junior Auditor';
  if (percentage >= 90) rank = 'Katakri Master';
  else if (percentage >= 70) rank = 'Senior Security Officer';

  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const handlePrint = () => {
    if (window.self !== window.top) {
      // In an iframe, printing might be blocked or print the wrong document
      setShowPrintWarning(true);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf6e3] p-8 flex flex-col items-center justify-center relative font-sans print:bg-white print:p-0">
      {/* Hide controls when printing */}
      <div className="absolute top-8 left-8 flex gap-4 print:hidden z-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 bg-white border-4 border-[#1a1a1a] px-4 py-2 font-black uppercase shadow-[4px_4px_0px_#1a1a1a] hover:bg-gray-100 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-[#ffde03] border-4 border-[#1a1a1a] px-4 py-2 font-black uppercase shadow-[4px_4px_0px_#1a1a1a] hover:bg-[#ffde03]/80 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
        >
          <Printer className="w-5 h-5" /> Print Certificate
        </button>
      </div>

      {showPrintWarning && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 bg-[#ff4757] text-white p-4 border-4 border-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] flex items-start gap-3 max-w-lg print:hidden">
          <AlertTriangle className="w-6 h-6 shrink-0 mt-1" strokeWidth={3} />
          <div>
            <h4 className="font-black uppercase mb-1">Cannot Print from Preview</h4>
            <p className="font-bold text-sm leading-tight mb-2">
              To print your certificate, you need to open this application in a new tab. 
              Click the "Open in new tab" icon (square with an arrow) in the top right corner of the AI Studio preview window, then try printing again.
            </p>
            <button 
              onClick={() => setShowPrintWarning(false)}
              className="bg-[#1a1a1a] text-white px-3 py-1 font-bold text-sm uppercase hover:bg-gray-800 transition-colors"
            >
              Understood
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border-[12px] border-[#1a1a1a] p-12 max-w-4xl w-full text-center shadow-[24px_24px_0px_#1a1a1a] relative print:shadow-none print:border-[8px] print:p-8">

        {/* Decorative corner accents */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-8 border-l-8 border-[#1a1a1a]"></div>
        <div className="absolute top-4 right-4 w-8 h-8 border-t-8 border-r-8 border-[#1a1a1a]"></div>
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-8 border-l-8 border-[#1a1a1a]"></div>
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-8 border-r-8 border-[#1a1a1a]"></div>

        <div className="flex justify-center mb-6">
          <div className="bg-[#1a1a1a] p-4 skew-x-[-10deg] shadow-[8px_8px_0px_#ff4757]">
            <ShieldCheck className="w-20 h-20 text-[#ffde03]" strokeWidth={2} />
          </div>
        </div>

        <h3 className="text-xl font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Official Certification of Mastery</h3>
        <h1 className="text-6xl font-black uppercase text-[#1a1a1a] drop-shadow-[3px_3px_0px_#00a8ff] mb-8 leading-tight">
          Katakri 2020<br/>Security Audit
        </h1>

        <p className="text-2xl font-bold italic text-gray-600 mb-4">This certifies that</p>
        
        <div className="inline-block border-b-8 border-[#1a1a1a] pb-2 mb-8 px-12">
          <span className="text-5xl font-black uppercase text-[#ff4757]">{name || 'Agent Unknown'}</span>
        </div>

        <p className="text-xl font-bold text-gray-700 leading-relaxed max-w-2xl mx-auto mb-10">
          has successfully completed the comprehensive tactical simulation covering Security Management, Physical Security, and Information Assurance according to the national security audit criteria.
        </p>

        <div className="grid grid-cols-3 gap-6 text-left border-4 border-[#1a1a1a] bg-[#f1f2f6] p-6 mb-12 shadow-[8px_8px_0px_#1a1a1a]">
          <div>
            <div className="text-sm font-black uppercase text-gray-500">Rank Achieved</div>
            <div className="text-2xl font-black text-[#00a8ff] uppercase">{rank}</div>
          </div>
          <div className="border-l-4 border-r-4 border-[#1a1a1a] px-6">
            <div className="text-sm font-black uppercase text-gray-500">Final Score</div>
            <div className="text-2xl font-black text-[#7bed9f]">{score} / {maxScore}</div>
          </div>
          <div className="pl-2">
            <div className="text-sm font-black uppercase text-gray-500">Date of Audit</div>
            <div className="text-2xl font-black">{date}</div>
          </div>
        </div>

        <div className="flex justify-between items-end px-12">
          <div className="flex flex-col items-center">
            <div className="w-48 border-b-4 border-[#1a1a1a] mb-2 border-dashed"></div>
            <span className="font-bold uppercase text-sm">Lead Auditor (Inspector K)</span>
          </div>
          <div className="w-24 h-24 rounded-full border-8 border-[#1a1a1a] bg-[#ffde03] flex items-center justify-center -rotate-12 shadow-[4px_4px_0px_#1a1a1a]">
            <span className="font-black text-xl uppercase">PASSED</span>
          </div>
        </div>

      </div>
    </div>
  );
}
