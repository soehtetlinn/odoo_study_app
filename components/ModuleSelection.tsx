
import React from 'react';
import type { Mode, StudyData } from '../types';

interface ModuleSelectionProps {
    mode: Mode;
    onModuleSelect: (moduleName: string) => void;
    onBack: () => void;
    studyData: StudyData;
}

const ModuleSelection: React.FC<ModuleSelectionProps> = ({ mode, onModuleSelect, onBack, studyData }) => {
    const titleText = mode === 'flashcards' ? 'Review Flashcards' : 'Take a Practice Quiz';
    const modules = ['All Modules', ...Object.keys(studyData)];

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-slate-900">{titleText}</h2>
                <button onClick={onBack} className="text-sm font-medium text-blue-600 hover:underline">Back to Menu</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-2 module-grid">
                {modules.map(moduleName => (
                    <button
                        key={moduleName}
                        onClick={() => onModuleSelect(moduleName)}
                        className="w-full text-left p-4 bg-white rounded-lg shadow-md hover:shadow-lg hover:bg-blue-50 transition-all duration-200"
                    >
                        {moduleName}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ModuleSelection;
