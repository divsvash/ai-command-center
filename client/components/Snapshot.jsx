import { motion } from 'framer-motion';

const STATS = [
  { label: 'Emails', total: 18, sub: '5 important', icon: '📧' },
  { label: 'Messages', total: 12, sub: '3 need reply', icon: '💬' },
];

export default function Snapshot({ pendingCount, analysis }) {
  const items = [
    ...STATS,
    {
      label: 'Tasks',
      total: analysis ? analysis.tasks.length : 6,
      sub: `${pendingCount} pending`,
      icon: '✅',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="grid grid-cols-3 gap-3 mb-5"
    >
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 + i * 0.07 }}
          whileHover={{ y: -2, boxShadow: '0 0 20px rgba(59,130,246,0.2)' }}
          className="glass rounded-2xl p-3 sm:p-4 cursor-default"
        >
          <p className="text-[10px] font-mono text-text-muted uppercase tracking-[1.5px] mb-1">
            {item.label}
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-text-primary leading-none">
            {item.total}
          </p>
          <p className="text-[11px] text-brand-blue mt-1">{item.sub}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
