import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon } from './icons';

interface PracticeScreenProps {
  title: string;
  onComplete: () => void;
  onJournal: () => void;
  onBack: () => void;
}

const practiceSteps = [
  { phase: 'Intention', cue: "Place a hand over your sensation and whisper, 'I am allowed to feel this.'" },
  { phase: 'Breath', cue: "Inhale slowly through the nose... and exhale with a gentle sigh through the mouth." },
  { phase: 'Release', cue: "Let the shoulders drop. Feel the tension loosen just a little. Sigh again." },
  { phase: 'Integration', cue: "Stay still for one more breath. Notice any warmth, any space, any softening." },
];

export const PracticeScreen: React.FC<PracticeScreenProps> = ({ title, onComplete, onJournal, onBack }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 800);
    return () => clearTimeout(timer);
  }, [stepIndex]);

  const nextStep = () => {
    if (stepIndex < practiceSteps.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      onComplete();
    }
  };
  
  const currentStep = practiceSteps[stepIndex];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center animate-fade-in relative">
      <button onClick={onBack} className="absolute top-4 left-4 p-2 text-brand-text-light hover:text-brand-primary transition-colors">
        <ChevronLeftIcon className="w-8 h-8" />
        <span className="sr-only">Back</span>
      </button>
      <div className="max-w-md w-full">
        <h2 className="text-3xl font-serif text-brand-text mb-4">Softening the {title}</h2>
        <div className={`p-8 bg-white/50 rounded-lg shadow-sm transition-opacity duration-500 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          <p className="text-brand-text-light mb-2 font-semibold uppercase tracking-wider text-sm">{currentStep.phase}</p>
          <p className="font-serif text-2xl text-brand-text leading-relaxed">
            {currentStep.cue}
          </p>
        </div>
        <div className="mt-8">
            <button
                onClick={nextStep}
                className="w-full px-8 py-4 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:bg-brand-text transition-all duration-300 transform hover:scale-105"
            >
                {stepIndex < practiceSteps.length - 1 ? "Next" : "Finish"}
            </button>
            <button
                onClick={onJournal}
                className="mt-4 text-brand-primary hover:text-brand-text transition-colors"
            >
                Journal this moment
            </button>
        </div>
      </div>
    </div>
  );
};