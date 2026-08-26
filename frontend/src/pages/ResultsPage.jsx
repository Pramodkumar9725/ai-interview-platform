import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import {
  Award,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  RotateCcw,
  BarChart3,
  Calendar,
  Clock,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';

export const ResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const session = location.state?.session;

  if (!session) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-4">
        <Award className="w-12 h-12 text-gray-600 mx-auto" />
        <h2 className="text-xl font-bold text-white">No active session results found.</h2>
        <Link to="/interview/setup" className="px-6 py-2.5 rounded-xl bg-brand-500 text-white text-xs font-semibold inline-block">
          Start a New Interview
        </Link>
      </div>
    );
  }

  const {
    role,
    experienceLevel,
    interviewType,
    overallScore,
    performanceSummary,
    questions = [],
    totalDurationSeconds,
  } = session;

  const getVerdictStyle = (verdict, score) => {
    const v = verdict || (score >= 8 ? 'Strong Hire' : score >= 7 ? 'Hire' : 'Needs Improvement');
    if (v === 'Strong Hire' || v === 'Hire') {
      return {
        badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
        text: 'Ready for High-Impact Roles',
        color: 'text-emerald-400',
      };
    }
    if (v === 'Leaning Hire') {
      return {
        badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
        text: 'Competent with Minor Gaps',
        color: 'text-amber-400',
      };
    }
    return {
      badge: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      text: 'Requires Targeted Preparation',
      color: 'text-rose-400',
    };
  };

  const verdictInfo = getVerdictStyle(performanceSummary?.verdict, overallScore);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* 1. Top Celebration Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-gray-900 via-[#111827] to-indigo-950/50 border border-gray-800 shadow-2xl relative overflow-hidden text-center sm:text-left space-y-6">
        <div className="absolute right-0 top-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Comprehensive Performance Report</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Interview Evaluation Complete!
            </h1>
            <p className="text-xs sm:text-sm text-gray-400">
              Role: <strong className="text-gray-200">{role}</strong> ({experienceLevel}) • Type: {interviewType}
            </p>
          </div>

          {/* Overall Score Badge */}
          <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-gray-950/80 border border-gray-800 shadow-inner min-w-[150px]">
            <span className="text-[11px] uppercase font-bold text-gray-400">Overall Score</span>
            <div className="text-4xl font-black text-brand-400 my-1">
              {overallScore} <span className="text-base text-gray-500 font-normal">/ 10</span>
            </div>
            <span
              className={`px-3 py-0.5 rounded-full text-xs font-bold border ${verdictInfo.badge}`}
            >
              {performanceSummary?.verdict || 'Hire'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2 relative z-10 border-t border-gray-800/80">
          <Link
            to="/interview/setup"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-bold text-xs shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Start Another Mock Session</span>
          </Link>
          <Link
            to="/analytics"
            className="px-6 py-3 rounded-xl bg-gray-900 border border-gray-700 hover:bg-gray-800 text-gray-200 font-semibold text-xs flex items-center gap-2 transition-colors"
          >
            <BarChart3 className="w-4 h-4 text-brand-400" />
            <span>View All Historical Analytics</span>
          </Link>
        </div>
      </div>

      {/* 2. Executive Diagnosis Summary */}
      {performanceSummary && (
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800 space-y-5 shadow-xl">
          <div className="flex items-center gap-2 text-brand-400 font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>AI Hiring Committee Assessment</span>
          </div>

          {performanceSummary.executiveSummary && (
            <p className="text-sm text-gray-200 leading-relaxed italic bg-gray-950/60 p-4 rounded-xl border border-gray-800/80">
              "{performanceSummary.executiveSummary}"
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Strengths */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/30 space-y-2">
              <span className="font-bold text-emerald-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> What You Did Exceptionally Well
              </span>
              <ul className="space-y-2 text-xs text-gray-300">
                {performanceSummary.strengths?.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommendations */}
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/30 space-y-2">
              <span className="font-bold text-amber-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> Targeted Next-Step Recommendations
              </span>
              <ul className="space-y-2 text-xs text-gray-300">
                {performanceSummary.keyRecommendations?.map((r, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 3. Question-by-Question Full Transcript */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-400" />
          <span>Full Question Breakdown & Feedback</span>
        </h3>

        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div
              key={q._id || idx}
              className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-bold">
                    Q{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-gray-300">{q.category}</span>
                  {q.topic && <span className="text-xs text-gray-500">• {q.topic}</span>}
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                      q.score >= 8
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : q.score >= 6
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    }`}
                  >
                    Score: {q.score}/10
                  </span>
                </div>
              </div>

              <h4 className="text-base font-bold text-white leading-snug">{q.questionText}</h4>

              {/* User Answer */}
              <div className="space-y-1 text-xs">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  Your Answer:
                </span>
                <div className="p-3.5 rounded-xl bg-gray-950/80 border border-gray-800 text-gray-200 whitespace-pre-line leading-relaxed">
                  {q.userAnswer || '[No response / Skipped]'}
                </div>
              </div>

              {/* Feedback */}
              {q.feedback && (
                <div className="space-y-3 text-xs">
                  {q.feedback.summary && (
                    <p className="text-gray-300 italic bg-gray-900/50 p-3 rounded-lg border border-gray-800/80">
                      "{q.feedback.summary}"
                    </p>
                  )}

                  {q.feedback.idealAnswer && (
                    <div className="p-3.5 rounded-xl bg-indigo-950/20 border border-indigo-900/30 space-y-1">
                      <span className="font-bold text-indigo-400 block">Exemplary Model Answer:</span>
                      <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                        {q.feedback.idealAnswer}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
