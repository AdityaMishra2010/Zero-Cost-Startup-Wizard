
import React from 'react';
import { Idea } from '../types';
import { LightbulbIcon } from './icons/LightbulbIcon';
import { DollarSignIcon } from './icons/DollarSignIcon';
import { WrenchIcon } from './icons/WrenchIcon';
import { RocketIcon } from './icons/RocketIcon';

interface IdeaCardProps {
  idea: Idea;
}

const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div>
    <h4 className="flex items-center text-lg font-bold text-gray-800 dark:text-white mb-3">
      <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg flex items-center justify-center mr-3">
        {icon}
      </span>
      {title}
    </h4>
    {children}
  </div>
);

const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
  return (
    <div className="bg-white dark:bg-gray-800/50 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700 p-6 flex flex-col gap-6 transform hover:-translate-y-2 transition-all duration-300 ease-in-out">
      <div className="text-center border-b border-gray-200 dark:border-gray-700 pb-4">
        <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
          {idea.name}
        </h3>
      </div>

      <p className="text-gray-600 dark:text-gray-300">{idea.description}</p>
      
      <div className="space-y-6">
        <Section title="Monetization" icon={<DollarSignIcon className="w-5 h-5 text-indigo-500" />}>
          <ul className="space-y-2 list-inside">
            {idea.monetization.map((item, i) => (
              <li key={i} className="flex items-start">
                <span className="text-emerald-500 mr-2 mt-1">&#10003;</span>
                <span className="text-gray-600 dark:text-gray-300">{item}</span>
              </li>
            ))}
          </ul>
        </Section>
        
        <Section title="Free Tools" icon={<WrenchIcon className="w-5 h-5 text-indigo-500" />}>
          <ul className="space-y-2 list-inside">
            {idea.freeTools.map((item, i) => (
              <li key={i} className="flex items-start">
                <span className="text-emerald-500 mr-2 mt-1">&#10003;</span>
                <span className="text-gray-600 dark:text-gray-300">{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="First Steps" icon={<RocketIcon className="w-5 h-5 text-indigo-500" />}>
          <ul className="space-y-2 list-inside">
            {idea.firstSteps.map((item, i) => (
               <li key={i} className="flex items-start">
                <span className="text-indigo-500 font-bold mr-2 mt-1">{i + 1}.</span>
                <span className="text-gray-600 dark:text-gray-300">{item}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
};

export default IdeaCard;
