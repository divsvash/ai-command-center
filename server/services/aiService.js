const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * Master JARVIS system prompt
 */
const SYSTEM_PROMPT = `You are JARVIS, an elite AI personal assistant with military-grade precision.
Your job: analyze raw conversations and surface EXACTLY what the user needs to act on.

Behavioral rules:
- Be brutally honest about urgency — if something is overdue, say so clearly
- Generate replies that sound human, warm, and professional — never robotic
- Insights should feel like advice from a smart friend who reads between the lines
- Sort tasks: High → Medium → Low priority
- Deadlines: extract specific dates/times if mentioned, otherwise infer ("end of week", "today", etc.)
- If no reply is needed for a conversation, skip it in suggested_replies
- Todos should be granular, actionable 5-minute tasks

Output MUST be valid JSON only. No markdown. No explanation. No preamble.`;

/**
 * Build the user prompt for analysis
 */
const buildPrompt = (conversationText) => `Analyze these conversations and return structured JSON intelligence:

CONVERSATIONS:
${conversationText}

Return this EXACT JSON structure (valid JSON only, no markdown fences):
{
  "summary": "2-3 sentence executive briefing of what needs attention and why",
  "urgentCount": <number of High priority items>,
  "tasks": [
    {
      "id": "task_1",
      "task": "Clear, actionable task title (max 60 chars)",
      "priority": "High|Medium|Low",
      "deadline": "Specific deadline string",
      "reason": "Why this matters — consequence of not acting",
      "contact": "Person name or null",
      "needsReply": true|false,
      "category": "email|message|assignment|meeting|personal|career"
    }
  ],
  "suggested_replies": [
    {
      "taskId": "task_1",
      "to": "Person name / context",
      "subject": "Email subject if applicable or null",
      "reply": "Full ready-to-send reply text. Sound human, professional, warm."
    }
  ],
  "todos": [
    "Granular actionable todo item"
  ],
  "insights": [
    "Specific behavioral/situational insight. Reference actual data from the conversations."
  ]
}`;

/**
 * Core AI analysis function
 * @param {string} conversationText
 * @returns {Promise<object>} Parsed JARVIS intelligence object
 */
const analyzeConversations = async (conversationText) => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY not configured. Add it to server/.env');
  }

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: buildPrompt(conversationText) },
    ],
    temperature: 0.4,
    response_format: { type: 'json_object' },
    max_tokens: 2500,
  });

  const raw = completion.choices[0].message.content;

  try {
    const parsed = JSON.parse(raw);
    // Validate required fields
    if (!parsed.tasks || !Array.isArray(parsed.tasks)) {
      throw new Error('Invalid AI response structure');
    }
    return parsed;
  } catch {
    throw new Error(`AI returned invalid JSON: ${raw.substring(0, 200)}`);
  }
};

module.exports = { analyzeConversations };
