const mongoose = require('mongoose');

const interviewSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    experienceLevel: {
      type: String,
      required: true,
      enum: ['Fresher', '1-3 years', '3-5 years', '5+ years'],
    },
    interviewType: {
      type: String,
      required: true,
      enum: ['Technical', 'HR/Behavioral', 'Mixed', 'System Design', 'DSA'],
    },
    topicFocus: {
      type: String,
      default: '',
    },
    totalQuestions: {
      type: Number,
      default: 5,
      min: 1,
      max: 15,
    },
    status: {
      type: String,
      enum: ['in_progress', 'completed', 'abandoned'],
      default: 'in_progress',
    },
    overallScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
    },
    questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question',
      },
    ],
    performanceSummary: {
      strengths: [{ type: String }],
      areasForImprovement: [{ type: String }],
      keyRecommendations: [{ type: String }],
      verdict: {
        type: String,
        enum: ['Strong Hire', 'Hire', 'Leaning Hire', 'Needs Improvement', 'Not Ready'],
        default: 'Needs Improvement',
      },
      categoryScores: {
        technical: { type: Number, default: 0 },
        hr: { type: Number, default: 0 },
        systemDesign: { type: Number, default: 0 },
        problemSolving: { type: Number, default: 0 },
      },
    },
    timeLimitPerQuestionMinutes: {
      type: Number,
      default: 3,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
    },
    totalDurationSeconds: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);
