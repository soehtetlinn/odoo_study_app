
import React, { useState, useMemo, useRef } from 'react';
import { defaultStudyData } from './data/defaultData';
import type { View, Mode, Message, StudyData, Flashcard, QuizQuestion, StudyModule } from './types';
import MainMenu from './components/MainMenu';
import ModuleSelection from './components/ModuleSelection';
import FlashcardsView from './components/FlashcardsView';
import QuizView from './components/QuizView';

export default function App() {
    const [view, setView] = useState<View>('main-menu');
    const [mode, setMode] = useState<Mode>('');
    const [selectedModule, setSelectedModule] = useState<string>('');
    const [studyData, setStudyData] = useState<StudyData>(defaultStudyData);
    const [message, setMessage] = useState<Message>({ text: '', type: '' });
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleModeSelect = (selectedMode: Exclude<Mode, ''>) => {
        setMode(selectedMode);
        setView('module-selection');
    };

    const handleModuleSelect = (moduleName: string) => {
        setSelectedModule(moduleName);
        setView(mode as View);
    };

    const handleBackToMenu = () => {
        setView('main-menu');
        setMode('');
        setSelectedModule('');
    };

    const handleBackToModules = () => {
        setView('module-selection');
        setSelectedModule('');
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                if (typeof e.target?.result !== 'string') {
                    throw new Error("File could not be read.");
                }
                const newContent = JSON.parse(e.target.result);
                if (typeof newContent !== 'object' || newContent === null) {
                    throw new Error("Invalid JSON format: must be an object.");
                }

                setStudyData(prevData => ({ ...prevData, ...newContent }));
                setMessage({ text: 'Successfully imported new modules!', type: 'success' });
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
                setMessage({ text: `Error importing file: ${errorMessage}`, type: 'error' });
            } finally {
                if(event.target) event.target.value = '';
            }
        };
        reader.readAsText(file);
    };
    
    const currentModuleData = useMemo<StudyModule | null>(() => {
        if (!selectedModule) return null;
        if (selectedModule === 'All Modules') {
            let allFlashcards: Flashcard[] = [];
            let allQuiz: QuizQuestion[] = [];
            Object.keys(studyData).forEach(mod => {
                const module = studyData[mod];
                const flashcardsWithTopic = module.flashcards.map(f => ({ ...f, topic: mod }));
                allFlashcards = allFlashcards.concat(flashcardsWithTopic);
                allQuiz = allQuiz.concat(module.quiz);
            });
            return { 
                flashcards: allFlashcards.sort(() => 0.5 - Math.random()), 
                quiz: allQuiz.sort(() => 0.5 - Math.random()) 
            };
        } else {
             const data = studyData[selectedModule];
             if (data && data.flashcards) {
                 const flashcardsWithTopic = data.flashcards.map(f => ({ ...f, topic: selectedModule }));
                 return { ...data, flashcards: flashcardsWithTopic };
             }
             return data;
        }
    }, [selectedModule, studyData]);


    const renderContent = () => {
        switch (view) {
            case 'module-selection':
                return <ModuleSelection mode={mode} onModuleSelect={handleModuleSelect} onBack={handleBackToMenu} studyData={studyData} />;
            case 'flashcards':
                if (!currentModuleData) return <p>Loading...</p>;
                return <FlashcardsView moduleName={selectedModule} moduleData={currentModuleData} onBack={handleBackToModules} />;
            case 'quiz':
                if (!currentModuleData) return <p>Loading...</p>;
                return <QuizView moduleName={selectedModule} moduleData={currentModuleData} onBack={handleBackToModules} />;
            case 'main-menu':
            default:
                return <MainMenu onModeSelect={handleModeSelect} onImportClick={handleImportClick} />;
        }
    };

    return (
        <div className="bg-slate-100 text-slate-800 flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-2xl mx-auto">
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".json"
                    className="hidden"
                />
                {message.text && (
                     <div className={`mb-4 p-3 rounded-lg text-center text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                         {message.text}
                     </div>
                )}
                {renderContent()}
            </div>
        </div>
    );
}
