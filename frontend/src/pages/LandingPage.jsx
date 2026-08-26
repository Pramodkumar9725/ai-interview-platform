import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Brain,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Mic,
  BarChart3,
  ShieldCheck,
  Zap,
  Target,
  Terminal,
  Cpu,
  Layers,
  Award,
  Play,
  Volume2,
} from 'lucide-react';

export const LandingPage = () => {
  const { demoLogin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [demoLoading, setDemoLoading] = useState(false);

  const handleDemoStart = async () => {
    setDemoLoading(true);
    try {
      await demoLogin();
      navigate('/dashboard');
    } catch (err) {
      console.error('Demo login error:', err);
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="space-y-24 pb-20">
      {/* 1. Hero Section */}
      <section className="relative pt-12 sm:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-8">
        {/* Glow backdrop blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-brand-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-semibold shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-brand-400" />
          <span>Next-Gen MERN + Google Gemini AI Interview Simulator</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-[1.1]">
          Simulate Real Tech & HR Interviews with <span className="gradient-text">Adaptive AI</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Master technical coding, system design, and behavioral questions tailored to your exact role & seniority. Get instant, bar-raiser AI evaluations, voice-to-text practice, and weak-spot diagnoses.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-bold text-base shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition-all transform hover:scale-105"
            >
              <span>Go to Your Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 via-brand-600 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-bold text-base shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition-all transform hover:scale-105"
              >
                <span>Start Free Interview Practice</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button
                type="button"
                onClick={handleDemoStart}
                disabled={demoLoading}
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-gray-900/80 hover:bg-gray-800 text-gray-200 border border-gray-700 font-semibold text-base flex items-center justify-center gap-2 transition-all hover:border-brand-400"
              >
                {demoLoading ? (
                  <Sparkles className="w-5 h-5 animate-spin text-brand-400" />
                ) : (
                  <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
                )}
                <span>1-Click Instant Demo</span>
              </button>
            </>
          )}
        </div>

        {/* Value Prop Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs text-gray-400">
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free Tier Google Gemini AI</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Live Speech-to-Text & TTS</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 10-Point Rubric AI Scoring</span>
        </div>
      </section>

      {/* 2. Interactive Mock Simulation Preview */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-gray-800 shadow-2xl relative overflow-hidden space-y-6">
          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="text-xs font-mono text-gray-400 ml-2">live-interview-room.sim</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Live AI Interviewer Active
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Question Preview */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-bold">
                  Question 2 of 5
                </span>
                <span className="px-2.5 py-0.5 rounded bg-gray-800 text-gray-300 text-xs">
                  Full Stack • System Design
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                "How do you design a secure JWT authentication flow with refresh token rotation to protect against XSS and CSRF?"
              </h3>
              <div className="p-4 rounded-xl bg-gray-950/80 border border-gray-800 text-xs font-mono text-gray-300 space-y-2">
                <p className="text-gray-400">// Candidate Voice Input Transcription:</p>
                <p className="text-emerald-300">
                  "I use short-lived access tokens stored in memory and HTTP-only, SameSite cookies for refresh tokens. When refreshing, I rotate the token in Redis to invalidate stolen sessions..."
                </p>
              </div>
            </div>

            {/* Right Instant Feedback Preview */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-gradient-to-b from-gray-900 to-[#121927] border border-gray-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-extrabold text-lg">
                    8.8
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-400 block">AI Evaluation</span>
                    <span className="text-xs font-semibold text-white">Strong Hire Rating</span>
                  </div>
                </div>
                <span className="text-[11px] text-gray-400">Time: 1m 45s</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-900/40 text-emerald-300">
                  ✓ <strong>Strength:</strong> Accurately isolated XSS threat via httpOnly cookie storage.
                </div>
                <div className="p-2.5 rounded-lg bg-rose-950/20 border border-rose-900/40 text-rose-300">
                  • <strong>Improvement:</strong> Mention CSRF double submit cookie defense.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Feature Pillars */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">Platform Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Everything You Need to Ace Tech Interviews</h2>
          <p className="text-sm text-gray-400">Engineered with bar-raising standards to bridge the gap between candidate preparation and real interview pressure.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card glass-card-hover rounded-2xl p-8 border border-gray-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Adaptive Question Synthesis</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Google Gemini generates hyper-targeted technical questions based on your specific role (Frontend, Backend, Full Stack, Data Analyst, DevOps) and seniority level.
            </p>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-8 border border-gray-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Live Voice-to-Text & TTS</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Practice answering out loud under realistic timed countdowns. The AI speaks questions aloud and transcribes your verbal responses in real time using the Web Speech API.
            </p>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-8 border border-gray-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Deep Analytics & Weak Areas</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Track your scores over time with interactive trend charts, radar proficiency graphs, and personalized weak topic roadmaps that tell you exactly what to revise.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Supported Tech Roles Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Target Engineering Tracks</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Custom Question Sets Across All Domains</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { title: 'Frontend Developer', desc: 'React, Next.js, Virtual DOM, CSS, Web Vitals' },
            { title: 'Backend Developer', desc: 'Node.js, Libuv, SQL/NoSQL, Redis, Message Queues' },
            { title: 'Full Stack Engineer', desc: 'MERN, Microservices, REST/GraphQL, Cloud' },
            { title: 'Data Analyst & ML', desc: 'Advanced SQL, Window Functions, Pandas, Metrics' },
            { title: 'System Design', desc: 'Distributed Caching, Sharding, Load Balancers' },
            { title: 'HR & Behavioral', desc: 'STAR Framework, Leadership, Conflict Resolution' },
            { title: 'DevOps & SRE', desc: 'Docker, Kubernetes, CI/CD Pipelines, Observability' },
            { title: 'DSA & Coding', desc: 'Algorithms, Data Structures, Complexity Analysis' },
          ].map((role, idx) => (
            <div key={idx} className="glass-card rounded-xl p-4 border border-gray-800 space-y-1 text-left">
              <h4 className="text-xs font-bold text-white">{role.title}</h4>
              <p className="text-[11px] text-gray-400">{role.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Bottom Banner CTA */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-700 text-white text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10 backdrop-blur-xs"></div>
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to Land Your Dream Tech Offer?</h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Start your first tailored AI interview simulation in under 30 seconds. No credit card required.
            </p>
            <div className="pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-gray-900 font-bold text-base hover:bg-gray-100 shadow-xl transition-all transform hover:scale-105"
              >
                <span>Create Free Candidate Account</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
