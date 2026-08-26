const User = require('../models/User');
const { verifyAccessToken } = require('../utils/jwtUtils');
const { isDbConnected } = require('../config/db');
const memoryStore = require('../utils/memoryStore');

const protect = async (req, res, next) => {
  try {
    let token = null;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route. Missing authentication token.',
      });
    }

    try {
      const decoded = verifyAccessToken(token);

      let user = null;
      if (isDbConnected()) {
        user = await User.findById(decoded.id).select('+customGeminiKey');
      } else {
        user = await memoryStore.findUserById(decoded.id);
      }

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'The user belonging to this token no longer exists.',
        });
      }

      // Attach user to request
      req.user = user;
      next();
    } catch (jwtError) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token. Please log in again.',
      });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { protect };
