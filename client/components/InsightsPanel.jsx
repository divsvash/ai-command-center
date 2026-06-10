import { motion } from 'framer-motion';

const ICONS = ['⏱', '🧊', '📈', '🔮', '⚡', '🎯'];

export default function InsightsPanel({ insights }) {
  if (!insights || insights.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <p className="text-3xl mb-3">✦</p>
        <p className="text-text-secondary text-sm">Insights will appear after analysis.</p>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {insights.map((insight, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -1 }}
          className="glass rounded-2xl p-4 flex gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-brand-blue/10 border border-brand-blue/15 flex items-center justify-center text-base flex-shrink-0">
            {ICONS[i % ICONS.length]}
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">{insight}</p>
        </motion.div>
      ))}
    </div>
  );
}
