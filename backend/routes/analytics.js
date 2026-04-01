const router = require('express').Router();
const { getMonthly, getCategoryBreakdown, getTrends, getWeekly } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/monthly', getMonthly);
router.get('/category', getCategoryBreakdown);
router.get('/trends', getTrends);
router.get('/weekly', getWeekly);

module.exports = router;
