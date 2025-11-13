
import React, { useState } from 'react';
import { JournalEntry, DecodedEntry } from '../types';

interface JournalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: JournalEntry) => void;
  decodedEntry: DecodedEntry | null;
}

export const JournalModal: React.FC<JournalModalProps> = ({ isOpen, onClose, onSave, decodedEntry }) => {
  const [text, setText] = useState('');

  if (!isOpen || !decodedEntry) return null;

  const handleSave = () => {
    if (!text.trim()) return;
    const newEntry: JournalEntry = {
      id: new Date().toISOString(),
      timestamp: new Date().toISOString(),
      bodyPart: decodedEntry.title,
      emotion: decodedEntry.emotionalTheme,
      reflectionText: text,
    };
    onSave(newEntry);
    setText('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-brand-bg rounded-lg shadow-2xl p-6 w-full max-w-lg relative">
        <h3 className="text-2xl font-serif text-brand-text mb-4">What came up?</h3>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Reflect on this moment..."
          className="w-full h-40 p-4 border border-brand-highlight rounded-md bg-white/80 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all placeholder:text-brand-text-light"
        />
        <div className="mt-2 text-xs text-brand-text-light space-x-2">
            <span>Tag: {decodedEntry.title}</span>
            <span>|</span>
            <span>Emotion: {decodedEntry.chakra.name}</span>
        </div>
        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-brand-highlight text-brand-primary font-bold rounded-full hover:bg-brand-highlight/50 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:bg-brand-text transition-all"
          >
            Save Entry
          </button>
        </div>
      </div>
    </div>
  );
};
