import React from 'react';
import { Clock, AlertTriangle, Pause, Play } from 'lucide-react';

export const Timer = ({ formattedTime, isUrgent, progress, isActive, onTogglePause }) => {
  return (
    <div
      className={`glass-card rounded-2xl px-4 py-2.5 border flex items-center gap-3 transition-colors ${
        isUrgent
          ? 'border-rose-500/50 bg-rose-950/20 text-rose-300'
          : 'border-gray-800 text-gray-200'
      }`}
    >
      <div className="relative flex items-center justify-center">
        {isUrgent ? (
          <AlertTriangle className="w-5 h-5 text-rose-400 animate-bounce" />
        ) : (
          <Clock className={`w-5 h-5 ${isActive ? 'text-brand-400 animate-pulse' : 'text-gray-500'}`} />
        )}
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Time Remaining</span>
        </div>
        <span className={`font-mono text-base font-bold ${isUrgent ? 'text-rose-400' : 'text-white'}`}>
          {formattedTime}
        </span>
      </div>

      {/* Progress mini bar */}
      <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden hidden sm:block">
        <div
          className={`h-full transition-all duration-1000 ${
            isUrgent ? 'bg-rose-500' : 'bg-brand-500'
          }`}
          style={{ width: `${100 - progress}%` }}
        />
      </div>

      {onTogglePause && (
        <button
          type="button"
          onClick={onTogglePause}
          title={isActive ? 'Pause timer' : 'Resume timer'}
          className="p-1 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
        >
          {isActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-brand-400" />}
        </button>
      )}
    </div>
  );
};
