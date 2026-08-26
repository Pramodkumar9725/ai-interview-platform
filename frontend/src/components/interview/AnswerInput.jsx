import React, { useState, useEffect } from 'react';
import {
  Send,
  SkipForward,
  Trash2,
  Code2,
  FileText,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { VoiceRecorder } from './VoiceRecorder';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';

export const AnswerInput = ({
  onSubmit,
  onSkip,
  isSubmitting,
  timeTakenSeconds,
}) => {
  const [typedText, setTypedText] = useState('');
  const [isCodeMode, setIsCodeMode] = useState(false);

  const {
    isListening,
    transcript,
    isSupported,
    error: speechError,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition();

  // Synchronize speech transcript into typedText seamlessly
  useEffect(() => {
    if (transcript) {
      setTypedText((prev) => {
        // If typing was empty, set directly; else append
        if (!prev) return transcript;
        return transcript;
      });
    }
  }, [transcript]);

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleClear = () => {
    setTypedText('');
    resetTranscript();
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (isListening) stopListening();
    onSubmit({
      userAnswer: typedText.trim(),
      timeTakenSeconds,
      isSkipped: false,
    });
  };

  const handleSkip = () => {
    if (isListening) stopListening();
    onSkip();
  };

  const wordCount = typedText.trim() ? typedText.trim().split(/\s+/).length : 0;

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800 space-y-4 shadow-2xl">
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800/80 pb-3">
        <div className="flex items-center gap-3">
          <VoiceRecorder
            isListening={isListening}
            onToggle={handleVoiceToggle}
            isSupported={isSupported}
            error={speechError}
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Format mode toggle */}
          <div className="flex items-center bg-gray-900 border border-gray-800 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setIsCodeMode(false)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                !isCodeMode ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Standard</span>
            </button>
            <button
              type="button"
              onClick={() => setIsCodeMode(true)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                isCodeMode ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Code / Structured</span>
            </button>
          </div>

          {typedText && (
            <button
              type="button"
              onClick={handleClear}
              title="Clear answer text"
              className="p-1.5 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Answer Text Area */}
      <div className="relative">
        <textarea
          rows={isCodeMode ? 10 : 8}
          value={typedText}
          onChange={(e) => setTypedText(e.target.value)}
          placeholder={
            isCodeMode
              ? '// Write your technical explanation, pseudo-code, or architecture schema here...\nfunction solution() {\n  // Implementation\n}'
              : 'Speak into your microphone or type your response here. Aim to be structured: state the core concept, describe technical mechanics, address trade-offs, and cite examples...'
          }
          className={`w-full p-4 rounded-xl bg-gray-950/80 border border-gray-800 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-brand-500 transition-colors text-sm sm:text-base leading-relaxed resize-y ${
            isCodeMode ? 'font-mono text-sm' : 'font-sans'
          }`}
          disabled={isSubmitting}
        />

        {/* Word count pill */}
        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-gray-900/90 border border-gray-800 text-[11px] text-gray-400 backdrop-blur-sm pointer-events-none">
          {wordCount} words • {typedText.length} chars
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={handleSkip}
          disabled={isSubmitting}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-gray-700 bg-gray-900/80 hover:bg-gray-800 text-gray-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
        >
          <SkipForward className="w-4 h-4" />
          <span>Skip Question</span>
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting || !typedText.trim()}
          className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-brand-500 via-brand-600 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-bold text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2.5 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? (
            <>
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>AI Evaluating Answer...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit for AI Evaluation</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
