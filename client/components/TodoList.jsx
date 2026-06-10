import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function TodoList({ todos, completedTodos, onToggle }) {
  if (!todos || todos.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <p className="text-3xl mb-3">✅</p>
        <p className="text-text-secondary text-sm">No todos generated yet.</p>
      </motion.div>
    );
  }

  const doneCount = completedTodos.size;
  const progress = Math.round((doneCount / todos.length) * 100);

  return (
    <div>
      {/* Progress bar */}
      <div className="glass rounded-xl p-3.5 mb-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs font-mono text-text-muted uppercase tracking-wider">Progress</p>
          <p className="text-xs font-mono text-brand-blue">{doneCount}/{todos.length} done</p>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-blue to-green-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Todo items */}
      <div className="flex flex-col gap-2">
        {todos.map((todo, i) => {
          const done = completedTodos.has(i);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onToggle(i)}
              className={clsx(
                'glass rounded-xl p-3.5 flex items-center gap-3 cursor-pointer hover:bg-white/5 transition-all',
                done && 'opacity-50'
              )}
            >
              {/* Checkbox */}
              <div
                className={clsx(
                  'w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all',
                  done
                    ? 'bg-brand-green border-brand-green'
                    : 'border-text-muted'
                )}
              >
                {done && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </div>

              <span
                className={clsx(
                  'text-sm text-text-secondary leading-snug',
                  done && 'line-through text-text-muted'
                )}
              >
                {todo}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
