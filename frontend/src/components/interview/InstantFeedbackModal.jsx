import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Award,
} from 'lucide-react';
import { Modal } from '../common/Modal';

export const InstantFeedbackModal = ({
  isOpen,
  feedbackData,
  onNext,
  isLastQuestion,
}) => {
  const [showIdealAnswer, setShowIdealAnswer] = useState(false);

  if (!feedbackData || !feedbackData.feedback) return null;

  const { score, feedback, questionText } = feedbackData;
  const { summary, scoreBreakdown, strengths, weaknesses, idealAnswer, actionableTips } =
    feedback;

  const getScoreColor = (sc) => {
    if (sc >= 8) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (sc >= 6) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onNext}
      title="AI Real-Time Answer Evaluation"
      maxWidth="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Score Top Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-gray-900 via-gray-900 to-indigo-950/40 border border-gray-800">
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center border font-bold ${getScoreColor(
                score
              )} shadow-lg`}
            >
              <span className="text-2xl leading-none">{score}</span>
              <span className="text-[10px] uppercase font-semibold text-gray-400">/ 10</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-400 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Evaluation Result
              </div>
              <h4 className="text-sm font-semibold text-white mt-0.5">
                {score >= 8.5
                  ? 'Exceptional Answer!'
                  : score >= 7.0
                  ? 'Strong, Competent Response'
                  : score >= 5.0
                  ? 'Good Effort with Room for Depth'
                  : 'Needs Significant Improvement'}
              </h4>
            </div>
          </div>

          {/* Micro breakdown scores */}
          {scoreBreakdown && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full sm:w-auto">
              <div className="px-2.5 py-1.5 rounded-lg bg-gray-950/60 border border-gray-800 text-center">
                <span className="text-[10px] text-gray-400 block">Accuracy</span>
                <span className="text-xs font-bold text-gray-200">{scoreBreakdown.technicalAccuracy || 0}/10</span>
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-gray-950/60 border border-gray-800 text-center">
                <span className="text-[10px] text-gray-400 block">Clarity</span>
                <span className="text-xs font-bold text-gray-200">{scoreBreakdown.clarity || 0}/10</span>
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-gray-950/60 border border-gray-800 text-center">
                <span className="text-[10px] text-gray-400 block">Depth</span>
                <span className="text-xs font-bold text-gray-200">{scoreBreakdown.depth || 0}/10</span>
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-gray-950/60 border border-gray-800 text-center">
                <span className="text-[10px] text-gray-400 block">Structure</span>
                <span className="text-xs font-bold text-gray-200">{scoreBreakdown.structure || 0}/10</span>
              </div>
            </div>
          )}
        </div>

        {/* AI Summary */}
        <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800/80">
          <p className="text-sm text-gray-200 leading-relaxed italic">
            "{summary}"
          </p>
        </div>

        {/* Strengths & Weaknesses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths */}
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/30 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wide">
              <CheckCircle2 className="w-4 h-4" />
              <span>What You Did Well</span>
            </div>
            <ul className="space-y-2">
              {strengths && strengths.length > 0 ? (
                strengths.map((str, idx) => (
                  <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs text-gray-400">No major strengths recorded for this question.</li>
              )}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/30 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400 uppercase tracking-wide">
              <AlertCircle className="w-4 h-4" />
              <span>Areas for Improvement</span>
            </div>
            <ul className="space-y-2">
              {weaknesses && weaknesses.length > 0 ? (
                weaknesses.map((weak, idx) => (
                  <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{weak}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs text-gray-400">Solid answer with minimal weak points!</li>
              )}
            </ul>
          </div>
        </div>

        {/* Actionable Tips */}
        {actionableTips && actionableTips.length > 0 && (
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/30 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wide">
              <Lightbulb className="w-4 h-4" />
              <span>Actionable Tips for Your Next Response</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {actionableTips.map((tip, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-gray-900/70 text-xs text-gray-300 border border-gray-800">
                  💡 {tip}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Model Ideal Answer Accordion */}
        {idealAnswer && (
          <div className="border border-gray-800 rounded-xl overflow-hidden bg-gray-900/50">
            <button
              type="button"
              onClick={() => setShowIdealAnswer(!showIdealAnswer)}
              className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-brand-400 hover:bg-gray-800/60 transition-colors"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>View Exemplary Model Answer (Top 1% Response)</span>
              </div>
              {showIdealAnswer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {showIdealAnswer && (
              <div className="p-4 border-t border-gray-800 text-xs text-gray-300 leading-relaxed whitespace-pre-line bg-gray-950">
                {idealAnswer}
              </div>
            )}
          </div>
        )}

        {/* Next / Finish Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onNext}
            className="w-full py-3.5 rounded-xl font-bold text-sm bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          >
            <span>{isLastQuestion ? 'Complete Interview & View Final Report' : 'Proceed to Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Modal>
  );
};
