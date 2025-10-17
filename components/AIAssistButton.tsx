
import React, { useState } from 'react';
import { enhanceTextWithAI } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';

interface AIAssistButtonProps {
  prompt: string;
  currentText: string;
  onComplete: (newText: string) => void;
  className?: string;
}

export const AIAssistButton: React.FC<AIAssistButtonProps> = ({ prompt, currentText, onComplete, className }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    const enhancedText = await enhanceTextWithAI(prompt, currentText);
    onComplete(enhancedText);
    setIsLoading(false);
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`p-1.5 rounded-full text-white transition-all duration-300 ${
        isLoading 
          ? 'bg-slate-600 cursor-not-allowed animate-spin' 
          : 'bg-indigo-600 hover:bg-indigo-500 hover:scale-110'
      } ${className}`}
      title="Enhance with AI"
    >
      <SparklesIcon />
    </button>
  );
};
