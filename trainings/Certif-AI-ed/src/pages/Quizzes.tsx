import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { CheckCircle2, XCircle } from 'lucide-react';

const quizData = [
  {
    question: 'What is the goal of ISO 42001 AIMS?',
    options: ['To only improve the performance of AI models', 'To ensure the AI system is managed in an ethical, secure, and transparent manner', 'To automatically delete all data types'],
    correct: 1
  },
  {
    question: 'Which of the following should be considered in AI risk assessment?',
    options: ['The speed of the model', 'Only software costs', 'Ethical impacts, bias, and vulnerabilities'],
    correct: 2
  }
];

export const Quizzes = () => {
  const [selected, setSelected] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (qIdx: number, oIdx: number) => {
    const newSelected = [...selected];
    newSelected[qIdx] = oIdx;
    setSelected(newSelected);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-vp-dark">ISO 42001 Mini Quizzes</h2>
      {quizData.map((quiz, qIdx) => (
        <Card key={qIdx}>
          <CardContent className="p-6">
            <h4 className="font-semibold text-vp-dark mb-4">{quiz.question}</h4>
            <div className="space-y-2">
              {quiz.options.map((opt, oIdx) => (
                <button
                  key={oIdx}
                  onClick={() => handleSelect(qIdx, oIdx)}
                  className={`w-full text-left p-3 rounded-xl border ${selected[qIdx] === oIdx ? 'bg-vp-teal/10 border-blue-200' : 'border-vp-dark/10'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
      <button 
        onClick={() => setShowResult(true)}
        className="px-6 py-2 bg-vp-teal text-vp-dark text-white rounded-xl hover:bg-vp-teal/80 text-vp-dark"
      >
        See Results
      </button>
      {showResult && (
        <div className="p-4 bg-vp-bg/80 rounded-xl">
          <p>Result: {selected.filter((s, i) => s === quizData[i].correct).length} / {quizData.length} correct.</p>
        </div>
      )}
    </div>
  );
};
