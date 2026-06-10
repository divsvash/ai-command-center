/**
 * Realistic mock conversations for demo mode
 */
const MOCK_CONVERSATIONS = [
  {
    id: 'conv_1',
    type: 'email',
    from: 'Rahul Sharma',
    subject: 'Re: Premium Plan Pricing',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    content: `Hi,

I reached out 3 days ago asking about pricing for the Premium Plan for our startup (12 members). 
Still haven't heard back. We're evaluating multiple vendors this week and need to make a decision by Friday.

Please send me the pricing details ASAP, otherwise we'll have to go with a competitor.

Best,
Rahul Sharma
CTO, NovaTech Solutions`,
  },
  {
    id: 'conv_2',
    type: 'whatsapp',
    from: 'Priya (College)',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    content: `hey!! did u submit the Machine Learning assignment yet?? its due TODAY at 11:59 PM and prof said absolutely no extensions this time. also the submission portal closes exactly at midnight so don't be late 😭 i just submitted mine`,
  },
  {
    id: 'conv_3',
    type: 'email',
    from: 'Sarah Chen - TechCorp Recruiting',
    subject: 'Your Application - Software Engineer Internship',
    timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    content: `Dear Alex,

Thank you for applying to the Software Engineer Internship at TechCorp. We reviewed your profile and are impressed with your background.

We'd love to schedule a technical interview. Could you please respond by this Friday to confirm your interest and share your availability for next week? 

Please note: if we don't hear back by Friday, we'll move forward with other candidates.

Best regards,
Sarah Chen
Technical Recruiting, TechCorp`,
  },
  {
    id: 'conv_4',
    type: 'slack',
    from: 'Vikram (Team Lead)',
    channel: '#dev-sprint',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    content: `@Alex the payment gateway API integration needs to be deployed to staging by EOD Thursday. Client demo is Friday 10 AM sharp. Also make sure the error handling is solid and update the API docs before you push. The client specifically asked about edge cases last time.`,
  },
  {
    id: 'conv_5',
    type: 'email',
    from: 'Mom',
    subject: 'Birthday reminder',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    content: `Beta,

Don't forget to call Mausi tomorrow, it's her birthday! She'll be upset if you forget again like last year. Also please eat properly and sleep on time.

Love,
Mom`,
  },
  {
    id: 'conv_6',
    type: 'linkedin',
    from: 'Ananya Krishnan',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    content: `Hey Alex! It's been so long! Are you attending the BITS alumni meetup next month in Bangalore? A bunch of people from our batch are going. Would be great to catch up. Let me know!`,
  },
];

/**
 * Pre-analyzed mock result for instant demo (no API key needed)
 */
