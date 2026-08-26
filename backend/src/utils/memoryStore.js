/**
 * In-Memory fallback store for zero-friction local development
 * Ensures 100% reliability even if MongoDB Atlas is unreachable (e.g. ISP blocks port 27017)
 */

const bcrypt = require('bcryptjs');

class MemoryStore {
  constructor() {
    this.users = new Map();
    this.sessions = new Map();
    this.questions = new Map();
    this.analytics = new Map();

    this._seedDemoData();
  }

  async _seedDemoData() {
    const demoId = 'demo-candidate-12345';
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('DemoPassword123!', salt);

    const demoUser = {
      _id: demoId,
      id: demoId,
      name: 'Alex Johnson (Demo)',
      email: 'demo.candidate@ai-interview.io',
      password: passwordHash,
      targetRole: 'Full Stack Developer',
      experienceLevel: '1-3 years',
      preferredInterviewType: 'Mixed',
      bio: 'Full Stack Engineer preparing for high-impact technical interviews.',
      customGeminiKey: '',
      createdAt: new Date(),
      updatedAt: new Date(),
      comparePassword: async function (candidatePassword) {
        return await bcrypt.compare(candidatePassword, this.password);
      },
      toJSON: function () {
        const copy = { ...this };
        delete copy.password;
        delete copy.customGeminiKey;
        return copy;
      },
    };

    this.users.set(demoId, demoUser);

    // Seed sample analytics
    this.analytics.set(demoId, {
      userId: demoId,
      totalSessions: 3,
      completedSessions: 3,
      totalQuestionsAttempted: 15,
      averageScore: 7.8,
      highestScore: 8.9,
      totalInterviewTimeMinutes: 45,
      categoryStats: {
        technical: { totalAttempted: 8, averageScore: 8.1 },
        hr: { totalAttempted: 4, averageScore: 7.9 },
        systemDesign: { totalAttempted: 3, averageScore: 7.2 },
      },
      scoreHistory: [
        { sessionId: 'sess-1', score: 6.8, date: new Date(Date.now() - 6 * 86400000), role: 'Full Stack Developer', interviewType: 'Technical' },
        { sessionId: 'sess-2', score: 7.5, date: new Date(Date.now() - 3 * 86400000), role: 'Full Stack Developer', interviewType: 'Mixed' },
        { sessionId: 'sess-3', score: 8.9, date: new Date(Date.now() - 1 * 86400000), role: 'Full Stack Developer', interviewType: 'HR/Behavioral' },
      ],
      weakTopics: [
        { topic: 'System Design Rate Limiting', occurrences: 2, averageScore: 6.2, recommendation: 'Review sliding window rate limiters in Redis' },
        { topic: 'Database Indexing Trade-offs', occurrences: 1, averageScore: 6.8, recommendation: 'Study compound index ESR ordering rules' }
      ],
      strongTopics: [
        { topic: 'React Reconciliation & Hooks', occurrences: 3, averageScore: 9.0 },
        { topic: 'Behavioral STAR Framework', occurrences: 2, averageScore: 8.8 }
      ],
      recentSessions: [
        {
          _id: 'sess-3',
          role: 'Full Stack Developer',
          experienceLevel: '1-3 years',
          interviewType: 'HR/Behavioral',
          overallScore: 8.9,
          status: 'completed',
          totalQuestions: 5,
          totalDurationSeconds: 680,
          createdAt: new Date(Date.now() - 1 * 86400000),
          performanceSummary: {
            verdict: 'Strong Hire',
            executiveSummary: 'Demonstrated articulate leadership principles and structured STAR methodology.',
            strengths: ['Conflict resolution narrative', 'Quantifiable project outcomes'],
            keyRecommendations: ['Continue practicing time-constrained answers.'],
          },
        },
        {
          _id: 'sess-2',
          role: 'Full Stack Developer',
          experienceLevel: '1-3 years',
          interviewType: 'Mixed',
          overallScore: 7.5,
          status: 'completed',
          totalQuestions: 5,
          totalDurationSeconds: 820,
          createdAt: new Date(Date.now() - 3 * 86400000),
          performanceSummary: {
            verdict: 'Hire',
            executiveSummary: 'Good balance across frontend and backend architecture.',
            strengths: ['Strong React hooks understanding', 'RESTful API principles'],
            keyRecommendations: ['Deep dive into distributed cache invalidation patterns.'],
          },
        }
      ]
    });
  }

