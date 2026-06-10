import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function RepliesPanel({ replies, copiedReply, onCopy, activeReply, setActiveReply }) {
  if (!replies || replies.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <p className="text-3xl mb-3">💬</p>
        <p className="text-text-secondary text-sm">No replies needed for current tasks.</p>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {replies.map((reply, i) => {
        const isOpen = activeReply === reply.taskId;
        const isCopied = copiedReply === reply.taskId;

        return (
          <motion.div
            key={reply.taskId || i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl overflow-hidden"
          >
            {/* Header */}
            <button
              onClick={() => setActiveReply(isOpen ? null : reply.taskId)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
            >
              <div>
                <p className="text-[10px] font-mono text-brand-blue mb-0.5 uppercase tracking-wider">
                  Reply to
                </p>
                <p className="text-sm font-semibold text-text-primary">{reply.to}</p>
                {reply.subject && (
                  <p className="text-[11px] text-text-muted mt-0.5">Re: {reply.subject}</p>
                )}
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-text-muted text-lg"
              >
                ↓
              </motion.span>
            </button>

            {/* Expanded reply */}
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="px-4 pb-2 border-t border-white/5">
                  <div className="bg-white/3 rounded-xl p-3.5 mt-3 mb-3">
                    <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap font-sans">
                      {reply.reply}
                    </p>
                  </div>
                  <button
                    onClick={() => onCopy(reply.taskId, reply.reply)}
                    className={clsx(
                      'w-full py-2.5 rounded-xl text-xs font-semibold border transition-all duration-200',
                      isCopied
                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                        : 'bg-brand-blue/10 text-brand-blue border-brand-blue/20 hover:bg-brand-blue/20'
                    )}
                  >
                    {isCopied ? '✓ Copied to clipboard!' : '📋 Copy Reply'}
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
