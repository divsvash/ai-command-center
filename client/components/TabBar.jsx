import { motion } from 'framer-motion';
import clsx from 'clsx';

const TABS = [
  { id: 'tasks', label: 'Tasks', icon: '⬡' },
  { id: 'replies', label: 'Replies', icon: '💬' },
  { id: 'todos', label: 'To-Do', icon: '✓' },
  { id: 'insights', label: 'Insights', icon: '✦' },
];

export default function TabBar({ activeTab, setActiveTab, analysis }) {
  return (
    <div className="glass rounded-xl p-1 flex gap-1 mb-5">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const hasData = analysis && (
          tab.id === 'tasks' ? analysis.tasks?.length :
          tab.id === 'replies' ? analysis.suggested_replies?.length :
          tab.id === 'todos' ? analysis.todos?.length :
          analysis.insights?.length
        );

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx(
              'relative flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all duration-200',
              isActive
                ? 'text-brand-blue'
                : 'text-text-muted hover:text-text-secondary'
            )}
          >
            {isActive && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 rounded-lg bg-brand-blue/15"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 hidden sm:inline">{tab.icon}</span>
            <span className="relative z-10">{tab.label}</span>
            {hasData && tab.id === 'replies' && (
              <span className="relative z-10 w-4 h-4 rounded-full bg-brand-blue/20 text-brand-blue text-[9px] font-bold flex items-center justify-center ml-0.5">
                {analysis.suggested_replies.length}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
