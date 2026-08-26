import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Award,
  ChevronRight,
  Briefcase,
  HelpCircle,
  Eye,
  CheckCircle,
} from 'lucide-react';

export const SessionHistoryList = ({ sessions = [], onSelectSession }) => {
  const [filterRole, setFilterRole] = useState('All');

  const roles = ['All', ...new Set(sessions.map((s) => s.role).filter(Boolean))];

  const filteredSessions =
    filterRole === 'All'
      ? sessions
      : sessions.filter((s) => s.role === filterRole);

  const getVerdictBadge = (verdict, score) => {
    const v = verdict || (score >= 8 ? 'Strong Hire' : score >= 7 ? 'Hire' : 'Needs Improvement');
    if (v === 'Strong Hire' || v === 'Hire') {
      return (
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
          {v}
        </span>
      );
    }
    if (v === 'Leaning Hire') {
      return (
        <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold">
          {v}
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold">
        {v}
      </span>
    );
  };

  if (sessions.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-8 border border-gray-800 text-center space-y-3">
        <Briefcase className="w-8 h-8 text-gray-600 mx-auto" />
        <h4 className="text-sm font-semibold text-gray-300">No Past Interview Sessions</h4>
        <p className="text-xs text-gray-500">
          Once you complete an AI mock interview, all questions, answers, and scores will be stored here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filter Row */}
      {roles.length > 2 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs text-gray-400 font-medium mr-1">Filter Role:</span>
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setFilterRole(r)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                filterRole === r
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-900 border border-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      )}

      {/* Session Cards List */}
      <div className="space-y-3">
        {filteredSessions.map((session) => (
          <div
            key={session._id}
            onClick={() => onSelectSession(session)}
            className="glass-card glass-card-hover rounded-2xl p-5 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
          >
            {/* Left Info */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-bold text-white tracking-tight">{session.role}</h4>
                <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-300 text-[11px]">
                  {session.experienceLevel}
                </span>
                <span className="px-2 py-0.5 rounded bg-indigo-950/50 text-indigo-300 border border-indigo-900/40 text-[11px]">
                  {session.interviewType}
                </span>
                {session.status === 'completed' &&
                  getVerdictBadge(session.performanceSummary?.verdict, session.overallScore)}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-500" />
                  {new Date(session.createdAt || session.startedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5 text-gray-500" />
                  {session.questions?.length || session.totalQuestions} Questions
                </span>
                {session.totalDurationSeconds > 0 && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-500" />
                    {Math.round(session.totalDurationSeconds / 60)} mins
                  </span>
                )}
              </div>
            </div>

            {/* Right Score & CTA */}
            <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-800">
              <div className="text-right">
                <span className="text-[10px] text-gray-400 uppercase font-semibold block">Overall Score</span>
                <span className="text-lg font-extrabold text-brand-400">
                  {session.overallScore ? `${session.overallScore} / 10` : 'In Progress'}
                </span>
              </div>
              <button
                type="button"
                className="p-2 rounded-xl bg-gray-900 border border-gray-800 hover:bg-brand-500 hover:text-white text-gray-400 transition-colors"
                title="View interview transcript & feedback"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
