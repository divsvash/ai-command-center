const Analysis = require('../models/Analysis');

/**
 * GET /api/history
 * Returns last 10 analysis sessions
 */
const historyHandler = async (_req, res, next) => {
  try {
    const items = await Analysis.find().sort({ createdAt: -1 }).limit(10).select('-inputText');
    res.json(items);
  } catch (err) {
    next(err);
  }
};

module.exports = { historyHandler };
