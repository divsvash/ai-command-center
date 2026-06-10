import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ steps, currentStep }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      {/* Animated ring */}
      <div className="relative w-16 h-16 mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-brand-blue/20" />
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-blue"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-3 rounded-full bg-brand-blue/10 flex items-center justify-center">
          <span className="text-lg">⚡</span>
        </div>
      </div>

      {/* Step text */}
      <AnimatePresence mode="wait">
        <motion.p
          key={currentStep}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="text-sm font-semibold text-text-secondary mb-2"
        >
          {steps[currentStep]}
        </motion.p>
      </AnimatePresence>

      <p className="text-xs font-mono text-text-muted">JARVIS is processing...</p>

      {/* Step dots */}
      <div className="flex gap-1.5 mt-5">
        {steps.map((_, i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            animate={{
              background: i === currentStep
                ? 'rgba(59,130,246,1)'
                : 'rgba(255,255,255,0.15)',
              scale: i === currentStep ? 1.3 : 1,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
