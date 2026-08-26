import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analyticsService } from '../services/analyticsService';
import {
  BarChart3,
  TrendingUp,
  Award,
  Clock,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  PlayCircle,
  Trash2,
} from 'lucide-react';
import { ScoreChart } from '../components/analytics/ScoreChart';
import { CategoryRadar } from '../components/analytics/CategoryRadar';
import { StrengthsWeaknesses } from '../components/analytics/StrengthsWeaknesses';
import { SessionHistoryList } from '../components/analytics/SessionHistoryList';
import { SessionDetailModal } from '../components/analytics/SessionDetailModal';
import { Loader } from '../components/common/Loader';

export const AnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState(null);
  const [resetting, setResetting] = useState(false);

  const fetchAnalytics = async () => {
    try {
      const res = await analyticsService.getDashboardAnalytics();
      setData(res);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const handleReset = async () => {
    if (
      window.confirm(
        'Are you sure you want to reset your performance analytics? This will clear all score trends and topic histories.'
      )
    ) {
      setResetting(true);
      try {
        await analyticsService.resetAnalytics();
        await fetchAnalytics();
      } catch (err) {
        console.error('Failed to reset analytics:', err);
      } finally {
        setResetting(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader message="Synthesizing candidate performance analytics..." />
      </div>
    );
  }

  const summary = data?.summary || {
    totalSessions: 0,
    completedSessions: 0,
    totalQuestionsAttempted: 0,
    averageScore: 0,
    highestScore: 0,
    totalInterviewTimeMinutes: 0,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Candidate Intelligence & Tracking</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Performance Analytics & History
          </h1>
          <p className="text-xs text-gray-400">
            Diagnose strengths, track score trajectories over time, and focus on high-yield topic improvements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/interview/setup"
            className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-lg shadow-brand-500/20 flex items-center gap-1.5 transition-colors"
          >
            <PlayCircle className="w-4 h-4" />
            <span>New Interview</span>
          </Link>
          <button
            type="button"
            onClick={handleReset}
            disabled={resetting}
            title="Reset history"
            className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-400 hover:text-rose-400 hover:border-rose-500/40 transition-colors text-xs flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* 1. Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-gray-800 space-y-1">
          <span className="text-xs text-gray-400 font-medium">All-Time Average</span>
          <div className="text-2xl font-extrabold text-white">
            {summary.averageScore > 0 ? summary.averageScore : '--'}
            <span className="text-xs text-gray-500 font-normal"> / 10</span>
          </div>
          <span className="text-[10px] text-brand-400 font-semibold block">
            Best: {summary.highestScore > 0 ? `${summary.highestScore}/10` : '--'}
          </span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800 space-y-1">
          <span className="text-xs text-gray-400 font-medium">Interviews Completed</span>
          <div className="text-2xl font-extrabold text-white">
            {summary.completedSessions}
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold block">
            {summary.totalSessions} Total Sessions
          </span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800 space-y-1">
          <span className="text-xs text-gray-400 font-medium">Questions Attempted</span>
          <div className="text-2xl font-extrabold text-white">
            {summary.totalQuestionsAttempted}
          </div>
          <span className="text-[10px] text-indigo-400 font-semibold block">
            AI Rubric Evaluated
          </span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800 space-y-1">
          <span className="text-xs text-gray-400 font-medium">Simulated Practice</span>
          <div className="text-2xl font-extrabold text-white">
            {summary.totalInterviewTimeMinutes}
            <span className="text-xs text-gray-500 font-normal"> mins</span>
          </div>
          <span className="text-[10px] text-amber-400 font-semibold block">
            Timed Pressure Experience
          </span>
        </div>
      </div>

      {/* 2. Visual Charts Row (Trend + Radar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <ScoreChart data={data?.scoreTrend || []} />
        </div>
        <div className="lg:col-span-5">
          <CategoryRadar data={data?.categoryRadar || []} />
        </div>
      </div>

      {/* 3. Strengths & Weaknesses Breakdown */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-white font-bold text-lg">
          <Award className="w-5 h-5 text-indigo-400" />
          <span>Macro Competency Diagnosis</span>
        </div>
        <StrengthsWeaknesses
          weakTopics={data?.weakTopics || []}
          strongTopics={data?.strongTopics || []}
        />
      </div>

      {/* 4. Complete Session History Table */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Clock className="w-5 h-5 text-brand-400" />
            <span>Complete Session History & Transcripts</span>
          </div>
        </div>

        <SessionHistoryList
          sessions={data?.recentSessions || []}
          onSelectSession={(session) => setSelectedSession(session)}
        />
      </div>

      {/* Full Transcript Modal */}
      <SessionDetailModal
        session={selectedSession}
        isOpen={!!selectedSession}
        onClose={() => setSelectedSession(null)}
      />
    </div>
  );
};
