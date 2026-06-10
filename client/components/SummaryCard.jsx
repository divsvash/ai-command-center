import { motion } from 'framer-motion';

export default function SummaryCard({ summary }) {
  if (!summary) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl p-4 mb-5"
      style={{
        background: 'rgba(59,130,246,0.06)',
        border: '1px solid rgba(59,130,246,0.15)',
      }}
    >
      <p className="text-[10px] font-mono text-brand-blue uppercase tracking-[2px] mb-2">
        ⬡ BRIEFING
      </p>
      <p className="text-sm text-text-secondary leading-relaxed">{summary}</p>
    </motion.div>
  );
}
