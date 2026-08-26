import React from 'react';
import { Loader2, Sparkles, Brain } from 'lucide-react';

export const Loader = ({ message = 'Loading...', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in">
      <div className="relative flex items-center justify-center mb-4">
        <div className="absolute w-14 h-14 bg-brand-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <Brain className="w-6 h-6 text-white animate-bounce-subtle" />
        </div>
        <Loader2 className="absolute -inset-1.5 w-15 h-15 text-brand-400 animate-spin opacity-40" />
      </div>
      <p className="text-sm font-medium text-gray-300 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-brand-400 animate-spin" />
        {message}
      </p>
    </div>
  );
};

export const CardSkeleton = () => (
  <div className="glass-card rounded-2xl p-6 border border-gray-800 animate-pulse space-y-4">
    <div className="h-4 bg-gray-800 rounded w-1/3"></div>
    <div className="h-8 bg-gray-800/60 rounded w-2/3"></div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-800/40 rounded w-full"></div>
      <div className="h-3 bg-gray-800/40 rounded w-5/6"></div>
    </div>
  </div>
);
