const { MOCK_CONVERSATIONS, MOCK_ANALYSIS, getConversationsText } = require('../services/mockDataService');

/**
 * GET /api/demo-data
 * Returns realistic mock conversations + pre-analyzed result
 */
const demoHandler = async (_req, res) => {
  res.json({
    conversations: MOCK_CONVERSATIONS,
    conversationsText: getConversationsText(),
    analysis: MOCK_ANALYSIS,
  });
};

module.exports = { demoHandler };
