import React, { useState } from 'react';
import { QUESTIONS } from '../constants';
import { Button } from './ui/Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface AssessmentProps {
  onComplete: (answers: Record<number, number>) => void;
  userName: string;
}

export const Assessment: React.FC<AssessmentProps> = ({ onComplete, userName }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const question = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;

  const handleOptionSelect = (value: number) => {
    setSelectedOption(value);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswers = { ...answers, [question.id]: selectedOption };
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  return (
    <div className="min-h-screen bg-panther-bg flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header / Progress */}
        <div className="bg-panther-blue p-6 text-white">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-panther-light text-sm font-semibold uppercase tracking-wider">Avaliação Panther</p>
              <h2 className="text-2xl font-serif">Olá, {userName.split(' ')[0]}</h2>
            </div>
            <span className="text-2xl font-bold text-white opacity-80">{currentQuestionIndex + 1}/{QUESTIONS.length}</span>
          </div>
          <div className="w-full bg-blue-900/40 h-2 rounded-full">
            <div 
              className="bg-panther-light h-2 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(122,139,209,0.5)]" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Area */}
        <div className="p-8 md:p-12">
          <h3 className="text-xl md:text-2xl font-medium text-center text-gray-800 mb-10 leading-relaxed">
            "{question.text}"
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4 mb-10">
            {[1, 2, 3, 4, 5].map((val) => {
              const labels = ["Discordo Totalmente", "Discordo", "Neutro", "Concordo", "Concordo Totalmente"];
              return (
                <button
                  key={val}
                  onClick={() => handleOptionSelect(val)}
                  className={`
                    group flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200
                    ${selectedOption === val 
                      ? 'border-panther-blue bg-blue-50 shadow-md transform scale-105' 
                      : 'border-gray-100 hover:border-panther-light hover:bg-gray-50'}
                  `}
                >
                  <span className={`text-2xl font-bold mb-2 ${selectedOption === val ? 'text-panther-blue' : 'text-gray-300 group-hover:text-panther-blue'}`}>
                    {val}
                  </span>
                  <span className={`text-xs text-center font-medium ${selectedOption === val ? 'text-panther-blue' : 'text-gray-400'}`}>
                    {labels[val-1]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <Button 
              onClick={handleNext} 
              disabled={selectedOption === null}
              className={`flex items-center space-x-2 ${selectedOption === null ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span>{currentQuestionIndex === QUESTIONS.length - 1 ? "Finalizar Teste" : "Próxima Pergunta"}</span>
              {currentQuestionIndex === QUESTIONS.length - 1 ? <CheckCircle2 size={20}/> : <ArrowRight size={20} />}
            </Button>
          </div>
        </div>
      </div>
      
      <p className="mt-8 text-gray-400 text-sm">Responda com sinceridade. Não existem respostas certas ou erradas.</p>
    </div>
  );
};