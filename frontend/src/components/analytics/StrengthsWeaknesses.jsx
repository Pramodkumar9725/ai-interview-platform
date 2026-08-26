import React from 'react';
import { AlertTriangle, CheckCircle2, BookOpen, Sparkles, Target } from 'lucide-react';

export const StrengthsWeaknesses = ({ weakTopics = [], strongTopics = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Weak Topics Analysis */}
      <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <AlertTriangle className="w-4 h-4" />
            <span>Target Weak Areas & Action Items</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] font-semibold">
            {weakTopics.length} Focus Areas
          </span>
        </div>

        {weakTopics.length === 0 ? (
          <div className="p-6 text-center text-gray-500 text-xs">
            No persistent weak topics identified yet. Keep interviewing to calibrate!
          </div>
        ) : (
          <div className="space-y-3">
            {weakTopics.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-900/30 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                    {item.topic}
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                    Avg Score: {item.averageScore}/10
                  </span>
                </div>
                {item.recommendation && (
                  <p className="text-[11px] text-gray-300 flex items-start gap-1.5 pt-0.5">
                    <BookOpen className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span><strong className="text-rose-300">AI Tip:</strong> {item.recommendation}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Strong Mastery Topics */}
      <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>Demonstrated Strong Competencies</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">
            {strongTopics.length} Mastered
          </span>
        </div>

        {strongTopics.length === 0 ? (
          <div className="p-6 text-center text-gray-500 text-xs">
            Score above 8.0/10 in sessions to establish high-confidence strengths here.
          </div>
        ) : (
          <div className="space-y-3">
            {strongTopics.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/30 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-xs font-bold text-white">{item.topic}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-400">{item.occurrences}x Tested</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                    {item.averageScore}/10
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
