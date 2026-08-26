const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    totalSessions: {
      type: Number,
      default: 0,
    },
    completedSessions: {
      type: Number,
      default: 0,
    },
    totalQuestionsAttempted: {
      type: Number,
      default: 0,
    },
    averageScore: {
      type: Number,
      default: 0,
    },
    highestScore: {
      type: Number,
      default: 0,
    },
    totalInterviewTimeMinutes: {
      type: Number,
      default: 0,
    },
    categoryStats: {
      technical: {
        totalAttempted: { type: Number, default: 0 },
        averageScore: { type: Number, default: 0 },
      },
      hr: {
        totalAttempted: { type: Number, default: 0 },
        averageScore: { type: Number, default: 0 },
      },
      systemDesign: {
        totalAttempted: { type: Number, default: 0 },
        averageScore: { type: Number, default: 0 },
      },
      dsa: {
        totalAttempted: { type: Number, default: 0 },
        averageScore: { type: Number, default: 0 },
      },
      problemSolving: {
        totalAttempted: { type: Number, default: 0 },
        averageScore: { type: Number, default: 0 },
      },
    },
    scoreHistory: [
      {
        sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'InterviewSession' },
        date: { type: Date, default: Date.now },
        score: { type: Number, required: true },
        role: { type: String },
        interviewType: { type: String },
      },
    ],
    weakTopics: [
      {
        topic: { type: String, required: true },
        occurrences: { type: Number, default: 1 },
        averageScore: { type: Number, default: 0 },
        recommendation: { type: String },
      },
    ],
    strongTopics: [
      {
        topic: { type: String, required: true },
        occurrences: { type: Number, default: 1 },
        averageScore: { type: Number, default: 0 },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Analytics', analyticsSchema);