  // Users
  async findUserByEmail(email) {
    const normalized = email.toLowerCase().trim();
    for (const user of this.users.values()) {
      if (user.email.toLowerCase().trim() === normalized) {
        return user;
      }
    }
    return null;
  }

  async findUserById(id) {
    return this.users.get(id.toString()) || null;
  }

  async createUser(userData) {
    const id = 'user-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(userData.password, salt);

    const user = {
      _id: id,
      id,
      name: userData.name,
      email: userData.email,
      password: passwordHash,
      targetRole: userData.targetRole || 'Full Stack Developer',
      experienceLevel: userData.experienceLevel || '1-3 years',
      preferredInterviewType: userData.preferredInterviewType || 'Mixed',
      bio: userData.bio || '',
      customGeminiKey: userData.customGeminiKey || '',
      createdAt: new Date(),
      updatedAt: new Date(),
      comparePassword: async function (candidatePassword) {
        return await bcrypt.compare(candidatePassword, this.password);
      },
      toJSON: function () {
        const copy = { ...this };
        delete copy.password;
        delete copy.customGeminiKey;
        return copy;
      },
    };

    this.users.set(id, user);

    // Init analytics
    this.analytics.set(id, {
      userId: id,
      totalSessions: 0,
      completedSessions: 0,
      totalQuestionsAttempted: 0,
      averageScore: 0,
      highestScore: 0,
      totalInterviewTimeMinutes: 0,
      categoryStats: {
        technical: { totalAttempted: 0, averageScore: 0 },
        hr: { totalAttempted: 0, averageScore: 0 },
        systemDesign: { totalAttempted: 0, averageScore: 0 },
      },
      scoreHistory: [],
      weakTopics: [],
      strongTopics: [],
      recentSessions: [],
    });

    return user;
  }

  // Sessions & Questions
  async createSession(sessionData) {
    const id = 'session-' + Date.now();
    const session = {
      _id: id,
      id,
      ...sessionData,
      questions: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.sessions.set(id, session);
    return session;
  }

  async findSessionById(id) {
    const session = this.sessions.get(id.toString());
    if (!session) return null;

    // populate questions
    const questionList = [];
    for (const qId of session.questions) {
      const q = this.questions.get(qId.toString());
      if (q) questionList.push(q);
    }
    return {
      ...session,
      questions: questionList,
    };
  }

  async findSessionsByUserId(userId) {
    const list = [];
    for (const session of this.sessions.values()) {
      if (session.userId.toString() === userId.toString()) {
        const populated = await this.findSessionById(session._id);
        list.push(populated);
      }
    }
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async createQuestion(qData) {
    const id = 'q-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);
    const question = {
      _id: id,
      id,
      ...qData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.questions.set(id, question);
    return question;
  }

  async findQuestionById(id) {
    return this.questions.get(id.toString()) || null;
  }

  async updateQuestion(id, updates) {
    const q = this.questions.get(id.toString());
    if (!q) return null;
    const updated = { ...q, ...updates, updatedAt: new Date() };
    this.questions.set(id.toString(), updated);
    return updated;
  }

  async updateSession(id, updates) {
    const s = this.sessions.get(id.toString());
    if (!s) return null;
    const updated = { ...s, ...updates, updatedAt: new Date() };
    this.sessions.set(id.toString(), updated);
    return updated;
  }

  async getAnalytics(userId) {
    let a = this.analytics.get(userId.toString());
    if (!a) {
      a = {
        userId: userId.toString(),
        totalSessions: 0,
        completedSessions: 0,
        totalQuestionsAttempted: 0,
        averageScore: 0,
        highestScore: 0,
        totalInterviewTimeMinutes: 0,
        scoreHistory: [],
        weakTopics: [],
        strongTopics: [],
        recentSessions: [],
      };
      this.analytics.set(userId.toString(), a);
    }
    return a;
  }

  async updateAnalytics(userId, updates) {
    const a = await this.getAnalytics(userId);
    const updated = { ...a, ...updates, updatedAt: new Date() };
    this.analytics.set(userId.toString(), updated);
    return updated;
  }
}

const memoryStore = new MemoryStore();
module.exports = memoryStore;
