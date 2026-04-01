const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

// GET /api/budget
exports.getBudgets = async (req, res) => {
  try {
    const now = new Date();
    const month = parseInt(req.query.month) || now.getMonth() + 1;
    const year = parseInt(req.query.year) || now.getFullYear();

    const budgets = await Budget.find({ user: req.user._id, month, year });

    // Get actual spending per category for this month
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);

    const spending = await Transaction.aggregate([
      { $match: { user: req.user._id, type: 'expense', date: { $gte: start, $lte: end } } },
      { $group: { _id: '$category', spent: { $sum: '$amount' } } }
    ]);

    const spendMap = {};
    spending.forEach(s => { spendMap[s._id] = s.spent; });

    const result = budgets.map(b => ({
      ...b.toObject(),
      spent: spendMap[b.category] || 0,
      remaining: b.limit - (spendMap[b.category] || 0),
      exceeded: (spendMap[b.category] || 0) > b.limit,
      percentage: Math.min(100, Math.round(((spendMap[b.category] || 0) / b.limit) * 100))
    }));

    res.json({ success: true, budgets: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/budget
exports.setBudget = async (req, res) => {
  try {
    const { category, limit, month, year } = req.body;
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, category, month, year },
      { limit },
      { upsert: true, new: true }
    );
    res.json({ success: true, budget });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/budget/:id
exports.deleteBudget = async (req, res) => {
  try {
    await Budget.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
