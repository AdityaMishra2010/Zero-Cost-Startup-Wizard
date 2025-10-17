
import React, { useState } from 'react';
import { FormData } from '../types';

interface IdeaFormProps {
  onSubmit: (formData: FormData) => void;
}

const IdeaForm: React.FC<IdeaFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    skills: '',
    interests: '',
    timeCommitment: '5-10 hours/week',
  });
  
  const [errors, setErrors] = useState<{skills?: string, interests?: string}>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
     if (value.trim() !== '') {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: {skills?: string, interests?: string} = {};
    if (!formData.skills.trim()) {
        newErrors.skills = "Please list at least one skill.";
    }
     if (!formData.interests.trim()) {
        newErrors.interests = "Please list at least one interest.";
    }

    if(Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
    }

    onSubmit(formData);
  };

  const commonInputClasses = "w-full p-4 bg-gray-100 dark:bg-gray-800 border-2 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors";
  const errorInputClasses = "border-red-500 focus:ring-red-500";
  
  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white dark:bg-gray-800/50 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-200 dark:border-gray-700 animate-fade-in-up">
      <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-2">Tell Us About Yourself</h2>
      <p className="text-center text-gray-500 dark:text-gray-400 mb-8">The more detail you provide, the better your ideas will be.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="skills" className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">What are your skills?</label>
          <textarea
            id="skills"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="e.g., Graphic design, writing, coding in Python, social media marketing, speaking Spanish..."
            rows={4}
            className={`${commonInputClasses} ${errors.skills ? errorInputClasses : ''}`}
          />
          {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills}</p>}
        </div>
        
        <div>
          <label htmlFor="interests" className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">What are you passionate about?</label>
          <textarea
            id="interests"
            name="interests"
            value={formData.interests}
            onChange={handleChange}
            placeholder="e.g., Vintage video games, sustainable gardening, historical fiction, indie music..."
            rows={4}
            className={`${commonInputClasses} ${errors.interests ? errorInputClasses : ''}`}
          />
           {errors.interests && <p className="text-red-500 text-sm mt-1">{errors.interests}</p>}
        </div>

        <div>
          <label htmlFor="timeCommitment" className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">How much time can you commit per week?</label>
          <select
            id="timeCommitment"
            name="timeCommitment"
            value={formData.timeCommitment}
            onChange={handleChange}
            className={commonInputClasses}
          >
            <option>1-5 hours/week</option>
            <option>5-10 hours/week</option>
            <option>10-20 hours/week</option>
            <option>20+ hours/week (Full-time)</option>
          </select>
        </div>

        <div>
          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold text-lg py-4 px-8 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            Generate My Ideas
          </button>
        </div>
      </form>
    </div>
  );
};

export default IdeaForm;
