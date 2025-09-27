
import React from 'react';
import type { Mode } from '../types';

interface MainMenuProps {
    onModeSelect: (mode: Exclude<Mode, ''>) => void;
    onImportClick: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onModeSelect, onImportClick }) => (
    <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Odoo 18 Study Hub</h1>
        <p className="text-slate-600 mb-8">Prepare for the Functional Consultant Certification</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button onClick={() => onModeSelect('flashcards')} className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-50 transition-all duration-200">
                Review Flashcards
            </button>
            <button onClick={() => onModeSelect('quiz')} className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-200">
                Take a Practice Quiz
            </button>
        </div>
        <div className="mt-10 p-4 border border-dashed rounded-lg text-left text-sm text-slate-500">
            <h3 className="font-semibold text-slate-700 mb-2">Want to add your own questions?</h3>
            <p className="mb-2">Click the button below to upload a <code className="bg-slate-200 text-xs p-1 rounded">.json</code> file. Your file will be merged with the existing modules.</p>
            <p className="mb-3">Make sure your JSON follows the correct format. For example:</p>
            <pre className="bg-slate-200 p-2 rounded text-xs overflow-auto">
                {`{
  "My New Module": {
    "flashcards": [{"term": "T", "definition": "D"}],
    "quiz": [{"question": "Q", "options": ["A", "B"], "answer": "A"}]
  }
}`}
            </pre>
            <button onClick={onImportClick} className="mt-3 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-green-700 transition-colors duration-200">
                Import Questions
            </button>
        </div>
    </div>
);

export default MainMenu;
