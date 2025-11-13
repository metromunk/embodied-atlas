import React from 'react';
import { SparklesIcon } from './icons';

interface LandingScreenProps {
  onBegin: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onBegin }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center animate-fade-in">
      <div className="relative mb-8">
        <SparklesIcon className="w-12 h-12 text-brand-primary opacity-50" />
      </div>
      <h1 className="text-4xl md:text-5xl font-serif font-medium text-brand-text mb-2">
        Embodied Atlas
      </h1>
      <p className="text-lg text-brand-text-light mb-8 font-serif italic">
        A map for what the body remembers.
      </p>
      <div className="max-w-md mx-auto mb-10">
        <p className="text-brand-text text-lg">
          Take a breath. Choose where it hurts, tightens, or closes. We'll listen to what it's trying to say.
        </p>
      </div>
      <button
        onClick={onBegin}
        className="px-8 py-4 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:bg-brand-text transition-all duration-300 transform hover:scale-105"
      >
        Begin
      </button>
      <footer className="absolute bottom-4 text-xs text-brand-text-light">
        For emotional reflection — not medical use.
      </footer>
    </div>
  );
};