import React, { useState, useEffect } from "react";
import { useGame, TechControl } from "../context/GameContext";
import { AUDIT_QUESTIONS, AuditQuestion } from "../data/auditQuestions";
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AuditBossFight() {
  const { state, dispatch } = useGame();
  const [questions, setQuestions] = useState<AuditQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedEvidence, setSelectedEvidence] = useState<string>("");
  const [nonConformities, setNonConformities] = useState(0);
  const [feedback, setFeedback] = useState<"success" | "fail" | null>(null);

  useEffect(() => {
    // Pick 3 random questions
    const shuffled = [...AUDIT_QUESTIONS].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 3));
  }, []);

  const purchasedUpgrades = new Set<string>();
  (Object.values(state.regions) as any[]).forEach((r) => {
    r.upgrades.forEach((u: string) => purchasedUpgrades.add(u));
  });

  const purchasedTech = (Object.values(state.techStack) as TechControl[])
    .filter((t) => t.purchased)
    .map((t) => ({ id: t.id, name: t.name }));

  const evidenceOptions = [
    ...Array.from(purchasedUpgrades).sort(),
    ...purchasedTech.map((t) => t.name).sort(),
  ];

  const activeQuestion = questions[currentQuestionIndex];

  const handleSubmit = () => {
    if (!activeQuestion || !selectedEvidence) return;

    let passed = false;
    if (selectedEvidence !== "ADMIT") {
      if (activeQuestion.requiredUpgradeNames.includes(selectedEvidence)) {
        passed = true;
      }
      const matchingTech = purchasedTech.find(
        (t) => t.name === selectedEvidence,
      );
      if (
        matchingTech &&
        activeQuestion.requiredTechIds.includes(matchingTech.id as any)
      ) {
        passed = true;
      }
    }

    if (passed) {
      setFeedback("success");
    } else {
      setFeedback("fail");
      setNonConformities((prev) => prev + 1);
    }

    setTimeout(() => {
      setFeedback(null);
      setSelectedEvidence("");
      if (currentQuestionIndex < 2) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        dispatch({
          type: "RESOLVE_AUDIT",
          payload: {
            nonConformities: passed ? nonConformities : nonConformities + 1,
          },
        });
      }
    }, 2500);
  };

  if (questions.length === 0 || !activeQuestion) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#f8fafc] border-[6px] border-[#000] rounded-none max-w-3xl w-full shadow-[12px_12px_0_0_#000] overflow-hidden flex flex-col"
      >
        <div className="bg-[#fde047] border-b-[6px] border-[#000] p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-rose-500 rounded-full text-white border-2 border-black shadow-[2px_2px_0_0_#000]">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-black tracking-wide uppercase font-[Bangers] text-shadow-[2px_2px_0_#fff]">
                AUDITOR BOSS FIGHT!
              </h2>
              <p className="text-black text-sm font-bold mt-1 uppercase border-2 border-black inline-block px-2 bg-[#fef08a]">
                ISO 27001 SURVEILLANCE AUDIT
              </p>
            </div>
          </div>
          <div className="text-right font-bold text-black">
            <div className="text-black text-sm border-2 border-black inline-block px-2 bg-[#fef08a]">QUESTION</div>
            <div className="text-4xl font-[Bangers]">
              {currentQuestionIndex + 1} / 3
            </div>
          </div>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {feedback ? (
              <motion.div
                key="feedback"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-8 rounded-none border-[4px] border-[#000] text-center shadow-[6px_6px_0_0_#000] ${
                  feedback === "success"
                    ? "bg-[#34d399] text-black"
                    : "bg-[#fb7185] text-black"
                }`}
              >
                {feedback === "success" ? (
                  <>
                    <CheckCircle2 className="w-20 h-20 mx-auto mb-4 text-white drop-shadow-[2px_2px_0_#000]" />
                    <h3 className="text-4xl font-[Bangers] text-black mb-2 uppercase">
                      BAM! Evidence Accepted!
                    </h3>
                    <p className="text-black font-bold text-lg bg-white inline-block px-4 py-1 border-2 border-black">
                      The auditor is satisfied with this control.
                    </p>
                  </>
                ) : (
                  <>
                    <XCircle className="w-20 h-20 mx-auto mb-4 text-white drop-shadow-[2px_2px_0_#000]" />
                    <h3 className="text-4xl font-[Bangers] text-black mb-2 uppercase">
                      POW! Major Non-Conformity!
                    </h3>
                    <p className="text-black font-bold text-lg bg-white inline-block px-4 py-1 border-2 border-black">
                      This evidence does not satisfy the control requirement.
                    </p>
                  </>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="question"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-[#f1f5f9] p-6 border-[4px] border-black mb-8 relative shadow-[6px_6px_0_0_#000]">
                  <div className="absolute -top-4 left-4 bg-[#fef08a] border-2 border-black px-2 py-1 text-xs font-[Bangers] text-black uppercase tracking-wider">
                    AUDITOR REQUEST
                  </div>
                  <p className="text-black text-2xl font-bold leading-relaxed font-sans mt-2">
                    "{activeQuestion.question}"
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="block text-xl font-[Bangers] tracking-wide text-black uppercase">
                    Select Evidence from your Tech Stack & Upgrades:
                  </label>
                  <select
                    value={selectedEvidence}
                    onChange={(e) => setSelectedEvidence(e.target.value)}
                    className="w-full bg-white border-[4px] border-black text-black font-bold font-sans rounded-none p-4 focus:ring-4 focus:ring-yellow-400 focus:border-black outline-none transition-all shadow-[6px_6px_0_0_#000]"
                  >
                    <option value="" disabled>
                      -- Select Artifact --
                    </option>
                    {evidenceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    <option
                      value="ADMIT"
                      className="text-rose-600 font-bold bg-rose-100"
                    >
                      ⚠️ Admit Non-Conformity
                    </option>
                  </select>

                  <button
                    disabled={!selectedEvidence}
                    onClick={handleSubmit}
                    className="w-full mt-6 bg-rose-500 hover:bg-rose-400 text-white font-[Bangers] text-2xl tracking-wide p-4 border-[4px] border-black shadow-[6px_6px_0_0_#000] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group uppercase"
                  >
                    Submit Evidence
                    <ChevronRight className="w-6 h-6 stroke-[3] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t-[4px] border-black flex justify-between items-center text-xl font-[Bangers] text-black uppercase tracking-wider">
            <div className="bg-white border-2 border-black px-3 py-1">
              NON-CONFORMITIES:{" "}
              <span
                className={
                  nonConformities > 0 ? "text-rose-600 font-bold" : "text-black"
                }
              >
                {nonConformities}
              </span>{" "}
              / 2 MAX
            </div>
            <div className="flex gap-2 items-center bg-[#fef08a] border-2 border-black px-3 py-1">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              STRICT SCRUTINY ACTIVE
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
