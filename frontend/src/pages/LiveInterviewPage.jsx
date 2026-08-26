import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInterview } from '../context/InterviewContext';
import { QuestionCard } from '../components/interview/QuestionCard';
import { AnswerInput } from '../components/interview/AnswerInput';
import { Timer } from '../components/interview/Timer';
import { InstantFeedbackModal } from '../components/interview/InstantFeedbackModal';
import { useTimer } from '../hooks/useTimer';
import {
  Brain,
  Sparkles,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Flame,
} from 'lucide-react';

export const LiveInterviewPage = () => {
  const {
    session,
    currentQuestion,
    activeQuestionIndex,
    totalQuestions,
    isEvaluating,
    lastFeedback,
    showFeedbackModal,
    submitAnswer,
    nextQuestion,
    completeSession,
    resetSession,
  } = useInterview();

  const navigate = useNavigate();

  // If no active session, redirect to setup
  useEffect(() => {
    if (!session) {
      navigate('/interview/setup');
    }
  }, [session, navigate]);

  const timeLimitSeconds = (session?.timeLimitPerQuestionMinutes || 3) * 60;

  // Handle timer countdown
  const handleTimerExpire = () => {
    // Auto submit partial answer or mark expired
    console.log('Timer expired for active question.');
  };

  const {
    secondsRemaining,
    elapsedSeconds,
    formattedTime,
    isUrgent,
    progress: timerProgress,
    isActive: isTimerActive,
    pause: pauseTimer,
    start: startTimer,
    reset: resetTimer,
  } = useTimer({
    initialSeconds: timeLimitSeconds,
    onExpire: handleTimerExpire,
    autoStart: true,
  });

  // Reset timer on question change
  useEffect(() => {
    resetTimer(timeLimitSeconds);
    startTimer();
  }, [activeQuestionIndex, timeLimitSeconds, resetTimer, startTimer]);

  if (!session || !currentQuestion) {
    return null;
  }

  const isLastQuestion = activeQuestionIndex >= totalQuestions - 1;

  const handleSubmitAnswer = async ({ userAnswer, timeTakenSeconds, isSkipped }) => {
    pauseTimer();
    await submitAnswer({
      userAnswer,
      timeTakenSeconds: elapsedSeconds,
      isSkipped,
    });
  };

  const handleNextFromFeedback = async () => {
    if (isLastQuestion) {
      const completedSession = await completeSession();
      navigate('/interview/results', { state: { session: completedSession } });
    } else {
      nextQuestion();
    }
  };

  const handleExit = () => {
    if (
      window.confirm(
        'Are you sure you want to exit this interview session? Your progress will be saved in your history.'
      )
    ) {
      resetSession();
      navigate('/dashboard');
    }
  };

  const progressPercent = Math.round(((activeQuestionIndex) / totalQuestions) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fade-in">
      {/* 1. Top HUD bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-gray-900/90 border border-gray-800 shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExit}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
            title="Exit Interview Room"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white tracking-tight">{session.role}</span>
              <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 text-[10px] font-bold">
                {session.interviewType}
              </span>
            </div>
            <p className="text-[11px] text-gray-400">
              Seniority: {session.experienceLevel} • Focus: {session.topicFocus || 'Standard'}
            </p>
          </div>
        </div>

        {/* Timer HUD */}
        <div className="flex items-center gap-4">
          <Timer
            formattedTime={formattedTime}
            isUrgent={isUrgent}
            progress={timerProgress}
            isActive={isTimerActive}
            onTogglePause={() => (isTimerActive ? pauseTimer() : startTimer())}
          />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-gray-400 font-medium">
          <span>Question Progress</span>
          <span className="text-brand-400 font-bold">
            {activeQuestionIndex + 1} of {totalQuestions} ({progressPercent}%)
          </span>
        </div>
        <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden border border-gray-800">
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-indigo-500 transition-all duration-500"
            style={{ width: `${Math.max(5, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* 2. Main Question Card */}
      <QuestionCard
        question={currentQuestion}
        currentIndex={activeQuestionIndex}
        totalQuestions={totalQuestions}
      />

      {/* 3. Voice & Typed Answer Editor */}
      <AnswerInput
        onSubmit={handleSubmitAnswer}
        onSkip={() => handleSubmitAnswer({ userAnswer: '', timeTakenSeconds: elapsedSeconds, isSkipped: true })}
        isSubmitting={isEvaluating}
        timeTakenSeconds={elapsedSeconds}
      />

      {/* 4. Instant AI Feedback Modal */}
      <InstantFeedbackModal
        isOpen={showFeedbackModal}
        feedbackData={lastFeedback}
        onNext={handleNextFromFeedback}
        isLastQuestion={isLastQuestion}
      />
    </div>
  );
};
