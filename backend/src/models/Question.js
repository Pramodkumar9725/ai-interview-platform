const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'InterviewSession',
      required: true,
      index: true,
    },
    orderIndex: {
      type: Number,
      required: true,
      default: 1,
    },
    questionText: {
      type: String,
      required: [true, 'Question text is required'],
    },
    category: {
      type: String,
      enum: ['Technical', 'HR/Behavioral', 'System Design', 'DSA', 'Problem Solving', 'Situational'],
      default: 'Technical',
    },
    topic: {
      type: String,
      default: 'General',
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    expectedKeyPoints: [
      {
        type: String,
      },
    ],
    userAnswer: {
      type: String,
      default: '',
    },
    answerStatus: {
      type: String,
      enum: ['pending', 'answered', 'skipped'],
      default: 'pending',
    },
    timeTakenSeconds: {
      type: Number,
      default: 0,
    },
    score: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },
    feedback: {
      summary: {
        type: String,
        default: '',
      },
      scoreBreakdown: {
        technicalAccuracy: { type: Number, default: 0 },
        clarity: { type: Number, default: 0 },
        depth: { type: Number, default: 0 },
        structure: { type: Number, default: 0 },
      },
      strengths: [
        {
          type: String,
        },
      ],
      weaknesses: [
        {
          type: String,
        },
      ],
      idealAnswer: {
        type: String,
        default: '',
      },
      actionableTips: [
        {
          type: String,
        },
      ],
    },
    evaluatedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Question', questionSchema);
