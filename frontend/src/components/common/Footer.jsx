import React from 'react';
import { Brain, Sparkles, Heart, Shield, Terminal, Cpu } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-gray-800/80 bg-[#0B0F19] text-gray-400 text-xs py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <Brain className="w-4 h-4" />
              </div>
              <span className="font-bold text-base text-white">Interview<span className="text-brand-400">AI</span></span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Full-stack AI Interview Preparation Platform powered by the MERN stack and Google Gemini AI. Practice real-time technical, system design, and behavioral questions with instant criteria-based scoring.
            </p>
            <div className="flex items-center gap-2 pt-1 text-gray-500">
              <Cpu className="w-4 h-4 text-brand-400" />
              <span>Built with MongoDB, Express, React, Node.js & Gemini 1.5/2.0 Flash</span>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-3">Interview Modes</h4>
            <ul className="space-y-2">
              <li className="hover:text-brand-400 cursor-pointer">Technical Coding & DSA</li>
              <li className="hover:text-brand-400 cursor-pointer">System Architecture Design</li>
              <li className="hover:text-brand-400 cursor-pointer">HR & STAR Behavioral</li>
              <li className="hover:text-brand-400 cursor-pointer">Role-Specific Simulations</li>
            </ul>
          </div>

          {/* Platform Tech */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-3">Capabilities</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-brand-400" /> Real-time Speech-to-Text</li>
              <li className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-indigo-400" /> AI Criteria-Based Scoring</li>
              <li className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-emerald-400" /> Weak Topic Roadmapping</li>
              <li className="flex items-center gap-1.5"><Brain className="w-3.5 h-3.5 text-amber-400" /> Free Tier Ready</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500">
          <p>© {new Date().getFullYear()} InterviewAI Platform. Engineered with high standards for ambitious software engineers.</p>
          <div className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for technical interview mastery.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
