import React from 'react';
import { Volume2, VolumeX, Sparkles, HelpCircle, Code2, Tag } from 'lucide-react';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';

export const QuestionCard = ({ question, currentIndex, totalQuestions }) => {
  const { speak, stop, isSpeaking, isSupported } = useSpeechSynthesis();

  if (!question) return null;

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(question.questionText);
    }
  };

  const difficultyColors = {
    Easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Hard: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800 space-y-5 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800/80 pb-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-bold uppercase tracking-wider">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span className="px-2.5 py-0.5 rounded-md bg-gray-800 text-gray-300 text-xs font-medium flex items-center gap-1">
            <Tag className="w-3 h-3 text-brand-400" />
            {question.category || 'Technical'}
          </span>
          {question.topic && (
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-md bg-gray-800/60 text-gray-400 text-xs">
              {question.topic}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
              difficultyColors[question.difficulty] || difficultyColors.Medium
            }`}
          >
            {question.difficulty || 'Medium'}
          </span>

          {/* AI TTS Audio Button */}
          {isSupported && (
            <button
              onClick={handleSpeak}
              title={isSpeaking ? 'Stop speaking' : 'Read question aloud'}
              className={`p-2 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-medium ${
                isSpeaking
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-300 animate-pulse'
                  : 'bg-gray-800/80 border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-4 h-4 text-rose-400" />
                  <span className="hidden sm:inline">Stop Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-brand-400" />
                  <span className="hidden sm:inline">Listen</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Question Text */}
      <div className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">
          {question.questionText}
        </h2>
      </div>

      {/* Target Focus Indicators */}
      {question.expectedKeyPoints && question.expectedKeyPoints.length > 0 && (
        <div className="pt-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Key Evaluator Focus Pillars:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {question.expectedKeyPoints.map((point, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-gray-900 border border-gray-800 text-[11px] text-gray-300"
              >
                • {point}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
