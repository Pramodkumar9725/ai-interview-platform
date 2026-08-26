import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInterview } from '../context/InterviewContext';
import { SetupForm } from '../components/interview/SetupForm';
import { Brain, Sparkles, AlertCircle } from 'lucide-react';

export const SetupInterviewPage = () => {
  const { startSession } = useInterview();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleStart = async (config) => {
    setError('');
    setLoading(true);

    try {
      await startSession(config);
      navigate('/interview/live');
    } catch (err) {
      console.error('Failed to start interview:', err);
      setError(
        err.response?.data?.message ||
          'Failed to generate interview questions. Please check your network or try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive AI Session Configuration</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Configure Your Mock Interview
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto">
          Customize the engineering track, seniority bar, topic focus, and question count. Google Gemini AI will synthesize a unique, calibrated question set.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Setup Form Wizard */}
      <SetupForm onStart={handleStart} loading={loading} />
    </div>
  );
};
