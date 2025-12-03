import React, { useState, useEffect } from 'react';
import { Lead, AppStep, TestResult, Question } from './types';
import { QUESTIONS, PROFILES, PHRASES } from './constants';
import { LandingPage } from './components/LandingPage';
import { Assessment } from './components/Assessment';
import { ResultQualified } from './components/ResultQualified';
import { ResultDisqualified } from './components/ResultDisqualified';
import { saveLeadData, saveTestResult } from './services/storageService';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('landing');
  const [lead, setLead] = useState<Lead | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const handleLeadSubmit = (leadData: Lead) => {
    setLead(leadData);
    saveLeadData(leadData);
    setStep('assessment');
  };

  const calculateScore = (answers: Record<number, number>) => {
    let totalScore = 0;
    
    QUESTIONS.forEach((q: Question) => {
      const answerVal = answers[q.id] || 3; // Default to neutral if missing (shouldn't happen)
      if (q.inverted) {
        // 1=5, 2=4, 3=3, 4=2, 5=1 -> Formula: 6 - val
        totalScore += (6 - answerVal);
      } else {
        totalScore += answerVal;
      }
    });

    return totalScore;
  };

  const determineProfile = (score: number) => {
    if (score >= PROFILES.BALANCED.min) return PROFILES.BALANCED;
    if (score >= PROFILES.SENSITIVE.min) return PROFILES.SENSITIVE;
    if (score >= PROFILES.IMPULSIVE.min) return PROFILES.IMPULSIVE;
    return PROFILES.ANXIOUS;
  };

  const checkQualification = (leadData: Lead) => {
    // RULE 1: Income > 5k
    // Income options: '0 a 3', '3 a 5', '5 a 10', '10 a 20', '> 20'
    // Disqualified incomes: '0 a R$ 3 mil' and 'R$ 3 mil a R$ 5 mil'
    const lowIncome = leadData.income.includes('0 a') || leadData.income.includes('3 mil a R$ 5');
    if (lowIncome) return false;

    // RULE 2: Phrase
    if (leadData.phrase === PHRASES[0]) { // "Estou sobrevivendo..."
      return false;
    }

    // RULE 3: Occupation
    if (leadData.occupation === 'Desempregado') {
      return false;
    }

    // Otherwise Qualified
    return true;
  };

  const handleAssessmentComplete = (answers: Record<number, number>) => {
    if (!lead) return; // Should not happen

    setStep('processing');

    // Simulate processing delay for UX
    setTimeout(() => {
      const score = calculateScore(answers);
      const profile = determineProfile(score);
      const isQualified = checkQualification(lead);

      const testResult: TestResult = {
        score,
        profileName: profile.name,
        profileDescription: profile.description,
        isQualified,
        date: new Date().toISOString()
      };

      setResult(testResult);
      saveTestResult(lead, testResult);
      setStep('result');
    }, 1500);
  };

  return (
    <div className="antialiased text-panther-slate font-sans">
      {step === 'landing' && (
        <LandingPage onSubmit={handleLeadSubmit} />
      )}

      {step === 'assessment' && lead && (
        <Assessment userName={lead.name} onComplete={handleAssessmentComplete} />
      )}

      {step === 'processing' && (
        <div className="min-h-screen bg-panther-blue flex flex-col items-center justify-center text-white">
          <div className="w-16 h-16 border-4 border-panther-light border-t-transparent rounded-full animate-spin mb-6"></div>
          <h2 className="text-2xl font-serif">Analisando seu perfil...</h2>
          <p className="text-blue-200 mt-2">Cruzando dados comportamentais e financeiros.</p>
        </div>
      )}

      {step === 'result' && result && lead && (
        result.isQualified 
          ? <ResultQualified result={result} lead={lead} />
          : <ResultDisqualified result={result} />
      )}
    </div>
  );
};

export default App;