import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

const questions = [
  {
    q: "You find an unknown USB drive in the office lobby. What is your immediate action?",
    options: [
      "Plug it in to find the owner's name",
      "Give it directly to the IT Security team",
      "Throw it in the nearest trash can",
      "Leave it exactly where you found it"
    ],
    a: 1
  },
  {
    q: "A vendor asks for customer data to 'test' a new feature. How do you proceed?",
    options: [
      "Send a small, random sample of real data",
      "Ask for your manager's verbal approval",
      "Provide fully anonymized or synthetic data",
      "Send the data if they signed an NDA"
    ],
    a: 2
  }
];

export function Challenge({ onJoinClick }: { onJoinClick: () => void }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return; // Prevent double click
    
    setSelected(idx);
    const isCorrect = idx === questions[currentQ].a;
    
    if (isCorrect) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(c => c + 1);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const resetGame = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setSelected(null);
  };

  return (
    <section id="challenge" className="flex flex-col gap-8 pt-16 pb-12">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Are You Compliance Ready?
        </h2>
        <p className="text-black font-bold text-xl bg-[#ff6b6b] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Play our quick mini-game to test your GRC instincts.
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full px-4">
        <div className="bg-white border-4 border-black rounded-[2rem] p-8 md:p-12 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden min-h-[450px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex flex-col"
              >
                <div className="flex justify-between items-center mb-8">
                  <span className="text-sm font-black bg-[#2dd4bf] px-4 py-2 border-2 border-black rounded-full uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    Scenario {currentQ + 1} / {questions.length}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(questions.length)].map((_, i) => (
                      <div key={i} className={`h-3 w-8 border-2 border-black rounded-full ${i <= currentQ ? 'bg-[#7c3aed]' : 'bg-gray-200'}`} />
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-black mb-8 leading-snug">
                  {questions[currentQ].q}
                </h3>

                <div className="grid gap-4">
                  {questions[currentQ].options.map((opt, idx) => {
                    let btnClass = "bg-white hover:bg-gray-50 text-black border-black";
                    let icon = null;

                    if (selected !== null) {
                      if (idx === questions[currentQ].a) {
                        btnClass = "bg-[#2dd4bf] text-black border-black"; // Correct
                        icon = <CheckCircle2 className="w-6 h-6" />;
                      } else if (idx === selected) {
                        btnClass = "bg-[#ff6b6b] text-black border-black"; // Wrong
                        icon = <XCircle className="w-6 h-6" />;
                      } else {
                        btnClass = "bg-gray-100 text-gray-400 border-gray-300 opacity-50"; // Unselected
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        disabled={selected !== null}
                        className={`text-left p-4 md:p-5 border-4 rounded-xl font-bold text-lg md:text-xl transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none flex items-center justify-between gap-4 ${btnClass}`}
                      >
                        {opt}
                        {icon}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center flex flex-col items-center"
              >
                <div className="w-24 h-24 bg-[#ffdc58] border-4 border-black rounded-full flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6">
                  <Trophy className="w-12 h-12 text-black" />
                </div>
                
                <h3 className="text-4xl font-black uppercase mb-4">
                  Score: {score} / {questions.length}
                </h3>
                
                <p className="text-xl font-bold text-gray-700 mb-8 max-w-lg">
                  {score === questions.length 
                    ? "Flawless instincts! You are ready to master advanced GRC frameworks."
                    : "Good try! Compliance can be tricky, but our scenario-based training will make you an expert in no time."}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                  <button
                    onClick={onJoinClick}
                    className="px-8 py-4 bg-[#7c3aed] text-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] font-black text-lg uppercase transition-transform hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-2 active:shadow-none flex items-center justify-center gap-2"
                  >
                    Claim Your First Badge
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={resetGame}
                    className="px-8 py-4 bg-white text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] font-black text-lg uppercase transition-transform hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-2 active:shadow-none"
                  >
                    Try Again
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
