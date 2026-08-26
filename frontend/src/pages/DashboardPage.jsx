import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { analyticsService } from '../services/analyticsService';
import {
  PlayCircle,
  BarChart3,
  Award,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Brain,
  Layers,
  AlertTriangle,
  Zap,
} from 'lucide-react';
import { ScoreChart } from '../components/analytics/ScoreChart';
import { SessionHistoryList } from '../components/analytics/SessionHistoryList';
import { SessionDetailModal } from '../components/analytics/SessionDetailModal';
import { Loader } from '../components/common/Loader';

export const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await analyticsService.getDashboardAnalytics();
        setAnalyticsData(data);
      } catch (error) {
        console.error('Failed to load dashboard metrics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader message="Loading candidate analytics & session data..." />
      </div>
    );
  }

  const summary = analyticsData?.summary || {
    totalSessions: 0,
    completedSessions: 0,
    totalQuestionsAttempted: 0,
    averageScore: 0,
    highestScore: 0,
    totalInterviewTimeMinutes: 0,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* 1. Welcome Candidate Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-gray-900 via-[#111827] to-indigo-950/40 border border-gray-800 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Candidate Preparation Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, {user?.name || 'Engineer'}!
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 max-w-xl">
            Targeting <strong className="text-brand-300">{user?.targetRole || 'Full Stack Developer'}</strong> ({user?.experienceLevel || '1-3 years'}). Practice under realistic timed pressure with Gemini AI.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <Link
            to="/interview/setup"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-500 via-brand-600 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-bold text-sm shadow-xl shadow-brand-500/25 flex items-center gap-2 transition-all transform hover:scale-105"
          >
            <PlayCircle className="w-5 h-5" />
            <span>Launch Mock Interview</span>
          </Link>
        </div>
      </div>

      {/* 2. Key Metric Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="glass-card rounded-2xl p-5 border border-gray-800 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
            <span>Average Score</span>
            <Award className="w-4 h-4 text-brand-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {summary.averageScore > 0 ? `${summary.averageScore}` : '--'}
            <span className="text-xs text-gray-500 font-normal"> / 10</span>
          </div>
          <p className="text-[11px] text-brand-400 font-medium">
            High: {summary.highestScore > 0 ? `${summary.highestScore}/10` : '--'}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
            <span>Interviews Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {summary.completedSessions}
          </div>
          <p className="text-[11px] text-gray-400">
            {summary.totalSessions} sessions started
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
            <span>Questions Mastered</span>
            <Brain className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {summary.totalQuestionsAttempted}
          </div>
          <p className="text-[11px] text-indigo-400 font-medium">AI evaluated responses</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
            <span>Interview Practice Time</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {summary.totalInterviewTimeMinutes}
            <span className="text-xs text-gray-500 font-normal"> mins</span>
          </div>
          <p className="text-[11px] text-amber-400 font-medium">Live simulation pressure</p>
        </div>
      </div>

      {/* 3. Analytics Chart & Quick Launch Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Score Progression Chart */}
        <div className="lg:col-span-8">
          <ScoreChart data={analyticsData?.scoreTrend || []} />
        </div>

        {/* Quick Launch & Readiness card */}
        <div className="lg:col-span-4 glass-card rounded-2xl p-6 border border-gray-800 flex flex-col justify-between space-y-6 shadow-xl">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
              <Zap className="w-4 h-4" />
              <span>Recommended Next Step</span>
            </div>
            <h3 className="text-base font-bold text-white">
              Mixed Technical & System Design Round
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Consistently scoring across both technical depth and architectural clarity yields the highest hiring conversion.
            </p>

            {/* Quick weak topic badge */}
            {analyticsData?.weakTopics && analyticsData.weakTopics.length > 0 && (
              <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-900/30 text-xs space-y-1">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> High Priority Review Topic
                </span>
                <p className="text-gray-300 font-semibold">{analyticsData.weakTopics[0].topic}</p>
              </div>
            )}
          </div>

          <Link
            to="/interview/setup"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.02]"
          >
            <span>Start Tailored Practice Round</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 4. Recent Interview Sessions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-400" />
              <span>Recent Interview Sessions</span>
            </h3>
            <p className="text-xs text-gray-400">Click any session to view the full question-by-question AI evaluation</p>
          </div>
          <Link
            to="/analytics"
            className="text-xs font-semibold text-brand-400 hover:underline flex items-center gap-1"
          >
            <span>View All Analytics & History</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <SessionHistoryList
          sessions={analyticsData?.recentSessions || []}
          onSelectSession={(session) => setSelectedSession(session)}
        />
      </div>

      {/* Detailed session modal */}
      <SessionDetailModal
        session={selectedSession}
        isOpen={!!selectedSession}
        onClose={() => setSelectedSession(null)}
      />
    </div>
  );
};
