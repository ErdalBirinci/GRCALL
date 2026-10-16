import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, ShieldAlert, CheckCircle, XCircle } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { chapters } from '../data/curriculumData';

interface PracticeExamModuleProps {
  onBack: () => void;
  onAddXp: (amount: number) => void;
}

export const PracticeExamModule: React.FC<PracticeExamModuleProps> = ({ onBack, onAddXp }) => {
  const [examStarted, setExamStarted] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes
  const [examFinished, setExamFinished] = useState(false);
  
  const startExam = () => {
    soundFX.playClick();
    // Gather all questions from all chapters
    const allQuestions = chapters.flatMap(ch => ch.quiz);
    // Shuffle and pick 10
    const shuffled = allQuestions.sort(() => 0.5 - Math.random()).slice(0, 10);
    setQuestions(shuffled);
    setExamStarted(true);
    setExamFinished(false);
    setTimeLeft(10 * 60);
    setAnswers({});
    setCurrentIndex(0);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (examStarted && !examFinished && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (examStarted && !examFinished && timeLeft === 0) {
      finishExam();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [examStarted, examFinished, timeLeft]);

  const finishExam = () => {
    soundFX.playSuccess();
    setExamFinished(true);
    
    // Calculate score
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) correct++;
    });
    
    const score = Math.round((correct / questions.length) * 100);
    if (score >= 80) {
      onAddXp(100); // Big reward for passing practice exam
    }
  };

  const handleSelectOption = (optionIndex: number) => {
    soundFX.playClick();
    setAnswers({ ...answers, [currentIndex]: optionIndex });
  };

  const nextQuestion = () => {
    soundFX.playClick();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishExam();
    }
  };

  const prevQuestion = () => {
    soundFX.playClick();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) correct++;
    });
    return Math.round((correct / questions.length) * 100);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>
        {examStarted && !examFinished && (
          <div className={`flex items-center gap-2 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900 ${timeLeft < 60 ? 'bg-rose-400 animate-pulse' : 'bg-slate-100'}`}>
            <Clock className="w-5 h-5" />
            <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
          </div>
        )}
      </div>

      {!examStarted ? (
        <div className="bg-white border-4 border-slate-900 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0_0_#0f172a] text-center">
          <div className="w-20 h-20 bg-rose-200 border-4 border-slate-900 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-[4px_4px_0_0_#0f172a] transform rotate-3">
            <ShieldAlert className="w-10 h-10 text-rose-700" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Practice Exam Simulator</h2>
          <p className="text-slate-600 mb-8 max-w-lg mx-auto font-medium text-lg">
            Test your readiness with a randomized 10-question timed exam drawn from all chapters. You have 10 minutes. Pass with 80% or higher to earn 100 XP.
          </p>
          <button
            onClick={startExam}
            className="bg-rose-400 hover:bg-rose-500 text-slate-900 font-black text-xl px-12 py-4 rounded-2xl border-4 border-slate-900 shadow-[6px_6px_0_0_#0f172a] transition-transform active:translate-y-1"
          >
            Start Simulator
          </button>
        </div>
      ) : examFinished ? (
        <div className="bg-white border-4 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0_0_#0f172a] text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-6">Exam Results</h2>
          <div className="text-6xl font-black text-slate-900 mb-4">{calculateScore()}%</div>
          <p className="font-bold text-lg mb-8">
            {calculateScore() >= 80 ? <span className="text-emerald-600">Passed! Excellent work. +100 XP</span> : <span className="text-rose-600">Needs more study. Try again!</span>}
          </p>
          
          <div className="space-y-4 text-left max-w-2xl mx-auto mb-8">
            {questions.map((q, idx) => (
              <div key={idx} className={`p-4 rounded-xl border-2 ${answers[idx] === q.correctAnswer ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
                <div className="flex gap-2 font-bold mb-2 text-slate-800">
                  {answers[idx] === q.correctAnswer ? <CheckCircle className="text-emerald-600 w-5 h-5 flex-shrink-0" /> : <XCircle className="text-rose-600 w-5 h-5 flex-shrink-0" />}
                  <span>{q.question}</span>
                </div>
                <div className="text-sm font-medium text-slate-600 pl-7">
                  Correct Answer: {q.options[q.correctAnswer]}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={startExam}
            className="bg-sky-300 hover:bg-sky-400 text-slate-900 font-black px-8 py-3 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a]"
          >
            Try Another Exam
          </button>
        </div>
      ) : (
        <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#0f172a]">
          <div className="flex justify-between items-center mb-6 border-b-2 border-slate-200 pb-4">
            <span className="text-sm font-black uppercase text-slate-500">Question {currentIndex + 1} of 10</span>
            <span className="text-sm font-black uppercase text-slate-500">Progress: {Object.keys(answers).length}/10</span>
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-8 leading-relaxed">
            {questions[currentIndex]?.question}
          </h3>

          <div className="space-y-4 mb-8">
            {questions[currentIndex]?.options.map((opt: string, idx: number) => (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-xl border-3 transition-all font-bold ${
                  answers[currentIndex] === idx
                    ? 'bg-rose-200 border-slate-900 shadow-[4px_4px_0_0_#0f172a]'
                    : 'bg-white border-slate-200 hover:border-slate-400 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${answers[currentIndex] === idx ? 'border-slate-900 bg-slate-900' : 'border-slate-400'}`}>
                    {answers[currentIndex] === idx && <div className="w-2 h-2 rounded-full bg-rose-200" />}
                  </div>
                  <span>{opt}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between pt-4 border-t-2 border-slate-200">
            <button
              onClick={prevQuestion}
              disabled={currentIndex === 0}
              className={`px-6 py-3 rounded-xl font-black border-3 ${currentIndex === 0 ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed' : 'bg-white border-slate-900 text-slate-900 hover:bg-slate-50 shadow-[3px_3px_0_0_#0f172a]'}`}
            >
              Previous
            </button>
            
            <button
              onClick={nextQuestion}
              disabled={answers[currentIndex] === undefined && currentIndex !== questions.length - 1}
              className={`px-8 py-3 rounded-xl font-black border-3 border-slate-900 shadow-[3px_3px_0_0_#0f172a] ${answers[currentIndex] === undefined ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-rose-300 text-slate-900 hover:bg-rose-400'}`}
            >
              {currentIndex === questions.length - 1 ? 'Finish Exam' : 'Next'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
