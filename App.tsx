
import React, { useState, useCallback } from 'react';
import { AppStep, Idea, FormData } from './types';
import { generateWebsiteIdeas } from './services/geminiService';
import Landing from './components/Landing';
import IdeaForm from './components/IdeaForm';
import LoadingScreen from './components/LoadingScreen';
import IdeaCard from './components/IdeaCard';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.LANDING);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = useCallback(async (formData: FormData) => {
    setStep(AppStep.LOADING);
    setError(null);
    try {
      const generatedIdeas = await generateWebsiteIdeas(formData);
      setIdeas(generatedIdeas);
      setStep(AppStep.RESULTS);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unexpected error occurred. Please try again.');
      setStep(AppStep.ERROR);
    }
  }, []);

  const handleReset = () => {
    setStep(AppStep.LANDING);
    setIdeas([]);
    setError(null);
  };

  const renderContent = () => {
    switch (step) {
      case AppStep.LANDING:
        return <Landing onStart={() => setStep(AppStep.FORM)} />;
      case AppStep.FORM:
        return <IdeaForm onSubmit={handleFormSubmit} />;
      case AppStep.LOADING:
        return <LoadingScreen />;
      case AppStep.RESULTS:
        return (
          <div className="w-full max-w-6xl mx-auto px-4 py-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 dark:text-white flex items-center justify-center gap-3">
                <SparklesIcon className="w-8 h-8 text-indigo-500" />
                Your Zero-Cost Business Blueprints
              </h2>
              <p className="mt-3 text-lg text-gray-600 dark:text-gray-300">
                Here are three unique website ideas, tailored just for you.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {ideas.map((idea, index) => (
                <IdeaCard key={index} idea={idea} />
              ))}
            </div>
             <div className="text-center mt-12">
               <button
                  onClick={handleReset}
                  className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 transition-all duration-300 ease-in-out transform hover:scale-105"
                >
                  Start Over
                </button>
            </div>
          </div>
        );
       case AppStep.ERROR:
        return (
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold text-red-600">Oops! Something went wrong.</h2>
            <p className="mt-4 text-gray-700 dark:text-gray-300">{error}</p>
            <button
              onClick={handleReset}
              className="mt-6 bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 antialiased">
      <main className="container mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
