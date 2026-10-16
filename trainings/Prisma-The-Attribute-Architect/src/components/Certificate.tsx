import React from 'react';
import { Award, Printer, RotateCcw } from 'lucide-react';

interface CertificateProps {
  score: number;
  focus: number;
  onRestart: () => void;
}

const THEMES = [
  "Control Type",
  "InfoSec Properties",
  "Cyber Concepts",
  "Op. Capabilities",
  "Security Domains"
];

function RadarChart({ focus, score }: { focus: number, score: number }) {
  const size = 200;
  const center = size / 2;
  const radius = size / 2 - 20;

  // Calculate stats based on game performance
  const baseValue = Math.min(100, Math.max(40, focus));
  const scoreBonus = Math.min(20, score / 200);
  
  const stats = THEMES.map((_, i) => {
    // Slight variation per axis based on index and performance
    const variation = (Math.sin(i * 1234) * 10);
    return Math.min(100, Math.max(0, baseValue + scoreBonus + variation)) / 100;
  });

  const getPointCoordinates = (value: number, index: number) => {
    const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;
    const x = center + radius * value * Math.cos(angle);
    const y = center + radius * value * Math.sin(angle);
    return `${x},${y}`;
  };

  const polygonPoints = stats.map((val, i) => getPointCoordinates(val, i)).join(' ');
  const maxPolygonPoints = THEMES.map((_, i) => getPointCoordinates(1, i)).join(' ');
  const midPolygonPoints = THEMES.map((_, i) => getPointCoordinates(0.5, i)).join(' ');

  return (
    <div className="relative w-[200px] h-[200px] mx-auto my-8">
      <svg width={size} height={size} className="overflow-visible">
        {/* Background Grids */}
        <polygon points={maxPolygonPoints} fill="none" stroke="#000" strokeWidth="3" />
        <polygon points={midPolygonPoints} fill="none" stroke="#000" strokeWidth="2" strokeDasharray="4 4" />
        
        {/* Axes */}
        {THEMES.map((_, i) => {
          const endPoint = getPointCoordinates(1, i);
          const [ex, ey] = endPoint.split(',').map(Number);
          return (
            <line key={i} x1={center} y1={center} x2={ex} y2={ey} stroke="#000" strokeWidth="2" />
          );
        })}

        {/* Data Polygon */}
        <polygon 
          points={polygonPoints} 
          fill="#34d399" 
          stroke="#000" 
          strokeWidth="3" 
          strokeLinejoin="round"
        />

        {/* Data Points */}
        {stats.map((val, i) => {
          const point = getPointCoordinates(val, i);
          const [px, py] = point.split(',').map(Number);
          return (
            <circle key={i} cx={px} cy={py} r="6" fill="#facc15" stroke="#000" strokeWidth="2" />
          );
        })}

        {/* Labels */}
        {THEMES.map((theme, i) => {
          const labelDist = 1.25;
          const point = getPointCoordinates(labelDist, i);
          const [px, py] = point.split(',').map(Number);
          return (
            <text 
              key={i} 
              x={px} 
              y={py} 
              textAnchor="middle" 
              dominantBaseline="middle" 
              fontSize="12" 
              fontWeight="bold" 
              fill="#000"
              fontFamily="system-ui, sans-serif"
            >
              {theme}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

export default function Certificate({ score, focus, onRestart }: CertificateProps) {
  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  
  // Calculate final grade
  let grade = 'Novice';
  if (score > 3000 && focus >= 90) grade = 'Master Architect';
  else if (score > 2000 && focus >= 75) grade = 'Senior Architect';
  else if (score > 1000) grade = 'Associate Architect';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full relative z-10 p-4 md:p-8 animate-tag-pop">
      
      {/* Certificate Container */}
      <div id="certificate-node" className="bg-white rounded-xl shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] border-8 border-black p-8 md:p-12 max-w-4xl w-full text-center relative overflow-hidden">
        
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-comic-pink border-b-8 border-r-8 border-black rounded-br-full -z-10"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-comic-yellow border-t-8 border-l-8 border-black rounded-tl-full -z-10"></div>

        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-comic-cyan flex items-center justify-center text-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <Award className="w-12 h-12" />
        </div>

        <h1 className="text-5xl md:text-6xl font-display tracking-tight text-black mb-2 uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] text-comic-yellow">
          Certificate of Mastery
        </h1>
        <p className="text-xl text-black font-display tracking-widest uppercase mb-8 border-4 border-black inline-block px-4 py-1 bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
          ISO/IEC 27028 Attribute Architect
        </p>

        <p className="text-black mb-6 text-xl font-sans font-bold">
          This certifies that the bearer has successfully completed the <br/>
          <strong className="text-black bg-comic-cyan px-2 py-0.5 border-2 border-black uppercase inline-block mt-2">Prisma Attribute Architecture Assessment</strong><br/>
          demonstrating high proficiency in security control alignment!
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 my-10">
          <div className="text-center bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl transform -rotate-3">
            <span className="block text-5xl font-display text-comic-pink">{score.toLocaleString()}</span>
            <span className="text-sm uppercase font-display text-black tracking-widest">Final Score</span>
          </div>
          
          <RadarChart focus={focus} score={score} />

          <div className="text-center bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl transform rotate-2">
            <span className="block text-5xl font-display text-comic-purple">{grade}</span>
            <span className="text-sm uppercase font-display text-black tracking-widest">Achieved Rank</span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t-8 border-black flex justify-between items-end relative">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-black rounded-full border-4 border-white"></div>
          <div className="text-left">
            <span className="block text-lg font-bold font-sans text-black">{dateStr}</span>
            <span className="text-sm uppercase font-display text-black tracking-widest">Date of Issue</span>
          </div>
          <div className="text-right flex flex-col items-end">
            <div className="w-48 h-12 border-b-4 border-black mb-1 flex items-end justify-center pb-1 bg-comic-yellow px-2 transform rotate-1">
              <span className="font-display text-3xl text-black">GRCHub.eu</span>
            </div>
            <span className="text-sm uppercase font-display text-black tracking-widest mt-1">Authorized Signature</span>
          </div>
        </div>
      </div>

      {/* Action Buttons (Hidden in Print) */}
      <div className="mt-8 flex flex-col sm:flex-row gap-6 no-print">
        <button 
          onClick={handlePrint}
          className="px-8 py-4 bg-white border-4 border-black text-black rounded-xl font-display uppercase tracking-wider text-xl hover:bg-slate-100 hover:-translate-y-1 hover:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-transform shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2"
        >
          <Printer size={24} />
          Print Certificate!
        </button>
        <button 
          onClick={onRestart}
          className="px-8 py-4 bg-comic-red border-4 border-black text-white rounded-xl font-display uppercase tracking-wider text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-transform flex items-center gap-2"
        >
          <RotateCcw size={24} />
          Start New Assessment!
        </button>
      </div>

    </div>
  );
}
