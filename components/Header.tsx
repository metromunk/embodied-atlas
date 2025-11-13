import React from 'react';
import { BookOpenIcon, LogoIcon } from './icons';

interface HeaderProps {
    onGoHome: () => void;
    onOpenJournal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onGoHome, onOpenJournal }) => {
    return (
        <header className="absolute top-0 left-0 right-0 z-20 p-4 flex justify-between items-center bg-brand-bg/70 backdrop-blur-sm border-b border-brand-highlight/20">
            <button onClick={onGoHome} className="transition-opacity hover:opacity-80 text-brand-primary">
                <LogoIcon className="w-10 h-10" />
                <span className="sr-only">Go Home</span>
            </button>
            <button onClick={onOpenJournal} className="p-2 text-brand-primary hover:text-brand-text transition-colors">
                <BookOpenIcon className="w-7 h-7" />
                <span className="sr-only">Open Journal</span>
            </button>
        </header>
    );
};