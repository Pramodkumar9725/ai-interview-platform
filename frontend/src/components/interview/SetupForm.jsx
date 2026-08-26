import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Brain,
  Sparkles,
  Briefcase,
  Layers,
  Clock,
  HelpCircle,
  Zap,
  Target,
  ArrowRight,
  Code2,
  Users,
  Cpu,
} from 'lucide-react';

const PRESET_ROLES = [
  'Full Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'Data Analyst / Scientist',
  'DevOps & Cloud Engineer',
  'Mobile App Developer',
  'AI / ML Engineer',
  'Engineering Lead / PM',
];

const PRESET_TOPICS = {
  'Full Stack Developer': ['MERN Stack', 'System Design', 'JWT Auth', 'REST vs GraphQL', 'Performance'],
  'Frontend Developer': ['React Hooks & Internals', 'Core Web Vitals', 'CSS Architecture', 'State Management'],
  'Backend Developer': ['Microservices', 'Database Indexing', 'Rate Limiting', 'Message Queues', 'Node.js Libuv'],
  'Data Analyst / Scientist': ['Advanced SQL', 'Window Functions', 'Data Storytelling', 'Python Pandas', 'A/B Testing'],
};

export const SetupForm = ({ onStart, loading }) => {
  const { user } = useAuth();

  const [role, setRole] = useState(user?.targetRole || 'Full Stack Developer');
  const [customRole, setCustomRole] = useState('');
  const [experienceLevel, setExperienceLevel] = useState(user?.experienceLevel || '1-3 years');
  const [interviewType, setInterviewType] = useState(user?.preferredInterviewType || 'Mixed');
  const [topicFocus, setTopicFocus] = useState('');
  const [totalQuestions, setTotalQuestions] = useState(5);
  const [timeLimitPerQuestionMinutes, setTimeLimitPerQuestionMinutes] = useState(3);

  const activeRole = role === 'Other' ? customRole : role;

  const handleTopicClick = (tag) => {
    if (!topicFocus) {
      setTopicFocus(tag);
    } else if (!topicFocus.includes(tag)) {
      setTopicFocus(`${topicFocus}, ${tag}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onStart({
      role: activeRole.trim() || 'Software Engineer',
      experienceLevel,
      interviewType,
      topicFocus,
      totalQuestions: parseInt(totalQuestions, 10),
      timeLimitPerQuestionMinutes: parseInt(timeLimitPerQuestionMinutes, 10),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in">
      {/* 1. Target Role Section */}
      <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4">
        <div className="flex items-center gap-2 text-white font-semibold text-base">
          <Briefcase className="w-5 h-5 text-brand-400" />
          <span>1. Target Engineering Role</span>
        </div>
        <p className="text-xs text-gray-400">
          The AI interviewer dynamically tailors questions and grading criteria to your chosen position.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PRESET_ROLES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRole(r);
                setCustomRole('');
              }}
              className={`p-3 rounded-xl text-xs font-medium text-left border transition-all ${
                role === r
                  ? 'bg-brand-500/20 border-brand-500 text-white shadow-md shadow-brand-500/10'
                  : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:text-gray-200 hover:border-gray-700'
              }`}
            >
              {r}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setRole('Other')}
            className={`p-3 rounded-xl text-xs font-medium text-left border transition-all ${
              role === 'Other'
                ? 'bg-brand-500/20 border-brand-500 text-white'
                : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:border-gray-700'
            }`}
          >
            + Custom Role...
          </button>
        </div>

        {role === 'Other' && (
          <div className="pt-2">
            <input
              type="text"
              placeholder="e.g., Senior iOS Engineer, Security Specialist, Blockchain Dev"
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-700 text-sm text-white focus:outline-none focus:border-brand-400"
              required
            />
          </div>
        )}
      </div>

      {/* 2. Experience Level & Interview Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Experience Level */}
        <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4">
          <div className="flex items-center gap-2 text-white font-semibold text-base">
            <Layers className="w-5 h-5 text-indigo-400" />
            <span>2. Experience Seniority</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: 'Fresher / Entry', value: 'Fresher', desc: '0-1 yr, fundamentals' },
              { label: 'Junior / Mid', value: '1-3 years', desc: '1-3 yrs, practical work' },
              { label: 'Senior', value: '3-5 years', desc: '3-5 yrs, architecture' },
              { label: 'Lead / Principal', value: '5+ years', desc: '5+ yrs, system scale' },
            ].map((lvl) => (
              <button
                key={lvl.value}
                type="button"
                onClick={() => setExperienceLevel(lvl.value)}
                className={`p-3 rounded-xl text-left border transition-all ${
                  experienceLevel === lvl.value
                    ? 'bg-indigo-500/20 border-indigo-500 text-white shadow-md shadow-indigo-500/10'
                    : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:border-gray-700'
                }`}
              >
                <div className="text-xs font-semibold text-white">{lvl.label}</div>
                <div className="text-[10px] text-gray-400">{lvl.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Interview Type */}
        <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4">
          <div className="flex items-center gap-2 text-white font-semibold text-base">
            <Target className="w-5 h-5 text-emerald-400" />
            <span>3. Interview Type</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { type: 'Technical', icon: Code2, label: 'Technical', desc: 'DSA & Coding' },
              { type: 'HR/Behavioral', icon: Users, label: 'HR / STAR', desc: 'Culture & Fit' },
              { type: 'Mixed', icon: Cpu, label: 'Mixed Round', desc: 'Full Simulation' },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.type}
                  type="button"
                  onClick={() => setInterviewType(t.type)}
                  className={`p-3 rounded-xl text-center border transition-all flex flex-col items-center gap-1.5 ${
                    interviewType === t.type
                      ? 'bg-emerald-500/20 border-emerald-500 text-white shadow-md shadow-emerald-500/10'
                      : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4 text-emerald-400" />
                  <div className="text-xs font-semibold text-white">{t.label}</div>
                  <div className="text-[9px] text-gray-400">{t.desc}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Specific Focus Topics */}
      <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-semibold text-base">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>4. Specific Topics / Custom Keywords (Optional)</span>
          </div>
          <span className="text-[11px] text-gray-400">Comma-separated</span>
        </div>

        <input
          type="text"
          placeholder="e.g. React Reconciliation, WebSockets, Kafka, Redis caching, Conflict resolution"
          value={topicFocus}
          onChange={(e) => setTopicFocus(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-400"
        />

        {PRESET_TOPICS[activeRole] && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] text-gray-400 mr-1">Quick suggestions:</span>
            {PRESET_TOPICS[activeRole].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTopicClick(tag)}
                className="px-2.5 py-1 text-[11px] font-medium bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg border border-gray-700/50 transition-colors"
              >
                + {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 4. Session Parameters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-3">
          <div className="flex items-center justify-between text-white font-semibold text-sm">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-brand-400" />
              <span>Questions Count</span>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-brand-500/20 text-brand-300 text-xs font-bold">
              {totalQuestions} Questions
            </span>
          </div>
          <input
            type="range"
            min="3"
            max="10"
            step="1"
            value={totalQuestions}
            onChange={(e) => setTotalQuestions(e.target.value)}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
          />
          <div className="flex justify-between text-[11px] text-gray-400">
            <span>3 (Quick)</span>
            <span>5 (Standard)</span>
            <span>10 (Full Mock)</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-3">
          <div className="flex items-center justify-between text-white font-semibold text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>Time Limit Per Question</span>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-bold">
              {timeLimitPerQuestionMinutes} Minutes
            </span>
          </div>
          <input
            type="range"
            min="2"
            max="6"
            step="1"
            value={timeLimitPerQuestionMinutes}
            onChange={(e) => setTimeLimitPerQuestionMinutes(e.target.value)}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-[11px] text-gray-400">
            <span>2 mins (Rapid)</span>
            <span>3 mins (Balanced)</span>
            <span>6 mins (In-depth)</span>
          </div>
        </div>
      </div>

      {/* Submit CTA */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl font-bold text-base bg-gradient-to-r from-brand-500 via-brand-600 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2.5 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Sparkles className="w-5 h-5 animate-spin" />
              <span>Synthesizing Tailored Interview with AI...</span>
            </>
          ) : (
            <>
              <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
              <span>Launch AI Interview Simulation</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
