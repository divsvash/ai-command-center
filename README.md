# ⬡ JARVIS — AI Daily Command Center

> Zero effort. Maximum clarity. Your personal AI command center.

JARVIS takes raw conversations (emails, chats, Slack) and instantly extracts tasks, deadlines, priorities, suggests replies, and surfaces behavioral insights — so you always know exactly what to do next.

---

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 18+ installed
- npm or yarn
- OpenAI API key (optional — works in demo mode without it)
- MongoDB (optional — app runs without it)

---

### Step 1: Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

---

### Step 2: Configure Environment

**Server** — copy and edit:
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
CLIENT_URL=http://localhost:3000
OPENAI_API_KEY=sk-your-openai-key-here    # Optional for demo mode
MONGODB_URI=mongodb://localhost:27017/jarvis  # Optional
```

**Client** — copy and edit:
```bash
cd client
cp .env.example .env.local
```

`client/.env.local` is already correct for local dev:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

### Step 3: Run

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# ✅ Server running on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
# ✅ App running on http://localhost:3000
```

Open http://localhost:3000 🎉

---

## 🎯 How to Use

### Demo Mode (No API Key Needed)
1. Click **"Demo"** button to load realistic sample conversations
2. Click **"Analyze My Day"** — JARVIS returns pre-analyzed mock data instantly
3. Explore all 4 tabs: Tasks, Replies, To-Do, Insights

### With Your Own Conversations
1. Paste any raw text — emails, WhatsApp, Slack messages, anything
2. Click **"Analyze My Day"**
3. JARVIS processes via GPT-4o and returns structured intelligence
4. Copy suggested replies, check off tasks, read insights

---

## 📁 Project Structure

```
jarvis/
├── client/                     # Next.js 14 frontend
│   ├── components/
│   │   ├── Header.jsx          # Greeting + avatar
│   │   ├── AlertBanner.jsx     # Critical alerts
│   │   ├── Snapshot.jsx        # Stats cards (emails/messages/tasks)
│   │   ├── TabBar.jsx          # Desktop tab navigation
│   │   ├── InputSection.jsx    # Conversation input + analyze button
│   │   ├── TaskCard.jsx        # Priority task cards
│   │   ├── RepliesPanel.jsx    # Suggested replies with copy
│   │   ├── TodoList.jsx        # Auto-generated checklist with progress
│   │   ├── InsightsPanel.jsx   # AI behavioral insights
│   │   ├── SummaryCard.jsx     # Executive briefing
│   │   ├── LoadingScreen.jsx   # Animated loading steps
│   │   └── BottomNav.jsx       # Mobile bottom navigation
│   ├── hooks/
│   │   └── useJarvis.js        # Core state management hook
│   ├── lib/
│   │   └── api.js              # Axios API client
│   ├── pages/
│   │   ├── _app.js
│   │   └── index.js            # Main app page
│   └── styles/
│       └── globals.css
│
└── server/                     # Express backend
    ├── controllers/
    │   ├── analyzeController.js
    │   ├── demoController.js
    │   └── historyController.js
    ├── models/
    │   └── Analysis.js         # MongoDB schema
    ├── routes/
    │   ├── analyze.js
    │   ├── demo.js
    │   └── history.js
    ├── services/
    │   ├── aiService.js        # OpenAI GPT-4o integration
    │   └── mockDataService.js  # Realistic mock data
    └── index.js                # Express server entry point
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/analyze` | Analyze conversations → structured JSON |
| `GET` | `/api/demo-data` | Get mock conversations + pre-analyzed result |
| `GET` | `/api/history` | Get last 10 analysis sessions (requires MongoDB) |
| `GET` | `/health` | Server health check |

### POST /api/analyze
```json
// Request
{ "text": "raw conversation text", "useDemo": false }

// Response
{
  "summary": "Executive briefing...",
  "urgentCount": 3,
  "tasks": [
    {
      "id": "task_1",
      "task": "Reply to Rahul about pricing",
      "priority": "High",
      "deadline": "TODAY",
      "reason": "Client at risk of churning",
      "contact": "Rahul Sharma",
      "needsReply": true,
      "category": "email"
    }
  ],
  "suggested_replies": [...],
  "todos": [...],
  "insights": [...]
}
```

---

## 🎨 Design System

- **Theme**: Deep slate dark (`#0F172A` → `#020617`)
- **Accent**: Electric blue (`#3B82F6`)
- **Priority**: Red High / Yellow Medium / Green Low
- **Typography**: Syne (display) + JetBrains Mono (labels)
- **Cards**: Glassmorphism (`rgba(255,255,255,0.05)` + `blur(12px)`)
- **Animations**: Framer Motion staggered reveals

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TailwindCSS, Framer Motion |
| Backend | Node.js, Express 4 |
| Database | MongoDB + Mongoose (optional) |
| AI | OpenAI GPT-4o with JSON mode |
| HTTP Client | Axios |
| Notifications | react-hot-toast |

---

## 🌐 Deployment

### Vercel (Frontend)
```bash
cd client
npx vercel --prod
# Set NEXT_PUBLIC_API_URL to your backend URL
```

### Railway / Render (Backend)
```bash
cd server
# Set environment variables in dashboard:
# OPENAI_API_KEY, MONGODB_URI, CLIENT_URL
```

---

## ⚡ Works Without OpenAI Key

If `OPENAI_API_KEY` is not set or is the placeholder value, JARVIS automatically returns the pre-built mock analysis — perfect for demos and development.

---

Built with ❤️ by JARVIS
