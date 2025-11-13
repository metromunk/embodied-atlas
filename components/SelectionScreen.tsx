import React, { useState } from 'react';
import { getKeywordFromUserInput } from '../services/geminiService';
import { getEntryByKeyword } from '../services/knowledgeService';
import { DecodedEntry } from '../types';
import { ArrowRightIcon, ChevronLeftIcon } from './icons';
import { HumanBodyIcon } from './HumanBodyIcon';

interface SelectionScreenProps {
  onEntrySelected: (entry: DecodedEntry) => void;
  onBack: () => void;
}

const bodyParts = [
  { name: 'Head', keyword: 'head', className: 'top-[10%] left-1/2' },
  { name: 'Throat', keyword: 'throat', className: 'top-[23%] left-1/2' },
  { name: 'Shoulder', keyword: 'shoulders', className: 'top-[28%] left-[35%]' },
  { name: 'Shoulder', keyword: 'shoulders', className: 'top-[28%] left-[65%]' },
  { name: 'Chest', keyword: 'chest', className: 'top-[35%] left-1/2' },
  { name: 'Arm', keyword: 'arms', className: 'top-[45%] left-[25%]' },
  { name: 'Arm', keyword: 'arms', className: 'top-[45%] left-[75%]' },
  { name: 'Stomach', keyword: 'stomach', className: 'top-[50%] left-1/2' },
  { name: 'Hand', keyword: 'hands', className: 'top-[65%] left-[18%]' },
  { name: 'Hand', keyword: 'hands', className: 'top-[65%] left-[82%]' },
  { name: 'Hips', keyword: 'hips', className: 'top-[62%] left-1/2' },
  { name: 'Knees', keyword: 'knees', className: 'top-[78%] left-[42%]' },
  { name: 'Knees', keyword: 'knees', className: 'top-[78%] left-[58%]' },
  { name: 'Feet', keyword: 'feet', className: 'top-[95%] left-[38%]' },
  { name: 'Feet', keyword: 'feet', className: 'top-[95%] left-[62%]' },
];

export const SelectionScreen: React.FC<SelectionScreenProps> = ({ onEntrySelected, onBack }) => {
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTextSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setIsLoading(true);
    setError('');
    const keyword = await getKeywordFromUserInput(userInput);
    if (keyword) {
      const entry = getEntryByKeyword(keyword);
      if (entry) {
        onEntrySelected(entry);
      } else {
        setError(`Could not find an entry for "${keyword}". Please try another description.`);
      }
    } else {
      setError("I'm sorry, I couldn't understand that. Please try describing the sensation again.");
    }
    setIsLoading(false);
  };
  
  const handlePartClick = (keyword: string) => {
    const entry = getEntryByKeyword(keyword);
    if (entry) {
      onEntrySelected(entry);
    }
  };


  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 animate-fade-in relative">
       <button onClick={onBack} className="absolute top-4 left-4 p-2 text-brand-text-light hover:text-brand-primary transition-colors">
        <ChevronLeftIcon className="w-8 h-8" />
        <span className="sr-only">Back</span>
      </button>

      <h2 className="text-2xl md:text-3xl font-serif text-brand-text mb-6 text-center">
        Where does your body speak to you?
      </h2>
      
      <div className="w-full max-w-[280px] mx-auto mb-8 relative">
        <HumanBodyIcon className="w-full h-auto text-brand-text-light opacity-75" />
        <div className="absolute inset-0">
          {bodyParts.map((part, index) => (
            <div key={`${part.name}-${index}`} className={`absolute transform -translate-x-1/2 -translate-y-1/2 group ${part.className}`}>
              <button
                onClick={() => handlePartClick(part.keyword)}
                className="w-4 h-4 bg-white/60 rounded-full shadow-md backdrop-blur-sm animate-pulse-slow ring-2 ring-brand-primary/20 group-hover:scale-150 transition-transform duration-300"
                aria-label={part.name}
              />
              <span className="pointer-events-none absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 text-xs bg-brand-primary text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {part.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <p className="text-brand-text-light mb-4">or</p>
      
      <form onSubmit={handleTextSubmit} className="w-full max-w-md">
        <div className="relative">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={isLoading}
            placeholder="describe what you feel... e.g., 'heaviness in chest'"
            className="w-full px-6 py-4 pr-16 border border-brand-highlight rounded-full bg-white/70 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all placeholder:text-brand-text-light"
          />
          <button type="submit" disabled={isLoading} className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-brand-primary rounded-full text-white hover:bg-brand-text disabled:bg-gray-400 transition-all">
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <ArrowRightIcon className="w-6 h-6" />
            )}
          </button>
        </div>
        {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
      </form>
    </div>
  );
};