const MOCK_ANALYSIS = {
  summary:
    'You have 3 high-priority items that need immediate action: a client at risk of churning due to a 3-day delayed reply, an assignment due tonight, and a career opportunity expiring Friday. Act on these first.',
  urgentCount: 3,
  tasks: [
    {
      id: 'task_1',
      task: 'Reply to Rahul Sharma — pricing query (3 days overdue)',
      priority: 'High',
      deadline: 'TODAY — client deciding by Friday',
      reason: 'Client is evaluating competitors. Every hour of delay increases churn risk.',
      contact: 'Rahul Sharma',
      needsReply: true,
      category: 'email',
    },
    {
      id: 'task_2',
      task: 'Submit Machine Learning assignment',
      priority: 'High',
      deadline: 'Today 11:59 PM — hard cutoff',
      reason: 'No extensions. Portal closes at midnight. Missing this = grade penalty.',
      contact: null,
      needsReply: false,
      category: 'assignment',
    },
    {
      id: 'task_3',
      task: 'Confirm TechCorp internship interview slot',
      priority: 'High',
      deadline: 'Friday — or they move on',
      reason: 'Time-sensitive career opportunity. Non-response = automatic rejection.',
      contact: 'Sarah Chen',
      needsReply: true,
      category: 'career',
    },
    {
      id: 'task_4',
      task: 'Deploy payment API to staging + update docs',
      priority: 'Medium',
      deadline: 'Thursday EOD',
      reason: 'Client demo Friday 10 AM. Staging must be live and stable before then.',
      contact: 'Vikram',
      needsReply: false,
      category: 'message',
    },
    {
      id: 'task_5',
      task: 'Call Mausi for her birthday',
      priority: 'Low',
      deadline: 'Tomorrow',
      reason: 'Family relationship — will cause upset if missed again.',
      contact: 'Mom',
      needsReply: false,
      category: 'personal',
    },
    {
      id: 'task_6',
      task: 'Reply to Ananya about alumni meetup',
      priority: 'Low',
      deadline: 'This week',
      reason: 'Low urgency social engagement. Respond when free.',
      contact: 'Ananya Krishnan',
      needsReply: true,
      category: 'message',
    },
  ],
  suggested_replies: [
    {
      taskId: 'task_1',
      to: 'Rahul Sharma',
      subject: 'Re: Premium Plan Pricing — Details Inside',
      reply: `Hi Rahul,

Sincere apologies for the delay — this shouldn't have taken this long.

For a 12-member team, our Premium Plan is $299/month (billed annually) or $349/month on a monthly plan. This includes unlimited projects, priority support, SSO, and advanced analytics.

I'd love to jump on a quick 15-minute call to walk you through the plan and answer any questions before your Friday deadline. Are you available tomorrow between 2–4 PM?

Let me know and I'll send a calendar invite right away.

Best,
Alex`,
    },
    {
      taskId: 'task_3',
      to: 'Sarah Chen — TechCorp Recruiting',
      subject: 'Re: Software Engineer Internship — Confirming Interest',
      reply: `Hi Sarah,

Thank you for reaching out — I'm very excited about this opportunity at TechCorp!

I'd love to proceed with the technical interview. I'm available the following slots next week:
- Monday: 10 AM – 2 PM
- Tuesday: 2 PM – 6 PM  
- Thursday: 10 AM – 12 PM

Please let me know which works best and I'll confirm immediately.

Looking forward to it!

Best regards,
Alex`,
    },
    {
      taskId: 'task_6',
      to: 'Ananya Krishnan',
      subject: null,
      reply: `Hey Ananya! So good to hear from you! Yes, I'm definitely planning to attend the alumni meetup — would be amazing to catch up with everyone. Count me in! Let's coordinate closer to the date. 😊`,
    },
  ],
  todos: [
    'Open client pricing doc and copy Premium Plan rates',
    'Draft and send reply to Rahul Sharma',
    'Open TechCorp email and reply with availability',
    'Open submission portal — verify ML assignment is complete',
    'Submit assignment before 11 PM (buffer before midnight cutoff)',
    'Write payment gateway error handling tests',
    'Deploy API branch to staging environment',
    'Update API documentation with edge case notes',
    'Set phone reminder to call Mausi tomorrow morning',
    'Reply to Ananya about alumni meetup',
  ],
  insights: [
    "You've delayed Rahul's reply by 3 days — this is a pattern. His deal is at risk. Set a rule: client emails get replied to within 4 hours.",
    '3 conversations are at critical stages right now (client deal, internship, assignment). All 3 expire this week — this is a high-stakes 72-hour window.',
    "TechCorp's email sat unread for 14 days. You may have missed other time-sensitive opportunities. Consider setting up email filters for recruiting messages.",
    'Your work (API deployment) is tied to a Friday client demo. Estimate buffer time: staging + testing + docs = ~6 hours. Block Thursday morning.',
  ],
};

const getConversationsText = () =>
  MOCK_CONVERSATIONS.map((c) => {
    const lines = [
      `[${c.type.toUpperCase()}] From: ${c.from}`,
      c.subject ? `Subject: ${c.subject}` : null,
      `Date: ${new Date(c.timestamp).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`,
      '',
      c.content,
      '---',
    ];
    return lines.filter(Boolean).join('\n');
  }).join('\n\n');

module.exports = { MOCK_CONVERSATIONS, MOCK_ANALYSIS, getConversationsText };
