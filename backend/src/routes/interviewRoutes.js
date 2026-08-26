const express = require('express');
const router = express.Router();
const {
  startInterview,
  submitQuestionAnswer,
  completeInterview,
  getSessionById,
  getUserSessions,
} = require('../controllers/interviewController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/start', startInterview);
router.get('/', getUserSessions);
router.get('/:sessionId', getSessionById);
router.post('/:sessionId/questions/:questionId/answer', submitQuestionAnswer);
router.post('/:sessionId/complete', completeInterview);

module.exports = router;
