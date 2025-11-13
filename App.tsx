import React, { useState } from 'react';
import { AppStep, DecodedEntry, JournalEntry } from './types';
import { LandingScreen } from './components/LandingScreen';
import { SelectionScreen } from './components/SelectionScreen';
import { DecodingScreen } from './components/DecodingScreen';
import { PracticeScreen } from './components/PracticeScreen';
import { JournalModal } from './components/JournalModal';
import { CompletionScreen } from './components/CompletionScreen';
import { useLocalStorage } from './hooks/useLocalStorage';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('landing');
  const [selectedEntry, setSelectedEntry] = useState<DecodedEntry | null>(null);
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const [journal, setJournal] = useLocalStorage<JournalEntry[]>('embodied-atlas-journal', []);
  const [lastThree, setLastThree] = useLocalStorage<DecodedEntry[]>('embodied-atlas-recent', []);

  const handleBegin = () => setStep('selection');

  const handleEntrySelected = (entry: DecodedEntry) => {
    setSelectedEntry(entry);
    setLastThree(prev => {
        const newHistory = [entry, ...prev.filter(e => e.title !== entry.title)];
        return newHistory.slice(0, 3);
    });
    setStep('decoding');
  };

  const handleStartPractice = () => setStep('practice');
  const handlePracticeComplete = () => setStep('completion');
  
  const handleOpenJournal = () => setIsJournalOpen(true);
  const handleCloseJournal = () => setIsJournalOpen(false);

  const handleSaveJournal = (entry: JournalEntry) => {
    setJournal(prev => [entry, ...prev]);
    // Optionally move to completion after saving
    setStep('completion');
  };
  
  const handleGoHome = () => {
    setSelectedEntry(null);
    setStep('landing');
  }
  
  const handleExploreAnother = () => {
    setSelectedEntry(null);
    setStep('selection');
  }

  const handleBack = () => {
    switch (step) {
      case 'selection':
        setStep('landing');
        break;
      case 'decoding':
        setSelectedEntry(null);
        setStep('selection');
        break;
      case 'practice':
        setStep('decoding');
        break;
      case 'completion':
        setStep('practice');
        break;
      default:
        setStep('landing');
        break;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'landing':
        return <LandingScreen onBegin={handleBegin} />;
      case 'selection':
        return <SelectionScreen onEntrySelected={handleEntrySelected} onBack={handleBack} />;
      case 'decoding':
        if (selectedEntry) {
          return <DecodingScreen entry={selectedEntry} onStartPractice={handleStartPractice} onSaveNote={handleOpenJournal} onBack={handleBack} />;
        }
        return <SelectionScreen onEntrySelected={handleEntrySelected} onBack={handleBack} />;
      case 'practice':
        if (selectedEntry) {
          return <PracticeScreen title={selectedEntry.title} onComplete={handlePracticeComplete} onJournal={handleOpenJournal} onBack={handleBack} />;
        }
        return <SelectionScreen onEntrySelected={handleEntrySelected} onBack={handleBack} />;
      case 'completion':
        return <CompletionScreen onGoHome={handleGoHome} onExploreAnother={handleExploreAnother} affirmation={"Love moves through me freely."} onBack={handleBack} />;
      default:
        return <LandingScreen onBegin={handleBegin} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text">
        {renderStep()}
        <JournalModal 
            isOpen={isJournalOpen}
            onClose={handleCloseJournal}
            onSave={handleSaveJournal}
            decodedEntry={selectedEntry}
        />
        {step === 'landing' && lastThree.length > 0 && (
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4">
                 <h4 className="text-center text-sm text-brand-text-light mb-2">Recently Explored</h4>
                <div className="flex justify-center gap-2">
                    {lastThree.map(entry => (
                        <button key={entry.title} onClick={() => handleEntrySelected(entry)} className="px-3 py-1 text-xs rounded-full bg-white shadow-sm hover:bg-brand-highlight transition-all">
                           {entry.title}
                        </button>
                    ))}
                </div>
            </div>
        )}
    </div>
  );
};

export default App;