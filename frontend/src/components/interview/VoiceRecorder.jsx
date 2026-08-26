import React from 'react';
import { Mic, MicOff, AlertCircle, Radio } from 'lucide-react';

export const VoiceRecorder = ({ isListening, onToggle, isSupported, error }) => {
  if (!isSupported) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-900/80 border border-gray-800 text-xs text-gray-400">
        <AlertCircle className="w-4 h-4 text-amber-400" />
        <span>Voice-to-text not supported in this browser (use Chrome/Edge for voice input).</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onToggle}
        className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-md ${
          isListening
            ? 'bg-rose-500 text-white shadow-rose-500/30 animate-pulse'
            : 'bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700'
        }`}
      >
        {isListening ? (
          <>
            <MicOff className="w-4 h-4 text-white" />
            <span>Stop Recording Voice</span>
          </>
        ) : (
          <>
            <Mic className="w-4 h-4 text-brand-400" />
            <span>Record Voice Answer</span>
          </>
        )}
      </button>

      {/* Live Audio Visualizer Bars when listening */}
      {isListening && (
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
          <Radio className="w-3.5 h-3.5 text-rose-400 animate-spin" />
          <span className="text-[11px] font-medium text-rose-300 mr-1">Listening Live</span>
          <div className="flex items-center gap-0.5 h-4">
            <span className="w-1 h-3 bg-rose-400 rounded-full animate-pulse"></span>
            <span className="w-1 h-4 bg-rose-400 rounded-full animate-pulse delay-75"></span>
            <span className="w-1 h-2 bg-rose-400 rounded-full animate-pulse delay-150"></span>
            <span className="w-1 h-4 bg-rose-400 rounded-full animate-pulse delay-100"></span>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1 text-[11px] text-amber-400">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Microphone: {error}</span>
        </div>
      )}
    </div>
  );
};
