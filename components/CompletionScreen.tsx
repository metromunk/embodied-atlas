import React from 'react';
import { CheckIcon, ChevronLeftIcon } from './icons';

interface CompletionScreenProps {
  onGoHome: () => void;
  onExploreAnother: () => void;
  affirmation: string;
  onBack: () => void;
}

export const CompletionScreen: React.FC<CompletionScreenProps> = ({ onGoHome, onExploreAnother, affirmation, onBack }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center animate-fade-in relative">
      <button onClick={onBack} className="absolute top-4 left-4 p-2 text-brand-text-light hover:text-brand-primary transition-colors">
        <ChevronLeftIcon className="w-8 h-8" />
        <span className="sr-only">Back</span>
      </button>
      <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
        <CheckIcon className="w-10 h-10 text-green-700" />
      </div>
      <h2 className="text-3xl font-serif text-brand-text mb-4">You've listened to your body.</h2>
      
      <div className="bg-brand-highlight/30 p-6 rounded-lg text-center mb-8 max-w-md">
        <p className="font-serif italic text-xl text-brand-text leading-relaxed">
          "{affirmation}"
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onGoHome}
          className="px-8 py-4 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:bg-brand-text transition-all duration-300 transform hover:scale-105"
        >
          Back Home
        </button>
        <button
          onClick={onExploreAnother}
          className="px-8 py-4 text-brand-primary font-bold transition-colors hover:text-brand-text"
        >
          Explore another area
        </button>
      </div>
    </div>
  );
};