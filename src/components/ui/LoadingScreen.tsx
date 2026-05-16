'use client';

import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020b18]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="relative flex flex-col items-center">
        <div className="relative w-32 h-32 mb-8">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border border-cyan-400/40"
              animate={{
                scale: [0.5, 1.4],
                opacity: [0.7, 0],
              }}
              transition={{
                duration: 2.4,
                delay: i * 0.7,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />
          </div>
        </div>
        <motion.div
          className="text-cyan-300/80 text-sm tracking-[0.4em] uppercase"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Diving in
        </motion.div>
      </div>
    </motion.div>
  );
}
