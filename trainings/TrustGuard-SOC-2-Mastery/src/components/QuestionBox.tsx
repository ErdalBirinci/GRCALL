import { cn } from "../lib/utils";
import { Choice } from "../data/scenarios";
import { Lightbulb } from "lucide-react";

interface QuestionBoxProps {
  question: string;
  choices: Choice[];
  onSelect: (choice: Choice) => void;
  selectedChoiceId: string | null;
  showFeedback: boolean;
  hint: string;
  isHintRevealed: boolean;
  onHint: () => void;
}

export function QuestionBox({ question, choices, onSelect, selectedChoiceId, showFeedback, hint, isHintRevealed, onHint }: QuestionBoxProps) {
  return (
    <div className="border-r-4 border-l-4 border-y-4 border-black p-6 bg-white flex flex-col justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mt-8 relative">
       <div className="absolute -top-4 right-4 bg-black text-white px-4 py-1 font-black text-sm uppercase transform rotate-2">
          Knowledge Duel
       </div>
      <h3 className="text-2xl font-black uppercase italic mb-6 underline decoration-4 decoration-[#6DFF8A] leading-tight">{question}</h3>
      <div className="grid grid-cols-1 gap-3">
        {choices.map((choice) => {
          const isSelected = selectedChoiceId === choice.id;
          let buttonClass = "bg-white hover:bg-black hover:text-white";
          
          if (showFeedback) {
            if (choice.isCorrect) {
              buttonClass = "bg-[#6DFF8A] text-black";
            } else if (isSelected && !choice.isCorrect) {
              buttonClass = "bg-[#FF7BB0] text-black";
            } else {
              buttonClass = "bg-gray-100 text-gray-500";
            }
          }

          return (
            <button
              key={choice.id}
              disabled={showFeedback}
              onClick={() => onSelect(choice)}
              className={cn(
                "border-4 border-black p-3 text-left font-bold text-lg transition-colors flex justify-between items-center gap-4",
                !showFeedback && "hover:bg-black hover:text-white",
                buttonClass
              )}
            >
              <span>{choice.text}</span>
              <span className="font-black text-xl px-2 py-1 bg-black text-white">
                {choice.id.toUpperCase()}
              </span>
            </button>
          );
        })}
      </div>
      
      {!showFeedback && (
        <div className="mt-6 flex flex-col items-center">
          {!isHintRevealed ? (
            <button 
              onClick={onHint}
              className="flex items-center gap-2 bg-[#FFD600] border-4 border-black px-4 py-2 font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <Lightbulb size={20} />
              Consult Mentor (-1 Pt Penalty)
            </button>
          ) : (
            <div className="bg-[#FFFDE7] border-4 border-black p-4 rotate-1 w-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="font-black uppercase mb-1 text-red-600 flex items-center gap-2">
                <Lightbulb size={18} /> Mentor's Clue
              </h4>
              <p className="text-sm font-bold italic">{hint}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
