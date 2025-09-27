
import React, { useState } from 'react';
import type { StudyModule } from '../types';

interface FlashcardsViewProps {
    moduleName: string;
    moduleData: StudyModule;
    onBack: () => void;
}

const FlashcardsView: React.FC<FlashcardsViewProps> = ({ moduleName, moduleData, onBack }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const flashcards = moduleData.flashcards;

    const handleNext = () => {
        if (currentIndex < flashcards.length - 1) {
            setIsFlipped(false);
            // Use setTimeout to allow the card to flip back before changing content
            setTimeout(() => setCurrentIndex(currentIndex + 1), 250);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setIsFlipped(false);
            setTimeout(() => setCurrentIndex(currentIndex - 1), 250);
        }
    };
    
    if (!flashcards || flashcards.length === 0) {
        return (
             <div>
                <p>No flashcards available for this module.</p>
                <button onClick={onBack} className="text-sm font-medium text-blue-600 hover:underline mt-4">Back to Modules</button>
            </div>
        );
    }

    const currentCard = flashcards[currentIndex];

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-slate-900">{moduleName} Flashcards</h2>
                <button onClick={onBack} className="text-sm font-medium text-blue-600 hover:underline">Back to Modules</button>
            </div>
            
            <div className="perspective-[1000px] bg-transparent h-80 w-full mb-4 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                <div className={`relative w-full h-full transform-style-preserve-3d transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
                    <div className="absolute w-full h-full bg-white rounded-xl shadow-lg flex flex-col items-center justify-center p-6 text-center backface-hidden">
                        <p className="text-sm text-slate-500 mb-2">{currentCard.topic}</p>
                        <h3 className="text-2xl md:text-3xl font-semibold">{currentCard.term}</h3>
                    </div>
                    <div className="absolute w-full h-full bg-slate-800 text-white rounded-xl shadow-lg flex items-center justify-center p-6 text-center backface-hidden rotate-y-180">
                        <p className="text-lg">{currentCard.definition}</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <button onClick={handlePrev} disabled={currentIndex === 0} className="bg-white p-3 rounded-full shadow-md hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <p className="font-medium text-slate-600">{currentIndex + 1} / {flashcards.length}</p>
                <button onClick={handleNext} disabled={currentIndex === flashcards.length - 1} className="bg-white p-3 rounded-full shadow-md hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
        </div>
    );
};

export default FlashcardsView;
