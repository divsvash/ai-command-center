import { motion } from 'framer-motion';
import clsx from 'clsx';

const PRIORITY_CONFIG = {
  High: {
    bar: 'bg-brand-red',
    badge: 'bg-red-500/15 text-red-300 border-red-500/20',
    icon: '🔴',
  },
  Medium: {
    bar: 'bg-brand-yellow',
    badge: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/20',
    icon: '🟡',
  },
  Low: {
    bar: 'bg-brand-green',
    badge: 'bg-green-500/15 text-green-300 border-green-500/20',
    icon: '🟢',
  },
};

const CATEGORY_ICONS = {
  email: '📧',
  message: '💬',
  assignment: '📚',
  meeting: '📅',
  personal: '❤️',
  career: '🚀',
};

export default function TaskCard({ task, index, completed, onToggle, onReply, hasReply }) {
  const cfg = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.Low;
  const catIcon = CATEGORY_ICONS[task.category] || '📌';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      whileHover={!completed ? { y: -2 } : {}}
      className={clsx(
        'glass rounded-2xl p-4 flex gap-3 transition-all duration-200',
        completed && 'opacity-40'
      )}
      style={!completed ? { cursor: 'default' } : {}}
    >
      {/* Priority bar */}
      <div className={clsx('w-0.5 rounded-full flex-shrink-0 self-stretch min-h-[40px]', cfg.bar)} />

      <div className="flex-1 min-w-0">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-sm">{catIcon}</span>
            <h3
              className={clsx(
                'text-sm font-semibold text-text-primary leading-snug',
                completed && 'line-through'
              )}
            >
              {task.task}
            </h3>
          </div>
          <span
            className={clsx(
              'text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border flex-shrink-0',
              cfg.badge
            )}
          >
            {task.priority}
          </span>
        </div>

        {/* Reason */}
        <p className="text-xs text-text-muted leading-relaxed mb-3">{task.reason}</p>

        {/* Footer */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1 text-[11px] font-mono text-text-muted">
            <span>⏰</span>
            <span>{task.deadline}</span>
          </div>

          <div className="flex items-center gap-2">
            {hasReply && (
              <button
                onClick={onReply}
                className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-brand-blue/15 text-brand-blue border border-brand-blue/20 hover:bg-brand-blue/25 transition-colors"
              >
                View Reply
              </button>
            )}
            <button
              onClick={() => onToggle(task.id)}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors',
                completed
                  ? 'bg-green-500/10 text-green-400 border-green-500/20'
                  : 'bg-white/5 text-text-muted border-white/10 hover:bg-green-500/10 hover:text-green-400 hover:border-green-500/20'
              )}
            >
              {completed ? '✓ Done' : 'Mark Done'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
