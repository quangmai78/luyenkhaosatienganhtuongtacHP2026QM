
import React, { useState, useCallback } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { Spinner } from './components/Spinner';
import { generateQuiz } from './services/geminiService';
import type { QuizQuestion, UserAnswer } from './types';
import { GRADE_DATA } from './constants';

type Screen = 'home' | 'quiz' | 'results';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedGradeInfo, setSelectedGradeInfo] = useState<{ grade: number, units: string, color: string } | null>(null);

  const handleStartQuiz = useCallback(async (grade: number, units: string) => {
    setIsLoading(true);
    setError(null);
    const gradeInfo = GRADE_DATA.find(g => g.grade === grade);
    if (!gradeInfo) {
      setError('Invalid grade selected.');
      setIsLoading(false);
      return;
    }
    
    setSelectedGradeInfo({ grade, units, color: gradeInfo.color });

    try {
      const generatedQuiz = await generateQuiz(grade, units);
      setQuiz(generatedQuiz);
      setUserAnswers(new Array(generatedQuiz.length).fill(null));
      setCurrentScreen('quiz');
    } catch (err) {
      console.error(err);
      setError('Failed to generate the quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    setUserAnswers(prevAnswers => {
      const newAnswers = [...prevAnswers];
      if (newAnswers[questionIndex] === null) { // Lock answer after first selection
        newAnswers[questionIndex] = {
          questionIndex,
          answerIndex,
          isCorrect: quiz[questionIndex].correctAnswerIndex === answerIndex
        };
      }
      return newAnswers;
    });
  };

  const handleShowResults = () => {
    setCurrentScreen('results');
  };
  
  const handleRestart = () => {
    setCurrentScreen('home');
    setQuiz([]);
    setUserAnswers([]);
    setError(null);
    setSelectedGradeInfo(null);
  };

  const renderContent = () => {
    if (isLoading) {
      return <Spinner />;
    }
    if (error) {
       return (
        <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">
          <p className="font-bold">An error occurred:</p>
          <p>{error}</p>
          <button
            onClick={handleRestart}
            className="mt-4 px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75"
          >
            Go Back
          </button>
        </div>
      );
    }

    switch (currentScreen) {
      case 'quiz':
        return (
          <QuizScreen
            quiz={quiz}
            userAnswers={userAnswers}
            onAnswerSelect={handleAnswerSelect}
            onShowResults={handleShowResults}
            gradeColor={selectedGradeInfo?.color || 'bg-gray-200'}
          />
        );
      case 'results':
        return <ResultsScreen userAnswers={userAnswers} quiz={quiz} onRestart={handleRestart} />;
      case 'home':
      default:
        return <HomeScreen onStartQuiz={handleStartQuiz} />;
    }
  };

  return (
    <div className="min-h-screen bg-purple-100 font-sans text-gray-800 flex flex-col">
      <header className="p-4 bg-purple-200 shadow-md">
        <h1 className="text-2xl md:text-4xl font-bold text-purple-800 text-center tracking-wider">
          Interactive English AI Quiz
        </h1>
      </header>
      <main className="flex-grow container mx-auto p-4 md:p-8 flex justify-center items-center">
        {renderContent()}
      </main>
      <footer className="w-full text-center py-3 bg-purple-200 shadow-inner">
        <p className="text-red-600 font-bold">Created by Mr. Phạm Văn Quảng</p>
      </footer>
    </div>
  );
};

export default App;
