import Head from 'next/head';
import { AnimatePresence, motion } from 'framer-motion';
import { useJarvis } from '../hooks/useJarvis';

import Header from '../components/Header';
import AlertBanner from '../components/AlertBanner';
import Snapshot from '../components/Snapshot';
import TabBar from '../components/TabBar';
import InputSection from '../components/InputSection';
import SummaryCard from '../components/SummaryCard';
import TaskCard from '../components/TaskCard';
import RepliesPanel from '../components/RepliesPanel';
import TodoList from '../components/TodoList';
import InsightsPanel from '../components/InsightsPanel';
import LoadingScreen from '../components/LoadingScreen';
import BottomNav from '../components/BottomNav';

// Default tasks shown before any analysis
const DEFAULT_TASKS = [
  { id: 'd1', task: 'Reply to client pricing inquiry (3 days overdue)', priority: 'High', deadline: 'TODAY — urgent', reason: 'Client is evaluating competitors. Every hour increases churn risk.', category: 'email', needsReply: true },
  { id: 'd2', task: 'Submit Machine Learning assignment', priority: 'High', deadline: 'Today 11:59 PM', reason: 'Hard cutoff. No extensions. Missing this = grade penalty.', category: 'assignment', needsReply: false },
  { id: 'd3', task: 'Confirm TechCorp internship interview', priority: 'High', deadline: 'Friday', reason: 'Non-response = automatic rejection. This is a career opportunity.', category: 'career', needsReply: true },
  { id: 'd4', task: 'Deploy payment API to staging', priority: 'Medium', deadline: 'Thursday EOD', reason: 'Client demo Friday 10 AM. Must be live and tested beforehand.', category: 'message', needsReply: false },
  { id: 'd5', task: 'Call Mausi for birthday', priority: 'Low', deadline: 'Tomorrow', reason: 'Family — will cause upset if missed again.', category: 'personal', needsReply: false },
  { id: 'd6', task: 'Reply to alumni meetup message', priority: 'Low', deadline: 'This week', reason: 'Low urgency. Respond when free.', category: 'message', needsReply: false },
];

const DEFAULT_INSIGHTS = [
  'You tend to delay client replies by 2-3 days. This is directly costing business relationships. Set a rule: client emails within 4 hours.',
  '3 conversations are currently at critical stages — all expiring this week. This is a high-stakes 72-hour window.',
  "TechCorp's email sat unread for 14 days. You may be missing other time-sensitive career opportunities.",
];

export default function Home() {
  const jarvis = useJarvis();

  const tasks = jarvis.analysis?.tasks || DEFAULT_TASKS;
  const insights = jarvis.analysis?.insights || DEFAULT_INSIGHTS;
  const replies = jarvis.analysis?.suggested_replies || [];
  const todos = jarvis.analysis?.todos || [];

  const getReplyForTask = (taskId) => replies.find((r) => r.taskId === taskId);

  const handleReplyClick = (taskId) => {
    jarvis.setActiveTab('replies');
    jarvis.setActiveReply(taskId);
  };

  return (
    <>
      <Head>
        <title>JARVIS — AI Daily Command Center</title>
        <meta name="description" content="Your AI-powered personal command center. Zero effort, maximum clarity." />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0F172A" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⬡</text></svg>" />
      </Head>

      <main className="min-h-screen pb-24 sm:pb-8">
        <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8">

          {/* Header */}
          <Header pendingCount={jarvis.pendingCount || tasks.filter(t => !jarvis.completedTasks.has(t.id)).length} />

          {/* Alert banner */}
          <AlertBanner analysis={jarvis.analysis} />

          {/* Snapshot stats */}
          <Snapshot
            pendingCount={tasks.filter(t => !jarvis.completedTasks.has(t.id)).length}
            analysis={jarvis.analysis}
          />

          {/* Input section */}
          <InputSection
            inputText={jarvis.inputText}
            setInputText={jarvis.setInputText}
            onAnalyze={() => jarvis.analyze(false)}
            onLoadDemo={jarvis.loadDemo}
            loading={jarvis.loading}
          />

          {/* Loading state */}
          <AnimatePresence>
            {jarvis.loading && (
              <LoadingScreen
                steps={jarvis.loadingSteps}
                currentStep={jarvis.loadingStep}
              />
            )}
          </AnimatePresence>

          {/* Results area */}
          {!jarvis.loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {/* Summary */}
              {jarvis.analysis && <SummaryCard summary={jarvis.analysis.summary} />}

              {/* Tab bar — desktop */}
              <div className="hidden sm:block">
                <TabBar
                  activeTab={jarvis.activeTab}
                  setActiveTab={jarvis.setActiveTab}
                  analysis={jarvis.analysis}
                />
              </div>

              {/* Section title */}
              <p className="text-[10px] font-mono text-text-muted uppercase tracking-[2px] mb-3">
                {jarvis.activeTab === 'tasks' && '// Priority Queue'}
                {jarvis.activeTab === 'replies' && '// Suggested Replies'}
                {jarvis.activeTab === 'todos' && '// Auto-generated Todo List'}
                {jarvis.activeTab === 'insights' && '// AI Insights'}
              </p>

              {/* TASKS TAB */}
              {jarvis.activeTab === 'tasks' && (
                <div className="flex flex-col gap-3">
                  {tasks.map((task, i) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      index={i}
                      completed={jarvis.completedTasks.has(task.id)}
                      onToggle={jarvis.toggleTask}
                      hasReply={!!getReplyForTask(task.id)}
                      onReply={() => handleReplyClick(task.id)}
                    />
                  ))}
                  {tasks.every(t => jarvis.completedTasks.has(t.id)) && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="glass rounded-2xl p-8 text-center"
                    >
                      <p className="text-4xl mb-3">🎉</p>
                      <p className="text-text-primary font-semibold mb-1">You crushed it today!</p>
                      <p className="text-text-muted text-sm">All tasks completed. JARVIS is proud.</p>
                    </motion.div>
                  )}
                </div>
              )}

              {/* REPLIES TAB */}
              {jarvis.activeTab === 'replies' && (
                <RepliesPanel
                  replies={replies}
                  copiedReply={jarvis.copiedReply}
                  onCopy={jarvis.copyReply}
                  activeReply={jarvis.activeReply}
                  setActiveReply={jarvis.setActiveReply}
                />
              )}

              {/* TODOS TAB */}
              {jarvis.activeTab === 'todos' && (
                <TodoList
                  todos={todos.length ? todos : ['No todos yet — run an analysis first']}
                  completedTodos={jarvis.completedTodos}
                  onToggle={jarvis.toggleTodo}
                />
              )}

              {/* INSIGHTS TAB */}
              {jarvis.activeTab === 'insights' && (
                <InsightsPanel insights={insights} />
              )}
            </motion.div>
          )}
        </div>
      </main>

      {/* Mobile bottom nav */}
      <BottomNav activeTab={jarvis.activeTab} setActiveTab={jarvis.setActiveTab} />
    </>
  );
}
