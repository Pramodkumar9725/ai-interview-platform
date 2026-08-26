import React, { createContext, useContext, useState, useEffect } from 'react';
import { interviewService } from '../services/interviewService';

const InterviewContext = createContext(null);

export const InterviewProvider = ({ children }) => {
  const [session, setSession] = useState(() => {
    try {
      const saved = localStorage.getItem('active_interview_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeQuestionIndex, setActiveQuestionIndex] = useState(() => {
    try {
      const saved = localStorage.getItem('active_question_index');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [isEvaluating, setIsEvaluating] = useState(false);
  const [lastFeedback, setLastFeedback] = useState(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    if (session) {
      localStorage.setItem('active_interview_session', JSON.stringify(session));
      localStorage.setItem('active_question_index', activeQuestionIndex.toString());
    } else {
      localStorage.removeItem('active_interview_session');
      localStorage.removeItem('active_question_index');
    }
  }, [session, activeQuestionIndex]);

  const startSession = async (config) => {
    const res = await interviewService.startInterview(config);
    setSession(res.session);
    setActiveQuestionIndex(0);
    setLastFeedback(null);
    setShowFeedbackModal(false);
    return res.session;
  };

  const submitAnswer = async ({ userAnswer, timeTakenSeconds, isSkipped = false }) => {
    if (!session || !session.questions[activeQuestionIndex]) return;

    const currentQuestion = session.questions[activeQuestionIndex];
    setIsEvaluating(true);

    try {
      const res = await interviewService.submitAnswer(session._id, currentQuestion._id, {
        userAnswer,
        timeTakenSeconds,
        isSkipped,
      });

      // Update question in local session state
      const updatedQuestions = [...session.questions];
      updatedQuestions[activeQuestionIndex] = res.question;

      const updatedSession = {
        ...session,
        questions: updatedQuestions,
      };

      setSession(updatedSession);
      setLastFeedback(res.question);
      setShowFeedbackModal(true);

      return res.question;
    } finally {
      setIsEvaluating(false);
    }
  };

  const nextQuestion = () => {
    setShowFeedbackModal(false);
    if (session && activeQuestionIndex < session.questions.length - 1) {
      setActiveQuestionIndex((prev) => prev + 1);
    }
  };

  const completeSession = async () => {
    if (!session) return;
    const res = await interviewService.completeInterview(session._id);
    setSession(res.session);
    setShowFeedbackModal(false);
    return res.session;
  };

  const resetSession = () => {
    setSession(null);
    setActiveQuestionIndex(0);
    setLastFeedback(null);
    setShowFeedbackModal(false);
    localStorage.removeItem('active_interview_session');
    localStorage.removeItem('active_question_index');
  };

  return (
    <InterviewContext.Provider
      value={{
        session,
        setSession,
        activeQuestionIndex,
        setActiveQuestionIndex,
        currentQuestion: session?.questions?.[activeQuestionIndex] || null,
        totalQuestions: session?.questions?.length || 0,
        isEvaluating,
        lastFeedback,
        showFeedbackModal,
        setShowFeedbackModal,
        startSession,
        submitAnswer,
        nextQuestion,
        completeSession,
        resetSession,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
};

export const useInterview = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error('useInterview must be used within an InterviewProvider');
  }
  return context;
};
