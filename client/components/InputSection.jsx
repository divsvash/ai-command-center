import { motion } from 'framer-motion';

export default function InputSection({ inputText, setInputText, onAnalyze, onLoadDemo, loading }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="mb-5"
    >
      {/* Label */}
      <p className="text-[10px] font-mono text-text-muted uppercase tracking-[2px] mb-2">
        // Paste your conversations
      </p>

      {/* Textarea */}
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder={`Paste emails, chats, Slack messages, WhatsApp conversations…\n\nJARVIS will extract tasks, deadlines, priorities, and draft replies automatically.\n\n— Or click "Load Demo Data" to see JARVIS in action instantly.`}
        rows={6}
        className="w-full rounded-2xl p-4 text-sm leading-relaxed mb-3"
        disabled={loading}
      />

      {/* Buttons */}
      <div className="flex gap-2.5">
        <motion.button
          onClick={onAnalyze}
          disabled={loading}
          whileHover={{ y: -1, boxShadow: '0 0 30px rgba(59,130,246,0.4)' }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-blue2 text-white font-semibold text-sm shadow-glow transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span>⚡</span>
          Analyze My Day
        </motion.button>

        <motion.button
          onClick={onLoadDemo}
          disabled={loading}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-3.5 rounded-2xl glass text-text-secondary font-semibold text-sm hover:text-text-primary transition-colors disabled:opacity-60"
        >
          Demo
        </motion.button>
      </div>
    </motion.div>
  );
}
