import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function QuizSection({ quiz }) {
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  if (!quiz || quiz.length === 0) return null;

  const handleSelectOption = (qIdx, optionIdx) => {
    if (userAnswers[qIdx] !== undefined) return; // Answered already

    const isCorrect = optionIdx === quiz[qIdx].correctAnswer;
    const newAnswers = { ...userAnswers, [qIdx]: optionIdx };
    setUserAnswers(newAnswers);

    if (isCorrect) {
      setScore(prev => prev + 1);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }

    if (Object.keys(newAnswers).length === quiz.length) {
      setCompleted(true);
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-16 px-4">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-rose-500/10 border border-rose-500/20 text-rose-300">
          <HelpCircle className="w-3.5 h-3.5 text-rose-400" /> Teste de Sintonia
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 font-serif">
          Quiz do Casal
        </h2>
        <p className="text-slate-400 text-sm mt-2">
          Será que você acerta todas as perguntas sobre a nossa história?
        </p>
      </div>

      <div className="space-y-6">
        {quiz.map((q, qIdx) => {
          const answered = userAnswers[qIdx] !== undefined;
          const selected = userAnswers[qIdx];

          return (
            <div
              key={qIdx}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md shadow-xl"
            >
              <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-start gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {qIdx + 1}
                </span>
                {q.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, optIdx) => {
                  let btnStyle = 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-rose-500/40';
                  if (answered) {
                    if (optIdx === q.correctAnswer) {
                      btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-300 font-bold';
                    } else if (optIdx === selected) {
                      btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-300';
                    } else {
                      btnStyle = 'bg-slate-950/40 border-slate-900 text-slate-600 opacity-50';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={answered}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`p-3.5 rounded-xl border text-left text-sm transition-all duration-200 flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {answered && optIdx === q.correctAnswer && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                      )}
                      {answered && optIdx === selected && optIdx !== q.correctAnswer && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {completed && (
          <div className="p-6 rounded-2xl bg-gradient-to-r from-rose-900/40 via-purple-900/40 to-rose-900/40 border border-rose-500/30 text-center animate-fade-in">
            <Trophy className="w-10 h-10 text-amber-400 mx-auto mb-2 animate-bounce" />
            <h4 className="text-xl font-bold text-white">Resultado Final</h4>
            <p className="text-rose-200 mt-1">
              Você acertou <span className="font-extrabold text-amber-300">{score}</span> de {quiz.length} perguntas! ❤️
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
