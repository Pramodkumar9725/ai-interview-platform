import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TrendingUp, Award } from 'lucide-react';

export const ScoreChart = ({ data = [] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-6 border border-gray-800 flex flex-col items-center justify-center min-h-[260px] text-center">
        <TrendingUp className="w-8 h-8 text-gray-600 mb-2" />
        <p className="text-sm font-semibold text-gray-300">No session score history yet</p>
        <p className="text-xs text-gray-500 max-w-xs mt-1">
          Complete your first mock interview to start tracking your performance curve over time.
        </p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload;
      return (
        <div className="bg-gray-900 border border-gray-700 p-3 rounded-xl shadow-2xl text-xs space-y-1">
          <p className="font-bold text-white flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-brand-400" />
            <span>Score: {point.score} / 10</span>
          </p>
          <p className="text-gray-400">Date: {point.date}</p>
          <p className="text-brand-300 font-medium">Role: {point.role}</p>
          <p className="text-gray-400">Type: {point.type}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-brand-400" />
            <span>Score Progression Trend</span>
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Historical interview performance across sessions</p>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-semibold">
          {data.length} {data.length === 1 ? 'Session' : 'Sessions'} Logged
        </span>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0c8fe9" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#0c8fe9" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis dataKey="date" stroke="#6b7280" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 10]} stroke="#6b7280" tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#0c8fe9"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#scoreGradient)"
              dot={{ fill: '#38bdf8', stroke: '#0c8fe9', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#ffffff', stroke: '#0c8fe9', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
