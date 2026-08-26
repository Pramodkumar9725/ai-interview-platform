import React, { useState } from 'react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Modal } from '../common/Modal';

export const SessionDetailModal = ({ session, isOpen, onClose }) => {
  const [expandedQuestion, setExpandedQuestion] = useState(0);

  if (!session) return null;

  const {
    role,
    experienceLevel,
    interviewType,
    overallScore,
    performanceSummary,
    questions = [],
    createdAt,
    totalDurationSeconds,
  } = session;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${role} • Interview Performance Record`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Top Header Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-gray-900 to-indigo-950/40 border border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="text-sm font-bold text-white">{role}</span>
              <span className="px-2 py-0.5 rounded bg-gray-800 text-[11px] text-gray-300">
                {experienceLevel}
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-900/40 text-indigo-300 text-[11px]">
                {interviewType}
              </span>
            </div>
            <p className="text-xs text-gray-400 flex items-center justify-center sm:justify-start gap-3 pt-1">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(createdAt).toLocaleDateString()}
              </span>
              {totalDurationSeconds > 0 && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {Math.round(totalDurationSeconds / 60)} mins duration
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-center sm:text-right">
              <span className="text-[10px] text-gray-400 uppercase font-semibold block">Overall Score</span>
              <span className="text-2xl font-extrabold text-brand-400">{overallScore} / 10</span>
            </div>
          </div>
        </div>

        {/* Executive Verdict & Summary */}
        {performanceSummary && (
          <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-wide">
                <Sparkles className="w-4 h-4" />
                <span>Executive Hiring Recommendation:</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 text-xs font-bold">
                {performanceSummary.verdict || 'Hire'}
              </span>
            </div>

            {performanceSummary.executiveSummary && (
              <p className="text-xs text-gray-300 leading-relaxed italic">
                "{performanceSummary.executiveSummary}"
              </p>
            )}

            {/* Strengths & Recommendations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              {performanceSummary.strengths?.length > 0 && (
                <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-900/30">
                  <span className="font-bold text-emerald-400 block mb-1.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Key Strengths
                  </span>
                  <ul className="space-y-1 text-gray-300">
                    {performanceSummary.strengths.map((s, idx) => (
                      <li key={idx}>• {s}</li>
                    ))}
                  </ul>
                </div>
              )}

              {performanceSummary.keyRecommendations?.length > 0 && (
                <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-900/30">
                  <span className="font-bold text-amber-400 block mb-1.5 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> Prep Recommendations
                  </span>
                  <ul className="space-y-1 text-gray-300">
                    {performanceSummary.keyRecommendations.map((r, idx) => (
                      <li key={idx}>• {r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Questions Breakdown Accordion */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-indigo-400" />
            <span>Question-by-Question Transcript & AI Evaluation</span>
          </h4>

          {questions.map((q, idx) => {
            const isExpanded = expandedQuestion === idx;
            return (
              <div
                key={q._id || idx}
                className="border border-gray-800 rounded-xl overflow-hidden bg-gray-900/40"
              >
                {/* Accordion header */}
                <button
                  type="button"
                  onClick={() => setExpandedQuestion(isExpanded ? -1 : idx)}
                  className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-gray-800/40 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-brand-400">Q{idx + 1}.</span>
                      <span className="px-2 py-0.5 rounded bg-gray-800 text-[10px] text-gray-400">
                        {q.category}
                      </span>
                      {q.topic && (
                        <span className="text-[10px] text-gray-400 hidden sm:inline">• {q.topic}</span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-white line-clamp-1">
                      {q.questionText}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                        q.score >= 8
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : q.score >= 6
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}
                    >
                      {q.score || 0} / 10
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </button>

                {/* Accordion content */}
                {isExpanded && (
                  <div className="p-4 border-t border-gray-800 bg-gray-950/60 space-y-4 text-xs">
                    {/* User Answer */}
                    <div className="space-y-1">
                      <span className="font-bold text-gray-400 uppercase tracking-wider text-[10px]">
                        Candidate's Response:
                      </span>
                      <div className="p-3 rounded-lg bg-gray-900 border border-gray-800 text-gray-200 whitespace-pre-line leading-relaxed">
                        {q.userAnswer || '[No response provided / Skipped]'}
                      </div>
                    </div>

                    {/* AI Feedback */}
                    {q.feedback && (
                      <div className="space-y-3">
                        {q.feedback.summary && (
                          <p className="italic text-gray-300 bg-gray-900/50 p-2.5 rounded-lg border border-gray-800">
                            "{q.feedback.summary}"
                          </p>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {q.feedback.strengths?.length > 0 && (
                            <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-900/30">
                              <span className="font-bold text-emerald-400 block mb-1">Strengths</span>
                              <ul className="space-y-1 text-gray-300">
                                {q.feedback.strengths.map((s, i) => (
                                  <li key={i}>• {s}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {q.feedback.weaknesses?.length > 0 && (
                            <div className="p-3 rounded-lg bg-rose-950/20 border border-rose-900/30">
                              <span className="font-bold text-rose-400 block mb-1">Weaknesses</span>
                              <ul className="space-y-1 text-gray-300">
                                {q.feedback.weaknesses.map((w, i) => (
                                  <li key={i}>• {w}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {/* Ideal Answer */}
                        {q.feedback.idealAnswer && (
                          <div className="p-3 rounded-lg bg-indigo-950/20 border border-indigo-900/30 space-y-1">
                            <span className="font-bold text-indigo-400 block">Exemplary Ideal Answer</span>
                            <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                              {q.feedback.idealAnswer}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};
