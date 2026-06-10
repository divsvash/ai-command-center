import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
};

export default function Header({ pendingCount }) {
  const [greeting, setGreeting] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    setGreeting(getGreeting());
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-start justify-between mb-6"
    >
      <div>
        <p className="text-xs font-mono text-brand-blue tracking-[3px] uppercase mb-1.5">
          ⬡ JARVIS — AI COMMAND CENTER
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary leading-tight">
          Good {greeting}, Alex 👋
        </h1>
        <p className="text-sm text-text-muted mt-1">
          Here&apos;s what actually needs your attention today.
        </p>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        {time && (
          <span className="hidden sm:block text-xs font-mono text-text-muted">
            {time}
          </span>
        )}
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-blue to-purple-600 flex items-center justify-center font-bold text-sm text-white border-2 border-white/10">
            A
          </div>
          {pendingCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-red text-white text-[9px] font-bold flex items-center justify-center">
              {pendingCount > 9 ? '9+' : pendingCount}
            </span>
          )}
        </div>
      </div>
    </motion.header>
  );
}
