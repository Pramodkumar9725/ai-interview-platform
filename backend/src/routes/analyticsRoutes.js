const express = require('express');
const router = express.Router();
const {
  getDashboardAnalytics,
  resetAnalytics,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/dashboard', getDashboardAnalytics);
router.delete('/reset', resetAnalytics);

module.exports = router;
