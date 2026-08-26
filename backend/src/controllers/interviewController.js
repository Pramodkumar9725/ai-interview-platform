const InterviewSession = require('../models/InterviewSession');
const Question = require('../models/Question');
const Analytics = require('../models/Analytics');
const aiService = require('../services/aiService');
const { isDbConnected } = require('../config/db');
const memoryStore = require('../utils/memoryStore');

/**
 * @desc    Start a new interview session & generate questions via AI
 * @route   POST /api/interviews/start
 * @access  Private
 */
const startInterview = async (req, res, next) => {
  try {
    const {
      role = req.user.targetRole || 'Full Stack Developer',
      experienceLevel = req.user.experienceLevel || '1-3 years',
      interviewType = req.user.preferredInterviewType || 'Mixed',
      topicFocus = '',
      totalQuestions = 5,
      timeLimitPerQuestionMinutes = 3,
    } = req.body;

    const numQuestions = Math.min(Math.max(parseInt(totalQuestions, 10) || 5, 1), 10);
    const customApiKey = req.user.customGeminiKey || '';

    // 1. Generate questions via AI engine (Gemini API)
    const rawQuestions = await aiService.generateInterviewQuestions({
      role,
      experienceLevel,
      interviewType,
      topicFocus,
      count: numQuestions,
      customApiKey,
    });

    if (isDbConnected()) {
      // Create session in MongoDB
      const session = await InterviewSession.create({
        userId: req.user._id,
        role,
        experienceLevel,
        interviewType,
        topicFocus,
        totalQuestions: numQuestions,
        timeLimitPerQuestionMinutes,
        status: 'in_progress',
        startedAt: new Date(),
      });

      const questionDocs = await Promise.all(
        rawQuestions.map((q, idx) =>
          Question.create({
            sessionId: session._id,
            orderIndex: idx + 1,
            questionText: q.questionText,
            category: q.category || 'Technical',
            topic: q.topic || 'General',
            difficulty: q.difficulty || (experienceLevel === 'Fresher' ? 'Easy' : 'Medium'),
            expectedKeyPoints: q.expectedKeyPoints || [],
            answerStatus: 'pending',
          })
        )
      );

      session.questions = questionDocs.map((doc) => doc._id);
      await session.save();

      const populatedSession = await InterviewSession.findById(session._id).populate('questions');

      return res.status(201).json({
        success: true,
        message: 'Interview session generated and initialized.',
        session: populatedSession,
      });
    } else {
      // In-Memory fallback
      const session = await memoryStore.createSession({
        userId: req.user._id,
        role,
        experienceLevel,
        interviewType,
        topicFocus,
        totalQuestions: numQuestions,
        timeLimitPerQuestionMinutes,
        status: 'in_progress',
        startedAt: new Date(),
      });

      const questionIds = [];
      for (let idx = 0; idx < rawQuestions.length; idx++) {
        const q = rawQuestions[idx];
        const qDoc = await memoryStore.createQuestion({
          sessionId: session._id,
          orderIndex: idx + 1,
          questionText: q.questionText,
          category: q.category || 'Technical',
          topic: q.topic || 'General',
          difficulty: q.difficulty || (experienceLevel === 'Fresher' ? 'Easy' : 'Medium'),
          expectedKeyPoints: q.expectedKeyPoints || [],
          answerStatus: 'pending',
        });
        questionIds.push(qDoc._id);
      }

      session.questions = questionIds;
      await memoryStore.updateSession(session._id, { questions: questionIds });

      const populated = await memoryStore.findSessionById(session._id);

      return res.status(201).json({
        success: true,
        message: 'Interview session generated and initialized.',
        session: populated,
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Submit answer to a question and get instant AI evaluation
 * @route   POST /api/interviews/:sessionId/questions/:questionId/answer
 * @access  Private
 */
const submitQuestionAnswer = async (req, res, next) => {
  try {
    const { sessionId, questionId } = req.params;
    const { userAnswer, timeTakenSeconds = 0, isSkipped = false } = req.body;

    let session = null;
    let question = null;

    if (isDbConnected()) {
      session = await InterviewSession.findOne({ _id: sessionId, userId: req.user._id });
      if (session) {
        question = await Question.findOne({ _id: questionId, sessionId: session._id });
      }
    } else {
      session = await memoryStore.findSessionById(sessionId);
      if (session) {
        question = await memoryStore.findQuestionById(questionId);
      }
    }

    if (!session) {
      return res.status(404).json({ success: false, message: 'Interview session not found' });
    }

    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    const customApiKey = req.user.customGeminiKey || '';

    let evaluation;
    if (isSkipped) {
      evaluation = {
        score: 0,
        summary: 'Question was skipped by candidate.',
        scoreBreakdown: { technicalAccuracy: 0, clarity: 0, depth: 0, structure: 0 },
        strengths: [],
        weaknesses: ['Question was not attempted.'],
        idealAnswer: `An ideal answer should cover: ${question.expectedKeyPoints?.join(', ') || 'key principles and architecture.'}`,
        actionableTips: ['Attempting partial solutions is better than skipping in real interviews.'],
      };
      question.answerStatus = 'skipped';
    } else {
      evaluation = await aiService.evaluateUserAnswer({
        question,
        userAnswer: userAnswer || '',
        role: session.role,
        experienceLevel: session.experienceLevel,
        category: question.category,
        customApiKey,
      });
      question.answerStatus = 'answered';
    }

    question.userAnswer = userAnswer || '';
    question.timeTakenSeconds = timeTakenSeconds;
    question.score = evaluation.score;
    question.feedback = {
      summary: evaluation.summary,
      scoreBreakdown: evaluation.scoreBreakdown,
      strengths: evaluation.strengths,
      weaknesses: evaluation.weaknesses,
      idealAnswer: evaluation.idealAnswer,
      actionableTips: evaluation.actionableTips,
    };
    question.evaluatedAt = new Date();

    if (isDbConnected()) {
      await question.save();
    } else {
      await memoryStore.updateQuestion(question._id, question);
    }

    res.status(200).json({
      success: true,
      message: 'Answer evaluated successfully',
      question,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Complete interview session, generate summary report, update analytics
 * @route   POST /api/interviews/:sessionId/complete
 * @access  Private
 */
const completeInterview = async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    let session = null;
    if (isDbConnected()) {
      session = await InterviewSession.findOne({ _id: sessionId, userId: req.user._id }).populate('questions');
    } else {
      session = await memoryStore.findSessionById(sessionId);
    }

    if (!session) {
      return res.status(404).json({ success: false, message: 'Interview session not found' });
    }

    const answeredQuestions = session.questions.filter((q) => q.answerStatus !== 'pending');
    const totalScore = answeredQuestions.reduce((acc, q) => acc + (q.score || 0), 0);
    const averageScore = answeredQuestions.length > 0 ? totalScore / answeredQuestions.length : 0;
    const roundedOverallScore = Math.round(averageScore * 10) / 10;

    const totalDurationSeconds = answeredQuestions.reduce(
      (acc, q) => acc + (q.timeTakenSeconds || 0),
      0
    );

    const customApiKey = req.user.customGeminiKey || '';

    const summaryData = await aiService.generateSessionSummary({
      role: session.role,
      experienceLevel: session.experienceLevel,
      interviewType: session.interviewType,
      questionResults: session.questions.map((q) => ({
        question: q.questionText,
        category: q.category,
        score: q.score,
        feedbackSummary: q.feedback?.summary,
        strengths: q.feedback?.strengths,
        weaknesses: q.feedback?.weaknesses,
      })),
      customApiKey,
    });

    session.status = 'completed';
    session.overallScore = roundedOverallScore;
    session.totalDurationSeconds = totalDurationSeconds;
    session.completedAt = new Date();
    session.performanceSummary = {
      strengths: summaryData.strengths || [],
      areasForImprovement: summaryData.areasForImprovement || [],
      keyRecommendations: summaryData.keyRecommendations || [],
      verdict: summaryData.verdict || (roundedOverallScore >= 7.0 ? 'Hire' : 'Needs Improvement'),
      categoryScores: summaryData.categoryScores || {},
    };

    if (isDbConnected()) {
      await session.save();
    } else {
      await memoryStore.updateSession(session._id, session);
      await memoryStore.updateAnalytics(req.user._id, {
        totalSessions: (session.totalQuestions || 1),
        completedSessions: 1,
        averageScore: roundedOverallScore,
        highestScore: roundedOverallScore,
        scoreHistory: [
          { sessionId: session._id, date: new Date(), score: roundedOverallScore, role: session.role, interviewType: session.interviewType }
        ]
      });
    }

    res.status(200).json({
      success: true,
      message: 'Interview session completed and performance evaluated!',
      session,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get details of a single interview session
 * @route   GET /api/interviews/:sessionId
 * @access  Private
 */
const getSessionById = async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    let session = null;
    if (isDbConnected()) {
      session = await InterviewSession.findOne({ _id: sessionId, userId: req.user._id }).populate('questions');
    } else {
      session = await memoryStore.findSessionById(sessionId);
    }

    if (!session) {
      return res.status(404).json({ success: false, message: 'Interview session not found' });
    }

    res.status(200).json({
      success: true,
      session,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user interview session history
 * @route   GET /api/interviews
 * @access  Private
 */
const getUserSessions = async (req, res, next) => {
  try {
    const { status, limit = 20, page = 1 } = req.query;

    if (isDbConnected()) {
      const filter = { userId: req.user._id };
      if (status) filter.status = status;

      const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
      const sessions = await InterviewSession.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit, 10))
        .populate('questions');

      const total = await InterviewSession.countDocuments(filter);

      return res.status(200).json({
        success: true,
        count: sessions.length,
        total,
        currentPage: parseInt(page, 10),
        totalPages: Math.ceil(total / parseInt(limit, 10)),
        sessions,
      });
    } else {
      const sessions = await memoryStore.findSessionsByUserId(req.user._id);
      return res.status(200).json({
        success: true,
        count: sessions.length,
        total: sessions.length,
        currentPage: 1,
        totalPages: 1,
        sessions,
      });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  startInterview,
  submitQuestionAnswer,
  completeInterview,
  getSessionById,
  getUserSessions,
};
