const User = require('../models/User');
const Analytics = require('../models/Analytics');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} = require('../utils/jwtUtils');
const { isDbConnected } = require('../config/db');
const memoryStore = require('../utils/memoryStore');

/**
 * @desc    Register a new candidate user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password, targetRole, experienceLevel, preferredInterviewType } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password',
      });
    }

    if (isDbConnected()) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email address already exists.',
        });
      }

      const user = await User.create({
        name,
        email,
        password,
        targetRole: targetRole || 'Full Stack Developer',
        experienceLevel: experienceLevel || '1-3 years',
        preferredInterviewType: preferredInterviewType || 'Mixed',
      });

      await Analytics.create({
        userId: user._id,
        totalSessions: 0,
        completedSessions: 0,
        totalQuestionsAttempted: 0,
        averageScore: 0,
        scoreHistory: [],
        weakTopics: [],
        strongTopics: [],
      });

      const accessToken = generateAccessToken(user._id);
      const refreshToken = generateRefreshToken(user._id);

      return res.status(201).json({
        success: true,
        message: 'Account registered successfully!',
        accessToken,
        refreshToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
          preferredInterviewType: user.preferredInterviewType,
        },
      });
    } else {
      // In-Memory fallback
      const existingUser = await memoryStore.findUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email address already exists.',
        });
      }

      const user = await memoryStore.createUser({
        name,
        email,
        password,
        targetRole: targetRole || 'Full Stack Developer',
        experienceLevel: experienceLevel || '1-3 years',
        preferredInterviewType: preferredInterviewType || 'Mixed',
      });

      const accessToken = generateAccessToken(user._id);
      const refreshToken = generateRefreshToken(user._id);

      return res.status(201).json({
        success: true,
        message: 'Account registered successfully!',
        accessToken,
        refreshToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
          preferredInterviewType: user.preferredInterviewType,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Authenticate user & get tokens
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password',
      });
    }

    let user = null;
    let isMatch = false;

    if (isDbConnected()) {
      user = await User.findOne({ email }).select('+password +customGeminiKey');
      if (user) {
        isMatch = await user.comparePassword(password);
      }
    } else {
      user = await memoryStore.findUserByEmail(email);
      if (user) {
        isMatch = await user.comparePassword(password);
      }
    }

    if (!user || !isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials.',
      });
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully!',
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        targetRole: user.targetRole,
        experienceLevel: user.experienceLevel,
        preferredInterviewType: user.preferredInterviewType,
        hasCustomKey: Boolean(user.customGeminiKey),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Demo 1-Click Instant Login (Guaranteed instant response)
 * @route   POST /api/auth/demo-login
 * @access  Public
 */
const demoLogin = async (req, res, next) => {
  try {
    const demoEmail = 'demo.candidate@ai-interview.io';
    let user = null;

    if (isDbConnected()) {
      try {
        user = await User.findOne({ email: demoEmail });
        if (!user) {
          user = await User.create({
            name: 'Alex Johnson (Demo)',
            email: demoEmail,
            password: 'DemoPassword123!',
            targetRole: 'Full Stack Developer',
            experienceLevel: '1-3 years',
            preferredInterviewType: 'Mixed',
            bio: 'Aspiring Full Stack Engineer preparing for high-impact technical interviews.',
          });

          await Analytics.create({
            userId: user._id,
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
              { score: 6.8, date: new Date(Date.now() - 6 * 86400000), role: 'Full Stack Developer', interviewType: 'Technical' },
              { score: 7.5, date: new Date(Date.now() - 3 * 86400000), role: 'Full Stack Developer', interviewType: 'Mixed' },
              { score: 8.9, date: new Date(Date.now() - 1 * 86400000), role: 'Full Stack Developer', interviewType: 'HR/Behavioral' },
            ],
            weakTopics: [
              { topic: 'System Design Rate Limiting', occurrences: 2, averageScore: 6.2, recommendation: 'Review sliding window rate limiters in Redis' },
              { topic: 'Database Indexing Trade-offs', occurrences: 1, averageScore: 6.8, recommendation: 'Study compound index ESR ordering rules' }
            ],
            strongTopics: [
              { topic: 'React Reconciliation & Hooks', occurrences: 3, averageScore: 9.0 },
              { topic: 'Behavioral STAR Framework', occurrences: 2, averageScore: 8.8 }
            ]
          });
        }
      } catch (e) {
        user = await memoryStore.findUserByEmail(demoEmail);
      }
    } else {
      user = await memoryStore.findUserByEmail(demoEmail);
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    return res.status(200).json({
      success: true,
      message: 'Demo login successful!',
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        targetRole: user.targetRole,
        experienceLevel: user.experienceLevel,
        preferredInterviewType: user.preferredInterviewType,
        hasCustomKey: Boolean(user.customGeminiKey),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current user profile
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res, next) => {
  try {
    let user = req.user;
    if (isDbConnected()) {
      user = await User.findById(req.user._id);
    } else {
      user = await memoryStore.findUserById(req.user._id);
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        targetRole: user.targetRole,
        experienceLevel: user.experienceLevel,
        preferredInterviewType: user.preferredInterviewType,
        bio: user.bio,
        avatar: user.avatar,
        hasCustomKey: Boolean(user.customGeminiKey),
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile & preferences
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, targetRole, experienceLevel, preferredInterviewType, bio, customGeminiKey } = req.body;

    let user = null;
    if (isDbConnected()) {
      user = await User.findById(req.user._id);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      if (name) user.name = name;
      if (targetRole) user.targetRole = targetRole;
      if (experienceLevel) user.experienceLevel = experienceLevel;
      if (preferredInterviewType) user.preferredInterviewType = preferredInterviewType;
      if (bio !== undefined) user.bio = bio;
      if (customGeminiKey !== undefined) user.customGeminiKey = customGeminiKey;

      await user.save();
    } else {
      user = await memoryStore.findUserById(req.user._id);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      if (name) user.name = name;
      if (targetRole) user.targetRole = targetRole;
      if (experienceLevel) user.experienceLevel = experienceLevel;
      if (preferredInterviewType) user.preferredInterviewType = preferredInterviewType;
      if (bio !== undefined) user.bio = bio;
      if (customGeminiKey !== undefined) user.customGeminiKey = customGeminiKey;
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        targetRole: user.targetRole,
        experienceLevel: user.experienceLevel,
        preferredInterviewType: user.preferredInterviewType,
        bio: user.bio,
        hasCustomKey: Boolean(user.customGeminiKey),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Refresh access token
 * @route   POST /api/auth/refresh
 * @access  Public
 */
const refreshToken = async (req, res, next) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ success: false, message: 'Refresh token is required' });
    }

    const decoded = verifyRefreshToken(token);
    let user = null;

    if (isDbConnected()) {
      user = await User.findById(decoded.id);
    } else {
      user = await memoryStore.findUserById(decoded.id);
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'User does not exist' });
    }

    const newAccessToken = generateAccessToken(user._id);

    res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired refresh token',
    });
  }
};

module.exports = {
  register,
  login,
  demoLogin,
  getMe,
  updateProfile,
  refreshToken,
};
