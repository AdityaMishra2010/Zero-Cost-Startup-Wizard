
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="text-center max-w-3xl mx-auto px-4 animate-fade-in-up">
      <div className="inline-block bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-full px-4 py-2 mb-6">
        <SparklesIcon className="w-5 h-5 inline-block mr-2" />
        Powered by Generative AI
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white">
        Launch Your <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-transparent bg-clip-text">Zero-Cost</span> Empire
      </h1>
      <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        No budget? No problem. Turn your unique skills and passions into a profitable online business. Get personalized, AI-generated website ideas that you can start today for $0.
      </p>
      <div className="mt-10">
        <button
          onClick={onStart}
          className="bg-indigo-600 text-white font-bold text-lg py-4 px-10 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl"
        >
          Generate My Business Plan
        </button>
      </div>
    </div>
  );
};

export default Landing;
