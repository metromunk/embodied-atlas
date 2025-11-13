import React from 'react';
import { DecodedEntry } from '../types';
import { ChevronLeftIcon } from './icons';

interface DecodingScreenProps {
  entry: DecodedEntry;
  onStartPractice: () => void;
  onSaveNote: () => void;
  onBack: () => void;
}

const chakraColorClasses: Record<string, { bg: string, text: string }> = {
    red: { bg: 'bg-red-500/10', text: 'text-red-800' },
    orange: { bg: 'bg-orange-500/10', text: 'text-orange-800' },
    yellow: { bg: 'bg-yellow-500/10', text: 'text-yellow-800' },
    green: { bg: 'bg-green-500/10', text: 'text-green-800' },
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-800' },
    indigo: { bg: 'bg-indigo-500/10', text: 'text-indigo-800' },
    violet: { bg: 'bg-violet-500/10', text: 'text-violet-800' },
    gray: { bg: 'bg-gray-500/10', text: 'text-gray-800' },
};

export const DecodingScreen: React.FC<DecodingScreenProps> = ({ entry, onStartPractice, onSaveNote, onBack }) => {
    const colorClass = chakraColorClasses[entry.chakra.color] || chakraColorClasses['gray'];
  
  return (
    <div className={`min-h-screen w-full animate-fade-in ${colorClass.bg} transition-colors duration-500 relative`}>
       <button onClick={onBack} className="absolute top-4 left-4 p-2 text-brand-text-light hover:text-brand-primary transition-colors z-10">
            <ChevronLeftIcon className="w-8 h-8" />
            <span className="sr-only">Back</span>
        </button>
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-3xl">
        <header className="text-center mb-10">
          <p className={`${colorClass.text} font-semibold mb-2`}>{entry.chakra.name} Chakra</p>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-text">{entry.title}</h1>
          <p className="text-lg text-brand-text-light mt-2">{entry.archetype}</p>
        </header>

        <div className="bg-white/50 backdrop-blur-lg p-6 rounded-lg shadow-sm mb-8">
            <h3 className="font-bold text-brand-primary mb-2">Emotional Theme</h3>
            <p className="text-brand-text">{entry.emotionalTheme}</p>
        </div>
        
        <div className="bg-white/50 backdrop-blur-lg p-6 rounded-lg shadow-sm mb-8">
            <h3 className="font-bold text-brand-primary mb-2">Possible Beliefs</h3>
            <ul className="list-disc list-inside text-brand-text space-y-1">
                {entry.possibleBeliefs.map((belief, i) => <li key={i}>{belief}</li>)}
            </ul>
        </div>
        
        <div className="bg-brand-highlight/30 p-8 rounded-lg text-center mb-10">
            <p className="font-serif italic text-xl md:text-2xl text-brand-text leading-relaxed">
              "{entry.reflectionPrompt}"
            </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
                onClick={onStartPractice}
                className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:bg-brand-text transition-all duration-300 transform hover:scale-105"
            >
                Start Micro-Practice
            </button>
            <button
                onClick={onSaveNote}
                className="w-full sm:w-auto px-8 py-4 bg-white border border-brand-highlight text-brand-primary font-bold rounded-full shadow-sm hover:bg-brand-highlight/50 transition-all duration-300"
            >
                Save a Note
            </button>
        </div>
      </div>
    </div>
  );
};