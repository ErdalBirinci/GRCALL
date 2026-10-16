import { motion } from "motion/react";
import { ComicPanel } from "./ComicPanel";
import { Award, Share2, CheckCircle2 } from "lucide-react";

interface ReportCardProps {
  complianceScore: number;
  reputationScore: number;
  onRestart: () => void;
}

export function ReportCard({ complianceScore, reputationScore, onRestart }: ReportCardProps) {
  const getGrade = (score: number) => {
    if (score >= 90) return "A+";
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    return "F";
  };

  const overallScore = Math.round((complianceScore + reputationScore) / 2);
  const grade = getGrade(overallScore);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`I scored Grade ${grade} (${overallScore}%) in GDPR Crisis Incident Response! Can you survive the 72-hour audit?`);
      alert("Results copied to clipboard!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 w-full max-w-3xl mx-auto">
      <ComicPanel className="w-full p-6 md:p-10 text-center bg-white relative overflow-hidden">
        {/* Certificate Stamp */}
        <div className="absolute top-6 right-6 border-4 border-comic-red bg-yellow-100 p-3 rounded-full rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hidden md:flex flex-col items-center justify-center w-28 h-28">
          <Award className="w-8 h-8 text-comic-red mb-1" />
          <span className="font-bangers text-xs uppercase text-comic-red">Certified GRC</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bangers text-comic-red mb-2 uppercase drop-shadow-[2px_2px_0px_#000]">
          Incident Response Report Card
        </h1>
        <p className="font-sans font-bold text-gray-600 mb-8 uppercase tracking-wide">
          Official European Data Protection Board Audit Evaluation
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
          <div className="border-4 border-black p-5 bg-blue-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h2 className="font-bangers text-xl uppercase mb-2 text-comic-blue flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-comic-blue" />
              Regulatory Compliance
            </h2>
            <div className="text-4xl font-black mb-2">{complianceScore}%</div>
            <p className="font-sans font-bold text-gray-700 text-sm leading-relaxed">
              {complianceScore >= 80 ? "Flawless documentation and adherence to GDPR Article 33/34 timelines." : 
               complianceScore >= 60 ? "Adequate compliance, though minor reporting delays were recorded." : 
               "Severe regulatory negligence. Heavy DPA fines recommended."}
            </p>
          </div>
          
          <div className="border-4 border-black p-5 bg-yellow-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h2 className="font-bangers text-xl uppercase mb-2 text-comic-yellow text-black flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-600" />
              Brand Reputation
            </h2>
            <div className="text-4xl font-black mb-2">{reputationScore}%</div>
            <p className="font-sans font-bold text-gray-700 text-sm leading-relaxed">
              {reputationScore >= 80 ? "Masterful crisis communication. Customer trust preserved." : 
               reputationScore >= 60 ? "Brand took a hit, but stakeholder relations stabilized." : 
               "Total brand meltdown. Massive customer churn and churn rate."}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center border-4 border-black p-6 bg-comic-yellow mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative">
          <span className="font-bangers text-xl uppercase tracking-wider text-black">Overall Executive Grade</span>
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.3 }}
            className="text-8xl font-black font-bangers text-comic-red drop-shadow-[4px_4px_0px_#000] my-2"
          >
            {grade}
          </motion.div>
          <span className="font-sans font-bold text-sm text-gray-900">Score: {overallScore}% • Crisis Commander Rating</span>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            className="border-4 border-black bg-comic-lightblue text-black font-bangers text-xl uppercase px-6 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-300 flex items-center gap-2 cursor-pointer"
          >
            <Share2 className="w-5 h-5" />
            Share Score
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className="border-4 border-black bg-comic-red text-white font-bangers text-xl uppercase px-8 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-red-700 cursor-pointer"
          >
            Play Again
          </motion.button>
        </div>
      </ComicPanel>
    </div>
  );
}

