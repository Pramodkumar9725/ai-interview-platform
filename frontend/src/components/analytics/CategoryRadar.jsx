import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from 'recharts';
import { ShieldCheck, Crosshair } from 'lucide-react';

export const CategoryRadar = ({ data = [] }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-indigo-400" />
            <span>Core Competencies Radar</span>
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Strength breakdown across key interview dimensions</p>
        </div>
      </div>

      <div className="h-64 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
            <PolarGrid stroke="#1f2937" />
            <PolarAngleAxis dataKey="category" stroke="#9ca3af" tick={{ fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 10]} stroke="#4b5563" tick={{ fontSize: 9 }} />
            <Radar
              name="Proficiency"
              dataKey="score"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.4}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-gray-900 border border-gray-700 px-3 py-2 rounded-xl text-xs shadow-xl">
                      <p className="font-semibold text-white">{payload[0].payload.category}</p>
                      <p className="text-indigo-400 font-bold">Score: {payload[0].value} / 10</p>
                    </div>
                  );
                }
                return null;
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
