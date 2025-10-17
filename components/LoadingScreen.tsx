
import React, { useState, useEffect } from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

const loadingMessages = [
  "Consulting the digital oracle...",
  "Brewing profitable ideas...",
  "Analyzing your unique talents...",
  "Crafting your business blueprint...",
  "Aligning the entrepreneurial stars...",
  "Building your zero-cost launchpad..."
];

const LoadingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIndex(prevIndex => (prevIndex + 1) % loadingMessages.length);
    }, 2500);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 animate-fade-in">
       <div className="relative flex justify-center items-center">
        <div className="absolute w-24 h-24 bg-indigo-500 rounded-full opacity-50 animate-ping"></div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-full shadow-lg">
            <SparklesIcon className="w-16 h-16 text-indigo-600 dark:text-indigo-400" />
        </div>
       </div>

      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mt-8">Generating Your Future...</h2>
      <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg transition-opacity duration-500">
        {loadingMessages[messageIndex]}
      </p>
    </div>
  );
};

export default LoadingScreen;
