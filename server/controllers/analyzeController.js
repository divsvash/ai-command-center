const { analyzeConversations } = require('../services/aiService');
const { MOCK_ANALYSIS, getConversationsText } = require('../services/mockDataService');
const Analysis = require('../models/Analysis');

/**
 * POST /api/analyze
 * Analyzes conversation text using AI
 */
const analyzeHandler = async (req, res, next) => {
  try {
    const { text, useDemo } = req.body;

    const inputText = useDemo ? getConversationsText() : text;

    if (!inputText || inputText.trim().length < 20) {
      return res.status(400).json({ error: 'Please provide at least 20 characters of conversation text.' });
    }

    // If no OpenAI key, return mock analysis immediately
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      console.log('⚡ No API key — returning mock analysis');
      const result = { ...MOCK_ANALYSIS, source: 'demo', analyzedAt: new Date().toISOString() };
      await saveAnalysis(inputText, result);
      return res.json(result);
    }

    console.log(`🧠 Analyzing ${inputText.length} chars of conversations...`);
    const result = await analyzeConversations(inputText);
    result.source = 'ai';
    result.analyzedAt = new Date().toISOString();

    await saveAnalysis(inputText, result);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const saveAnalysis = async (inputText, result) => {
  try {
    const doc = new Analysis({ inputText: inputText.substring(0, 2000), result });
    await doc.save();
  } catch {
    // DB not available — silently skip
  }
};

module.exports = { analyzeHandler };
