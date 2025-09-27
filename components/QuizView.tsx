
import React, { useState } from 'react';
import type { StudyModule } from '../types';

interface QuizViewProps {
    moduleName: string;
    moduleData: StudyModule;
    onBack: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ moduleName, moduleData, onBack }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [showResults, setShowResults] = useState(false);
    const quizQuestions = moduleData.quiz;

     if (!quizQuestions || quizQuestions.length === 0) {
        return (
             <div>
                <p>No quiz questions available for this module.</p>
                <button onClick={onBack} className="text-sm font-medium text-blue-600 hover:underline mt-4">Back to Modules</button>
            </div>
        );
    }

    const currentQuestion = quizQuestions[currentIndex];

    const handleOptionClick = (option: string) => {
        if (selectedAnswer) return;
        
        setSelectedAnswer(option);
        if (option === currentQuestion.answer) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        if (currentIndex < quizQuestions.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSelectedAnswer(null);
        } else {
            setShowResults(true);
        }
    };

    const restartQuiz = () => {
        setCurrentIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setShowResults(false);
    };

    if (showResults) {
        return (
            <div className="text-center bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-2">Quiz Complete!</h3>
                <p className="text-slate-600 mb-4">Your final score for {moduleName} is:</p>
                <p className="text-5xl font-bold text-blue-600 mb-6">{score} / {quizQuestions.length}</p>
                <div className="flex flex-col gap-2">
                    <button onClick={restartQuiz} className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-200">
                        Try Again
                    </button>
                    <button onClick={onBack} className="w-full bg-white text-blue-600 font-semibold py-3 rounded-lg shadow-md hover:bg-blue-50 transition-all duration-200">
                        Back to Modules
                    </button>
                </div>
            </div>
        );
    }
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900">{moduleName} Quiz</h2>
                <button onClick={onBack} className="text-sm font-medium text-blue-600 hover:underline">Back to Modules</button>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex justify-between items-start mb-4">
                    <p className="text-sm font-semibold text-blue-600 bg-blue-100 py-1 px-3 rounded-full">Question {currentIndex + 1} of {quizQuestions.length}</p>
                    <p className="text-sm font-semibold text-slate-600">Score: {score}</p>
                </div>
                <p className="text-lg font-medium mb-6">{currentQuestion.question}</p>
                <div className="space-y-3">
                    {currentQuestion.options.map(option => {
                        const isCorrect = option === currentQuestion.answer;
                        const isSelected = option === selectedAnswer;
                        let btnClass = 'w-full text-left p-4 border rounded-lg hover:bg-slate-100 transition-colors duration-200';
                        if (selectedAnswer) {
                            if (isCorrect) btnClass += ' bg-green-500 !text-white border-green-600';
                            else if (isSelected) btnClass += ' bg-red-500 !text-white border-red-600';
                            btnClass += ' cursor-not-allowed';
                        }
                        return <button key={option} onClick={() => handleOptionClick(option)} className={btnClass} disabled={!!selectedAnswer}>{option}</button>;
                    })}
                </div>
                {selectedAnswer && (
                    <>
                        <div className={`mt-4 text-sm font-medium ${selectedAnswer === currentQuestion.answer ? 'text-green-600' : 'text-red-600'}`}>
                            {selectedAnswer === currentQuestion.answer ? "Correct!" : `Incorrect. The correct answer is: ${currentQuestion.answer}`}
                        </div>
                        <button onClick={handleNextQuestion} className="w-full bg-blue-600 text-white font-semibold py-3 mt-6 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-200">
                           {currentIndex === quizQuestions.length - 1 ? 'Show Results' : 'Next Question'}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default QuizView;
