const Transaction = require('../models/Transaction');

// GET /api/analytics/monthly
exports.getMonthly = async (req, res) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const data = await Transaction.aggregate([
      { $match: { user: req.user._id, date: { $gte: new Date(`${year}-01-01`), $lte: new Date(`${year}-12-31`) } } },
      { $group: { _id: { month: { $month: '$date' }, type: '$type' }, total: { $sum: '$amount' } } },
      { $sort: { '_id.month': 1 } }
    ]);

    // Build 12-month array
    const months = Array.from({ length: 12 }, (_, i) => ({ month: i + 1, income: 0, expense: 0 }));
    data.forEach(({ _id, total }) => { months[_id.month - 1][_id.type] = total; });

    res.json({ success: true, data: months });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/analytics/category
exports.getCategoryBreakdown = async (req, res) => {
  try {
    const { month, year } = req.query;
    const now = new Date();
    const m = parseInt(month) || now.getMonth() + 1;
    const y = parseInt(year) || now.getFullYear();

    const start = new Date(y, m - 1, 1);
    const end = new Date(y, m, 0, 23, 59, 59);

    const data = await Transaction.aggregate([
      { $match: { user: req.user._id, type: 'expense', date: { $gte: start, $lte: end } } },
      { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
      { $sort: { total: -1 } }
    ]);

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/analytics/trends
exports.getTrends = async (req, res) => {
  try {
    const now = new Date();
    const thisMonth = { $gte: new Date(now.getFullYear(), now.getMonth(), 1), $lte: now };
    const lastMonth = {
      $gte: new Date(now.getFullYear(), now.getMonth() - 1, 1),
      $lte: new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59)
    };

    const aggregate = async (dateFilter) => {
      const r = await Transaction.aggregate([
        { $match: { user: req.user._id, date: dateFilter } },
        { $group: { _id: { type: '$type', category: '$category' }, total: { $sum: '$amount' } } }
      ]);
      return r;
    };

    const [curr, prev] = await Promise.all([aggregate(thisMonth), aggregate(lastMonth)]);

    // Compute trends per category
    const map = (data) => {
      const m = {};
      data.forEach(({ _id, total }) => {
        if (_id.type === 'expense') m[_id.category] = total;
      });
      return m;
    };

    const currMap = map(curr), prevMap = map(prev);
    const insights = [];

    for (const cat of Object.keys({ ...currMap, ...prevMap })) {
      const c = currMap[cat] || 0, p = prevMap[cat] || 0;
      if (p > 0) {
        const pct = Math.round(((c - p) / p) * 100);
        if (Math.abs(pct) >= 10) insights.push({ category: cat, current: c, previous: p, changePercent: pct });
      }
    }

    res.json({ success: true, insights: insights.sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent)) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/analytics/weekly
exports.getWeekly = async (req, res) => {
  try {
    const now = new Date();
    const start = new Date(now); start.setDate(now.getDate() - 27); // last 4 weeks

    const data = await Transaction.aggregate([
      { $match: { user: req.user._id, date: { $gte: start } } },
      { $group: { _id: { week: { $week: '$date' }, type: '$type' }, total: { $sum: '$amount' } } },
      { $sort: { '_id.week': 1 } }
    ]);

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
