import { motion } from 'framer-motion';

export default function AlertBanner({ analysis }) {
  if (!analysis) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass rounded-2xl p-4 mb-5 border-red-500/20 bg-red-500/5 flex items-center gap-3"
        style={{ borderColor: 'rgba(239,68,68,0.2)' }}
      >
        <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center text-base flex-shrink-0">
          🔴
        </div>
        <div>
          <p className="text-xs font-semibold text-red-300 mb-1">2 critical items need immediate attention</p>
          <div className="flex flex-wrap gap-2">
            <span className="text-[10px] bg-red-500/10 text-red-300 px-2.5 py-1 rounded-full border border-red-500/20">
              Client waiting 3 days
            </span>
            <span className="text-[10px] bg-red-500/10 text-red-300 px-2.5 py-1 rounded-full border border-red-500/20">
              Assignment due today
            </span>
          </div>
        </div>
      </motion.div>
    );
  }

  const urgent = analysis.tasks.filter((t) => t.priority === 'High');
  if (!urgent.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="glass rounded-2xl p-4 mb-5"
      style={{
        background: 'rgba(239,68,68,0.06)',
        borderColor: 'rgba(239,68,68,0.2)',
      }}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center text-base flex-shrink-0">
          🚨
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-red-300 mb-1.5">
            {urgent.length} high-priority item{urgent.length > 1 ? 's' : ''} need immediate action
          </p>
          <div className="flex flex-wrap gap-2">
            {urgent.slice(0, 3).map((t) => (
              <span
                key={t.id}
                className="text-[10px] bg-red-500/10 text-red-300 px-2.5 py-1 rounded-full border border-red-500/20 truncate max-w-[200px]"
              >
                {t.task.substring(0, 40)}{t.task.length > 40 ? '…' : ''}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
