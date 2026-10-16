import React from 'react';

const HEADLINES = [
  "DORA COMPLIANCE DEADLINE APPROACHING: 60% OF FIRMS STILL UNPREPARED",
  "MAJOR BANK FACES REGULATORY SCRUTINY AFTER MULTI-HOUR CLOUD OUTAGE",
  "ESA PUBLISHES NEW REGULATORY TECHNICAL STANDARDS FOR THREAT-LED PENETRATION TESTING",
  "THIRD-PARTY RISK IN FOCUS: REGULATORS DEMAND STRICTER OVERSIGHT OF CLOUD PROVIDERS",
  "FINANCIAL SECTOR SEES 30% INCREASE IN CYBER ATTACKS THIS QUARTER",
  "NEW FRAMEWORK MANDATES BOARD-LEVEL RESPONSIBILITY FOR ICT RISK MANAGEMENT",
];

export const NewsTicker: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black text-white overflow-hidden border-t-4 border-black z-40 flex items-center h-12 shadow-[0px_-4px_0px_0px_rgba(0,0,0,0.2)]">
      <div className="bg-red-600 text-white font-black uppercase px-4 h-full flex items-center z-10 border-r-4 border-black flex-shrink-0 tracking-widest text-sm md:text-base">
        LIVE UPDATE
      </div>
      <div className="flex-1 overflow-hidden relative h-full">
        <div className="animate-marquee whitespace-nowrap flex items-center h-full absolute w-max">
          {HEADLINES.map((headline, i) => (
            <span key={`a-${i}`} className="mx-8 font-bold uppercase tracking-widest text-sm text-gray-200">
              {headline} <span className="mx-8 text-yellow-400">///</span>
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {HEADLINES.map((headline, i) => (
            <span key={`b-${i}`} className="mx-8 font-bold uppercase tracking-widest text-sm text-gray-200">
              {headline} <span className="mx-8 text-yellow-400">///</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
